# 摄影作品上传与管理（纯 GitHub 方案）

本网站不使用 Netlify CMS 或其他独立后台。照片、标题和描述都直接通过 GitHub 仓库维护。作品数量没有写死的代码上限；每个分类的 JSON 中可以持续增加照片条目。

## 1. 照片目录

现有四个分类：

| 分类 | 照片目录 | 内容文件 |
|---|---|---|
| 旷野遐想 Nature | `public/images/portfolio/nature/` | `content/portfolio/nature.json` |
| 建筑光影 Architecture | `public/images/portfolio/architecture/` | `content/portfolio/architecture.json` |
| 城市漫游 City | `public/images/portfolio/city/` | `content/portfolio/city.json` |
| 生活碎片 Life | `public/images/portfolio/life/` | `content/portfolio/life.json` |

## 2. 通过 GitHub 网页上传照片

以 Nature 分类为例：

1. 打开仓库：<https://github.com/HoraeSheng/HoraeSheng.github.io>。
2. 依次进入 `public` → `images` → `portfolio` → `nature`。
3. 点击 **Add file → Upload files**。
4. 选择或拖入照片。建议使用英文文件名，例如 `nature-07.jpg`、`nature-08.jpg`，不要覆盖已有文件。
5. 上传完成后，先不要急着提交；继续按下一节修改 JSON，最后一次性 Commit changes。

其他分类只需进入对应目录。

## 3. 为照片添加标题和描述

打开对应的 JSON 文件，例如 `content/portfolio/nature.json`，找到 `images` 数组，在最后一个照片对象后面添加逗号，再添加新对象：

```json
{
  "src": "/images/portfolio/nature/nature-07.jpg",
  "caption": "在这里填写这张照片的描述"
}
```

注意：

- `src` 路径以 `/images/portfolio/` 开头，不要写 `public`。
- `caption` 是可选字段；不写也能正常显示照片。
- JSON 必须使用英文双引号。
- 除数组最后一个对象外，每个对象后面都需要逗号；最后一个对象后面不能有逗号。
- 每张照片使用唯一文件名，避免覆盖或重复引用。

## 4. 新建一个分类

如果想增加一个新系列，例如 Travel：

1. 在 `public/images/portfolio/` 下上传第一张照片到新目录 `travel/`。
2. 在 `content/portfolio/` 下创建 `travel.json`。
3. 按照下面的结构填写：

```json
{
  "id": "travel",
  "title": "旅途印记",
  "subtitle": "Travel Notes",
  "description": "填写这个系列的介绍。",
  "offset": 0,
  "images": [
    {
      "src": "/images/portfolio/travel/travel-01.jpg",
      "caption": "填写照片描述"
    }
  ]
}
```

保存后，Portfolio 页面会自动读取新的 JSON 文件，不需要修改 `Portfolio.tsx`。新分类会自动出现在作品集网格中。

## 5. 图片质量、加载速度与原图下载

- 原始照片保存在 `public/images/portfolio/`，不会被压缩脚本覆盖；它们仍是可下载的原始文件。
- 每次本地启动和 GitHub Actions 构建时，Sharp 会自动生成两个 WebP 展示版本：目标宽度为 960px 和 1920px，质量参数为 90。
- 作品集封面和分类相册缩略图优先加载 960px WebP。
- 点击照片查看大图时，页面加载 1920px WebP，减少大图等待时间。
- 大图右上角提供“下载原图”入口，下载链接指向 `public/images/portfolio/` 中的原始照片，而不是 WebP 展示副本。
- 生成的文件位于 `public/images/portfolio-optimized/`，已加入 `.gitignore`，不需要手动上传或编辑。
- WebP 是有损展示副本，质量参数 90 只作用于副本；原图文件不变。若原图宽度低于目标宽度，Sharp 不会放大原图。

## 6. 发布

照片和 JSON 修改完成后，点击 **Commit changes** 提交到 `main`。GitHub Actions 会自动构建并发布。到仓库 **Actions** 标签查看结果，确认工作流成功后刷新网站。

## 7. GitHub 平台限制

代码本身不限制照片条目数量，但 GitHub 网页上传和 GitHub Pages 有平台限制：

- GitHub 网页端单个文件上传上限为 25 MiB，一次最多上传 100 个文件。
- GitHub Pages 发布后的网站总大小不能超过 1 GB；源仓库建议控制在 1 GB 以内。
- GitHub Pages 月带宽软限制为 100 GB。

因此，这不是物理意义上的无限存储。照片数量增加时，需要定期关注仓库体积和 Pages 发布产物大小。
