/**
 * ============================================================================
 * 个人资料集中配置文件
 * ============================================================================
 * 你可以直接修改本文件中的任意字段，保存后页面会自动更新。
 * 建议按需替换：昵称、头衔、简介、社交链接、经历与代表项目。
 */

export interface SocialLink {
  name: string;
  url: string;
  icon: 'github' | 'email' | 'x' | 'jike' | 'bilibili' | 'rss';
  label?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Experience {
  period: string;
  role: string;
  organization: string;
  description: string;
  highlights?: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
  featured?: boolean;
  year: string;
}

export interface ProfileConfig {
  siteTitle: string;
  siteDescription: string;
  name: string;
  handle: string;
  role: string;
  location: string;
  status: string;
  email: string;
  terminalPrompt: string;
  bio: string[];
  socials: SocialLink[];
  skills: SkillGroup[];
  experiences: Experience[];
  projects: Project[];
}

export const profile: ProfileConfig = {
  // 网站浏览器标签标题与 SEO 描述
  siteTitle: 'Alex.dev — 独立开发者与技术博客',
  siteDescription: '记录技术探索、开源项目与思考随笔的个人数字空间。',

  // 你的名字 / 昵称（可替换为真实姓名或常用网名）
  name: 'Alex Chen',
  // 英文代号 / GitHub 用户名风格 ID
  handle: 'alex-chen',
  // 一句话头衔
  role: '全栈工程师 / AI 应用探索者 / 开源爱好者',
  // 所在城市
  location: '上海 · China',
  // 首页顶部状态胶囊
  status: 'Open to interesting ideas & collaborations',
  // 联系邮箱（支持首页一键复制）
  email: 'hello@example.com',
  // Hero 区终端风格命令行装饰
  terminalPrompt: '~/whoami --verbose',

  // 个人简介段落（支持多段）
  bio: [
    '你好，我是一名热衷于构建简洁、高效软件产品的开发者。平时关注前端工程化、AI Agent 工作流与全栈产品落地。',
    '这个网站是我的个人数字花园：用来展示我做过的一些小工具与开源项目，同时通过 Markdown 博客沉淀踩坑记录与技术随笔。',
  ],

  // 社交与外部链接（不需要的可以直接删掉对应项）
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/your-username',
      icon: 'github',
      label: '@your-username',
    },
    {
      name: 'Email',
      url: 'mailto:hello@example.com',
      icon: 'email',
      label: 'hello@example.com',
    },
    {
      name: 'X (Twitter)',
      url: 'https://x.com/your-handle',
      icon: 'x',
      label: '@your-handle',
    },
  ],

  // 技术栈分组
  skills: [
    {
      category: '前端 & 交互',
      items: ['TypeScript', 'React', 'Astro', 'Next.js', 'Tailwind CSS'],
    },
    {
      category: '后端 & 工程',
      items: ['Node.js', 'Python', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    },
    {
      category: 'AI & 工具链',
      items: ['LLM Agents', 'RAG', 'Prompt Engineering', 'Cloudflare Workers'],
    },
  ],

  // 教育或工作经历时间线（按时间倒序排列）
  experiences: [
    {
      period: '2024 — 至今',
      role: '高级全栈工程师',
      organization: '某科技公司 / 独立开发',
      description: '负责核心 Web 产品架构设计与 AI 工作流落地，主导前端性能与工程化体系建设。',
      highlights: ['主导重构核心控制台，首屏加载提速 45%', '设计并上线多款自动化效率工具'],
    },
    {
      period: '2022 — 2024',
      role: '前端开发工程师',
      organization: '某互联网研发团队',
      description: '参与中后台系统与数据可视化平台研发，沉淀内部组件库与开发规范。',
    },
    {
      period: '2018 — 2022',
      role: '计算机科学与技术 · 本科',
      organization: '某某大学',
      description: '主修软件工程与网络系统，校内开源社团核心成员。',
    },
  ],

  // 代表项目作品集（featured: true 会优先展示在首页精选区）
  projects: [
    {
      title: 'NovaTerm UI',
      description: '一款面向开发者的暗黑极客风终端主题与命令行效率配置集，开箱即用。',
      tags: ['TypeScript', 'Shell', 'CLI'],
      repoUrl: 'https://github.com/your-username/novaterm',
      demoUrl: 'https://example.com',
      featured: true,
      year: '2026',
    },
    {
      title: 'Markdown Garden',
      description: '基于 Astro 构建的轻量级个人知识库模板，支持双向链接、代码高亮与零配置部署。',
      tags: ['Astro', 'Tailwind CSS', 'Markdown'],
      repoUrl: 'https://github.com/your-username/markdown-garden',
      featured: true,
      year: '2025',
    },
    {
      title: 'Pulse Monitor',
      description: '部署在 Cloudflare Workers 上的个人服务健康检查与 Telegram 告警机器人。',
      tags: ['Cloudflare Workers', 'Edge', 'API'],
      repoUrl: 'https://github.com/your-username/pulse-monitor',
      demoUrl: 'https://example.com',
      featured: true,
      year: '2025',
    },
    {
      title: 'Snippet Box',
      description: '浏览器本地代码片段收藏夹扩展，支持正则搜索与快捷键复制。',
      tags: ['Chrome Extension', 'React'],
      repoUrl: 'https://github.com/your-username/snippet-box',
      featured: false,
      year: '2024',
    },
  ],
};
