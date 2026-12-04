<script setup>
import { onMounted, useTemplateRef } from 'vue'
import gsap from 'gsap'
import FloatingPetals from '../ui/FloatingPetals.vue'
import config from '../../data/config.json'
import traffic from '../../data/traffic.json'

const headerRef = useTemplateRef('header')
const venueRef = useTemplateRef('venue')
const cardsRef = useTemplateRef('cards')
const tipRef = useTemplateRef('tip')

const query = encodeURIComponent(`${config.venueName.split(' ')[0]} ${config.venueAddress}`)
const embedUrl = `https://maps.google.com/maps?q=${query}&z=16&output=embed`
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${query}`

onMounted(() => {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.fromTo(headerRef.value, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5 })
    .fromTo(venueRef.value, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.25')
    .fromTo(cardsRef.value.children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.1 }, '-=0.2')
    .fromTo(tipRef.value, { opacity: 0 }, { opacity: 1, duration: 0.4 }, '-=0.1')
})
</script>

<template>
  <div class="relative min-h-full overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--color-ivory-deep),_var(--color-ivory)_60%)] px-6 pb-10 pt-8">
    <FloatingPetals :count="6" tone="leaf" />

    <div ref="header" class="relative text-center">
      <p class="font-display text-sm italic tracking-[0.3em] text-leaf-deep uppercase">Location</p>
      <h1 class="mt-2 font-serif-tc text-2xl font-semibold text-ink">交通資訊</h1>
    </div>

    <div ref="venue" class="relative mt-6 lg:mx-auto lg:max-w-2xl">
      <div class="rounded-2xl bg-paper p-4 text-center shadow-sm ring-1 ring-black/5">
        <p class="font-serif-tc text-base font-semibold text-ink">{{ config.venueName }}</p>
        <p class="mt-1 text-sm text-ink-soft">{{ config.venueAddress }}</p>
      </div>
      <iframe
        class="mt-3 h-52 w-full rounded-2xl lg:h-72 border-0 shadow-sm ring-1 ring-black/5"
        :src="embedUrl"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        title="婚宴會館地圖"
      />
      <a
        :href="mapUrl"
        target="_blank"
        rel="noopener"
        class="mt-3 block rounded-full bg-gradient-to-r from-leaf-deep to-leaf py-3 text-center text-sm font-medium tracking-wide text-paper shadow-lg shadow-leaf-deep/20"
      >
        在 Google 地圖開啟導航
      </a>
    </div>

    <p class="relative mt-6 text-center text-sm leading-relaxed text-ink-soft">{{ traffic.intro }}</p>

    <div ref="cards" class="relative mt-5 flex flex-col gap-4 lg:mx-auto lg:grid lg:max-w-4xl lg:grid-cols-3">
      <div v-for="s in traffic.sections" :key="s.id" class="rounded-2xl bg-paper p-5 shadow-sm ring-1 ring-black/5">
        <p class="flex items-center gap-2 font-serif-tc text-base font-semibold text-leaf-deep">
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path :d="s.icon" />
          </svg>
          {{ s.title }}
        </p>
        <ul class="mt-3 flex flex-col gap-1.5 text-sm text-ink-soft">
          <li v-for="line in s.lines" :key="line">・{{ line }}</li>
        </ul>
      </div>
    </div>

    <p ref="tip" class="relative mt-6 text-center text-xs tracking-wider text-ink-soft">{{ traffic.tip }}</p>
  </div>
</template>
