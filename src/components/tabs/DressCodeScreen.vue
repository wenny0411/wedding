<script setup>
import { onMounted, useTemplateRef } from 'vue'
import gsap from 'gsap'
import FloatingPetals from '../ui/FloatingPetals.vue'
import dresscode from '../../data/dresscode.json'

const headerRef = useTemplateRef('header')
const introRef = useTemplateRef('intro')
const swatchesRef = useTemplateRef('swatches')
const notesRef = useTemplateRef('notes')

onMounted(() => {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.fromTo(headerRef.value, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5 })
    .fromTo(introRef.value, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.25')
    .fromTo(
      swatchesRef.value.children,
      { opacity: 0, y: 16, scale: 0.85 },
      { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.06, ease: 'back.out(1.8)' },
      '-=0.2'
    )
    .fromTo(notesRef.value.children, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.1 }, '-=0.2')
})
</script>

<template>
  <div class="relative min-h-full overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--color-ivory-deep),_var(--color-ivory)_60%)] px-6 pb-10 pt-8">
    <FloatingPetals :count="6" tone="leaf" />

    <div ref="header" class="relative text-center">
      <p class="font-display text-sm italic tracking-[0.3em] text-leaf-deep uppercase">Dress Code</p>
      <h1 class="mt-2 font-serif-tc text-2xl font-semibold text-ink">穿搭建議</h1>
    </div>

    <p ref="intro" class="relative mt-6 text-center text-sm leading-relaxed text-ink-soft">
      {{ dresscode.intro }}
    </p>

    <div ref="swatches" class="relative mt-7 grid grid-cols-3 gap-4">
      <div v-for="c in dresscode.colors" :key="c.hex" class="flex flex-col items-center gap-2">
        <span
          class="h-14 w-14 rounded-full shadow-sm ring-1 ring-black/10"
          :style="{ background: c.hex }"
        />
        <span class="text-xs text-ink-soft">{{ c.name }}</span>
      </div>
    </div>

    <div ref="notes" class="relative mt-9 flex flex-col gap-4">
      <div class="rounded-2xl bg-paper p-5 shadow-sm ring-1 ring-black/5">
        <p class="flex items-center gap-2 font-serif-tc text-base font-semibold text-leaf-deep">
          <span class="flex h-5 w-5 items-center justify-center rounded-full bg-leaf-deep text-xs text-paper">✓</span>
          建議穿搭
        </p>
        <ul class="mt-3 flex flex-col gap-1.5 text-sm text-ink-soft">
          <li v-for="item in dresscode.dos" :key="item">・{{ item }}</li>
        </ul>
      </div>

      <div class="rounded-2xl bg-paper p-5 shadow-sm ring-1 ring-black/5">
        <p class="flex items-center gap-2 font-serif-tc text-base font-semibold text-bride">
          <span class="flex h-5 w-5 items-center justify-center rounded-full bg-bride text-xs text-paper">✕</span>
          請避免
        </p>
        <ul class="mt-3 flex flex-col gap-1.5 text-sm text-ink-soft">
          <li v-for="item in dresscode.donts" :key="item">・{{ item }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>
