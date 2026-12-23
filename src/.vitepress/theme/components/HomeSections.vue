<script setup lang="ts">
// Home page sections below the hero/features: screenshots, install
// steps, plugins & repositories, reviews, FAQ and the closing call to
// action. Content carried over from the previous design.
import AddRepoButton from './AddRepoButton.vue'
import Reviews from './Reviews.vue'
import { faq, plugins, steps } from '../data/site'
</script>

<template>
  <div class="home-sections">
    <section class="home-section screenshots">
      <figure>
        <img src="/img/library.png" alt="Xenxz Novel Reader library showing saved novels with search and import." loading="lazy">
        <figcaption>Plugins and local books, one library.</figcaption>
      </figure>
      <figure>
        <img src="/img/reader.png" alt="Xenxz Novel Reader reading view showing a chapter with Prev, Contents, Day, Settings, Listen and Next controls." loading="lazy">
        <figcaption>Read it. Or listen to it.</figcaption>
      </figure>
    </section>

    <section id="get-started" class="home-section">
      <h2>Download. Install. Read.</h2>
      <p class="section-intro">
        Three steps from this page to your first chapter. The APK is hosted right here, so the download always matches the version shown on this site.
      </p>
      <ol class="steps">
        <li v-for="(step, i) in steps" :key="step.title" class="step-card">
          <span class="step-number">{{ i + 1 }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.description }}</p>
          <code>{{ step.command }}</code>
        </li>
      </ol>
      <p class="section-note">
        Android may ask you to allow installs from your browser the first time you open the downloaded .apk file. That is normal for apps installed outside an app store — allow it for your browser, then tap Install.
      </p>
    </section>

    <section id="plugins" class="home-section">
      <h2>Plugins &amp; repositories</h2>
      <p class="section-intro">
        Xenxz Novel Reader runs LNReader-compatible plugins. The Cursed Bangla repository and the official LNReader repository are both pre-added, and you can add any other repository by pasting its URL in Settings, then Repositories.
      </p>
      <div class="plugin-grid">
        <article v-for="item in plugins" :key="item.title" class="plugin-card">
          <div class="plugin-head">
            <h3>{{ item.title }}</h3>
            <span v-if="item.package" class="plugin-badge">{{ item.package }}</span>
          </div>
          <p>{{ item.description }}</p>
          <AddRepoButton v-if="item.code.startsWith('http')" :url="item.code" />
          <code v-else class="plugin-code">{{ item.code }}</code>
          <a :href="item.href" class="plugin-link">Open</a>
        </article>
      </div>
    </section>

    <Reviews />

    <section id="faq" class="home-section">
      <h2>A few things worth knowing</h2>
      <p class="section-intro">
        From installing the APK to adding plugin sources — the answers before your first chapter.
      </p>
      <div class="faq-list">
        <details v-for="item in faq" :key="item.question" class="faq-item">
          <summary>{{ item.question }}</summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </section>

    <section class="home-section cta">
      <h2>Start reading tonight.</h2>
      <p>
        Download Xenxz Novel Reader v1.5.8 (46.0 MB .apk), add your sources, and pick up your next chapter where you left off.
      </p>
      <a class="cta-button" href="/api/download">
        <IconDownload /> Download Xenxz Novel Reader v1.5.8
      </a>
      <p class="cta-note">
        Looking for an older build? <a href="/versions/">Old versions</a>
      </p>
    </section>
  </div>
</template>

<style lang="stylus">
.home-sections {
  max-width: 1152px
  margin: 0 auto
  padding: 0 24px 4rem
}
.home-section {
  padding: 2.5rem 0
  scroll-margin-top: 5rem
  h2 {
    margin: 0 0 0.75rem
    padding: 0
    border: none
    font-size: 1.9rem
    letter-spacing: -0.02em
  }
}
.section-intro {
  max-width: 46rem
  color: var(--vp-c-text-2)
  line-height: 1.7
}
.section-note {
  color: var(--vp-c-text-2)
  font-size: 0.9rem
  line-height: 1.7
}
.screenshots {
  display: grid
  gap: 1.5rem
  figure { margin: 0 }
  img {
    width: 100%
    border-radius: 14px
    border: 1px solid var(--vp-c-divider)
  }
  figcaption {
    margin-top: 0.75rem
    text-align: center
    font-size: 0.9rem
    color: var(--vp-c-text-2)
  }
}
@media (min-width 768px) {
  .screenshots { grid-template-columns: 1fr 1fr }
}
.steps {
  display: grid
  gap: 1.25rem
  margin: 1.5rem 0
  padding: 0
  list-style: none
}
@media (min-width 768px) {
  .steps { grid-template-columns: repeat(3, 1fr) }
}
.step-card {
  padding: 1.5rem
  border: 1px solid var(--vp-c-divider)
  border-radius: 14px
  background: var(--vp-c-bg-soft)
  h3 { margin: 0.9rem 0 0.5rem }
  p {
    color: var(--vp-c-text-2)
    font-size: 0.9rem
    line-height: 1.6
  }
  code {
    display: block
    overflow-x: auto
    white-space: nowrap
    padding: 0.55rem 0.8rem
    border-radius: 8px
    background: var(--vp-c-bg-alt)
    font-size: 0.75rem
  }
}
.step-number {
  display: grid
  width: 2.5rem
  height: 2.5rem
  place-items: center
  border-radius: 50%
  font-weight: 700
  color: var(--vp-button-brand-text)
  background: var(--vp-button-brand-bg)
}
.plugin-grid {
  display: grid
  gap: 1.25rem
  margin-top: 1.5rem
}
@media (min-width 768px) {
  .plugin-grid { grid-template-columns: 1fr 1fr }
}
.plugin-card {
  padding: 1.5rem
  border: 1px solid var(--vp-c-divider)
  border-radius: 14px
  background: var(--vp-c-bg-soft)
  h3 { margin: 0 }
  p {
    color: var(--vp-c-text-2)
    font-size: 0.9rem
    line-height: 1.6
  }
}
.plugin-head {
  display: flex
  align-items: flex-start
  justify-content: space-between
  gap: 0.75rem
}
.plugin-badge {
  flex-shrink: 0
  padding: 0.15rem 0.65rem
  border-radius: 999px
  font-size: 0.72rem
  font-weight: 600
  color: var(--vp-c-brand-1)
  background: var(--vp-c-brand-dimm)
}
.plugin-code {
  display: block
  overflow-x: auto
  white-space: nowrap
  padding: 0.55rem 0.8rem
  border-radius: 8px
  background: var(--vp-c-bg-alt)
  font-size: 0.8rem
}
.plugin-link {
  display: inline-block
  margin-top: 1rem
  font-weight: 600
  color: var(--vp-c-brand-1)
}
.faq-list {
  display: grid
  gap: 0.75rem
  max-width: 48rem
  margin-top: 1.5rem
}
.faq-item {
  padding: 1.1rem 1.4rem
  border: 1px solid var(--vp-c-divider)
  border-radius: 12px
  background: var(--vp-c-bg-soft)
  summary {
    cursor: pointer
    font-weight: 600
  }
  p {
    margin: 0.75rem 0 0
    color: var(--vp-c-text-2)
    line-height: 1.7
  }
}
.cta {
  margin-top: 1rem
  padding: 3rem 1.5rem
  border-radius: 18px
  text-align: center
  color: #fff
  background: linear-gradient(135deg, #7c3aed, #4c1d95)
  h2 { color: #fff }
  p { color: #ede9fe }
}
.cta-button {
  display: inline-flex
  align-items: center
  gap: 0.5rem
  margin-top: 1.25rem
  border-radius: 24px
  padding: 0.85rem 1.75rem
  font-weight: 700
  color: #4c1d95 !important
  background: #fff
  &:hover { text-decoration: none; background: #ede9fe }
}
.cta-note {
  margin-top: 1rem
  font-size: 0.9rem
  a { color: #fff; font-weight: 600; text-decoration: underline }
}
</style>
