import type { DefaultTheme } from 'vitepress'
import nav from './navigation/navbar'

// Adapted from the Mihon website theme config (MPL-2.0).
const themeConfig: DefaultTheme.Config = {
  logo: { src: '/img/logo.png', width: 24, height: 24 },
  nav,
  outline: [2, 3],
  socialLinks: [
    {
      icon: 'github',
      link: 'https://github.com/CursedXenxz',
      ariaLabel: 'GitHub',
    },
  ],
  footer: {
    message: 'Xenxz Novel Reader is not affiliated with any content provider and hosts no novels. <span class="divider">|</span> <a href="https://github.com/CursedXenxz" target="_blank" rel="noreferrer">GitHub</a>',
    copyright: `Copyright © ${new Date().getFullYear()} Xenxz`,
  },
  search: { provider: 'local' },
}

export default themeConfig
