---
title: '从零部署静态网站到全球 CDN：三分钟上线指南'
description: '对比 Cloudflare Pages、Vercel 与 GitHub Pages 的接入方式，以及个人域名与 HTTPS 的最佳实践。'
pubDate: 2026-11-25
tags: ['工程化', '部署', 'Cloudflare']
draft: false
---

做出网站只是第一步，让互联网上的任何人都能通过一个链接访问它，才算真正完成。

## 静态托管平台怎么选？

对于纯静态构建的项目（例如 Astro `output: 'static'`），目前主流免费方案有三种：

- **Cloudflare Pages**：免费且不限带宽流量，国内直连访问通常比较稳定，支持绑定 GitHub 仓库自动构建。
- **Vercel**：前端体验极佳，每次提 PR 都会生成独立的 Preview 预览链接。
- **GitHub Pages**：无需注册第三方账号，直接在 GitHub 仓库中通过 GitHub Actions 发布。

## 推荐的上线流程

### 1. 将代码推送到 GitHub

在本地初始化仓库并推送到 GitHub 私有或公开仓库：

```bash
git init
git add .
git commit -m "feat: initial personal site"
git branch -M main
git remote add origin https://github.com/你的用户名/仓库名.git
git push -u origin main
```

### 2. 连接托管平台

以 **Cloudflare Pages** 为例：

1. 登录 Cloudflare Dashboard，进入 **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择你的 GitHub 仓库。
3. 构建设置保持默认或填入：
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. 点击 **Save and Deploy**，等待约 30 秒即可获得一个全球可访问的 HTTPS 链接！

## 小结

一旦完成首次绑定，之后你只需要在本地新增 `.md` 文章或修改 `src/data/profile.ts`，执行 `git push`，网站就会在几十秒内自动完成构建并更新上线。
