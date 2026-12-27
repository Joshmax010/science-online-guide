import { defineConfig } from 'vitepress'
import { execSync } from 'node:child_process'

// 首页「内容最后更新」：构建时取仓库最新一次提交的日期（北京时间），
// 每次推送重新构建都会自动刷新，不用再手工改日期。取不到 Git 历史时退回构建当天。
function siteLastUpdated(): string {
  let ts: number
  try {
    ts = Number(execSync('git log -1 --format=%ct', { encoding: 'utf-8' }).trim()) * 1000
    if (!Number.isFinite(ts) || ts <= 0) throw new Error('no git history')
  } catch {
    ts = Date.now()
  }
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(ts))
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  return `${get('year')}-${get('month')}-${get('day')}`
}

export default defineConfig({
  title: '科学上网完全指南',
  description:
    '一份写给零基础小白的开放教程：教你用开源客户端（Clash Verge Rev / v2rayNG / Shadowrocket）搭配机场，5 分钟跑通第一次，常见问题逐个排查。含机场实测推荐与全平台图文教程。',
  lang: 'zh-CN',

  base: '/',

  // SEO：关键词、Open Graph、图标
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'keywords', content: '科学上网,翻墙,梯子,Clash,Clash Verge Rev,v2rayNG,Shadowrocket,小火箭,机场推荐,VPN,代理,订阅' }],
    ['meta', { name: 'author', content: 'Joshmax010' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: '科学上网完全指南' }],
    ['meta', { property: 'og:description', content: '写给零基础小白的开放教程：开源客户端搭配机场，5 分钟跑通第一次。全平台图文教程 + 机场实测推荐。' }],
    ['meta', { property: 'og:url', content: 'https://vpn.joshmax010.com/' }],
    ['meta', { property: 'og:site_name', content: '科学上网完全指南' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: 'https://vpn.joshmax010.com/og-cover-d.jpg' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: '科学上网完全指南' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: 'https://vpn.joshmax010.com/og-cover-i.jpg' }],
    ['meta', { name: 'twitter:title', content: '科学上网完全指南' }],
    ['meta', { name: 'twitter:description', content: '写给零基础小白的开放教程：开源客户端搭配机场，5 分钟跑通第一次。' }],
  ],

  // SEO：自动生成 sitemap.xml
  sitemap: {
    hostname: 'https://vpn.joshmax010.com',
  },

  lastUpdated: true,
  cleanUrls: false,

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/01-why' },
      { text: '常见问题', link: '/08-faq' },
      { text: '安全与免责', link: '/09-safety' },
    ],

    sidebar: [
      {
        text: '指南目录',
        items: [
          { text: '01 为什么需要科学上网', link: '/01-why' },
          { text: '02 基础概念', link: '/02-concepts' },
          { text: '03 客户端选择', link: '/03-clients' },
          { text: '04 机场推荐', link: '/04-airports' },
          { text: '05 电脑端操作（Windows / macOS）', link: '/05-windows' },
          { text: '06 手机配置', link: '/06-mobile' },
          { text: '07 聚合 App 与机场的差异', link: '/07-comparison' },
          { text: '08 常见问题', link: '/08-faq' },
          { text: '09 安全与免责', link: '/09-safety' },
        ],
      },
      {
        text: '机场测评',
        items: [
          { text: '月兔 Tsuki 测评', link: '/review-yuetu-tsuki' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Joshmax010/science-online-guide' },
    ],

    footer: {
      message: '本教程仅用于技术学习与信息获取的科普目的',
      copyright: '风险自担 · 遵守当地法律法规',
    },

    editLink: false,

    // 首页动态日期（构建时生成，见文件顶部 siteLastUpdated）
    siteLastUpdated: siteLastUpdated(),

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    outline: {
      level: [2, 3],
      label: '页面导航',
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到结果',
            resetButtonTitle: '清除查询',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },
  },
})
