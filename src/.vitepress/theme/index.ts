// Based on the Mihon website theme entry (MPL-2.0,
// https://github.com/mihonapp/website), adapted for Xenxz Novel Reader.
import { IconDownload } from '@iconify-prerendered/vue-mdi'
import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import './styles/base.styl'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('IconDownload', IconDownload)
  },
  Layout,
}
