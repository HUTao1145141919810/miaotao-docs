import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import Spoiler from './Spoiler.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('Spoiler', Spoiler)
  }
}