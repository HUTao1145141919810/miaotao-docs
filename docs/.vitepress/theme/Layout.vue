<script setup>
import DefaultTheme from 'vitepress/theme'
import BgmPlayer from './BgmPlayer.vue'
const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #layout-bottom>
      <BgmPlayer />
      <footer class="site-footer">
        <div class="site-footer__inner">
          <p class="copy">
            <span>© 2026 喵子_Official</span>
            <span class="sep">/</span>
            <span>本站内容 CC BY-NC-SA 4.0</span>
          </p>
          <p class="meta meta--legal">
            <span>基于 <a href="https://github.com/TimeRainStarSky/Yunzai" target="_blank" rel="noopener">TRSS-Yunzai</a>（GPLv3）</span>
            <span class="sep">/</span>
            <span>非官方项目，与框架及游戏厂商无隶属关系</span>
          </p>
          <p class="meta meta--links">
            <a href="/changelog">更新日志</a>
            <span class="sep">/</span>
            <a href="/thanks">特别鸣谢</a>
            <span class="sep">/</span>
            <a href="https://qun.qq.com/universal-share/share?ac=1&amp;authKey=bR0RLPfivX3uzZHEsNTn2E2NG%2BIENrJ4GcFjzOdh9LPPFKk7lFOkmrx4IxktZJ6H&amp;busi_data=eyJncm91cENvZGUiOiIxMTA4NDE5Nzk4IiwidG9rZW4iOiJXS1dTVko2Q3hlL2VZbFk2ZWpEUWsvS1p3OEM1KzlnU0UyTHFvVUh2L00vUEZEUlBodDlxY1doQjFHc3BTYVVzIiwidWluIjoiMzM3Nzg1ODA1OSJ9&amp;data=_Eg9uXObWkCyU_52PXH-3hBk0rAtoqUVKBALco0kuFpXuv47K7TG2r8WAZXOP4HIkMQlgqXsm6WQknxzC5b1Xg&amp;svctype=4&amp;tempid=h5_group_info" target="_blank" rel="noopener">加入交流群</a>
            <span class="sep">/</span>
            <a href="https://miaotao.online:17689/" target="_blank" rel="noopener">服务状态</a>
          </p>
          <p class="meta meta--notice">文档更新可能滞后于机器人实际版本，功能与指令以机器人实际响应为准。</p>
        </div>
      </footer>
    </template>
  </Layout>
</template>