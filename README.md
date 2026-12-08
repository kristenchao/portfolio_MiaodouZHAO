# 折间 · GitHub Pages 部署

1. 解压后，把 `index.html`、`assets/`、其他文件和隐藏文件 `.nojekyll` 一起提交到 GitHub 仓库的 `main` 分支根目录。保持解压后的目录结构。
2. 打开仓库的 **Settings → Pages**，在 **Source** 中选择 **Deploy from a branch**，下方选择 **main / (root)**，点击 **Save**。
3. 部署完成后，从 **Settings → Pages** 打开站点。项目仓库的网址通常形如 `https://你的用户名.github.io/仓库名/`。

站点为纯静态网页。脚本、样式、图片和 4 段 MP4 都随包提供，资源路径支持 GitHub Pages 仓库子目录。无需安装依赖、运行构建命令或配置外部视频服务。

GitHub Pages 文档
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
