<script setup>
import { motion } from 'motion-v'
import FloatingPetals from '../ui/FloatingPetals.vue'
import config from '../../data/config.json'
import { useGuestFlow } from '../../composables/useGuestFlow'
import { useAppNav } from '../../composables/useAppNav'

const { selectSide } = useGuestFlow()
const { goTab } = useAppNav()
</script>

<template>
  <div class="relative flex h-full flex-col overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--color-ivory-deep),_var(--color-ivory)_60%)] px-6 pb-6 pt-6">
    <FloatingPetals :count="8" tone="leaf" />

    <button
      class="relative z-10 flex w-fit items-center gap-1 text-sm text-ink-soft"
      @click="goTab('home')"
    >
      <span aria-hidden="true">←</span> 返回
    </button>

    <div class="relative z-10 mt-4 text-center">
      <p class="font-display text-sm italic tracking-[0.3em] text-leaf-deep uppercase">Please Select</p>
      <h1 class="mt-2 font-serif-tc text-2xl font-semibold text-ink">請選擇您是哪一方的賓客</h1>
      <p class="mt-1 text-sm text-ink-soft">{{ config.groomName }} & {{ config.brideName }} 誠摯歡迎您</p>
    </div>

    <div class="relative z-10 mt-5 flex min-h-0 flex-1 flex-col justify-center gap-4 lg:mx-auto lg:w-full lg:max-w-3xl lg:flex-row lg:items-center lg:gap-6">
      <motion.button
        class="group relative overflow-hidden rounded-3xl bg-groom-tint p-5 text-left lg:flex-1 lg:p-8 shadow-sm"
        :initial="{ opacity: 0, x: -50 }"
        :animate="{ opacity: 1, x: 0 }"
        :transition="{ duration: 0.6, ease: 'easeOut' }"
        :while-tap="{ scale: 0.97 }"
        @click="selectSide('groom')"
      >
        <div class="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-groom/10" aria-hidden="true" />
        <svg class="h-10 w-10 text-groom" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
          <path d="M12 3l3 3-3 2-3-2 3-3z" stroke-linejoin="round" />
          <path d="M6 8l6 3 6-3v10a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V8z" stroke-linejoin="round" />
          <path d="M12 11v7" />
        </svg>
        <p class="mt-2 font-display text-lg italic text-groom-soft">Groom's Side</p>
        <p class="mt-1 font-serif-tc text-xl font-semibold text-groom">男方賓客</p>
        <p class="mt-1 text-sm text-ink-soft">新郎 {{ config.groomName }} 的親友</p>
      </motion.button>

      <motion.button
        class="group relative overflow-hidden rounded-3xl bg-bride-tint p-5 text-left lg:flex-1 lg:p-8 shadow-sm"
        :initial="{ opacity: 0, x: 50 }"
        :animate="{ opacity: 1, x: 0 }"
        :transition="{ duration: 0.6, ease: 'easeOut', delay: 0.12 }"
        :while-tap="{ scale: 0.97 }"
        @click="selectSide('bride')"
      >
        <div class="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-bride/10" aria-hidden="true" />
        <svg class="h-10 w-10 text-bride" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
          <path d="M12 4a2 2 0 110 4 2 2 0 010-4z" />
          <path d="M12 8c-3 2-3 5-6 6 2 3 4 5 6 5s4-2 6-5c-3-1-3-4-6-6z" stroke-linejoin="round" />
        </svg>
        <p class="mt-2 font-display text-lg italic text-bride-soft">Bride's Side</p>
        <p class="mt-1 font-serif-tc text-xl font-semibold text-bride">女方賓客</p>
        <p class="mt-1 text-sm text-ink-soft">新娘 {{ config.brideName }} 的親友</p>
      </motion.button>
    </div>
  </div>
</template>
