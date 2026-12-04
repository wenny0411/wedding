<script setup>
import { computed, onMounted, ref, useTemplateRef } from 'vue'
import gsap from 'gsap'
import album from '../../data/album.json'

const headerRef = useTemplateRef('header')
const gridRef = useTemplateRef('grid')

const activeIndex = ref(null)
const activePhoto = computed(() => (activeIndex.value === null ? null : album[activeIndex.value]))

function open(i) {
  activeIndex.value = i
}
function close() {
  activeIndex.value = null
}
function next() {
  activeIndex.value = (activeIndex.value + 1) % album.length
}
function prev() {
  activeIndex.value = (activeIndex.value - 1 + album.length) % album.length
}

onMounted(() => {
  gsap.fromTo(headerRef.value, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' })
  gsap.fromTo(
    gridRef.value.children,
    { opacity: 0, y: 18, scale: 0.96 },
    { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out', delay: 0.15 }
  )
})
</script>

<template>
  <div class="relative min-h-full bg-[radial-gradient(ellipse_at_top,_var(--color-ivory-deep),_var(--color-ivory)_60%)] px-6 pb-10 pt-8">
    <div ref="header" class="text-center">
      <p class="font-display text-sm italic tracking-[0.3em] text-leaf-deep uppercase">Our Album</p>
      <h1 class="mt-2 font-serif-tc text-2xl font-semibold text-ink">婚禮相簿</h1>
      <p class="mt-1 text-xs text-ink-soft">點擊照片可放大瀏覽</p>
    </div>

    <div ref="grid" class="mt-7 columns-2 gap-3 lg:columns-4">
      <button
        v-for="(photo, i) in album"
        :key="photo.id"
        class="mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/5"
        @click="open(i)"
      >
        <div
          class="relative flex w-full items-end"
          :class="photo.h"
          :style="{ background: `linear-gradient(155deg, ${photo.from}, ${photo.to})` }"
        >
          <svg
            class="absolute inset-0 m-auto h-8 w-8 text-paper/40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.4"
          >
            <rect x="3" y="6" width="18" height="13" rx="2" />
            <circle cx="12" cy="12.5" r="3.2" />
            <path d="M8 6l1.5-2h5L16 6" />
          </svg>
          <p class="relative w-full bg-gradient-to-t from-black/45 to-transparent px-3 py-2.5 text-left text-xs text-paper">
            {{ photo.caption }}
          </p>
        </div>
      </button>
    </div>

    <Transition name="lightbox">
      <div
        v-if="activePhoto"
        class="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 px-6 backdrop-blur-sm"
        @click.self="close"
      >
        <div class="relative w-full max-w-sm overflow-hidden rounded-3xl shadow-2xl">
          <div
            class="flex h-80 w-full items-end"
            :style="{ background: `linear-gradient(155deg, ${activePhoto.from}, ${activePhoto.to})` }"
          >
            <p class="w-full bg-gradient-to-t from-black/55 to-transparent px-4 py-3 font-serif-tc text-base text-paper">
              {{ activePhoto.caption }}
            </p>
          </div>
        </div>

        <div class="mt-5 flex items-center gap-8">
          <button class="text-2xl text-paper/80" @click="prev">‹</button>
          <button
            class="rounded-full bg-paper/15 px-4 py-1.5 text-xs text-paper"
            @click="close"
          >
            關閉
          </button>
          <button class="text-2xl text-paper/80" @click="next">›</button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.25s ease;
}
.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}
</style>
