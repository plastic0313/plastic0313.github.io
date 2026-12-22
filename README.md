# Pengfei Yu · 个人研究主页

纯静态 GitHub Pages 网站，无需构建。可直接打开 `index.html`，或在仓库根目录运行 `python3 -m http.server 8000`，再访问 `http://localhost:8000`。

- `index.html`：个人侧栏、研究亮点、动态、精选论文和技术报告。
- `style.css`、`favicon.svg`：响应式版式和姓名缩写图标。
- `research.js`：研究亮点切换、成果筛选和目录定位；禁用 JavaScript 时仍显示全部内容。
- `figures/`：由对应论文提取的 WebP 配图，包括 ME-Brain-1.0 实机画面。
- `paper/`：已公开的论文和报告 PDF；部署时须保持文件名与页面链接一致。带投稿编号前缀的本地审稿副本由 `.gitignore` 排除，不应加入公开页面。

新增成果时，在精选论文或技术报告对应分区复制一条条目，更新 ID、标题、描述、配图、PDF 链接和 `data-topics`；主题筛选同时作用于两区，数量自动更新。

版式参考 Zhuo Li 的学术主页：https://rip4kobe.github.io/zhuoli.github.io/ 。代码与媒体未从参考站点复制。
