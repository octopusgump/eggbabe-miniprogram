/* ==========================================================================
   蛋宝宝 · 《积木叠叠屋》纯前端物理核心（零 DOM 依赖，支持 Node 单测）
   - 天车吊钩摇摆 + 重力落楼 + 严丝合缝吸附连击 + 重心偏移耦合摇晃 + 10 层红瓦封顶
   ========================================================================== */

export const TARGET_STOREYS = 10;
export const ROUND_DURATION = 60;
export const BLOCK_HEIGHT = 40;
export const PLINTH_WIDTH = 132;
export const PERFECT_TOLERANCE = 9;
export const GRAVITY = 1280;

export const BLOCK_THEMES = Object.freeze([
  Object.freeze({
    id: 'cream_door',
    name: '暖杏圆门玄关',
    front: '#F3E3C8',
    side: '#DEC8A4',
    top: '#FAF1E0',
    trim: '#9A6B43',
    hasDoor: true
  }),
  Object.freeze({
    id: 'butter_windows',
    name: '鹅黄双拱窗层',
    front: '#F4DF9B',
    side: '#DEC373',
    top: '#FBF0C6',
    trim: '#7C5D32',
    windows: 2
  }),
  Object.freeze({
    id: 'sage_balcony',
    name: '雾松花箱木层',
    front: '#C8DAB5',
    side: '#A8BF92',
    top: '#DFECD1',
    trim: '#526B3D',
    windows: 2,
    planter: true
  }),
  Object.freeze({
    id: 'sky_atelier',
    name: '晴空画室天窗层',
    front: '#C7DCE8',
    side: '#A3C0D1',
    top: '#E1EEF5',
    trim: '#49687A',
    windows: 3
  }),
  Object.freeze({
    id: 'terracotta_crown',
    name: '陶红烟囱尖顶阁楼',
    front: '#D98566',
    side: '#B9684B',
    top: '#EA9E80',
    trim: '#6D3724',
    isCrownRoof: true
  })
]);

export function blockSpecForFloor(floorIndex) {
  const isCrown = floorIndex >= TARGET_STOREYS - 1;
  const theme = isCrown
    ? BLOCK_THEMES[4]
    : floorIndex === 0
      ? BLOCK_THEMES[0]
      : BLOCK_THEMES[1 + ((floorIndex - 1) % 3)];
  const width = Math.max(82, Math.round(116 - floorIndex * 3.2));
  return {
    floorIndex,
    width,
    height: isCrown ? 48 : BLOCK_HEIGHT,
    theme
  };
}

export function computeCraneX(phase, floorIndex) {
  const amp = Math.min(118, 76 + floorIndex * 4.2);
  return Math.sin(phase) * amp;
}

export function createCraneBlock(floorIndex, phase = 0) {
  const spec = blockSpecForFloor(floorIndex);
  return {
    ...spec,
    x: computeCraneX(phase, floorIndex),
    y: 0,
    vy: 0,
    rotation: 0,
    vRot: 0
  };
}

export function createTowerState(opts = {}) {
  const initialPhase = typeof opts.initialPhase === 'number' ? opts.initialPhase : 0;
  return {
    status: 'playing', // 'playing' | 'crowned' | 'toppled' | 'timeout'
    timeLeft: typeof opts.duration === 'number' ? opts.duration : ROUND_DURATION,
    elapsed: 0,
    cranePhase: initialPhase,
    stack: [],
    activeBlock: {
      ...createCraneBlock(0, initialPhase),
      mode: 'swinging', // 'swinging' | 'falling'
      dropHeight: 148
    },
    toppledBlock: null,
    wobbleAngle: 0,
    wobbleVel: 0,
    comOffset: 0,
    combo: 0,
    bestCombo: 0,
    perfectCount: 0,
    score: 0,
    lastEvent: null
  };
}

export function getTowerTopPosition(state) {
  const count = state.stack.length;
  if (count === 0) {
    return { x: 0, width: PLINTH_WIDTH, heightPx: 0 };
  }
  const top = state.stack[count - 1];
  const heightPx = state.stack.reduce((acc, b) => acc + b.height, 0);
  const swayX = Math.sin(state.wobbleAngle) * heightPx * 0.55;
  return {
    x: top.offsetX + swayX,
    rawX: top.offsetX,
    width: top.width,
    heightPx
  };
}

export function dropActiveBlock(state) {
  if (!state || state.status !== 'playing' || !state.activeBlock) return state;
  if (state.activeBlock.mode !== 'swinging') return state;
  return {
    ...state,
    activeBlock: {
      ...state.activeBlock,
      mode: 'falling',
      vy: 65
    },
    lastEvent: { type: 'drop', floorIndex: state.activeBlock.floorIndex }
  };
}

export function stepTowerPhysics(state, dt) {
  if (!state) return state;
  const next = {
    ...state,
    stack: state.stack.slice(),
    activeBlock: state.activeBlock ? { ...state.activeBlock } : null,
    toppledBlock: state.toppledBlock ? { ...state.toppledBlock } : null,
    lastEvent: null
  };

  if (next.toppledBlock) {
    next.toppledBlock.vy += GRAVITY * dt;
    next.toppledBlock.dropHeight -= next.toppledBlock.vy * dt;
    next.toppledBlock.x += next.toppledBlock.vx * dt;
    next.toppledBlock.rotation += next.toppledBlock.vRot * dt;
  }

  if (next.status !== 'playing') {
    next.wobbleVel += (-next.wobbleAngle * 18 - next.wobbleVel * 4.5) * dt;
    next.wobbleAngle += next.wobbleVel * dt;
    return next;
  }

  next.elapsed += dt;
  next.timeLeft = Math.max(0, next.timeLeft - dt);
  if (next.timeLeft <= 0) {
    next.status = 'timeout';
    next.lastEvent = { type: 'timeout', storeys: next.stack.length };
    return next;
  }

  const hCount = next.stack.length;
  const stiffness = Math.max(9.5, 25 - hCount * 1.45);
  const damping = Math.max(2.1, 4.2 - hCount * 0.16);
  const breeze = hCount >= 3 ? Math.sin(next.elapsed * 2.1) * 0.008 * (hCount - 2) : 0;
  const targetLean = (next.comOffset / 115) * (0.08 + hCount * 0.022) + breeze;

  next.wobbleVel += ((targetLean - next.wobbleAngle) * stiffness - next.wobbleVel * damping) * dt;
  next.wobbleAngle += next.wobbleVel * dt;

  if (hCount >= 3 && Math.abs(next.wobbleAngle) > 0.38) {
    const popped = next.stack.pop();
    const dir = next.wobbleAngle >= 0 ? 1 : -1;
    next.toppledBlock = {
      ...popped,
      x: popped.offsetX,
      dropHeight: 16,
      vx: dir * 95,
      vy: -80,
      rotation: next.wobbleAngle,
      vRot: dir * 4.2
    };
    next.status = 'toppled';
    next.activeBlock = null;
    next.lastEvent = { type: 'toppled', reason: 'lean', storeys: next.stack.length };
    return next;
  }

  if (!next.activeBlock) return next;

  const swingSpeed = 1.85 + next.activeBlock.floorIndex * 0.16;
  next.cranePhase += swingSpeed * dt;

  if (next.activeBlock.mode === 'swinging') {
    next.activeBlock.x = computeCraneX(next.cranePhase, next.activeBlock.floorIndex);
    return next;
  }

  next.activeBlock.vy += GRAVITY * dt;
  next.activeBlock.dropHeight -= next.activeBlock.vy * dt;

  if (next.activeBlock.dropHeight <= 0) {
    const support = getTowerTopPosition(next);
    const rawDx = next.activeBlock.x - support.x;
    const maxOverhang = (support.width + next.activeBlock.width) * 0.39;

    if (Math.abs(rawDx) > maxOverhang) {
      const dir = rawDx >= 0 ? 1 : -1;
      next.toppledBlock = {
        ...next.activeBlock,
        dropHeight: 0,
        vx: dir * (70 + Math.min(90, Math.abs(rawDx))),
        vy: -110,
        rotation: dir * 0.12,
        vRot: dir * 5.2
      };
      next.activeBlock = null;
      next.status = 'toppled';
      next.lastEvent = { type: 'toppled', reason: 'overhang', dx: rawDx, storeys: next.stack.length };
      return next;
    }

    const isPerfect = Math.abs(rawDx) <= PERFECT_TOLERANCE;
    const settledDx = isPerfect ? 0 : rawDx;
    const prevBaseX = next.stack.length > 0 ? next.stack[next.stack.length - 1].offsetX : 0;
    const placedOffsetX = prevBaseX + settledDx;

    const placed = {
      floorIndex: next.activeBlock.floorIndex,
      width: next.activeBlock.width,
      height: next.activeBlock.height,
      theme: next.activeBlock.theme,
      offsetX: placedOffsetX,
      perfect: isPerfect
    };
    next.stack.push(placed);

    const sumX = next.stack.reduce((acc, b) => acc + b.offsetX, 0);
    next.comOffset = sumX / next.stack.length;

    if (isPerfect) {
      next.combo += 1;
      next.bestCombo = Math.max(next.bestCombo, next.combo);
      next.perfectCount += 1;
      next.wobbleVel *= 0.42;
      next.score += 150 + next.combo * 30;
    } else {
      next.combo = 0;
      next.wobbleVel += (settledDx / 60) * 0.55;
      next.score += Math.max(60, Math.round(110 - Math.abs(settledDx)));
    }

    if (next.stack.length >= TARGET_STOREYS) {
      next.score += 300;
      next.activeBlock = null;
      next.status = 'crowned';
      next.lastEvent = {
        type: 'crowned',
        perfect: isPerfect,
        storeys: next.stack.length,
        score: next.score
      };
      return next;
    }

    const nextFloor = next.stack.length;
    next.activeBlock = {
      ...createCraneBlock(nextFloor, next.cranePhase),
      mode: 'swinging',
      dropHeight: 148
    };
    next.lastEvent = {
      type: 'landed',
      perfect: isPerfect,
      combo: next.combo,
      storeys: next.stack.length,
      dx: settledDx
    };
  }

  return next;
}
