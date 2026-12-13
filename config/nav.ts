/**
 * [INPUT]: 站点路由及独立的静态年鉴入口。
 * [OUTPUT]: 桌面导航、手机菜单和页脚共享的入口列表。
 * [POS]: 只登记链接。生日站的私人底稿不进仓库。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
export const navigationItems = [
  { href: '/', text: '首页' },
  { href: '/blog', text: '博客' },
  { href: '/projects', text: '项目' },
  { href: '/guestbook', text: '留言墙' },
  { href: '/birthday/index.html', text: '第五个生日' },
  // { href: '/ama', text: 'AMA 咨询' },
  // { href: '/about', text: '关于' },
]
