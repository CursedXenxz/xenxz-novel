<script setup lang="ts">
// Adapted from Mihon's LatestStableRelease hero component (MPL-2.0).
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
  <p class="latest-release">
    Latest release <strong>v1.5.8</strong> · 46.0 MB APK
    <template v-if="count !== null">
      · <strong>{{ count.toLocaleString() }}</strong> APK downloads so far
    </template>
  </p>
</template>

<style lang="stylus">
.latest-release {
  margin-top: 1rem
  color: var(--vp-c-text-2)
  font-size: 0.9rem
  strong {
    color: var(--vp-c-brand-1)
  }
}
</style>
