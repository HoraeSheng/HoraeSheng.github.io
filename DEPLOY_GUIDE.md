# GitHub Pages 部署与更新指南

本项目采用纯 GitHub 管理方式，不再依赖 Netlify、Netlify Identity、Git Gateway 或 CMS。

## 网站地址

https://horaesheng.github.io/

## 部署结构

- GitHub 仓库：保存网站代码、照片原图和 JSON 内容。
- GitHub Actions：运行图片衍生版本生成、TypeScript 检查和 Vite 构建。
- GitHub Pages：托管构建后的静态网站。

## 首次检查 GitHub Pages 设置

1. 打开仓库 `HoraeSheng/HoraeSheng.github.io`。
2. 进入 **Settings → Pages**。
3. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。
4. 确认默认分支为 `main`。

## 日常更新

### 修改文字或照片描述

1. 在仓库中打开对应的 `content/*.json` 文件。
2. 点击 Edit（铅笔图标）。
3. 修改内容，确保 JSON 使用英文双引号，数组项之间有逗号，最后一项后面没有多余逗号。
4. 点击 **Commit changes**。

### 上传照片

按照 [PHOTO_MANAGEMENT.md](./PHOTO_MANAGEMENT.md) 的说明，把照片上传到对应分类目录，并在对应 JSON 文件的 `images` 数组中添加照片路径和描述。

### 修改网页样式或布局

编辑 `src/` 下对应的 React 组件和样式文件。建议先创建分支并提交 Pull Request；Pull Request 会自动运行构建检查。检查通过后再合并到 `main`。

## 查看部署结果

1. 打开仓库的 **Actions** 标签。
2. 查看最新的 **Deploy to GitHub Pages** 工作流。
3. 确认 Build 和 Deploy 均成功。
4. 等待几分钟后刷新网站；如仍显示旧版本，可使用 Ctrl + F5 强制刷新。

## 本地开发（可选）

需要在本地修改代码时：

```bash
npm install
npm run dev
```

构建检查：

```bash
npm run build
```

## 重要说明

- 直接提交到 `main` 会触发线上部署。
- Pull Request 只运行构建检查，不会提前覆盖线上网站。
- 原始照片保存在 `public/images/portfolio/`，构建时生成的 WebP 文件位于 `public/images/portfolio-optimized/`，后者已加入 `.gitignore`，无需手动上传。
- 目前不提供网页端登录式后台；所有内容均通过 GitHub 仓库管理。
