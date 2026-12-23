<script setup lang="ts">
// Adapted from Mihon's LatestStableRelease hero component (MPL-2.0),
// restyled as a light lavender release card under the hero buttons.
import { onMounted, ref } from 'vue'

const count = ref<number | null>(null)
onMounted(async () => {
  try {
    const res = await fetch('/api/download-count')
    const data = await res.json()
    if (typeof data.count === 'number') count.value = data.count
  } catch {}
})
</script>

<template>
  <div class="latest-release-card">
    <div class="latest-release-info">
      <p class="latest-release-label">Latest stable release</p>
      <p class="latest-release-name">Xenxz Novel Reader v1.5.7</p>
      <p class="latest-release-meta">
        46.0 MB APK<template v-if="count !== null">
          · <strong>{{ count.toLocaleString() }}</strong> downloads so far</template>
      </p>
    </div>
    <a class="latest-release-button" href="/api/download">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m6 11 6 6 6-6"/><path d="M4 21h16"/></svg>
      Download
    </a>
  </div>
</template>

<style lang="stylus">
.latest-release-card {
  display: flex
  align-items: center
  justify-content: space-between
  gap: 1rem
  width: 100%
  max-width: 44rem
  margin: 2rem auto 0
  padding: 1.1rem 1.25rem
  box-sizing: border-box
  text-align: left
  background: #ede9fe
  border: 1px solid rgba(139, 92, 246, 0.35)
  border-radius: 16px
}
.latest-release-info {
  min-width: 0
}
.latest-release-label {
  margin: 0
  font-size: 0.8rem
  color: #6b7280
}
.latest-release-name {
  margin: 0.2rem 0 0
  font-size: 1.05rem
  font-weight: 700
  color: #1f2430
}
.latest-release-meta {
  margin: 0.25rem 0 0
  font-size: 0.85rem
  color: #4b5563
  strong {
    color: #6d28d9
  }
}
.latest-release-button {
  display: inline-flex
  align-items: center
  gap: 0.45rem
  flex: none
  padding: 0.65rem 1.2rem
  border-radius: 999px
  background: #5b21b6
  color: #ffffff !important
  font-weight: 600
  font-size: 0.95rem
  text-decoration: none
  &:hover {
    background: #6d28d9
    text-decoration: none
  }
}
@media (max-width 480px) {
  .latest-release-card {
    padding: 1rem
  }
  .latest-release-button {
    padding: 0.6rem 1rem
  }
}
</style>
