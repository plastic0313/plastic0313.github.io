# Pengfei Yu · 个人研究主页

纯静态 GitHub Pages 网站，无需构建。可直接打开 `index.html`，或在仓库根目录运行 `python3 -m http.server 8000`，再访问 `http://localhost:8000`。

- `index.html`：个人侧栏、研究亮点、动态、精选论文和技术报告。
- `style.css`、`favicon.svg`：响应式版式和姓名缩写图标。
- `research.js`：研究亮点切换、成果筛选和目录定位；禁用 JavaScript 时仍显示全部内容。
- `figures/`：由对应论文提取的 WebP 配图，包括 ME-Brain-1.0 实机画面。
- `paper/`：公开展示的论文和报告各有一张卡片，文件名须与页面链接一致。带投稿编号的 PDF 默认忽略；仅按文件名放行明确展示的稿件，未展示的投稿版可保留在本地。

新增成果时，在对应分区复制一条条目，更新 ID、标题、描述、配图和 PDF 链接。`data-topics` 可包含多个以空格分隔的主题：`embodied`（具身智能）、`agents`（智能体）、`spatial`（空间感知与重建）、`vision`（视觉模型与推理）、`generation`（图像与视频生成）。筛选同时作用于两区，数量自动更新。

版式参考 Zhuo Li 的学术主页：https://rip4kobe.github.io/zhuoli.github.io/ 。代码与媒体未从参考站点复制。
