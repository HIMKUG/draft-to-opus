# Draft-to-Opus 宣传片

复刻 Nage 技术演示片的质感与节奏：深青暗场 + 纸张暖光，章节平面推移转场，逐行证据打字，风险矩阵扫描点亮。

## 结构

48 秒 / 30fps / 1920×1080，七章：

| # | 章节 | 帧 | 要点 |
| :-: | :--- | :-- | :--- |
| 1 | 开场 | 0–210 | 悬浮草稿纸底图 · 主标题 · 四步能力条 |
| 2 | 三阶扫描 | 210–480 | 三阶段卡 · 只读扫描面板 · file:line 证据 |
| 3 | 健康评分 | 480–720 | 74 分环 · 四 KPI · 分级落点 · 六维条 |
| 4 | 编辑报告 | 720–960 | 真实版式重绘的报告卡 |
| 5 | 风险路由 | 960–1170 | 3×3 矩阵点亮 · 双模型分工 |
| 6 | 分层执行 | 1170–1360 | 六步回滚链 · 终端实录 |
| 7 | 收尾 | 1360–1440 | 品牌收束 + 仓库地址 |

## 使用

```powershell
cd D:\code\draft-to-opus\promo-film
npm install
npm run studio     # 时间线预览
npm run render     # 输出 out/draft-to-opus.mp4
```

先把 AI 底图放进 `public/plates/`，再执行 `node scripts/plates.cjs` 刷新 `src/plates.json`，工程会自动启用；缺图时使用程序化底图，不报错。

## 素材位

| 文件 | 用途 | 必需 |
| :--- | :--- | :-: |
| `public/plates/plate-01-title-papers.jpg` | 开场悬浮纸张底图 | 否（有程序化兜底） |
| `public/plates/plate-02-report-spread.jpg` | 报告章节纸张托底 | 否 |
| `public/plates/plate-03-glass-checkpoint.jpg` | 分层执行章节背景 | 否 |
| `public/score.wav` | 背景音乐，放进即接入 | 否 |

`scripts/plates.cjs` 会按上表文件名优先匹配，也接受 `hero.jpg` / `report.jpg` / `seal.jpg` 别名。

## 换内容

所有文案与数值集中在 [src/data.ts](src/data.ts)，章节时间轴在 [src/Film.tsx](src/Film.tsx) 的 `chapters` 数组。
