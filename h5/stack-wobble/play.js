import {
  TARGET_STOREYS,
  PLINTH_WIDTH,
  createTowerState,
  dropActiveBlock,
  stepTowerPhysics,
  getTowerTopPosition
} from './stack-physics.js';

const PETS = Object.freeze({
  yutu: Object.freeze({
    id: 'yutu',
    name: '玉兔',
    avatar: './media/avatar_yutu.png',
    readyLine: '看准吊钩摆到正上方，轻点屏幕落下一层小木屋！'
  }),
  koi: Object.freeze({
    id: 'koi',
    name: '锦鲤',
    avatar: './media/avatar_koi.png',
    readyLine: '稳住呼吸，等吊钩晃到正中央就轻轻点一下！'
  })
});

const qs = new URLSearchParams(window.location.search);
const isEmbedded = qs.get('embed') === '1' || window.parent !== window;
if (isEmbedded) document.body.classList.add('is-embedded');

const $ = (id) => document.getElementById(id);
const canvas = /** @type {HTMLCanvasElement} */ ($('sw-canvas'));
const ctx = canvas.getContext('2d');

const petToggleBtnEl = $('sw-pet-toggle');
const soundBtnEl = $('sw-sound-btn');
const floorValEl = $('sw-floor-val');
const timeValEl = $('sw-time-val');
const comboValEl = $('sw-combo-val');
const cheerBarEl = $('sw-cheer-bar');
const petAvatarEl = /** @type {HTMLImageElement} */ ($('sw-pet-avatar'));
const petNameEl = $('sw-pet-name');
const petLineEl = $('sw-pet-line');
const resultOverlayEl = $('sw-result-overlay');
const resultBadgeEl = $('sw-result-badge');
const resultTitleEl = $('sw-result-title');
const resultSubEl = $('sw-result-sub');

let activePetId = qs.get('pet') === 'koi' ? 'koi' : 'yutu';
let sfxEnabled = true;
let audioCtx = null;

function applyPetHud() {
  const pet = PETS[activePetId] || PETS.yutu;
  const other = activePetId === 'yutu' ? PETS.koi : PETS.yutu;
  if (petAvatarEl) {
    petAvatarEl.src = pet.avatar;
    petAvatarEl.alt = `${pet.name}助威`;
  }
  if (petNameEl) petNameEl.textContent = `${pet.name} · 筑屋监工`;
  if (petToggleBtnEl) petToggleBtnEl.textContent = `⇄ ${other.name}`;
}

function playWoodTone(freq, dur = 0.11, type = 'triangle', gainPeak = 0.14) {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t0 = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.92, t0 + dur);
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  } catch (_) {}
}

const PENTATONIC = [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

let hopTimer = 0;
function sayCheer(text, hop = false) {
  if (petLineEl && text) petLineEl.textContent = text;
  if (hop && cheerBarEl) {
    cheerBarEl.classList.add('is-hopping');
    clearTimeout(hopTimer);
    hopTimer = window.setTimeout(() => cheerBarEl.classList.remove('is-hopping'), 420);
  }
}

let state = createTowerState();
let settledRound = false;
let cameraLift = 0;
const popups = [];
const dustPuffs = [];

function spawnLandingFx(x, y, perfect, combo) {
  for (let i = 0; i < (perfect ? 12 : 6); i++) {
    const ang = (Math.PI * i) / (perfect ? 6 : 3) + Math.random() * 0.4;
    const spd = (perfect ? 95 : 55) + Math.random() * 55;
    dustPuffs.push({
      x: x + (Math.random() - 0.5) * 60,
      y,
      vx: Math.cos(ang) * spd,
      vy: -Math.abs(Math.sin(ang)) * spd * 0.65 - 20,
      r: perfect ? 6 + Math.random() * 4 : 5 + Math.random() * 3,
      gold: perfect && i % 2 === 0,
      life: 1
    });
  }
  if (perfect) {
    popups.push({
      x,
      y: y - 36,
      text: combo >= 2 ? `严丝合缝 x${combo}` : '严丝合缝',
      life: 1
    });
  }
}

function showRoundSummary() {
  if (settledRound) return;
  settledRound = true;

  const storeys = state.stack.length;
  if (state.status === 'crowned') {
    resultBadgeEl.textContent = '10 层尖顶封顶大吉';
    resultTitleEl.textContent = '完美建成 10 层暖木阁楼塔！';
    playWoodTone(784, 0.16, 'triangle', 0.18);
    setTimeout(() => playWoodTone(1046.5, 0.24, 'triangle', 0.18), 110);
  } else if (state.status === 'timeout') {
    resultBadgeEl.textContent = '60 秒时间到';
    resultTitleEl.textContent = `稳稳筑起 ${storeys} 层木屋！`;
  } else {
    resultBadgeEl.textContent = '哎呀晃倒一层';
    resultTitleEl.textContent = storeys > 0 ? `定格在 ${storeys} 层小木楼！` : '热身一局，再来搭高楼！';
    playWoodTone(196, 0.22, 'sawtooth', 0.11);
  }

  resultSubEl.textContent = `总分 ${state.score} · 严丝合缝 ${state.perfectCount} 次 · 最高连击 x${state.bestCombo}`;
  resultOverlayEl.hidden = false;

  if (isEmbedded && window.parent && window.parent !== window) {
    try {
      window.parent.postMessage({
        type: 'eggbabe:stack-wobble-complete',
        storeys,
        crowned: state.status === 'crowned',
        score: state.score,
        perfectCount: state.perfectCount,
        bestCombo: state.bestCombo
      }, '*');
    } catch (_) {}
  }
}

function handleDropInput() {
  if (state.status !== 'playing') return;
  if (!state.activeBlock || state.activeBlock.mode !== 'swinging') return;
  playWoodTone(360, 0.06, 'sine', 0.09);
  state = dropActiveBlock(state);
}

canvas.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  handleDropInput();
});
$('sw-drop-btn')?.addEventListener('click', handleDropInput);
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.code === 'ArrowDown') {
    e.preventDefault();
    handleDropInput();
  }
});

$('sw-again-btn')?.addEventListener('click', () => {
  playWoodTone(523.25, 0.09);
  state = createTowerState();
  settledRound = false;
  cameraLift = 0;
  resultOverlayEl.hidden = true;
  sayCheer('新地基打好啦！瞄准正中央叠上第一层圆门玄关～', true);
});

function navigateBack() {
  if (isEmbedded && window.parent && window.parent !== window) {
    try {
      window.parent.postMessage({ type: 'eggbabe:stack-wobble-nav', target: 'back' }, '*');
    } catch (_) {}
  } else if (window.history.length > 1) {
    window.history.back();
  }
}
$('sw-back-btn')?.addEventListener('click', navigateBack);
$('sw-exit-btn')?.addEventListener('click', navigateBack);

petToggleBtnEl?.addEventListener('click', () => {
  activePetId = activePetId === 'yutu' ? 'koi' : 'yutu';
  applyPetHud();
  sayCheer(PETS[activePetId].readyLine, true);
  playWoodTone(440, 0.07, 'sine', 0.08);
});

soundBtnEl?.addEventListener('click', () => {
  sfxEnabled = !sfxEnabled;
  soundBtnEl.setAttribute('aria-pressed', String(sfxEnabled));
  soundBtnEl.textContent = sfxEnabled ? '🔊' : '🔇';
});

/* ---------- 暖手绘纸感 2.5D 立体木作渲染器 ---------- */
const DEPTH_X = 18;
const DEPTH_Y = -12;
const INK = '#3A2C1E';

function drawExtrudedBlock(cx, bottomY, block, tiltRad = 0) {
  const w = block.width * 1.48;
  const h = block.height * 1.42;
  const theme = block.theme;

  ctx.save();
  ctx.translate(cx, bottomY);
  if (tiltRad) ctx.rotate(tiltRad);

  const left = -w / 2;
  const right = w / 2;
  const top = -h;

  if (theme.isCrownRoof) {
    const baseH = h * 0.36;
    const baseTop = -baseH;
    ctx.fillStyle = '#F3E3C8';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.rect(left, baseTop, w, baseH);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#DAC39E';
    ctx.beginPath();
    ctx.moveTo(right, baseTop);
    ctx.lineTo(right + DEPTH_X, baseTop + DEPTH_Y);
    ctx.lineTo(right + DEPTH_X, DEPTH_Y);
    ctx.lineTo(right, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const eaveL = left - 10;
    const eaveR = right + 10;
    const peakY = -h - 14;
    ctx.fillStyle = theme.front;
    ctx.beginPath();
    ctx.moveTo(eaveL, baseTop);
    ctx.lineTo(0, peakY);
    ctx.lineTo(eaveR, baseTop);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = theme.side;
    ctx.beginPath();
    ctx.moveTo(0, peakY);
    ctx.lineTo(DEPTH_X, peakY + DEPTH_Y);
    ctx.lineTo(eaveR + DEPTH_X, baseTop + DEPTH_Y);
    ctx.lineTo(eaveR, baseTop);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#C66749';
    ctx.beginPath();
    ctx.rect(right * 0.34, peakY - 8, 18, 24);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFF5CE';
    ctx.beginPath();
    ctx.arc(0, baseTop - (-peakY + baseTop) * 0.36 - 16, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
    return;
  }

  ctx.fillStyle = theme.top;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(left, top);
  ctx.lineTo(left + DEPTH_X, top + DEPTH_Y);
  ctx.lineTo(right + DEPTH_X, top + DEPTH_Y);
  ctx.lineTo(right, top);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = theme.side;
  ctx.beginPath();
  ctx.moveTo(right, top);
  ctx.lineTo(right + DEPTH_X, top + DEPTH_Y);
  ctx.lineTo(right + DEPTH_X, DEPTH_Y);
  ctx.lineTo(right, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = theme.front;
  ctx.beginPath();
  ctx.roundRect(left, top, w, h, 5);
  ctx.fill();
  ctx.stroke();

  if (block.perfect) {
    ctx.fillStyle = 'rgba(246, 204, 88, 0.55)';
    ctx.fillRect(left + 3, -5, w - 6, 4);
  }

  if (theme.hasDoor) {
    const dw = 26;
    const dh = h * 0.62;
    ctx.fillStyle = '#A87444';
    ctx.beginPath();
    ctx.roundRect(-dw / 2, -dh, dw, dh, [12, 12, 0, 0]);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F6D982';
    ctx.beginPath();
    ctx.arc(dw * 0.22, -dh * 0.45, 2.6, 0, Math.PI * 2);
    ctx.fill();

    for (const sx of [-w * 0.3, w * 0.3]) {
      ctx.fillStyle = '#FFF5D6';
      ctx.beginPath();
      ctx.roundRect(sx - 9, -h * 0.72, 18, 18, 4);
      ctx.fill();
      ctx.stroke();
    }
  } else {
    const winCount = theme.windows || 2;
    const span = w * 0.64;
    for (let i = 0; i < winCount; i++) {
      const wx = winCount === 1 ? 0 : -span / 2 + (span / (winCount - 1)) * i;
      const wy = -h * 0.24;
      const ww = winCount === 3 ? 18 : 22;
      const wh = h * 0.5;
      ctx.fillStyle = '#FFF6D8';
      ctx.beginPath();
      ctx.roundRect(wx - ww / 2, wy - wh, ww, wh, [9, 9, 3, 3]);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(wx, wy - wh + 2);
      ctx.lineTo(wx, wy - 2);
      ctx.moveTo(wx - ww / 2 + 2, wy - wh * 0.48);
      ctx.lineTo(wx + ww / 2 - 2, wy - wh * 0.48);
      ctx.strokeStyle = theme.trim;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;

      if (theme.planter && i === 0) {
        ctx.fillStyle = '#8FAF65';
        ctx.beginPath();
        ctx.roundRect(wx - ww * 0.6, wy - 3, ww * 1.2, 8, 4);
        ctx.fill();
        ctx.stroke();
      }
    }
  }

  ctx.restore();
}

function renderScene(nowSec) {
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
  skyGrad.addColorStop(0, '#EEF5EA');
  skyGrad.addColorStop(0.58, '#FBF5E6');
  skyGrad.addColorStop(1, '#E7EEDB');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(255, 253, 248, 0.88)';
  for (const [bx, by, sc, spd] of [[140, 130, 1, 12], [590, 175, 0.85, 9], [390, 95, 0.7, 15]]) {
    const cx = ((bx + nowSec * spd) % (W + 160)) - 80;
    ctx.beginPath();
    ctx.arc(cx, by, 28 * sc, 0, Math.PI * 2);
    ctx.arc(cx + 26 * sc, by - 8 * sc, 34 * sc, 0, Math.PI * 2);
    ctx.arc(cx + 56 * sc, by, 25 * sc, 0, Math.PI * 2);
    ctx.fill();
  }

  const towerH = state.stack.reduce((acc, b) => acc + b.height * 1.42, 0);
  const targetLift = Math.max(0, towerH - 250);
  cameraLift += (targetLift - cameraLift) * 0.09;

  ctx.save();
  ctx.translate(0, cameraLift);

  const groundY = H - 125;
  const centerX = W * 0.5;

  ctx.fillStyle = '#CFE0B9';
  ctx.beginPath();
  ctx.ellipse(centerX, groundY + 70, W * 0.68, 120, 0, Math.PI, 0);
  ctx.fill();

  ctx.fillStyle = '#B8CFA0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  ctx.quadraticCurveTo(centerX, groundY - 18, W, groundY);
  ctx.lineTo(W, H + 400);
  ctx.lineTo(0, H + 400);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const treeSway = Math.sin(nowSec * 2.2) * 3.5;
  for (const [tx, ty, r] of [[118, groundY - 4, 34], [642, groundY - 2, 38], [692, groundY + 10, 26]]) {
    ctx.fillStyle = '#8C623E';
    ctx.fillRect(tx - 5, ty - 28, 10, 30);
    ctx.fillStyle = '#92B46B';
    ctx.beginPath();
    ctx.arc(tx + treeSway, ty - 46, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  const plinthW = PLINTH_WIDTH * 1.5;
  const plinthH = 26;
  ctx.fillStyle = '#D9D3C7';
  ctx.beginPath();
  ctx.roundRect(centerX - plinthW / 2, groundY - plinthH, plinthW, plinthH, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#BEB6A7';
  ctx.beginPath();
  ctx.moveTo(centerX + plinthW / 2, groundY - plinthH);
  ctx.lineTo(centerX + plinthW / 2 + DEPTH_X, groundY - plinthH + DEPTH_Y);
  ctx.lineTo(centerX + plinthW / 2 + DEPTH_X, groundY + DEPTH_Y);
  ctx.lineTo(centerX + plinthW / 2, groundY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  let curY = groundY - plinthH;
  for (let i = 0; i < state.stack.length; i++) {
    const b = state.stack[i];
    const heightRatio = (i + 1) / Math.max(1, TARGET_STOREYS);
    const swayPx = Math.sin(state.wobbleAngle) * (groundY - plinthH - curY) * 0.56;
    const bx = centerX + b.offsetX * 1.48 + swayPx;
    drawExtrudedBlock(bx, curY, b, state.wobbleAngle * (0.35 + heightRatio * 0.65));
    curY -= b.height * 1.42;
  }

  if (state.status === 'crowned') {
    for (let s = 0; s < 3; s++) {
      const u = ((nowSec * 0.6 + s * 0.33) % 1);
      const sx = centerX + 34 + Math.sin(nowSec * 2 + s) * 10;
      const sy = curY - 40 - u * 55;
      ctx.fillStyle = `rgba(255, 252, 244, ${(1 - u) * 0.85})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 8 + u * 10, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (state.toppledBlock) {
    const tb = state.toppledBlock;
    const tx = centerX + tb.x * 1.48;
    const ty = curY - tb.dropHeight * 1.42;
    drawExtrudedBlock(tx, ty, tb, tb.rotation);
  }

  if (state.activeBlock && state.status === 'playing') {
    const ab = state.activeBlock;
    const topSupport = getTowerTopPosition(state);
    const activeBottomY = (groundY - plinthH - topSupport.heightPx * 1.42) - ab.dropHeight * 1.42;
    const activeX = centerX + ab.x * 1.48;

    if (ab.mode === 'swinging') {
      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = 'rgba(82, 107, 61, 0.36)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(activeX, activeBottomY);
      ctx.lineTo(activeX, curY);
      ctx.stroke();
      ctx.restore();

      const beamTopY = -cameraLift - 20;
      ctx.strokeStyle = '#5B4937';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(activeX, beamTopY);
      ctx.lineTo(activeX, activeBottomY - ab.height * 1.42 - 12);
      ctx.stroke();

      ctx.fillStyle = '#D9A44E';
      ctx.beginPath();
      ctx.arc(activeX, activeBottomY - ab.height * 1.42 - 8, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    drawExtrudedBlock(activeX, activeBottomY, ab, ab.mode === 'swinging' ? Math.cos(state.cranePhase) * 0.04 : 0);
  }

  for (let i = dustPuffs.length - 1; i >= 0; i--) {
    const p = dustPuffs[i];
    p.x += p.vx * (1 / 60);
    p.y += p.vy * (1 / 60);
    p.life -= 0.032;
    if (p.life <= 0) {
      dustPuffs.splice(i, 1);
      continue;
    }
    ctx.fillStyle = p.gold
      ? `rgba(245, 198, 72, ${p.life.toFixed(2)})`
      : `rgba(250, 244, 232, ${(p.life * 0.9).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * p.life + 2, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = popups.length - 1; i >= 0; i--) {
    const pop = popups[i];
    pop.y -= 0.9;
    pop.life -= 0.022;
    if (pop.life <= 0) {
      popups.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.font = '600 24px "PingFang SC", "SF Pro Rounded", ui-rounded, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = `rgba(43, 66, 28, ${Math.min(1, pop.life * 1.4).toFixed(2)})`;
    ctx.fillText(pop.text, pop.x, pop.y);
    ctx.restore();
  }

  ctx.restore();
}

function syncMetricsUI() {
  if (floorValEl) floorValEl.textContent = `${state.stack.length} / ${TARGET_STOREYS} 层`;
  if (timeValEl) timeValEl.textContent = `${Math.ceil(state.timeLeft)}s`;
  if (comboValEl) comboValEl.textContent = `x${state.combo}`;
}

let lastNow = performance.now();
function loop(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
  lastNow = now;

  state = stepTowerPhysics(state, dt);
  if (state.lastEvent) {
    const ev = state.lastEvent;
    if (ev.type === 'landed' || ev.type === 'crowned') {
      const idx = Math.min(PENTATONIC.length - 1, Math.max(0, (ev.storeys || 1) - 1));
      playWoodTone(PENTATONIC[idx], ev.perfect ? 0.16 : 0.1, 'triangle', ev.perfect ? 0.17 : 0.12);
      const landY = canvas.height - 151 - (state.stack.length - 1) * 40 * 1.42;
      const topB = state.stack[state.stack.length - 1];
      spawnLandingFx(canvas.width * 0.5 + (topB ? topB.offsetX * 1.48 : 0), landY, !!ev.perfect, state.combo);
      if (ev.perfect) {
        sayCheer(`严丝合缝！第 ${ev.storeys} 层稳稳咬合，连击 x${state.combo}`, true);
      } else {
        sayCheer(`第 ${ev.storeys} 层落定！注意楼身轻微晃动，找准节奏继续叠～`, true);
      }
    }
    if (state.status !== 'playing') {
      showRoundSummary();
    }
  }

  syncMetricsUI();
  renderScene(now / 1000);
  requestAnimationFrame(loop);
}

applyPetHud();
sayCheer(PETS[activePetId].readyLine, false);
syncMetricsUI();
requestAnimationFrame(loop);
