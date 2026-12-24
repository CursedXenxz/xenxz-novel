<script setup lang="ts">
// Adapted from Mihon's DownloadButtons release card (MPL-2.0),
// https://github.com/mihonapp/website — single stable APK hosted here,
// counted through /api/download.
import { IconAndroid, IconCalendarOutline, IconTagOutline } from '@iconify-prerendered/vue-mdi'
</script>

<template>
  <section class="release-selector" aria-label="Download Xenxz Novel Reader">
    <div class="release-cards">
      <article class="release-card is-primary">
        <div class="release-card-header">
          <span class="release-icon" aria-hidden="true">
            <img src="/img/logo.png" alt="" width="36" height="36">
          </span>
          <div>
            <h3>Stable</h3>
            <p>Recommended for most users</p>
          </div>
        </div>
        <dl class="release-details">
          <div>
            <IconTagOutline aria-hidden="true" />
            <div class="release-detail-copy">
              <dt>Latest release:</dt>
              <dd>v1.6.0</dd>
            </div>
          </div>
          <div>
            <IconCalendarOutline aria-hidden="true" />
            <div class="release-detail-copy">
              <dt>Released:</dt>
              <dd>23 December 2026</dd>
            </div>
          </div>
        </dl>
        <div class="release-actions">
          <a class="download-button primary" href="/api/download">
            <IconDownload />
            <span class="text">Xenxz Novel Reader</span>
            <span class="version">v1.6.0 · 46.0 MB</span>
          </a>
          <span class="release-action-note">
            <IconAndroid aria-hidden="true" />
            <span>Android APK. Install over the old version, do not uninstall.</span>
          </span>
        </div>
      </article>
    </div>
  </section>
</template>

<style lang="stylus">
.release-selector {
  margin: 1.5rem auto 0
}
.release-cards {
  display: grid
  grid-template-columns: 1fr
  gap: 1rem
}
.release-card {
  display: grid
  grid-template-columns: minmax(0, 1fr) auto
  align-items: center
  gap: 0.75rem 1.5rem
  min-width: 0
  border: 1px solid var(--vp-c-divider)
  border-radius: 14px
  padding: 0.9rem 1rem
  background: var(--vp-c-bg-soft)

  &.is-primary {
    grid-template-columns: minmax(13rem, 0.85fr) minmax(15rem, 1fr) minmax(14rem, auto)
    padding: 1.15rem 1.25rem
    border-color: var(--vp-c-brand-border)
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.28), rgba(76, 29, 149, 0.20))
    box-shadow: 0 12px 32px rgba(76, 29, 149, 0.22)

    .release-card-header { grid-column: 1; grid-row: 1 }
    .release-details { grid-column: 2; grid-row: 1 / span 2; margin: 0 }
    .release-actions { display: contents }
    .download-button {
      grid-column: 3
      grid-row: 1 / span 2
      min-width: 14rem
      line-height: 3.25rem
    }
    .release-action-note { grid-column: 1; grid-row: 2; margin: 0 }
  }
}
html:not(.dark) .release-card.is-primary {
  background: linear-gradient(135deg, #ede9fe, #f5f3ff)
  box-shadow: 0 8px 24px rgba(109, 40, 217, 0.16)
}
.release-card-header {
  display: flex
  align-items: center
  gap: 0.85rem
  min-width: 0
  h3, p { margin: 0 }
  h3 { font-size: 1.5rem }
  p {
    margin-top: 0.1rem
    color: var(--vp-c-text-2)
    font-size: 1rem
    line-height: 1.4
  }
}
.release-icon {
  display: grid
  width: 4rem
  height: 4rem
  flex: 0 0 auto
  place-items: center
  border-radius: 50%
  background: rgba(139, 92, 246, 0.30)
  img { border-radius: 10px }
}
.release-details {
  display: grid
  grid-template-columns: 1fr
  gap: 0.5rem 1rem
  margin: 0
  > div {
    display: flex
    align-items: center
    gap: 0.5rem
    min-width: 0
  }
  svg {
    width: 1.75rem
    height: 1.75rem
    flex: 0 0 auto
    padding: 0.4rem
    border-radius: 50%
    color: var(--vp-c-brand-darker)
    background: var(--vp-c-brand-dimm)
  }
  .release-detail-copy {
    display: inline-flex
    flex-direction: row
    align-items: baseline
    gap: 0.5rem
  }
  dt, dd { margin: 0; font-size: 1rem }
  dt { color: var(--vp-c-text-2) }
  dd {
    color: var(--vp-c-text-1)
    font-weight: 600
    white-space: nowrap
  }
}
.download-button {
  display: block
  width: 100%
  border-radius: 9px
  padding: 0 0.9rem
  text-align: center
  font-size: 0.9rem
  font-weight: 600
  line-height: 2.6rem
  white-space: nowrap
  cursor: pointer
  transition: color 0.25s, background-color 0.25s
  &:hover { text-decoration: none !important }
  &.primary {
    color: var(--vp-button-brand-text)
    background-color: var(--vp-button-brand-bg)
    &:hover {
      color: var(--vp-button-brand-hover-text)
      background-color: var(--vp-button-brand-hover-bg)
    }
  }
  svg {
    display: inline-block
    margin-right: 0.4em
    font-size: 1.15em
    vertical-align: middle
  }
  .text { margin-right: 0.45rem }
  .version { font-size: 0.8em }
}
.release-action-note {
  display: flex
  align-items: flex-start
  gap: 0.45rem
  margin: 0.6rem 0 0
  color: var(--vp-c-text-2)
  font-size: 0.82rem
  line-height: 1.4
  svg {
    flex: 0 0 auto
    margin-top: 0.05rem
    font-size: 1rem
  }
}
@media (max-width 960px) {
  .release-card.is-primary {
    grid-template-columns: minmax(0, 1fr) auto
    grid-template-rows: auto auto auto
    .release-card-header, .release-details { grid-column: 1 }
    .release-card-header { grid-row: 1 }
    .release-details { grid-row: 2 }
    .download-button {
      grid-column: 2
      grid-row: 1 / span 2
      min-width: 14rem
    }
    .release-action-note { grid-column: 1; grid-row: 3 }
  }
}
@media (max-width 640px) {
  .release-card.is-primary {
    display: flex
    align-items: stretch
    flex-direction: column
    padding: 1.15rem
    .release-details { margin: 0.75rem 0 }
    .download-button { line-height: 3rem }
  }
}
</style>
