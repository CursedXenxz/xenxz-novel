<!-- Adapted from the Mihon website Layout (MPL-2.0). -->
<script setup lang="ts">
import { useData, useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { computed, provide } from 'vue'
import LatestRelease from './components/LatestRelease.vue'

const { frontmatter, isDark } = useData()
const route = useRoute()
const isHomePage = computed(() => frontmatter.value.layout === 'home' && route.path === '/')

provide('toggle-appearance', () => {
  isDark.value = !isDark.value
})
</script>

<template>
  <DefaultTheme.Layout>
    <template v-if="isHomePage" #home-hero-actions-after>
      <LatestRelease />
    </template>
  </DefaultTheme.Layout>
</template>
