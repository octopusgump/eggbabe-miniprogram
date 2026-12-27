const assert = require('assert');
const gate = require('../companion-drawing-gate');

const tracker = gate.createTracker();
let now = 0;
for (let index = 0; index < 3; index += 1) {
  const strokeId = gate.beginStroke(tracker, 'brush');
  for (let step = 0; step < 3; step += 1) {
    gate.trackActiveElapsed(tracker, now);
    gate.trackPoint(tracker, 'brush', {
      x: 0.35 + index * 0.08 + step * 0.03,
      y: 0.35 + index * 0.06 + step * 0.02
    });
    now += 600;
  }
  gate.trackActiveElapsed(tracker, now);
  gate.endStroke(tracker, strokeId, 'brush', false);
}

let result = gate.evaluate(tracker);
assert.equal(result.ok, true, '三笔、四格、无时长限制应通过');

const zeroDuration = gate.createTracker();
[
  { x: 0.30, y: 0.30 },
  { x: 0.42, y: 0.30 },
  { x: 0.30, y: 0.42 }
].forEach((point, index) => {
  const strokeId = gate.beginStroke(zeroDuration, 'brush');
  gate.trackPoint(zeroDuration, 'brush', point, { paper: true });
  if (index === 2) gate.trackPoint(zeroDuration, 'brush', { x: 0.42, y: 0.42 }, { paper: true });
  gate.endStroke(zeroDuration, strokeId, 'brush', false);
});
assert.equal(zeroDuration.activeMs, 0);
assert.equal(gate.evaluate(zeroDuration).ok, true, '达到笔数与格数时，0ms 应直接通过');

const oneStrokeOutline = gate.createTracker();
const outlineId = gate.beginStroke(oneStrokeOutline, 'brush');
[
  { x: 0.42, y: 0.32 },
  { x: 0.55, y: 0.32 },
  { x: 0.55, y: 0.55 },
  { x: 0.42, y: 0.55 },
  { x: 0.42, y: 0.32 }
].forEach(point => gate.trackPoint(oneStrokeOutline, 'brush', point, { paper: true }));
gate.endStroke(oneStrokeOutline, outlineId, 'brush', false);
assert.equal(gate.evaluate(oneStrokeOutline).ok, true, '一笔画完且覆盖足够格数时应直接通过');

const pathFallback = gate.createTracker();
const paths = [
  [{ x: 0.2, y: 0.2 }, { x: 0.6, y: 0.2 }],
  [{ x: 0.2, y: 0.5 }, { x: 0.6, y: 0.5 }],
  [{ x: 0.2, y: 0.8 }, { x: 0.6, y: 0.8 }]
];
paths.forEach(points => {
  const id = gate.beginStroke(pathFallback, 'brush');
  points.forEach(point => gate.trackPoint(pathFallback, 'brush', point, { paper: true }));
  gate.endStroke(pathFallback, id, 'brush', false);
});
assert.equal(gate.evaluate(pathFallback).ok, true, '三笔跨多格且累计路径长度达标应通过');

const weak = gate.createTracker();
const weakId = gate.beginStroke(weak, 'brush');
gate.trackPoint(weak, 'brush', { x: 0.5, y: 0.5 }, 0);
gate.endStroke(weak, weakId, 'brush', false);
result = gate.evaluate(weak);
assert.equal(result.ok, false);
assert.equal(result.hint, gate.INCOMPLETE_HINT);

const rebuilt = gate.rebuildFromOperations([
  { type: 'stroke', tool: 'brush', points: [{ x: 0.2, y: 0.5 }, { x: 0.8, y: 0.5 }] },
  { type: 'stroke', tool: 'eraser', points: [{ x: 0.5, y: 0.5 }] }
]);
assert.equal(rebuilt.activeStrokeIds.size, 1);

const stickerTracker = gate.createTracker();
assert.equal(gate.beginStroke(stickerTracker, 'sticker'), null);
assert.equal(stickerTracker.activeStrokeIds.size, 0);

const eraserOnly = gate.createTracker();
const eraserId = gate.beginStroke(eraserOnly, 'eraser');
gate.trackPoint(eraserOnly, 'eraser', { x: 0.5, y: 0.5 });
gate.endStroke(eraserOnly, eraserId, 'eraser', false);
assert.equal(gate.evaluate(eraserOnly).ok, false);

const afterUndo = gate.rebuildFromOperations([
  { type: 'stroke', tool: 'brush', points: [{ x: 0.2, y: 0.5 }, { x: 0.8, y: 0.5 }] }
]);
assert.equal(gate.evaluate(afterUndo).ok, false, '单笔撤销后重建不应达标');

console.log('一起画 v2 完成门槛单测通过。');
