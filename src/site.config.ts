export const SITE = {
  title: 'Vanyu 的笔记',
  subtitle: '记录技术探索、产品思考与日常随笔',
  description: 'Vanyu 的个人博客，使用 Astro 与 Markdown 构建，托管于 GitHub Pages。',
  author: 'Vanyu',
  authorBio: '热爱折腾工具、构建简单好用的产品，用文字和代码记录长期思考。',
  location: 'Hong Kong / Remote',
  locale: 'zh-CN',
  siteUrl: 'https://vanyu-hk.github.io',
  githubUrl: 'https://github.com/vanyu-hk',
  email: 'hello@example.com',
  nav: [
    { label: '首页', href: '/' },
    { label: '专栏', href: '/columns/' },
    { label: '文章', href: '/posts/' },
    { label: '标签', href: '/tags/' },
    { label: '关于', href: '/about/' },
  ],
} as const;
