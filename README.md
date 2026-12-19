# CNML · 智能体大模型综合排行榜

**智能体模型榜单 · Agent leaderboard**

Windows 在仓库根目录运行 [`tools/start.cmd`](tools/start.cmd)，用 Python 启动 http://127.0.0.1:8000 ，按 Ctrl+C 停止。

从 [`index.html`](index.html) 开始。检查榜单排序、来源与更新时间。视频渲染依赖独立维护。 [协作与版本规范](AGENTS.md)

面向中文社区的极简智能体（Agent）大模型综合指数榜单，纯静态零外部 CDN 依赖，并附带基于 **Remotion** 构建的 `DeepSeek-V4.1-Flash-1214` 宣发动画源码与成片。

- **在线预览（国内直连）**：[魔搭 ModelScope 创空间](https://www.modelscope.cn/studios/KBber0/CNML)（[全屏模式](https://www.modelscope.cn/studios/KBber0/CNML?mode=full)）
- **数据快照**：`2026-12-14`（共收录 **77** 款模型：国产 26 / 开源 29 / 闭源 48）

![CNML 排行榜预览](video/public/captures/cnml-live-2x.png)

## 本期亮点

- **👑 国模第一 · 开源第一**：`DeepSeek-V4.1-Flash-1214`（基于官方 5 项 Agent/数学基准锚定预估指数 **1,218**，位列总榜 **#15**，全球 Top 15 中唯一国产开源模型）
- **前沿最强**：`Claude Fable 5.2 (Max)`（`1,431`）
- **主力性价比**：`GPT-6.1 Terra (Max)`（`1,237`）
- **极致高效**：`Muse Ember 1.1 (Max)`（`1,118`）

## 目录结构

```text
CNML/
├── index.html                        # 榜单主页面
├── assets/
│   ├── styles.css                    # 暗色排版与动效样式
│   ├── app.js                        # 筛选、排序、Top 15 图表与弹窗逻辑
│   ├── cnml-logo.svg                 # CNML 中国印章标志
│   ├── logos-data.js                 # 内联 Base64 图标包（零外部依赖）
│   └── logos/                        # 20 家厂商图标源文件
├── data/
│   ├── cnml-leaderboard.json         # 77 款模型完整结构化数据
│   ├── cnml-leaderboard.csv          # CSV 表格导出
│   └── leaderboard-data.js           # 前端直引数据包
├── scripts/
│   └── fetch_company_logos.py        # 厂商图标抓取与内联打包脚本
└── video/                            # Remotion 宣发动画工程
    ├── Motion.md                     # 分镜、缓动曲线与声画同步规范
    ├── scripts/gen_sfx.py            # 120 BPM 纯音乐 + 同步音效生成脚本
    ├── src/                          # 5 幕 React/Remotion 动画源码
    └── out/
        └── DeepSeek-V4.1-Flash-1214-CNML-Promo.mp4
```

## 本地预览

```bash
python -m http.server 8000
```

浏览器打开 `http://127.0.0.1:8000/` 即可查看完整榜单（支持按 CNML 指数、单任务成本 P50、单任务耗时 P50 排序，以及国产 / 开源 / 闭源筛选与模型 / 厂商双视图切换）。

## 宣发动画复现（Remotion）

```bash
cd video
npm install
python scripts/gen_sfx.py
npm run render
```

> 可通过环境变量 `CHROME_PATH` 指定本地 Chrome/Chromium 路径。

## 声明与许可

- 本项目采用 [Apache License 2.0](LICENSE) 开源。
- 榜单数据为独立第三方技术整理与评测参考；`DeepSeek-V4.1-Flash-1214` 排位基于 2026-12-14 官方公开基准锚定测算，供技术交流与选型参考。
- 页面中展示的各模型厂商名称、图标及商标归原权利人所有，与任何厂商无官方背书关系。
