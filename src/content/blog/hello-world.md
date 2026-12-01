---
title: 'Hello World：为什么我重新搭建了这个个人网站'
description: '记录我用 Astro + Tailwind CSS 打造科技暗黑风个人主页与 Markdown 博客的设计思路与折腾过程。'
pubDate: 2026-11-30
tags: ['随笔', 'Astro', '建站']
draft: false
---

欢迎来到我的个人数字空间！

一直想拥有一个属于自己的网站：既能像名片一样清晰地展示**个人简介、履历和做过的项目**，又能像花园一样安安静静地**写文章、沉淀技术笔记**。

## 为什么选择静态博客架构？

相比依赖数据库和后端服务的传统博客，**本地 Markdown + 静态站点生成（SSG）** 有几个明显优势：

1. **零运维成本**：构建产物全是纯静态 HTML/CSS/JS，可以直接免费托管在 Cloudflare Pages、Vercel 或 GitHub Pages。
2. **极致的加载速度**：没有复杂的运行时开销，全球 CDN 节点就近分发。
3. **写作体验纯粹**：所有文章都是本地 `.md` 文件，用任何编辑器写完，`git push` 即可自动上线。

> “The best personal website is one that you actually enjoy maintaining.”

## 代码高亮与排版演示

下面是一个简单的 TypeScript 示例，展示本站内置的 `tokyo-night` 暗黑代码高亮主题：

```ts
interface SiteConfig {
  theme: 'dark-tech';
  framework: 'Astro';
  deployed: boolean;
}

export function launchSite(config: SiteConfig): string {
  return `🚀 Site launched with ${config.framework} (${config.theme})`;
}
```

## 接下来你会在这里看到什么？

| 栏目 | 内容方向 | 更新频率 |
| :--- | :--- | :--- |
| **工程实践** | 前端架构、AI Agent、效率工具开发 | 不定期 |
| **项目复盘** | 独立小产品的想法来源与实现细节 | 随项目 |
| **思考随笔** | 阅读笔记与日常技术观察 | 随缘 |

如果你有任何想法，欢迎在首页复制我的邮箱联系我！
