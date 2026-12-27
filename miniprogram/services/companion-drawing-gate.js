const GRID_SIZE = 10;
const MIN_STROKES = 3;
const MIN_ACTIVE_MS = 3000;
const MIN_CELLS = 4;
const MIN_PATH_LEN_NORM = 0.65;
const IDLE_GAP_MS = 1200;
const EGG_RX = 0.4;
const EGG_RY = 0.46;
const PAPER_INSET_X = 0;
const PAPER_INSET_Y = 0;

const INCOMPLETE_HINT = '再画满 3 秒，让我看得清楚一点～';

function cellIndex(normalizedPoint, options) {
  if (!normalizedPoint) return -1;
  const x = Number(normalizedPoint.x);
  const y = Number(normalizedPoint.y);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return -1;
  const usePaper = options && options.paper;
  if (usePaper) {
    const left = PAPER_INSET_X;
    const top = PAPER_INSET_Y;
    const right = 1 - PAPER_INSET_X;
    const bottom = 1 - PAPER_INSET_Y;
    if (x < left || x > right || y < top || y > bottom) return -1;
    const nx = (x - left) / (right - left);
    const ny = (y - top) / (bottom - top);
    const col = Math.min(GRID_SIZE - 1, Math.max(0, Math.floor(nx * GRID_SIZE)));
    const row = Math.min(GRID_SIZE - 1, Math.max(0, Math.floor(ny * GRID_SIZE)));
    return row * GRID_SIZE + col;
  }
  const dx = (x - 0.5) / EGG_RX;
  const dy = (y - 0.5) / EGG_RY;
  if ((dx * dx) + (dy * dy) > 1) return -1;
  const col = Math.min(GRID_SIZE - 1, Math.max(0, Math.floor(x * GRID_SIZE)));
  const row = Math.min(GRID_SIZE - 1, Math.max(0, Math.floor(y * GRID_SIZE)));
  return row * GRID_SIZE + col;
}

function createTracker() {
  return {
    strokeSerial: 0,
    activeStrokeIds: new Set(),
    activeMs: 0,
    cells: new Set(),
    lastActiveAt: null,
    lastPoint: null,
    pathLenNorm: 0,
    trackingStroke: false
  };
}

function beginStroke(tracker, tool) {
  if (!tracker || tool === 'sticker') return null;
  tracker.strokeSerial += 1;
  tracker.lastPoint = null;
  const strokeId = tracker.strokeSerial;
  if (tool === 'brush') {
    tracker.activeStrokeIds.add(strokeId);
    tracker.trackingStroke = true;
  } else {
    tracker.trackingStroke = tool === 'eraser';
  }
  return strokeId;
}

function trackPoint(tracker, tool, point, options) {
  if (!tracker || !tracker.trackingStroke || !point) return;
  if (tool === 'brush') {
    const index = cellIndex(point, options);
    if (index >= 0) tracker.cells.add(index);
    const x = Number(point.x);
    const y = Number(point.y);
    if (Number.isFinite(x) && Number.isFinite(y)) {
      if (tracker.lastPoint) {
        const dist = Math.hypot(x - tracker.lastPoint.x, y - tracker.lastPoint.y);
        if (Number.isFinite(dist) && dist > 0) tracker.pathLenNorm += dist;
      }
      tracker.lastPoint = { x, y };
    }
  }
}

function trackActiveElapsed(tracker, timestamp) {
  if (!tracker || !Number.isFinite(timestamp)) return;
  if (tracker.lastActiveAt != null) {
    const gap = timestamp - tracker.lastActiveAt;
    if (gap > 0 && gap <= IDLE_GAP_MS) tracker.activeMs += gap;
  }
  tracker.lastActiveAt = timestamp;
}

function endStroke(tracker, strokeId, tool, cancelled) {
  if (!tracker) return;
  tracker.trackingStroke = false;
  tracker.lastPoint = null;
  if (tool === 'brush' && cancelled && strokeId) tracker.activeStrokeIds.delete(strokeId);
}

function undoStroke(tracker, operation) {
  if (!tracker || !operation || operation.type !== 'stroke' || operation.tool !== 'brush') return;
  if (operation.gateStrokeId) tracker.activeStrokeIds.delete(operation.gateStrokeId);
}

function snapshot(tracker) {
  return {
    strokes: tracker ? tracker.activeStrokeIds.size : 0,
    activeMs: tracker ? tracker.activeMs : 0,
    cells: tracker ? tracker.cells.size : 0,
    pathLenNorm: tracker ? tracker.pathLenNorm : 0
  };
}

function rebuildFromOperations(operations, options) {
  const tracker = createTracker();
  (operations || []).forEach(operation => {
    if (!operation || operation.type !== 'stroke' || operation.tool !== 'brush') return;
    const strokeId = beginStroke(tracker, 'brush');
    (operation.points || []).forEach(point => trackPoint(tracker, 'brush', point, options));
    tracker.activeMs += Math.max(0, ((operation.points || []).length - 1) * 1500);
    endStroke(tracker, strokeId, 'brush', false);
    operation.gateStrokeId = strokeId;
  });
  return tracker;
}

function evaluate(tracker) {
  const metrics = snapshot(tracker);
  const enoughStrokes = metrics.strokes >= MIN_STROKES;
  const enoughCells = metrics.cells >= MIN_CELLS;
  const enoughEffort = metrics.activeMs >= MIN_ACTIVE_MS || metrics.pathLenNorm >= MIN_PATH_LEN_NORM;
  const ok = enoughStrokes && enoughCells && enoughEffort;
  return Object.assign({ ok, hint: ok ? '' : INCOMPLETE_HINT }, metrics);
}

module.exports = {
  GRID_SIZE,
  MIN_STROKES,
  MIN_ACTIVE_MS,
  MIN_CELLS,
  MIN_PATH_LEN_NORM,
  INCOMPLETE_HINT,
  cellIndex,
  createTracker,
  beginStroke,
  trackPoint,
  trackActiveElapsed,
  endStroke,
  undoStroke,
  snapshot,
  evaluate,
  rebuildFromOperations
};
