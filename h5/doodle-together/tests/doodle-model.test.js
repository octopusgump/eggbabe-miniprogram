const assert = require('assert');
const fs = require('fs');
const path = require('path');
const model = require('../doodle-model');

const baseDir = path.resolve(__dirname, '..');

// 1. 题库数量与文件完整性校验
assert.equal(model.CURATED_PROPS.length, 16, '精选临摹题库应为 16 件');
const seenIds = new Set();
for (const prop of model.CURATED_PROPS) {
  assert.ok(prop.id && !seenIds.has(prop.id), `物件 ID 必须唯一: ${prop.id}`);
  seenIds.add(prop.id);
  assert.ok(prop.name && prop.tag && prop.story, `物件文案字段缺失: ${prop.id}`);

  const imgPath = path.resolve(baseDir, prop.img);
  const lineImgPath = path.resolve(baseDir, prop.lineImg);
  assert.ok(fs.existsSync(imgPath), `缺少彩图资源: ${prop.img}`);
  assert.ok(fs.existsSync(lineImgPath), `缺少线稿资源: ${prop.lineImg}`);
}

// 2. 选品与切题逻辑校验
const exact = model.pickNextProp('', 'ginkgo_leaf');
assert.equal(exact.id, 'ginkgo_leaf');

const next = model.pickNextProp('ginkgo_leaf', '', () => 0);
assert.notEqual(next.id, 'ginkgo_leaf', '换一件时不应重复当前物件');

// 3. 临摹门禁校验
const emptyTracker = model.createGateTracker();
assert.equal(model.evaluateSketchGate(emptyTracker).ok, false);

const ops = [
  { type: 'stroke', tool: 'brush', points: [{ x: 0.1, y: 0.1 }, { x: 0.4, y: 0.2 }] },
  { type: 'stroke', tool: 'brush', points: [{ x: 0.5, y: 0.5 }, { x: 0.8, y: 0.6 }] },
  { type: 'stroke', tool: 'brush', points: [{ x: 0.2, y: 0.7 }, { x: 0.6, y: 0.9 }] }
];
const validTracker = model.rebuildGateFromOperations(ops, 0);
assert.equal(model.evaluateSketchGate(validTracker).ok, true, '3 笔且覆盖多格应通过门禁');

const tinyTap = model.rebuildGateFromOperations([
  { type: 'stroke', tool: 'brush', points: [{ x: 0.5, y: 0.5 }] }
], 0);
assert.equal(model.evaluateSketchGate(tinyTap).ok, false, '单点误触覆盖不足 4 格不应通过');

const oneStrokeOutline = model.rebuildGateFromOperations([
  {
    type: 'stroke',
    tool: 'brush',
    points: [
      { x: 0.42, y: 0.32 },
      { x: 0.55, y: 0.32 },
      { x: 0.55, y: 0.55 },
      { x: 0.42, y: 0.55 },
      { x: 0.42, y: 0.32 }
    ]
  }
], 0);
assert.equal(model.evaluateSketchGate(oneStrokeOutline).ok, true, '一笔画完且覆盖足够格数、0ms 应直接通过');

// 4. 合规禁用词与品牌隔离扫描（HTML / JS / CSS）
const forbiddenTerms = ['GumpGame', 'GumpGump', '星星', '多宝格', '解锁', '掉落', '稀有度', '每日任务', '奖励', '集齐'];
const filesToScan = ['index.html', 'app.js', 'doodle-model.js', 'styles.css'];
for (const file of filesToScan) {
  const content = fs.readFileSync(path.join(baseDir, file), 'utf8');
  for (const term of forbiddenTerms) {
    assert.equal(
      content.includes(term),
      false,
      `${file} 不得包含游戏化或非 eggbabe 词条: ${term}`
    );
  }
}

console.log('eggbabe H5 一起画模型、资源与合规校验全部通过。');
