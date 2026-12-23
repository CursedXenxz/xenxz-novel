<script setup lang="ts">
// Reader reviews, backed by /api/reviews (KV). Ported from the previous
// design with the same anti-spam fields.
import { onMounted, ref } from 'vue'

interface Review { name: string, rating: number, text: string, date: string }
const reviews = ref<Review[]>([])
const count = ref(0)
const average = ref(0)
const rating = ref(0)
const name = ref('')
const text = ref('')
const website = ref('')
const message = ref('')
const submitting = ref(false)

function apply(data: any) {
  reviews.value = data.reviews || []
  count.value = data.count || 0
  average.value = data.average || 0
}
onMounted(async () => {
  try {
    apply(await (await fetch('/api/reviews')).json())
  } catch {}
})
async function submit() {
  if (!rating.value) {
    message.value = 'Pick a star rating.'
    return
  }
  submitting.value = true
  message.value = ''
  try {
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating: rating.value, name: name.value, text: text.value, website: website.value }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Could not post your review.')
    apply(data)
    rating.value = 0
    text.value = ''
    message.value = 'Thanks — your review is live.'
  } catch (e: any) {
    message.value = e.message || 'Could not post your review.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section id="reviews" class="home-section">
    <h2>What readers say</h2>
    <p class="section-intro">
      Tried Xenxz Novel Reader? Leave a rating and a few words — it helps other readers decide.
    </p>
    <p class="review-summary">
      <template v-if="count">
        {{ '★'.repeat(Math.round(average)) }} {{ average }} / 5 from {{ count }} review{{ count > 1 ? 's' : '' }}
      </template>
      <template v-else>
        No reviews yet — be the first.
      </template>
    </p>
    <div class="reviews-grid">
      <form class="review-form" @submit.prevent="submit">
        <div class="stars" role="radiogroup" aria-label="Your rating">
          <button
            v-for="value in 5"
            :key="value"
            type="button"
            class="review-star"
            :class="{ active: value <= rating }"
            :aria-label="`${value} star${value > 1 ? 's' : ''}`"
            :aria-pressed="value <= rating"
            @click="rating = value"
          >
            ★
          </button>
        </div>
        <input v-model="name" type="text" maxlength="40" placeholder="Your name (optional)" autocomplete="name">
        <textarea v-model="text" rows="3" maxlength="500" required placeholder="What do you like about the app?" />
        <input v-model="website" class="honeypot" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
        <button type="submit" class="post-button" :disabled="submitting">
          Post review
        </button>
        <p class="review-message" role="status">
          {{ message }}
        </p>
      </form>
      <ul class="review-list">
        <li v-for="(review, i) in reviews" :key="i" class="review-card">
          <div class="review-head">
            <strong>{{ review.name }}</strong>
            <span class="review-stars">{{ '★'.repeat(review.rating) }}{{ '☆'.repeat(5 - review.rating) }}</span>
            <span class="review-date">{{ review.date }}</span>
          </div>
          <p>{{ review.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="stylus">
.review-summary {
  font-weight: 600
  color: var(--vp-c-brand-1)
}
.reviews-grid {
  display: grid
  min-width: 0
  max-width: 100%
  gap: 1.5rem
  align-items: start
  margin-top: 1.5rem
}
@media (min-width 960px) {
  .reviews-grid { grid-template-columns: 2fr 3fr }
}
.review-form {
  display: grid
  gap: 1rem
  padding: 1.5rem
  border: 1px solid var(--vp-c-divider)
  border-radius: 14px
  background: var(--vp-c-bg-soft)
  input, textarea {
    width: 100%
    padding: 0.75rem 1rem
    border: 1px solid var(--vp-c-divider)
    border-radius: 10px
    background: var(--vp-c-bg)
    color: var(--vp-c-text-1)
    font-size: 0.9rem
    outline: none
    &:focus { border-color: var(--vp-c-brand-1) }
  }
  .honeypot {
    position: absolute
    left: -9999px
    width: 1px
    height: 1px
    opacity: 0
  }
}
.stars { display: flex; gap: 0.25rem }
.review-star {
  padding: 0 0.25rem
  font-size: 1.9rem
  line-height: 1
  color: var(--vp-c-text-3)
  transition: transform 0.15s
  &:hover { transform: scale(1.12) }
  &.active { color: #eab308 }
}
.post-button {
  border-radius: 20px
  padding: 0.7rem 1.25rem
  font-weight: 600
  color: var(--vp-button-brand-text)
  background-color: var(--vp-button-brand-bg)
  &:hover { background-color: var(--vp-button-brand-hover-bg) }
  &:disabled { opacity: 0.6; cursor: wait }
}
.review-message {
  min-height: 1.25rem
  margin: 0
  font-size: 0.85rem
  color: var(--vp-c-text-2)
}
.review-list {
  display: grid
  gap: 1rem
  margin: 0
  padding: 0
  list-style: none
}
.review-card {
  padding: 1.25rem
  border: 1px solid var(--vp-c-divider)
  border-radius: 14px
  background: var(--vp-c-bg-soft)
  p { margin: 0.5rem 0 0; color: var(--vp-c-text-2) }
}
.review-head {
  display: flex
  flex-wrap: wrap
  align-items: baseline
  gap: 0.25rem 0.75rem
}
.review-stars {
  letter-spacing: 0.15em
  color: #eab308
}
.review-date {
  margin-left: auto
  font-size: 0.75rem
  color: var(--vp-c-text-3)
}
</style>

.reviews-grid > *,
.review-list > * {
  min-width: 0
}
.review-form input,
.review-form textarea {
  box-sizing: border-box
  max-width: 100%
}
.review-card p {
  overflow-wrap: break-word
}
