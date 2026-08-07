<script setup>
import { computed, nextTick, onMounted, useTemplateRef } from 'vue'
import gsap from 'gsap'
import SeatingMap from '../SeatingMap.vue'
import { useGuestFlow } from '../../composables/useGuestFlow'
import { useConfetti } from '../../composables/useConfetti'

const { selectedSide, selectedGuest, selectedTable, tablemateCount, reset, backToSide } = useGuestFlow()
const { burst } = useConfetti()

const tone = computed(() => (selectedSide.value === 'groom' ? 'groom' : 'bride'))

const cardRef = useTemplateRef('card')
const kickerRef = useTemplateRef('kicker')
const nameRef = useTemplateRef('name')
const badgeRef = useTemplateRef('badge')
const metaRef = useTemplateRef('meta')
const mapWrapRef = useTemplateRef('mapWrap')
const confettiRef = useTemplateRef('confetti')

onMounted(async () => {
  await nextTick()
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.fromTo(cardRef.value, { opacity: 0, y: 26, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.6 })
    .fromTo(kickerRef.value, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, '-=0.25')
    .fromTo(nameRef.value, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45 }, '-=0.2')
    .fromTo(
      badgeRef.value,
      { opacity: 0, scale: 0.5, rotate: -8 },
      { opacity: 1, scale: 1, rotate: 0, duration: 0.55, ease: 'back.out(2.2)' },
      '-=0.15'
    )
    .fromTo(metaRef.value, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, '-=0.2')
    .fromTo(mapWrapRef.value, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.1')
    .add(() => burst(confettiRef.value), '-=0.35')
})
</script>

<template>
  <div class="min-h-full bg-[radial-gradient(ellipse_at_top,_var(--color-ivory-deep),_var(--color-ivory)_60%)] px-6 pb-10 pt-8">
    <button class="flex w-fit items-center gap-1 text-sm text-ink-soft" @click="backToSide">
      <span aria-hidden="true">←</span> 重新選擇姓名
    </button>

    <div
      ref="card"
      class="relative mt-5 overflow-hidden rounded-3xl bg-paper p-7 text-center shadow-lg ring-1 ring-black/5"
    >
      <div ref="confetti" class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true" />

      <p ref="kicker" class="font-display text-sm italic tracking-[0.3em] text-leaf-deep uppercase">
        Seat Found
      </p>
      <p ref="name" class="mt-3 font-serif-tc text-2xl font-semibold text-ink">
        {{ selectedGuest?.name }} <span class="text-base font-normal text-ink-soft">您好</span>
      </p>

      <div
        ref="badge"
        class="mx-auto mt-6 flex h-28 w-28 flex-col items-center justify-center rounded-full text-paper shadow-md"
        :class="tone === 'groom' ? 'bg-gradient-to-br from-groom to-groom-soft' : 'bg-gradient-to-br from-bride to-bride-soft'"
      >
        <span class="text-xs tracking-widest opacity-80">您的桌次</span>
        <span class="font-serif-tc text-3xl font-bold">{{ selectedTable?.number }}</span>
      </div>

      <p ref="meta" class="mt-5 text-sm text-ink-soft">
        {{ selectedGuest?.relation }}　·　同桌共 {{ tablemateCount }} 位賓客
      </p>
    </div>

    <div ref="mapWrap" class="mt-6">
      <p class="mb-2 text-center text-sm text-ink-soft">座位地圖 — 已為您標示位置</p>
      <SeatingMap
        v-if="selectedTable"
        :key="selectedTable.id"
        class="h-[440px]"
        :highlight-table-id="selectedTable.id"
        :tone="tone"
      />
    </div>

    <button
      class="mx-auto mt-8 block w-fit rounded-full border border-leaf-soft px-8 py-2.5 text-sm font-medium text-leaf-deep"
      @click="reset"
    >
      重新查詢
    </button>
  </div>
</template>
