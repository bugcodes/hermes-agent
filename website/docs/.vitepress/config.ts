import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Hermes Agent 完全指南',
  description: 'Hermes Agent 是由 Nous Research 打造的自进化 AI 助手',
  base: '/hermes-agent/',
  
  themeConfig: {
    logo: '🦞',
    
    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/guide/quickstart' },
      { text: '章节', link: '/chapters/' },
      { text: 'GitHub', link: 'https://github.com/bugcodes/hermes-agent' }
    ],
    
    sidebar: [
      {
        text: '基础篇',
        collapsed: false,
        items: [
          { text: '简介与核心特性', link: '/chapters/01-introduction' },
          { text: '快速安装', link: '/chapters/02-quickstart' },
          { text: 'CLI 使用指南', link: '/chapters/03-cli-usage' },
          { text: '消息网关', link: '/chapters/04-messaging' }
        ]
      },
      {
        text: '进阶篇',
        collapsed: false,
        items: [
          { text: '配置详解', link: '/chapters/05-configuration' },
          { text: '工具系统', link: '/chapters/06-tools' },
          { text: '技能系统', link: '/chapters/07-skills' },
          { text: '记忆系统', link: '/chapters/08-memory' }
        ]
      },
      {
        text: '高级篇',
        collapsed: false,
        items: [
          { text: '架构设计', link: '/chapters/09-architecture' },
          { text: '开发者指南', link: '/chapters/10-developer-guide' },
          { text: 'MCP 集成', link: '/chapters/11-mcp-integration' },
          { text: '定时任务', link: '/chapters/12-cron-scheduling' }
        ]
      },
      {
        text: '实战篇',
        collapsed: false,
        items: [
          { text: '安全指南', link: '/chapters/13-security' },
          { text: 'OpenClaw 迁移', link: '/chapters/14-openclaw-migration' },
          { text: '常见问题', link: '/chapters/15-faq' }
        ]
      }
    ],
    
    socialLinks: [
      { icon: 'github', link: 'https://github.com/bugcodes/hermes-agent' },
      { icon: 'discord', link: 'https://discord.gg/NousResearch' }
    ],
    
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 赵小帅'
    }
  },
  
  markdown: {
    lineNumbers: true
  }
})
