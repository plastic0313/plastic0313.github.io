# Pengfei Yu · 个人研究主页

纯静态 GitHub Pages 网站，无需构建。可直接打开 `index.html`，或在仓库根目录运行 `python3 -m http.server 8000`，再访问 `http://localhost:8000`。

- `index.html`：个人侧栏、研究亮点、动态和精选论文。
- `style.css`、`favicon.svg`：响应式版式和姓名缩写图标。
- `research.js`：研究亮点切换、论文筛选和目录定位；禁用 JavaScript 时仍显示全部内容。
- `figures/`：由对应论文提取的 WebP 配图，包括 ME-Brain-1.0 实机画面。
- `paper/`：论文 PDF；部署时须和页面一并发布，并保持文件名与链接一致。

新增论文时，复制一条论文条目，更新 ID、标题、描述、配图、PDF 链接和 `data-topics`；筛选数量自动更新。

版式参考 Zhuo Li 的学术主页：https://rip4kobe.github.io/zhuoli.github.io/ 。代码与媒体未从参考站点复制。
