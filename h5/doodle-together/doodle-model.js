(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.EggbabeDoodleModel = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function () {
  'use strict';

  var LOOK_DURATION_MS = 5000;
  var MANUAL_LOOKS = 3;
  var GRID_SIZE = 10;
  var MIN_STROKES = 3;
  var MIN_ACTIVE_MS = 2500;
  var MIN_CELLS = 4;
  var IDLE_GAP_MS = 1200;

  var BRUSH_SIZES = Object.freeze([2, 5, 8, 12, 18]);
  var ERASER_SIZES = Object.freeze([6, 10, 15, 22, 30]);

  var BRUSH_COLORS = Object.freeze([
    { token: 'ink', name: '森墨绿', value: '#002900' },
    { token: 'walnut', name: '胡桃棕', value: '#4A382B' },
    { token: 'egg-green', name: '嫩芽绿', value: '#9DB65B' },
    { token: 'egg-yellow', name: '暖蛋黄', value: '#D8C85A' },
    { token: 'egg-pink', name: '桃粉', value: '#E49B8E' },
    { token: 'lake-blue', name: '湖水蓝', value: '#5F8FA8' },
    { token: 'apricot', name: '杏子橙', value: '#D98652' },
    { token: 'berry', name: '莓果红', value: '#B85F6B' },
    { token: 'mist-purple', name: '浅藤紫', value: '#8D7EA8' }
  ]);

  var STICKERS = Object.freeze([
    { type: 'star', name: '小星', symbol: '✦' },
    { type: 'heart', name: '爱心', symbol: '♡' },
    { type: 'leaf', name: '小叶', symbol: '🌿' }
  ]);

  var CURATED_PROPS = Object.freeze([
    {
      id: 'ginkgo_leaf',
      name: '银杏叶',
      tag: '自然拾光',
      img: './assets/props/ginkgo_leaf.png',
      lineImg: './assets/props/line/ginkgo_leaf.png',
      story: '它落下来时正好停在鞋尖。夹在纸页里带回家，边缘慢慢变得像金色的小扇子，每次拿出来看，都觉得轻了一点。'
    },
    {
      id: 'cork_coaster',
      name: '软木杯垫',
      tag: '桌面日常',
      img: './assets/props/cork_coaster.png',
      lineImg: './assets/props/line/cork_coaster.png',
      story: '忙乱的时候，把歪掉的软木杯垫轻轻扶正，桌面一下子就安静下来。后来每次放杯子，都会顺手把它摆正。'
    },
    {
      id: 'k_k04_origami_paper_boat',
      name: '折纸船',
      tag: '手作小物',
      img: './assets/props/k_k04_origami_paper_boat.png',
      lineImg: './assets/props/line/k_k04_origami_paper_boat.png',
      story: '折得有点歪的小纸船，放进水里反而漂得最远。晾干之后摆在窗台边，像一段慢慢摇晃的午后。'
    },
    {
      id: 'boon_koi_paper_pinwheel',
      name: '纸风车',
      tag: '微风记忆',
      img: './assets/props/boon_koi_paper_pinwheel.png',
      lineImg: './assets/props/line/boon_koi_paper_pinwheel.png',
      story: '插在河边的小纸风车，拿着它散步时要走得慢一点——走太快风车会自己转起来，那就不是风吹的了。'
    },
    {
      id: 'short_pencil',
      name: '短铅笔',
      tag: '画桌角落',
      img: './assets/props/short_pencil.png',
      lineImg: './assets/props/line/short_pencil.png',
      story: '越画越短，最后只剩两根手指那么长。舍不得扔，因为每一道木屑里都有一张画，起稿前总爱先拿它比划两下。'
    },
    {
      id: 'old_wooden_button',
      name: '旧木纽扣',
      tag: '温暖旧物',
      img: './assets/props/old_wooden_button.png',
      lineImg: './assets/props/line/old_wooden_button.png',
      story: '原本缝在一条很旧的围巾上。围巾散线后把它留了下来，天气凉的时候握在手心，像有人替你把领口掖好了。'
    },
    {
      id: 'small_wood_rattle',
      name: '小木摇铃',
      tag: '声音记忆',
      img: './assets/props/small_wood_rattle.png',
      lineImg: './assets/props/line/small_wood_rattle.png',
      story: '轻轻晃一下，木头碰撞出很温和的一声脆响。想不出要画什么的时候，摇一摇它，就像替自己开了个头。'
    },
    {
      id: 'dali_cloud_stone',
      name: '大理云石',
      tag: '远行石子',
      img: './assets/props/dali_cloud_stone.png',
      lineImg: './assets/props/line/dali_cloud_stone.png',
      story: '在风很大的路边捡到的小石头，白色纹路像一小片被压住的云。放在窗边，天色变了，那片云也像跟着换了颜色。'
    },
    {
      id: 'k_k01_lotus_leaf_bookmark',
      name: '荷叶书签',
      tag: '自然拾光',
      img: './assets/props/k_k01_lotus_leaf_bookmark.png',
      lineImg: './assets/props/line/k_k01_lotus_leaf_bookmark.png',
      story: '压平风干的小荷叶书签，叶脉还清晰地留着。夹在读到一半的书页里，翻开时像带着一点夏末的凉意。'
    },
    {
      id: 'k_k05_coffee_cup_sleeve',
      name: '咖啡杯套',
      tag: '街角日常',
      img: './assets/props/k_k05_coffee_cup_sleeve.png',
      lineImg: './assets/props/line/k_k05_coffee_cup_sleeve.png',
      story: '温热的纸杯套上印着小小的涂鸦线条，喝完以后顺手压平夹进本子里，记住了那一天安静的下午。'
    },
    {
      id: 'k_k07_dried_paint_palette',
      name: '干颜料盘',
      tag: '画桌角落',
      img: './assets/props/k_k07_dried_paint_palette.png',
      lineImg: './assets/props/line/k_k07_dried_paint_palette.png',
      story: '画到一半停了笔，颜料在盘子里静静干透了。留白的那一半，有时候看起来比画满还要耐看。'
    },
    {
      id: 'k_k08_burnt_candle_stub',
      name: '蜡烛头',
      tag: '安静时刻',
      img: './assets/props/k_k08_burnt_candle_stub.png',
      lineImg: './assets/props/line/k_k08_burnt_candle_stub.png',
      story: '吹灭后留下来的一小截蜡烛，边缘垂着柔和的蜡泪。放在床头小碟里，像把一段安静的夜晚存了起来。'
    },
    {
      id: 'k_r01_yellow_rubber_duck',
      name: '小黄鸭',
      tag: '居家陪伴',
      img: './assets/props/k_r01_yellow_rubber_duck.png',
      lineImg: './assets/props/line/k_r01_yellow_rubber_duck.png',
      story: '圆滚滚的奶油黄小鸭子，轻轻捏一下会发出柔软的噗叽声。摆在水杯旁，看着它就觉得今天不用太着急。'
    },
    {
      id: 'k_r02_bicycle_bell',
      name: '自行车铃',
      tag: '街角日常',
      img: './assets/props/k_r02_bicycle_bell.png',
      lineImg: './assets/props/line/k_r02_bicycle_bell.png',
      story: '车把上拆下来的小铜铃，拇指轻轻一拨就叮铃铃响起来。声音清脆，总让人想起吹着风下坡的傍晚。'
    },
    {
      id: 'rainforest_seed_pod',
      name: '雨林种子荚',
      tag: '自然拾光',
      img: './assets/props/rainforest_seed_pod.png',
      lineImg: './assets/props/line/rainforest_seed_pod.png',
      story: '雨停后落在路边的棕色种子荚，里面藏着一颗轻轻晃动的种子。没有把它打开，只留住了那一点沙沙声。'
    },
    {
      id: 'dried_tea_tag',
      name: '干茶签',
      tag: '桌面日常',
      img: './assets/props/dried_tea_tag.png',
      lineImg: './assets/props/line/dried_tea_tag.png',
      story: '泡完花茶舍不得扔的小纸签，晾干后茶渍晕成了小小的云。夹进书页里，翻到那一页还能想起那杯热茶。'
    }
  ]);

  function getPropById(propId) {
    if (!propId) return null;
    for (var i = 0; i < CURATED_PROPS.length; i++) {
      if (CURATED_PROPS[i].id === propId) return CURATED_PROPS[i];
    }
    return null;
  }

  function pickNextProp(excludeId, requestedId, rng) {
    var exact = getPropById(requestedId);
    if (exact) return exact;
    var pool = CURATED_PROPS.filter(function (item) {
      return item.id !== excludeId;
    });
    var candidates = pool.length ? pool : CURATED_PROPS;
    var r = typeof rng === 'function' ? rng() : Math.random();
    var idx = Math.min(candidates.length - 1, Math.max(0, Math.floor(r * candidates.length)));
    return candidates[idx];
  }

  function createGateTracker() {
    return {
      strokes: 0,
      activeMs: 0,
      cells: new Set(),
      lastActiveAt: null,
      pathLenNorm: 0
    };
  }

  function cellIndex(pt) {
    var col = Math.min(GRID_SIZE - 1, Math.max(0, Math.floor(pt.x * GRID_SIZE)));
    var row = Math.min(GRID_SIZE - 1, Math.max(0, Math.floor(pt.y * GRID_SIZE)));
    return row * GRID_SIZE + col;
  }

  function rebuildGateFromOperations(operations, prevActiveMs) {
    var tracker = createGateTracker();
    tracker.activeMs = prevActiveMs || 0;
    (operations || []).forEach(function (op) {
      if (op.type === 'stroke' && op.tool === 'brush' && op.points && op.points.length > 0) {
        tracker.strokes += 1;
        for (var i = 0; i < op.points.length; i++) {
          tracker.cells.add(cellIndex(op.points[i]));
          if (i > 0) {
            tracker.pathLenNorm += Math.hypot(
              op.points[i].x - op.points[i - 1].x,
              op.points[i].y - op.points[i - 1].y
            );
          }
        }
      } else if (op.type === 'sticker' && op.point) {
        tracker.strokes += 1;
        tracker.cells.add(cellIndex(op.point));
      }
    });
    return tracker;
  }

  function evaluateSketchGate(tracker) {
    var enoughStrokes = tracker.strokes >= MIN_STROKES;
    var enoughCells = tracker.cells.size >= MIN_CELLS;
    var enoughEffort = tracker.activeMs >= MIN_ACTIVE_MS || tracker.pathLenNorm >= 0.55;
    var ok = enoughStrokes && enoughCells && enoughEffort;
    return {
      ok: ok,
      hint: ok ? '' : '再多添几笔，让画面更完整'
    };
  }

  return {
    LOOK_DURATION_MS: LOOK_DURATION_MS,
    MANUAL_LOOKS: MANUAL_LOOKS,
    GRID_SIZE: GRID_SIZE,
    MIN_STROKES: MIN_STROKES,
    MIN_ACTIVE_MS: MIN_ACTIVE_MS,
    MIN_CELLS: MIN_CELLS,
    IDLE_GAP_MS: IDLE_GAP_MS,
    BRUSH_SIZES: BRUSH_SIZES,
    ERASER_SIZES: ERASER_SIZES,
    BRUSH_COLORS: BRUSH_COLORS,
    STICKERS: STICKERS,
    CURATED_PROPS: CURATED_PROPS,
    getPropById: getPropById,
    pickNextProp: pickNextProp,
    createGateTracker: createGateTracker,
    cellIndex: cellIndex,
    rebuildGateFromOperations: rebuildGateFromOperations,
    evaluateSketchGate: evaluateSketchGate
  };
});
