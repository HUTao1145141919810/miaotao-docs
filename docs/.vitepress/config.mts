import { defineConfig } from 'vitepress'

// 关于、协议、隐私三页共用一组侧边栏。三者落在不同的顶层路径上，
// 只能分别挂一遍，指向同一份定义，改一处就够。
const infoSidebar = [
  {
    text: '关于本站',
    collapsed: false,
    items: [
      { text: '关于喵子', link: '/about' },
      { text: '用户协议', link: '/terms' },
      { text: '隐私政策', link: '/privacy' }
    ]
  }
]

export default defineConfig({
  lang: 'zh-CN',
  title: '喵子_Official',
  description:
    '喵子是一款集群管群娱乐、AI 对话角色扮演、米哈游与音游便捷查询于一体的智能化 QQ Bot，基于 TRSS-Yunzai 框架。本站是非官方使用文档，与框架及游戏厂商均无隶属关系。',

  cleanUrls: true,
  srcExclude: ['drafts/**', 'README.md'],

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon-32.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#3b82f6' }],
    ['meta', { name: 'referrer', content: 'strict-origin-when-cross-origin' }]
  ],

  themeConfig: {
    logo: '/logo.jpg',
    siteTitle: '喵子_Official',

    nav: [
      { text: '首页', link: '/' },
      { text: '使用指南', link: '/guide/', activeMatch: '^/guide/' },
      { text: '更新日志', link: '/changelog/', activeMatch: '^/changelog' },
      { text: '关于', link: '/about', activeMatch: '^/(about|terms|privacy)' },
      { text: 'Q&A 环节', link: '/faq/', activeMatch: '^/faq/' },
      { text: '特别鸣谢', link: '/thanks', activeMatch: '^/thanks' }
    ],

    sidebar: {
      '/about': infoSidebar,
      '/terms': infoSidebar,
      '/privacy': infoSidebar,
      '/changelog/': [
        {
          text: '更新日志',
          collapsed: true,
          items: [
            { text: '总览', link: '/changelog/' },
            { text: '未来更新计划', link: '/changelog/plan' },
            { text: '机器人更新日志', link: '/changelog/bot' },
            { text: '文档站更新日志', link: '/changelog/site' }
          ]
        }
      ],
      '/guide/': [
        {
          text: '在一切开始之前',
          collapsed: false,
          items: [
            { text: '简单介绍', link: '/guide/' },
            { text: '立即试用', link: '/guide/#立即试用' }
          ]
        },
        {
          text: '群娱乐功能',
          collapsed: true,
          items: [
            { text: '功能一览', link: '/guide/fun/' },
            { text: '每日一乐', link: '/guide/fun/daily' },
            { text: '群内小游戏', link: '/guide/fun/minigame' },
            { text: '图片生成', link: '/guide/fun/image' },
            { text: '点歌', link: '/guide/fun/music' },
            { text: '小功能', link: '/guide/fun/little' }
          ]
        },
        {
          text: '大型文游',
          collapsed: true,
          items: [
            { text: '功能一览', link: '/guide/largegame/' },
            { text: '猫娘调教', link: '/guide/largegame/catgirl' },
            { text: '模拟人生', link: '/guide/largegame/sims' },
            { text: '面包商店', link: '/guide/largegame/bread' }
          ]
        },
        {
          text: 'AI 对话',
          collapsed: true,
          items: [
            { text: '功能一览', link: '/guide/ai/' },
            { text: '常见问题', link: '/guide/ai/faq' }
          ]
        },
        {
          text: '米哈游相关功能',
          collapsed: true,
          items: [
            { text: '功能一览', link: '/guide/mihoyo/' },
            { text: '原神', link: '/guide/mihoyo/genshin' },
            { text: '崩坏：星穹铁道', link: '/guide/mihoyo/starrail' },
            { text: '绝区零', link: '/guide/mihoyo/zzz' },
            { text: '崩坏3', link: '/guide/mihoyo/bh3' },
            { text: '崩坏学园2', link: '/guide/mihoyo/bh2' },
            { text: '星布谷地', link: '/guide/mihoyo/petitplanet' }
          ]
        },
        {
          text: '音游相关功能',
          collapsed: true,
          items: [
            { text: '功能一览', link: '/guide/rhythm/' },
            { text: '舞萌 DX', link: '/guide/rhythm/maimai' },
            { text: '中二节奏', link: '/guide/rhythm/chuni' },
            { text: 'Phigros（屁股肉）', link: '/guide/rhythm/phigros' },
            { text: 'BanG Dream!（邦多利）', link: '/guide/rhythm/bangdream' },
            { text: '世界计划', link: '/guide/rhythm/pjsk' },
            { text: '舞立方', link: '/guide/rhythm/wlf' }
          ]
        },
        {
          text: '其他游戏相关功能',
          collapsed: true,
          items: [
            { text: '功能一览', link: '/guide/games/' },
            { text: 'Steam', link: '/guide/games/steam' },
            { text: '鸣潮', link: '/guide/games/waves' },
            { text: '明日方舟', link: '/guide/games/arknights' },
            { text: '明日方舟：终末地', link: '/guide/games/zmd' },
            { text: '尘白禁区', link: '/guide/games/cb' },
            { text: '三角洲行动', link: '/guide/games/delta' },
            { text: '王者荣耀', link: '/guide/games/hok' },
            { text: 'VRChat', link: '/guide/games/vrc' },
            { text: '蔚蓝档案', link: '/guide/games/ba' },
            { text: 'Minecraft', link: '/guide/games/mc' }
          ]
        },
        {
          text: '群管理与群数据',
          collapsed: true,
          items: [
            { text: '功能一览', link: '/guide/admin/' },
            { text: '群管指令', link: '/guide/admin/commands' },
            { text: '群开关', link: '/guide/admin/switch' },
            { text: '入群欢迎', link: '/guide/admin/welcome' },
            { text: '发言榜', link: '/guide/admin/ranking' },
            { text: '群聊总结与词云', link: '/guide/admin/insight' },
            { text: '成员画像', link: '/guide/admin/members' }
          ]
        },
        {
          text: '实用工具',
          collapsed: true,
          items: [
            { text: '功能一览', link: '/guide/misc/' },
            { text: '资讯日报', link: '/guide/misc/daily-news' },
            { text: '实用查询', link: '/guide/misc/query' },
            { text: '视频解析', link: '/guide/misc/video' },
            { text: '新手与反馈', link: '/guide/misc/start' }
          ]
        }
      ],
      '/faq/': [
        {
          text: 'Q&A 环节',
          items: [{ text: '常见问题', link: '/faq/' }]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
          modal: {
            displayDetails: '展开详情',
            resetButtonTitle: '清除',
            backButtonTitle: '返回',
            noResultsText: '没有找到相关内容',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    externalLinkIcon: true
  },

  markdown: {
    lineNumbers: false,
    theme: { light: 'github-light', dark: 'github-dark' }
  }
})