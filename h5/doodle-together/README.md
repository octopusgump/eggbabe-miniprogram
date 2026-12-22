# eggbabe 一起画（拾物临摹）H5

本目录是下放自 GumpGame「一起画」的 **eggbabe 风格独立 H5**，面向纯陪伴手绘创作体验，可直接独立部署，也可通过微信小程序 `<web-view>` 嵌入打开。

## 合规与设计边界

- **视觉规范**：严格遵循 `docs/eggbabe-DESIGN.md`（主交互 `#002900`、页底 `#FAFAF8`、卡片 `#FFFFFF`、回忆区 `#FFF6F5 / #80625D`、`PingFang SC` 字重 ≤ 600、标准 `inline-notice` 轻提示）。
- **普通小程序合规**：严格遵循 `docs/蛋宝宝普通小程序_合规与提审清单.md`，已完全移除星星货币、每日任务/上限、随机掉落、稀有度、收集进度与解锁奖励，仅保留「5 秒看轮廓 → 自由临摹 → 原物与画作留念对照」纯创作流程。
- **精选物件题库**：内置 16 件日常与自然小物件（均含彩图与简笔线稿 PNG），不依赖后端接口即可运行。

## 支持参数与桥接

- `?embed=1`：隐藏 H5 顶栏，适合嵌入微信小程序 `<web-view>` 或 iframe。
- `?propId=ginkgo_leaf`：指定首局临摹物件 ID（未传或无效时从 16 件题库中任选）。
- `postMessage`：完成画作时向宿主派发 `{ type: 'eggbabe:doodle-complete', propId, propName }`；点击「收下物品」时向宿主及微信 `<web-view>` 派发 `{ type: 'eggbabe:doodle-accept', propId, propName }`。

## 验证命令

```bash
node h5/doodle-together/tests/doodle-model.test.js
```
