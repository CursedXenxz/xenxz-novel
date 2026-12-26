import type { DefaultTheme } from 'vitepress'

// Adapted from the Mihon website navbar (MPL-2.0).
const nav: DefaultTheme.NavItem[] = [
  {
    text: 'Get v1.6.2',
    activeMatch: '^/*?(download|versions)/*?$',
    items: [
      { text: 'Download', link: '/download/' },
      { text: 'Old versions', link: '/versions/' },
    ],
  },
  { text: 'Plugins', link: '/#plugins', activeMatch: '/#plugins' },
  { text: 'FAQ', link: '/#faq', activeMatch: '/#faq' },
]

export default nav
