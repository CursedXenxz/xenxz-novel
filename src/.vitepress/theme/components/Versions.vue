<script setup lang="ts">
// Old versions list, Mihon changelogs style. Direct downloads here do
// not add to the download counter.
import { versions } from '../data/site'

function size(bytes: number) {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}
</script>

<template>
  <div class="versions">
    <article
      v-for="v in versions"
      :key="v.version"
      class="version-card"
      :class="{ latest: v.latest }"
    >
      <div class="version-head">
        <h2>v{{ v.version }}</h2>
        <span v-if="v.latest" class="latest-badge">Latest</span>
        <span class="version-meta">{{ v.date }} · {{ size(v.sizeBytes) }}</span>
      </div>
      <ul>
        <li v-for="(feature, i) in v.features" :key="i">
          {{ feature }}
        </li>
      </ul>
      <a class="version-download" :href="`/download/${v.file}`">
        <IconDownload /> Download v{{ v.version }} APK
      </a>
    </article>
  </div>
</template>

<style lang="stylus">
.versions {
  display: grid
  gap: 1.25rem
  margin-top: 1.5rem
}
.version-card {
  padding: 1.5rem
  border: 1px solid var(--vp-c-divider)
  border-radius: 14px
  background: var(--vp-c-bg-soft)
  &.latest {
    border-color: var(--vp-c-brand-border)
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.22), rgba(76, 29, 149, 0.14))
    box-shadow: 0 10px 28px rgba(76, 29, 149, 0.20)
  }
  ul {
    margin: 0.75rem 0 1.25rem
    padding-left: 1.25rem
    color: var(--vp-c-text-2)
  }
  li { margin: 0.35rem 0 }
}
html:not(.dark) .version-card.latest {
  background: linear-gradient(135deg, #ede9fe, #f5f3ff)
}
.version-head {
  display: flex
  flex-wrap: wrap
  align-items: center
  gap: 0.5rem 0.85rem
  h2 {
    margin: 0
    padding: 0
    border: none
    font-size: 1.6rem
  }
}
.latest-badge {
  padding: 0.15rem 0.65rem
  border-radius: 999px
  font-size: 0.75rem
  font-weight: 700
  color: var(--vp-button-brand-text)
  background: var(--vp-button-brand-bg)
}
.version-meta {
  margin-left: auto
  font-size: 0.85rem
  color: var(--vp-c-text-2)
}
.version-download {
  display: inline-flex
  align-items: center
  gap: 0.5rem
  border-radius: 20px
  padding: 0.55rem 1.25rem
  font-weight: 600
  color: var(--vp-button-brand-text) !important
  background: var(--vp-button-brand-bg)
  &:hover {
    background: var(--vp-button-brand-hover-bg)
    text-decoration: none !important
  }
}
@media (max-width 640px) {
  .version-download {
    display: flex
    justify-content: center
    width: 100%
    padding: 0.8rem 1.25rem
  }
  .version-meta { margin-left: 0; width: 100% }
}
</style>
