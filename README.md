# 个人介绍与博客网站（Astro + Tailwind CSS）

一个**科技暗黑风**的个人主页、作品集与 Markdown 博客网站，静态构建（SSG），可免费部署至 **Cloudflare Pages**、**Vercel** 或 **GitHub Pages**。

---

## 一、如何修改个人资料

所有个人信息、社交链接、技术栈、经历时间线与项目作品集都集中在同一个文件中：

- 打开 [`src/data/profile.ts`](src/data/profile.ts)
- 按注释提示替换里面的 `name`、`handle`、`role`、`bio`、`email`、`socials`、`experiences`、`projects` 等字段即可。

---

## 二、如何新增博客文章

1. 在 `src/content/blog/` 目录下新建一个 `.md` 文件（例如 `my-first-post.md`）。
2. 在文件顶部添加 Frontmatter 元数据：

```markdown
---
title: '你的文章标题'
description: '一句话摘要，会显示在文章列表和 SEO 描述中'
pubDate: 2026-11-30
tags: ['随笔', '技术']
draft: false
---

这里开始写正文内容……
```

> 提示：如果文章还在草稿阶段，把 `draft: true` 设为 true 就不会在网站上公开显示。

---

## 三、本地开发与预览

```bash
# 安装依赖
npm install

# 启动本地开发服务器（默认 http://localhost:4321）
npm run dev

# 类型检查与生产构建
npm run check
npm run build
```

---

## 四、免费发布到网上（三选一）

### 方案 A：Cloudflare Pages（推荐，免费不限流量、国内访问较稳）

1. 将本项目推送到你的 GitHub 仓库（公开或私有均可）。
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)，进入 **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**。
3. 授权并选择你的仓库，填写构建配置：
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. 点击 **Save and Deploy**，约 30 秒后即可获得免费公网链接（`*.pages.dev`），也可在后台绑定自己的域名。

### 方案 B：Vercel

1. 登录 [Vercel](https://vercel.com/)，点击 **Add New Project** 并导入你的 GitHub 仓库。
2. Vercel 会自动识别 Astro 框架，直接点击 **Deploy** 即可上线。

### 方案 C：GitHub Pages（已内置自动工作流）

本项目已自带 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：

1. 将代码推送到 GitHub 仓库的 `main` 分支。
2. 打开仓库的 **Settings** -> **Pages** -> **Source**，选择 **GitHub Actions**。
3. 如果不是绑定根域名（即访问地址是 `https://用户名.github.io/仓库名`），请记得在 `astro.config.mjs` 中补充 `site` 和 `base: '/仓库名'`。
