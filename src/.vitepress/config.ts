// Based on the Mihon website VitePress configuration (MPL-2.0,
// https://github.com/mihonapp/website), adapted for Xenxz Novel Reader.
import { defineConfig } from 'vitepress'
import themeConfig from './config/themeConfig'

const title = 'Xenxz Novel Reader'
const description = 'Android novel reader with plugin sources, local EPUB, PDF and MOBI books, built-in translation, and text-to-speech with downloadable offline AI voices.'
const hostname = 'https://xznreader.pages.dev'

export default defineConfig({
  outDir: '../dist',
  cleanUrls: true,
  title,
  description,
  sitemap: { hostname },
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#17102b' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: title }],
    ['meta', { property: 'og:title', content: 'Xenxz Novel Reader — Your novels. Your reader.' }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:url', content: `${hostname}/` }],
    ['meta', { property: 'og:image', content: `${hostname}/og-image.jpg` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Xenxz Novel Reader — Your novels. Your reader.' }],
    ['meta', { name: 'twitter:description', content: description }],
    ['meta', { name: 'twitter:image', content: `${hostname}/og-image.jpg` }],
  ],
  themeConfig,
  vite: {
    publicDir: '../public',
  },
})
