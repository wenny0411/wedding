<script setup>
import { onMounted, useTemplateRef } from 'vue'
import gsap from 'gsap'
import FloatingPetals from '../ui/FloatingPetals.vue'
import timeline from '../../data/timeline.json'

const headerRef = useTemplateRef('header')
const lineRef = useTemplateRef('line')
const itemsRef = useTemplateRef('items')

onMounted(() => {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.fromTo(headerRef.value, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5 })
    .fromTo(lineRef.value, { scaleY: 0 }, { scaleY: 1, duration: 1, transformOrigin: 'top' }, '-=0.15')
    .fromTo(
      itemsRef.value.children,
      { opacity: 0, x: -18 },
      { opacity: 1, x: 0, duration: 0.5, stagger: 0.12 },
      '-=0.7'
    )
})
</script>

<template>
  <div class="relative min-h-full overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--color-ivory-deep),_var(--color-ivory)_60%)] px-6 pb-10 pt-8">
    <FloatingPetals :count="6" tone="leaf" />

    <div ref="header" class="relative text-center">
      <p class="font-display text-sm italic tracking-[0.3em] text-leaf-deep uppercase">Our Schedule</p>
      <h1 class="mt-2 font-serif-tc text-2xl font-semibold text-ink">婚禮流程</h1>
    </div>

    <div class="relative mt-10 pl-2 lg:mx-auto lg:max-w-xl">
      <div ref="line" class="absolute left-[15px] top-1 h-[calc(100%-8px)] w-px bg-leaf-soft" />

      <ul ref="items" class="flex flex-col gap-7">
        <li v-for="item in timeline" :key="item.time" class="relative flex gap-4 pl-8">
          <span class="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-leaf-deep text-paper shadow-sm">
            <span class="h-2 w-2 rounded-full bg-paper" />
          </span>
          <div class="flex-1 rounded-2xl bg-paper p-4 shadow-sm ring-1 ring-black/5">
            <p class="font-serif-tc text-lg font-semibold text-leaf-deep">{{ item.time }}</p>
            <p class="mt-0.5 font-serif-tc text-base font-medium text-ink">{{ item.title }}</p>
            <p class="mt-1 text-sm text-ink-soft">{{ item.desc }}</p>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>
