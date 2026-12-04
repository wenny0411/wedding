<script setup>
import { computed, nextTick, onMounted, ref, useTemplateRef } from 'vue'
import gsap from 'gsap'
import SeatingMap from '../SeatingMap.vue'
import { useGuestFlow } from '../../composables/useGuestFlow'
import { useConfetti } from '../../composables/useConfetti'

const { selectedSide, selectedGuest, selectedTable, tablemateCount, reset, backToSide } = useGuestFlow()
const { burst } = useConfetti()

const tone = computed(() => (selectedSide.value === 'groom' ? 'groom' : 'bride'))

// 第一階段：只顯示「您的桌次」；按下按鈕後才進入座位地圖
const showMap = ref(false)

const tableLabel = computed(() => {
  const n = selectedTable.value?.number
  return typeof n === 'number' ? `第 ${n} 桌` : n
})

const cardRef = useTemplateRef('card')
const kickerRef = useTemplateRef('kicker')
const nameRef = useTemplateRef('name')
const badgeRef = useTemplateRef('badge')
const metaRef = useTemplateRef('meta')
const ctaRef = useTemplateRef('cta')
const confettiRef = useTemplateRef('confetti')
const mapWrapRef = useTemplateRef('mapWrap')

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
    .fromTo(ctaRef.value, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45 }, '-=0.1')
    .add(() => burst(confettiRef.value), '-=0.35')
})

async function openMap() {
  showMap.value = true
  await nextTick()
  if (mapWrapRef.value) {
    gsap.fromTo(mapWrapRef.value, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
  }
}
</script>

<template>
  <!-- 手機：桌次 → 按鈕 → 座位圖（兩個畫面）；電腦（lg 以上）：左邊桌次、右邊座位圖同時顯示 -->
  <div
    class="flex h-full flex-col overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--color-ivory-deep),_var(--color-ivory)_60%)] lg:flex-row lg:gap-8 lg:px-10 lg:py-8"
  >
    <!-- 桌次 -->
    <div
      :class="showMap ? 'hidden lg:flex' : 'flex'"
      class="min-h-0 flex-1 flex-col px-6 pb-6 pt-6 lg:w-[24rem] lg:flex-none lg:p-0"
    >
      <button class="flex w-fit items-center gap-1 text-sm text-ink-soft" @click="backToSide">
        <span aria-hidden="true">←</span> 重新選擇姓名
      </button>

      <div class="flex min-h-0 flex-1 flex-col justify-center">
        <div
          ref="card"
          class="relative overflow-hidden rounded-3xl bg-paper p-7 text-center shadow-lg ring-1 ring-black/5"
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
            class="mx-auto mt-6 flex h-32 w-32 flex-col items-center justify-center rounded-full text-paper shadow-md"
            :class="tone === 'groom' ? 'bg-gradient-to-br from-groom to-groom-soft' : 'bg-gradient-to-br from-bride to-bride-soft'"
          >
            <span class="text-xs tracking-widest opacity-80">您的桌次</span>
            <span class="font-serif-tc text-4xl font-bold">{{ selectedTable?.number }}</span>
          </div>

          <p ref="meta" class="mt-5 text-sm text-ink-soft">
            {{ selectedGuest?.relation }}　·　同桌共 {{ tablemateCount }} 位賓客
          </p>
        </div>

        <button
          ref="cta"
          class="mx-auto mt-6 w-full max-w-xs rounded-full bg-gradient-to-r from-leaf-deep to-leaf px-9 py-3.5 text-base font-medium tracking-wide text-paper shadow-lg shadow-leaf-deep/20 active:scale-[0.97] lg:hidden"
          @click="openMap"
        >
          查看座位圖
        </button>
        <button class="mx-auto mt-3 block text-sm text-ink-soft lg:mt-6 lg:rounded-full lg:border lg:border-leaf-soft lg:px-8 lg:py-2.5 lg:font-medium lg:text-leaf-deep" @click="reset">
          重新查詢
        </button>
      </div>
    </div>

    <!-- 座位地圖 -->
    <div
      :class="showMap ? 'flex' : 'hidden lg:flex'"
      class="min-h-0 flex-1 flex-col px-5 pb-4 pt-5 lg:p-0"
    >
      <div class="flex items-center justify-between text-sm text-ink-soft lg:hidden">
        <button class="flex w-fit items-center gap-1" @click="showMap = false">
          <span aria-hidden="true">←</span> 返回桌次
        </button>
        <button class="rounded-full border border-leaf-soft px-4 py-1 text-xs font-medium text-leaf-deep" @click="reset">
          重新查詢
        </button>
      </div>

      <div
        class="mt-3 flex shrink-0 items-center justify-between gap-3 rounded-2xl bg-paper px-5 py-3 shadow-sm ring-1 ring-black/5 lg:hidden"
      >
        <p class="font-serif-tc text-base font-semibold text-ink">
          {{ selectedGuest?.name }}
          <span class="text-xs font-normal text-ink-soft">　同桌共 {{ tablemateCount }} 位賓客</span>
        </p>
        <span
          class="shrink-0 rounded-full px-4 py-1 font-serif-tc text-sm font-bold text-paper"
          :class="tone === 'groom' ? 'bg-groom' : 'bg-bride'"
        >
          {{ tableLabel }}
        </span>
      </div>

      <div ref="mapWrap" class="mt-3 flex min-h-0 flex-1 flex-col lg:mt-0">
        <p class="mb-1.5 text-center text-xs text-ink-soft lg:text-sm">座位地圖 — 已為您標示位置</p>
        <SeatingMap
          v-if="selectedTable"
          :key="selectedTable.id"
          class="min-h-0 flex-1"
          :highlight-table-id="selectedTable.id"
          :tone="tone"
        />
      </div>
    </div>
  </div>
</template>
