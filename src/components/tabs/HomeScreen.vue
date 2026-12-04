<script setup>
import { onMounted, useTemplateRef } from 'vue'
import gsap from 'gsap'
import { motion } from 'motion-v'
import FloatingPetals from '../ui/FloatingPetals.vue'
import config from '../../data/config.json'
import { useAppNav } from '../../composables/useAppNav'
import { useCountdown } from '../../composables/useCountdown'

const { goTab } = useAppNav()
const { days, isPast } = useCountdown(config.weddingDateISO)

const kickerRef = useTemplateRef('kicker')
const namesRef = useTemplateRef('names')
const lineRef = useTemplateRef('line')
const subRef = useTemplateRef('sub')
const countdownRef = useTemplateRef('countdown')
const ctaRef = useTemplateRef('cta')
const gridRef = useTemplateRef('grid')
const frameRef = useTemplateRef('frame')

const quickLinks = [
  {
    id: 'timeline',
    label: '婚禮流程',
    desc: '當天時間表',
    path: 'M8 3v3M16 3v3M4 9h16M5 6h14a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1z',
  },
  {
    id: 'dresscode',
    label: 'Dress Code',
    desc: '穿搭建議',
    path: 'M9 4l3 2 3-2 4 3-2 3-2-1v9a1 1 0 01-1 1h-4a1 1 0 01-1-1v-9l-2 1-2-3z',
  },
  {
    id: 'traffic',
    label: '交通資訊',
    desc: '前往會館',
    path: 'M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10zM12 11.5a2 2 0 100-4 2 2 0 000 4z',
  },
  {
    id: 'album',
    label: '婚禮相簿',
    desc: '精選照片',
    path: 'M4 6a1 1 0 011-1h14a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V6zM4 16l4.5-5 3.5 4 2.5-3L20 16',
  },
]

onMounted(() => {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.fromTo(frameRef.value, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.9 })
    .fromTo(kickerRef.value, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.55')
    .fromTo(
      namesRef.value.children,
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 },
      '-=0.3'
    )
    .fromTo(lineRef.value, { scaleX: 0 }, { scaleX: 1, duration: 0.7, transformOrigin: 'center' }, '-=0.35')
    .fromTo(subRef.value, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.25')
    .fromTo(
      countdownRef.value,
      { opacity: 0, scale: 0.85 },
      { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.8)' },
      '-=0.2'
    )
    .fromTo(ctaRef.value.$el, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.55 }, '-=0.15')
    .fromTo(
      gridRef.value.children,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
      '-=0.25'
    )
})
</script>

<template>
  <div
    ref="frame"
    class="relative flex h-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--color-ivory-deep),_var(--color-ivory)_60%)] px-6 py-6 text-center"
  >
    <FloatingPetals :count="10" tone="leaf" />

    <div class="pointer-events-none absolute inset-4 rounded-[28px] border border-leaf-soft/50" aria-hidden="true" />

    <div class="relative flex w-full flex-col items-center lg:max-w-xl">
      <p ref="kicker" class="font-display text-sm italic tracking-[0.35em] text-leaf-deep uppercase">
        Wedding Day
      </p>

      <div ref="names" class="mt-5 flex items-center gap-4 font-serif-tc text-3xl font-medium text-ink lg:text-5xl">
        <span>{{ config.groomName }}</span>
        <span class="text-xl text-leaf">&</span>
        <span>{{ config.brideName }}</span>
      </div>

      <div ref="line" class="mt-5 h-px w-36 bg-gradient-to-r from-transparent via-leaf to-transparent" />

      <div ref="sub" class="mt-5 space-y-1">
        <p class="font-display text-xl tracking-widest text-ink-soft">{{ config.weddingDateDisplay }}</p>
        <p class="text-sm text-ink-soft">{{ config.venueName }}</p>
      </div>

      <div
        ref="countdown"
        class="mt-6 flex items-center gap-2 rounded-full bg-leaf-soft/35 px-5 py-2 text-sm text-leaf-deep"
      >
        <span v-if="!isPast">距離我們的婚禮還有 <b class="font-serif-tc text-base">{{ days }}</b> 天</span>
        <span v-else>感謝您參與我們的婚禮 🌿</span>
      </div>

      <motion.button
        ref="cta"
        class="mt-6 w-full max-w-xs rounded-full bg-gradient-to-r from-leaf-deep to-leaf px-9 py-3.5 text-base font-medium tracking-wide text-paper shadow-lg shadow-leaf-deep/20"
        :while-tap="{ scale: 0.96 }"
        @click="goTab('seat')"
      >
        點此查詢您的座位
      </motion.button>

      <div ref="grid" class="mt-6 grid w-full grid-cols-4 gap-2">
        <motion.button
          v-for="link in quickLinks"
          :key="link.id"
          class="flex flex-col items-center gap-1.5 rounded-2xl bg-paper px-1 py-3 shadow-sm ring-1 ring-black/5"
          :while-tap="{ scale: 0.95 }"
          @click="goTab(link.id)"
        >
          <svg
            class="h-6 w-6 text-leaf-deep"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path :d="link.path" />
          </svg>
          <span class="text-[11px] font-medium text-ink">{{ link.label }}</span>
          <span class="text-[9px] text-ink-soft">{{ link.desc }}</span>
        </motion.button>
      </div>
    </div>
  </div>
</template>
