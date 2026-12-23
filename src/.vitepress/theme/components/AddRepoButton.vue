<script setup lang="ts">
// Adapted from Mihon's AddRepoButton (MPL-2.0): copies a plugin
// repository URL so it can be pasted in Settings, then Repositories.
import { ref } from 'vue'

const props = defineProps<{ url: string, label?: string }>()
const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(props.url)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {}
}
</script>

<template>
  <div class="repo-row">
    <code>{{ url }}</code>
    <button type="button" class="action-button primary" @click="copy">
      {{ copied ? 'Copied' : (label || 'Copy repository URL') }}
    </button>
  </div>
</template>

<style lang="stylus">
.repo-row {
  display: flex
  max-width: 100%
  min-width: 0
  flex-wrap: wrap
  gap: 0.75rem
  align-items: center
  margin: 0.75rem 0
  code {
    flex: 1 1 16rem
    min-width: 0
    max-width: 100%
    overflow-x: auto
    white-space: nowrap
    padding: 0.55rem 0.8rem
    border-radius: 8px
    background: var(--vp-c-bg-alt)
    font-size: 0.8rem
  }
}
.action-button {
  display: inline-block
  border: 1px solid transparent
  text-align: center
  font-weight: 600
  white-space: nowrap
  cursor: pointer
  transition: all 0.3s ease
  border-radius: 20px
  padding: 0 20px
  line-height: 38px
  font-size: 14px
  &.primary {
    border-color: var(--vp-button-brand-border)
    color: var(--vp-button-brand-text)
    background-color: var(--vp-button-brand-bg)
    &:hover {
      border-color: var(--vp-button-brand-hover-border)
      color: var(--vp-button-brand-hover-text)
      background-color: var(--vp-button-brand-hover-bg)
    }
  }
}
</style>

@media (max-width 640px) {
  .repo-row code { flex-basis: 100% }
  .action-button {
    max-width: 100%
    white-space: normal
  }
}
