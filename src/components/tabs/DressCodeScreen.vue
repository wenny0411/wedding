<script setup>
import { onMounted, useTemplateRef } from 'vue'
import gsap from 'gsap'
import FloatingPetals from '../ui/FloatingPetals.vue'
import dresscode from '../../data/dresscode.json'

const headerRef = useTemplateRef('header')
const introRef = useTemplateRef('intro')
const paletteRef = useTemplateRef('palette')
const closingRef = useTemplateRef('closing')

function textOn(hex) {
  const n = parseInt(hex.slice(1), 16)
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  return lum > 0.6 ? '#5a4632' : '#ffffff'
}

onMounted(() => {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.fromTo(headerRef.value, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5 })
    .fromTo(introRef.value, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.25')
    .fromTo(
      paletteRef.value.children,
      { opacity: 0, y: 16, scale: 0.85 },
      { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.06, ease: 'back.out(1.8)' },
      '-=0.2'
    )
    .fromTo(closingRef.value, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.1')
})
</script>

<template>
  <div class="relative flex h-full flex-col overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--color-ivory-deep),_var(--color-ivory)_60%)] px-6 pb-6 pt-8">
    <FloatingPetals :count="6" tone="leaf" />

    <div ref="header" class="relative text-center">
      <p class="font-display text-sm italic tracking-[0.3em] text-leaf-deep uppercase">Dress Code</p>
      <h1 class="mt-2 font-serif-tc text-2xl font-semibold text-ink">穿搭建議</h1>
    </div>

    <p ref="intro" class="relative mt-5 text-center text-sm leading-relaxed text-ink-soft lg:mx-auto lg:max-w-2xl">
      {{ dresscode.intro }}
    </p>

    <div
      ref="palette"
      class="relative mt-6 flex min-h-0 w-full flex-1 overflow-hidden lg:mx-auto lg:max-w-3xl rounded-3xl shadow-md ring-1 ring-black/10"
    >
      <div
        v-for="c in dresscode.colors"
        :key="c.hex"
        class="flex flex-1 flex-col items-center justify-between px-1 py-6"
        :style="{ background: c.hex, color: textOn(c.hex) }"
      >
        <span class="font-serif-tc text-base font-semibold tracking-[0.3em] [writing-mode:vertical-rl]">{{ c.name }}</span>
        <span class="font-display text-xs tracking-wider opacity-80 [writing-mode:vertical-rl]">{{ c.hex }}</span>
      </div>
    </div>

    <p ref="closing" class="relative mt-5 text-center font-serif-tc text-sm leading-relaxed tracking-wider text-ink-soft">
      {{ dresscode.closing }}
    </p>
  </div>
</template>
