/* ==========================================================================
   eggbabe H5 · 一起画（拾物临摹）运行时
   - 纯前端自由手绘临摹：极简陪伴创作流程
   - 视觉与交互遵循 docs/eggbabe-DESIGN.md
   - 支持独立 H5 与微信小程序 <web-view>（?embed=1 隐藏顶栏）
   ========================================================================== */
(function () {
  'use strict';

  var Model = window.EggbabeDoodleModel;
  if (!Model) {
    console.error('EggbabeDoodleModel missing');
    return;
  }

  var params = new URLSearchParams(window.location.search);
  var isEmbedded = params.get('embed') === '1' || window.parent !== window;
  if (isEmbedded) {
    document.body.classList.add('is-embedded');
  }

  var $ = function (id) { return document.getElementById(id); };
  var inlineNoticeEl = $('inline-notice');
  var inlineNoticeTextEl = $('inline-notice-text');
  var btnBackEl = $('btn-back');
  var btnLookAgainEl = $('btn-look-again');
  var lookPillTextEl = $('look-pill-text');
  var btnRerollPropEl = $('btn-reroll-prop');
  var paperTargetTagEl = $('paper-target-tag');
  var paperStrokeHintEl = $('paper-stroke-hint');
  var peekLayerEl = $('peek-layer');
  var peekBadgeEl = $('peek-badge');
  var peekSketchImgEl = $('peek-sketch-img');
  var peekPropNameEl = $('peek-prop-name');
  var peekProgressFillEl = $('peek-progress-fill');
  var btnSkipPeekEl = $('btn-skip-peek');
  var canvasSlotEl = $('canvas-slot');
  var canvasEl = $('doodle-canvas');
  var ctx = canvasEl.getContext('2d');
  var actionRailEl = $('action-rail');
  var btnUndoEl = $('btn-undo');
  var btnClearEl = $('btn-clear');
  var iconUndoEl = $('icon-undo');
  var iconClearEl = $('icon-clear');
  var footerEl = $('doodle-footer');
  var btnFinishDrawEl = $('btn-finish-draw');
  var brushSizeListEl = $('brush-size-list');
  var brushColorListEl = $('brush-color-list');
  var eraserSizeListEl = $('eraser-size-list');
  var stickerListEl = $('sticker-list');
  var subpanelBrushEl = $('subpanel-brush');
  var subpanelEraserEl = $('subpanel-eraser');
  var subpanelStickerEl = $('subpanel-sticker');
  var activeColorDotEl = $('active-color-dot');

  var resultLayerEl = $('result-layer');
  var resultPropNameEl = $('result-prop-name');
  var resultOriginalImgEl = $('result-original-img');
  var resultSketchImgEl = $('result-sketch-img');
  var resultStoryEl = $('result-story');
  var btnAcceptItemEl = $('btn-accept-item');
  var btnDrawNextEl = $('btn-draw-next');
  var btnResultCloseEl = $('btn-result-close');

  // 画布状态
  var activeTool = 'brush';
  var brushSize = 5;
  var eraserSize = 15;
  var brushColor = Model.BRUSH_COLORS[0].value;
  var selectedSticker = Model.STICKERS[0];

  var currentProp = null;
  var currentPropAccepted = false;
  var lookRemaining = Model.MANUAL_LOOKS;
  var drawingLocked = true;
  var operations = [];
  var clearedSnapshot = null;
  var currentOp = null;
  var gateTracker = Model.createGateTracker();

  var peekTimer = null;
  var peekRaf = null;
  var peekStartAt = 0;
  var noticeTimer = null;
  var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  var logicalW = 300;
  var logicalH = 300;

  /* ---------- eggbabe 标准轻提示层（1800ms） ---------- */
  function showNotice(text, isAlert) {
    clearTimeout(noticeTimer);
    inlineNoticeTextEl.textContent = text;
    inlineNoticeEl.classList.toggle('is-alert', !!isAlert);
    inlineNoticeEl.hidden = false;
    noticeTimer = setTimeout(function () {
      inlineNoticeEl.hidden = true;
    }, 1800);
  }

  /* ---------- 画布缩放与重绘 ---------- */
  function resizeCanvas() {
    var rect = canvasSlotEl.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    logicalW = rect.width;
    logicalH = rect.height;
    canvasEl.width = Math.round(logicalW * dpr);
    canvasEl.height = Math.round(logicalH * dpr);
    redrawAll();
  }

  function redrawAll() {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, logicalW, logicalH);

    var allOps = currentOp ? operations.concat([currentOp]) : operations;
    allOps.forEach(function (op) {
      if (op.type === 'stroke' && op.points.length > 0) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = op.size;
        if (op.tool === 'eraser') {
          ctx.globalCompositeOperation = 'destination-out';
          ctx.strokeStyle = 'rgba(0,0,0,1)';
        } else {
          ctx.globalCompositeOperation = 'source-over';
          ctx.strokeStyle = op.color;
        }
        var pts = op.points;
        ctx.beginPath();
        var x0 = pts[0].x * logicalW;
        var y0 = pts[0].y * logicalH;
        ctx.moveTo(x0, y0);
        if (pts.length === 1) {
          ctx.lineTo(x0 + 0.1, y0 + 0.1);
        } else {
          for (var i = 1; i < pts.length - 1; i++) {
            var cx = pts[i].x * logicalW;
            var cy = pts[i].y * logicalH;
            var nx = ((pts[i].x + pts[i + 1].x) * 0.5) * logicalW;
            var ny = ((pts[i].y + pts[i + 1].y) * 0.5) * logicalH;
            ctx.quadraticCurveTo(cx, cy, nx, ny);
          }
          var last = pts[pts.length - 1];
          ctx.lineTo(last.x * logicalW, last.y * logicalH);
        }
        ctx.stroke();
        ctx.restore();
      } else if (op.type === 'sticker' && op.point) {
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.font = '24px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = op.color || brushColor;
        ctx.fillText(op.symbol, op.point.x * logicalW, op.point.y * logicalH);
        ctx.restore();
      }
    });
    ctx.restore();
    syncActionButtons();
  }

  function syncActionButtons() {
    var hasOps = operations.length > 0;
    var canUndo = hasOps || !!(clearedSnapshot && clearedSnapshot.length);
    btnUndoEl.disabled = !canUndo;
    btnClearEl.disabled = !hasOps;
    iconUndoEl.src = canUndo
      ? './assets/tools/tool_undo.png'
      : './assets/tools/tool_undo_disabled.png';
    iconClearEl.src = hasOps
      ? './assets/tools/tool_clear.png'
      : './assets/tools/tool_clear_disabled.png';

    btnFinishDrawEl.hidden = !hasOps || !peekLayerEl.classList.contains('is-hidden');

    if (!drawingLocked) {
      if (gateTracker.strokes === 0) {
        paperStrokeHintEl.textContent = '凭印象在画纸上落笔';
      } else if (Model.evaluateSketchGate(gateTracker).ok) {
        paperStrokeHintEl.textContent = '画完后点下方「画好了」';
      } else {
        paperStrokeHintEl.textContent = '正在临摹中';
      }
    }
  }

  /* ---------- 5 秒简笔线稿参考 ---------- */
  function lookHintLabel() {
    if (lookRemaining <= 0) return '线稿次数已用完';
    return '再看一眼 · ' + lookRemaining + '/' + Model.MANUAL_LOOKS;
  }

  function startPeek(isManual) {
    if (!currentProp) return;
    if (isManual) {
      if (lookRemaining <= 0) return;
      lookRemaining -= 1;
    }
    clearTimeout(peekTimer);
    cancelAnimationFrame(peekRaf);

    drawingLocked = true;
    canvasSlotEl.style.pointerEvents = 'none';
    actionRailEl.classList.add('is-dimmed');
    footerEl.classList.add('is-dimmed');
    btnFinishDrawEl.hidden = true;

    peekBadgeEl.textContent = isManual
      ? '再看一眼（剩余 ' + lookRemaining + '/' + Model.MANUAL_LOOKS + ' 次）'
      : '先看 5 秒记住轮廓';
    peekLayerEl.classList.remove('is-hidden');
    peekLayerEl.setAttribute('aria-hidden', 'false');
    btnLookAgainEl.classList.toggle('is-empty', lookRemaining <= 0);
    lookPillTextEl.textContent = '正在看线稿';

    peekStartAt = performance.now();
    function tickProgress(now) {
      var elapsed = now - peekStartAt;
      var remainRatio = Math.max(0, 1 - elapsed / Model.LOOK_DURATION_MS);
      peekProgressFillEl.style.transform = 'scaleX(' + remainRatio.toFixed(3) + ')';
      if (elapsed < Model.LOOK_DURATION_MS) {
        peekRaf = requestAnimationFrame(tickProgress);
      }
    }
    peekRaf = requestAnimationFrame(tickProgress);

    peekTimer = setTimeout(function () {
      dismissPeek();
    }, Model.LOOK_DURATION_MS);
  }

  function dismissPeek() {
    clearTimeout(peekTimer);
    cancelAnimationFrame(peekRaf);
    drawingLocked = false;
    canvasSlotEl.style.pointerEvents = 'auto';
    peekLayerEl.classList.add('is-hidden');
    peekLayerEl.setAttribute('aria-hidden', 'true');
    actionRailEl.classList.remove('is-dimmed');
    footerEl.classList.remove('is-dimmed');
    btnLookAgainEl.classList.toggle('is-empty', lookRemaining <= 0);
    lookPillTextEl.textContent = lookHintLabel();
    syncActionButtons();
  }

  function syncAcceptButton() {
    if (!btnAcceptItemEl) return;
    btnAcceptItemEl.disabled = currentPropAccepted;
    btnAcceptItemEl.textContent = currentPropAccepted ? '已收下' : '收下物品';
  }

  /* ---------- 开启新一局 ---------- */
  function startNewSession(forceRandom) {
    resultLayerEl.hidden = true;
    var requestedId = forceRandom ? '' : (params.get('propId') || '');
    currentProp = Model.pickNextProp(currentProp ? currentProp.id : '', requestedId);
    currentPropAccepted = false;
    syncAcceptButton();
    operations = [];
    clearedSnapshot = null;
    currentOp = null;
    gateTracker = Model.createGateTracker();
    lookRemaining = Model.MANUAL_LOOKS;

    if (currentProp) {
      paperTargetTagEl.textContent = currentProp.tag + ' · ' + currentProp.name;
      peekPropNameEl.textContent = currentProp.name;
      peekSketchImgEl.onerror = function () {
        peekSketchImgEl.src = currentProp.img;
      };
      peekSketchImgEl.src = currentProp.lineImg || currentProp.img;
    }

    resizeCanvas();
    redrawAll();
    startPeek(false);
  }

  /* ---------- Pointer 绘画事件 ---------- */
  function getNormPoint(ev) {
    var rect = canvasEl.getBoundingClientRect();
    var x = Math.min(1, Math.max(0, (ev.clientX - rect.left) / Math.max(1, rect.width)));
    var y = Math.min(1, Math.max(0, (ev.clientY - rect.top) / Math.max(1, rect.height)));
    return { x: x, y: y };
  }

  function trackElapsed() {
    var now = Date.now();
    if (gateTracker.lastActiveAt != null) {
      var gap = now - gateTracker.lastActiveAt;
      if (gap > 0 && gap <= Model.IDLE_GAP_MS) {
        gateTracker.activeMs += gap;
      }
    }
    gateTracker.lastActiveAt = now;
  }

  canvasEl.addEventListener('pointerdown', function (ev) {
    if (drawingLocked || !resultLayerEl.hidden) return;
    ev.preventDefault();
    try { canvasEl.setPointerCapture(ev.pointerId); } catch (_) {}
    var pt = getNormPoint(ev);
    clearedSnapshot = null;

    if (activeTool === 'sticker') {
      operations.push({
        type: 'sticker',
        symbol: selectedSticker.symbol,
        color: brushColor,
        point: pt
      });
      gateTracker.strokes += 1;
      gateTracker.cells.add(Model.cellIndex(pt));
      trackElapsed();
      redrawAll();
      return;
    }

    currentOp = {
      type: 'stroke',
      tool: activeTool,
      color: brushColor,
      size: activeTool === 'eraser' ? eraserSize : brushSize,
      points: [pt]
    };
    if (activeTool === 'brush') {
      gateTracker.strokes += 1;
      gateTracker.cells.add(Model.cellIndex(pt));
      trackElapsed();
    }
    redrawAll();
  });

  canvasEl.addEventListener('pointermove', function (ev) {
    if (!currentOp || drawingLocked) return;
    ev.preventDefault();
    var pt = getNormPoint(ev);
    var prev = currentOp.points[currentOp.points.length - 1];
    var dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
    if (dist < 0.0025) return;
    currentOp.points.push(pt);
    if (currentOp.tool === 'brush') {
      gateTracker.cells.add(Model.cellIndex(pt));
      gateTracker.pathLenNorm += dist;
      trackElapsed();
    }
    redrawAll();
  });

  function finishPointer(ev) {
    if (!currentOp) return;
    try { canvasEl.releasePointerCapture(ev.pointerId); } catch (_) {}
    if (currentOp.tool === 'brush') {
      trackElapsed();
    }
    operations.push(currentOp);
    currentOp = null;
    redrawAll();
  }

  canvasEl.addEventListener('pointerup', finishPointer);
  canvasEl.addEventListener('pointercancel', finishPointer);

  /* ---------- 画具面板渲染 ---------- */
  function renderToolbars() {
    activeColorDotEl.style.background = brushColor;

    brushSizeListEl.innerHTML = '';
    Model.BRUSH_SIZES.forEach(function (px) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'size-opt' + (px === brushSize ? ' is-selected' : '');
      var dotPx = Math.max(4, Math.min(14, px));
      btn.innerHTML = '<span class="size-opt__dot" style="width:' + dotPx + 'px;height:' + dotPx + 'px;background:' + brushColor + '"></span><span>' + px + '</span>';
      btn.addEventListener('click', function () {
        brushSize = px;
        renderToolbars();
      });
      brushSizeListEl.appendChild(btn);
    });

    brushColorListEl.innerHTML = '';
    Model.BRUSH_COLORS.forEach(function (c) {
      var sw = document.createElement('button');
      sw.type = 'button';
      sw.className = 'color-swatch' + (c.value === brushColor ? ' is-selected' : '');
      sw.style.background = c.value;
      sw.title = c.name;
      sw.setAttribute('aria-label', c.name);
      sw.addEventListener('click', function () {
        brushColor = c.value;
        activeTool = 'brush';
        syncToolTabs();
        renderToolbars();
      });
      brushColorListEl.appendChild(sw);
    });

    eraserSizeListEl.innerHTML = '';
    Model.ERASER_SIZES.forEach(function (px) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'size-opt' + (px === eraserSize ? ' is-selected' : '');
      var dotPx = Math.max(5, Math.min(14, Math.round(px * 0.55)));
      btn.innerHTML = '<span class="size-opt__dot" style="width:' + dotPx + 'px;height:' + dotPx + 'px;background:#8C8C88"></span><span>' + px + '</span>';
      btn.addEventListener('click', function () {
        eraserSize = px;
        renderToolbars();
      });
      eraserSizeListEl.appendChild(btn);
    });

    stickerListEl.innerHTML = '';
    Model.STICKERS.forEach(function (st) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sticker-opt' + (st.type === selectedSticker.type ? ' is-selected' : '');
      btn.textContent = st.symbol + ' ' + st.name;
      btn.addEventListener('click', function () {
        selectedSticker = st;
        renderToolbars();
      });
      stickerListEl.appendChild(btn);
    });
  }

  function syncToolTabs() {
    document.querySelectorAll('[data-tool]').forEach(function (btn) {
      var selected = btn.dataset.tool === activeTool;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
    subpanelBrushEl.hidden = activeTool !== 'brush';
    subpanelEraserEl.hidden = activeTool !== 'eraser';
    subpanelStickerEl.hidden = activeTool !== 'sticker';
  }

  document.querySelectorAll('[data-tool]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeTool = btn.dataset.tool;
      syncToolTabs();
    });
  });

  /* ---------- 撤销 / 清空（支持撤销清空） ---------- */
  btnUndoEl.addEventListener('click', function () {
    if (drawingLocked) return;
    if (!operations.length && clearedSnapshot && clearedSnapshot.length) {
      operations = clearedSnapshot;
      clearedSnapshot = null;
      gateTracker = Model.rebuildGateFromOperations(operations, gateTracker.activeMs);
      redrawAll();
      showNotice('已恢复清空前的画面');
      return;
    }
    if (!operations.length) return;
    operations.pop();
    gateTracker = Model.rebuildGateFromOperations(operations, gateTracker.activeMs);
    redrawAll();
  });

  btnClearEl.addEventListener('click', function () {
    if (!operations.length || drawingLocked) return;
    clearedSnapshot = operations.slice();
    operations = [];
    gateTracker = Model.rebuildGateFromOperations(operations, gateTracker.activeMs);
    redrawAll();
    showNotice('已清空，可以撤销');
  });

  btnLookAgainEl.addEventListener('click', function () {
    if (drawingLocked) return;
    if (lookRemaining <= 0) {
      showNotice('凭印象继续画就好');
      return;
    }
    startPeek(true);
  });

  btnSkipPeekEl.addEventListener('click', function () {
    dismissPeek();
  });

  btnRerollPropEl.addEventListener('click', function () {
    params.delete('propId');
    startNewSession(true);
  });

  btnBackEl.addEventListener('click', function () {
    if (window.wx && window.wx.miniProgram && typeof window.wx.miniProgram.navigateBack === 'function') {
      window.wx.miniProgram.navigateBack();
      return;
    }
    if (window.history.length > 1) {
      window.history.back();
    } else if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({ type: 'eggbabe:doodle-close' }, '*');
      } catch (_) {}
    }
  });

  /* ---------- 导出画作预览 ---------- */
  function exportSketchDataUrl() {
    var out = document.createElement('canvas');
    out.width = 480;
    out.height = 480;
    var octx = out.getContext('2d');
    octx.fillStyle = '#FFFFFF';
    octx.fillRect(0, 0, 480, 480);
    var scale = Math.min(440 / Math.max(1, canvasEl.width), 440 / Math.max(1, canvasEl.height));
    var dw = canvasEl.width * scale;
    var dh = canvasEl.height * scale;
    octx.drawImage(canvasEl, (480 - dw) / 2, (480 - dh) / 2, dw, dh);
    return out.toDataURL('image/png');
  }

  btnFinishDrawEl.addEventListener('click', function () {
    if (drawingLocked || !currentProp) return;
    var check = Model.evaluateSketchGate(gateTracker);
    if (!check.ok) {
      showNotice(check.hint);
      return;
    }

    var sketchDataUrl = exportSketchDataUrl();
    resultPropNameEl.textContent = currentProp.name;
    resultOriginalImgEl.src = currentProp.img;
    resultSketchImgEl.src = sketchDataUrl;
    resultStoryEl.textContent = currentProp.story;
    syncAcceptButton();
    resultLayerEl.hidden = false;

    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({
          type: 'eggbabe:doodle-complete',
          propId: currentProp.id,
          propName: currentProp.name
        }, '*');
      } catch (_) {}
    }
  });

  btnAcceptItemEl.addEventListener('click', function () {
    if (!currentProp || currentPropAccepted) return;
    currentPropAccepted = true;
    syncAcceptButton();
    showNotice('已收下「' + currentProp.name + '」');

    if (window.wx && window.wx.miniProgram && typeof window.wx.miniProgram.postMessage === 'function') {
      try {
        window.wx.miniProgram.postMessage({
          data: {
            type: 'eggbabe:doodle-accept',
            propId: currentProp.id,
            propName: currentProp.name
          }
        });
      } catch (_) {}
    }
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({
          type: 'eggbabe:doodle-accept',
          propId: currentProp.id,
          propName: currentProp.name
        }, '*');
      } catch (_) {}
    }
  });

  btnDrawNextEl.addEventListener('click', function () {
    params.delete('propId');
    startNewSession(true);
  });

  btnResultCloseEl.addEventListener('click', function () {
    resultLayerEl.hidden = true;
  });

  window.addEventListener('resize', resizeCanvas);

  // 初始化
  renderToolbars();
  syncToolTabs();
  startNewSession(false);
})();
