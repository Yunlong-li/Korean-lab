import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Korean Lab',
  description: '面向零基础学习者的韩语听说读写训练站',
  lang: 'zh-CN',
  base: '/Korean-lab/',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    logo: '/images/korean-lab-mark.png',
    nav: [
      { text: '学习路线', link: '/roadmap' },
      { text: '发音入门', link: '/pronunciation/' },
      { text: '听说读写', link: '/skills/listening' },
      { text: '练习计划', link: '/practice' }
    ],
    sidebar: [
      {
        text: '从零开始',
        items: [
          { text: '首页', link: '/' },
          { text: '8 周学习路线', link: '/roadmap' },
          { text: '每日练习计划', link: '/practice' }
        ]
      },
      {
        text: '发音与文字',
        items: [
          { text: '韩文结构', link: '/pronunciation/' },
          { text: '元音与辅音', link: '/pronunciation/vowels-consonants' },
          { text: '收音与连读', link: '/pronunciation/batchim' }
        ]
      },
      {
        text: '听说读写',
        items: [
          { text: '听力', link: '/skills/listening' },
          { text: '口语', link: '/skills/speaking' },
          { text: '阅读', link: '/skills/reading' },
          { text: '写作', link: '/skills/writing' }
        ]
      }
    ],
    socialLinks: [],
    search: {
      provider: 'local'
    },
    footer: {
      message: '为零基础学习者设计：先听懂声音，再说出句子，最后读写成体系。',
      copyright: 'Korean Lab'
    }
  }
})
