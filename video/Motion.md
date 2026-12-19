# DeepSeek-V4.1-Flash-1214 · 国模第一 — MOTION.md

Version: `2.0.0`
Composition: `DeepSeekV41Promo` (`1920x1080`, `30fps`, `630 frames` / `21.0s`)
Skills Applied: **Video ShotCraft** (`aesthetic-rules` / `slam-entrance-moves` / `spotlight-hero-card` / `steep-tilt-glide` / `chart-live-moves`) · **OpenMotion** (`Motion.md` Brand Kit + Reference Breakdown) · **Emil Kowalski** (`emil-design-eng` Easing & Springs)

---

## 1. Brand Kit & Design Tokens

- **Primary Product**: `DeepSeek-V4.1-Flash-1214` (2026-12-14 发布 · MIT 开源 · 1M 上下文 · `\$0.15 / \$0.60` 价格不变)
- **Hero Positioning**: **「国模第一」**（CNML 国产智能体模型第 1）· **「开源第一」** · **「空降全球 Top 15 (#15, 1,218 分)」**
- **Publisher Brand**: `CNML 中文榜 · 智能体大模型综合排行榜`（中国印章标志 `cnml-logo.svg`）
- **Palette**:
  - Background Obsidian: `#131210` / `#1C1B18`
  - CNML Vermilion Red: `#D93D30`
  - Championship Gold: `#E6B85C` / `#FFD67A`
  - DeepSeek Cobalt → Cyan: `#4D6BFE` → `#67D4FF`
  - Positive Delta Emerald: `#68DF9B`
- **Typography**:
  - Display Serif: `Georgia, "Times New Roman", "Noto Serif SC", "Songti SC", serif`
  - UI Sans (tabular numbers): `-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Segoe UI", Roboto, sans-serif`

---

## 2. Emil Kowalski Motion Tokens

- `--ease-out`: `cubic-bezier(0.23, 1, 0.32, 1)`（所有 UI 入场、标题浮现、卡片定位；禁止 `ease-in` 与 `scale(0)` 起跳）
- `--ease-in-out`: `cubic-bezier(0.77, 0, 0.175, 1)`（镜头滑移、指数攀升轨迹、场景转场）
- `--spring-crisp`: `{ damping: 26, stiffness: 240, mass: 0.9 }`（近临界阻尼，无卡通式过度回弹）
- `--spring-impact`: `{ damping: 16, stiffness: 190, mass: 0.9 }`（仅用于主徽章单次砸落回弹）

---

## 3. 分镜时间线与声画同步表（630f / 30fps · 120 BPM 纯音乐铺底 + 同步音效）

全片配有 120 BPM D 小调/F 大调现代科技发布会风格纯音乐背景音轨（`Dm9 → Bbmaj7 → Fmaj7 → C6/9` 温暖合成器 Pad + 八分音符低音脉冲 + 轻柔铃音琶音 + 轻打击乐推进），并在第 `f24`、`f203` 主击打点对背景音做自动轻度闪避（Ducking）以确保音效清晰利落。

| Scene | Local (Global) | ShotCraft Recipe | Core Visual & Copy | Exact SFX Cues (Global Frame) | Hold / Rest (R1/R3) |
| --- | --- | --- | --- | --- | --- |
| **1. SceneIntro** | `120f` (`0..119`) | `brand-ink-open` + `slam-entrance-moves (score-slam)` | DeepSeek 徽标稳健入场 → 重磅红金主章 **「👑 国模第一」** 悬停蓄力后砸落并触发冲击环/碎片/轻微震屏 → `DeepSeek-V4.1-Flash-1214` 与 **#15 / 国模第一 / 开源第一** 字标锁定 | **f24**: Sub-bass thump + crisp metallic crown shimmer | `f54..119` (`2.17s` 真静止 hold) |
| **Trans 1** | `12f` (`108..119`) | `fade` (`--ease-in-out`) | 平滑叠化进入排行榜攀升 | **f108**: Subtle air whoosh | — |
| **2. SceneRankClimb** | `150f` (`108..257`) | `chart-live-moves` + milestone overtake | `从 #42 跃居 #15`（1,097 → 1,218）；过 **#20 MiniMax-M4（原国模第一）** 时点亮红金加冕条：**「新晋 CNML 国模第一 · 反超 MiniMax-M4 (+31 分)」** | **f145 / f162 / f178**: UI ticks; **f203**: Crown lock chime (`#15 国模第一`) | `f213..257` (`1.47s` hold) |
| **Trans 2** | `12f` (`246..257`) | `slide(from-right)` (`--ease-in-out`) | 推镜切入真实网页实景 | **f246**: Crisp slide whoosh | — |
| **3. SceneTop15Chart** | `155f` (`246..400`) | Act A: `steep-tilt-glide` (`cnml-live-2x.png`) → Act B: Top 15 bar chart | **Act A (0–68f)**: 2x 真实 CNML 网页 (`2880x1800`) 2.5D 透视推进，高亮首页「👑 国模第一」卡片；**Act B (68–155f)**: 全球 Top 15 柱图拔地而起，#15 标注 **「👑 国模第一 · #15」** | **f262**: Tilt glide swell; **f324**: Bar-wave rise; **f346**: Spotlight lock ping | `f360..400` (`1.33s` hold) |
| **Trans 3** | `12f` (`389..400`) | `fade` (`--ease-in-out`) | 切入权威基准对比 | **f389**: Soft transition whoosh | — |
| **4. SceneBenchmarks** | `130f` (`389..518`) | `emil-design-eng` staggered bars | 5 项基准同步对比 `前代 1017`、`原国模第一 MiniMax-M4`（金色刻度标）与 `新版 1214`，实证 **5/5 全胜登顶** | **f402 / 409 / 416 / 423 / 430**: 5 枚错峰清脆 UI tick | `f481..518` (`1.23s` hold) |
| **Trans 4** | `12f` (`507..518`) | `fade` (`--ease-in-out`) | 切入发布会高光定版 | **f507**: Soft swell into finale | — |
| **5. SceneOutro** | `123f` (`507..629`) | `outro-group-photo-launch` + R1 wordmark hold | **「国模第一 · 开源第一 · 空降全球 Top 15」** 三卡定格（CNML 排位 / `$0.15/$0.60` / MIT 1M）+ CNML 红印章签退 | **f520**: Warm major-9th editorial resolve chord (`..625f` smooth fade) | `f560..629` (`2.30s` hold) |
