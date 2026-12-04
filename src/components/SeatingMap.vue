<script setup>
import { onMounted, onBeforeUnmount, ref, useTemplateRef, watch } from 'vue'
import gsap from 'gsap'
import tablesData from '../data/tables.json'

const props = defineProps({
  highlightTableId: { type: String, required: true },
  tone: { type: String, default: 'groom' }, // groom | bride
})

const { viewBox, stage, entrance, tables } = tablesData
const groupRef = useTemplateRef('mapGroup')
const wrapRef = useTemplateRef('wrap')
const isOverview = ref(true) // 預設顯示整場座位圖，按鈕可放大到自己的桌次

function highlightedTable() {
  return tables.find((t) => t.id === props.highlightTableId) || null
}

function focusOnTable(instant = false) {
  const table = highlightedTable()
  if (!table || !groupRef.value) return
  const targetX = viewBox.w / 2 - table.x
  const targetY = viewBox.h * 0.38 - table.y
  gsap.to(groupRef.value, {
    duration: instant ? 0 : 1.5,
    ease: 'power3.inOut',
    svgOrigin: `${table.x} ${table.y}`,
    scale: 1.7,
    x: targetX,
    y: targetY,
    onStart: () => {
      isOverview.value = false
    },
  })
}

function showOverview() {
  if (!groupRef.value) return
  isOverview.value = true
  gsap.to(groupRef.value, {
    duration: 1,
    ease: 'power2.inOut',
    scale: 1,
    x: 0,
    y: 0,
  })
}

function toggle() {
  if (isOverview.value) focusOnTable()
  else showOverview()
}

let ctx
onMounted(() => {
  ctx = gsap.context(() => {
    gsap.fromTo(wrapRef.value, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'power2.out' })
  })
})

watch(
  () => props.highlightTableId,
  () => showOverview()
)

onBeforeUnmount(() => ctx && ctx.revert())

defineExpose({ showOverview, focusOnTable })
</script>

<template>
  <div ref="wrap" class="relative">
    <svg
      class="absolute inset-0 h-full w-full touch-none rounded-2xl bg-paper ring-1 ring-black/5"
      :viewBox="`0 0 ${viewBox.w} ${viewBox.h}`"
      preserveAspectRatio="xMidYMid meet"
    >
      <g ref="mapGroup">
        <!-- stage -->
        <rect
          :x="stage.x"
          :y="stage.y"
          :width="stage.w"
          :height="stage.h"
          rx="8"
          stroke-dasharray="4 3"
          :style="{ fill: 'var(--color-ink)', fillOpacity: 0.08, stroke: 'var(--color-ink-soft)', strokeOpacity: 0.35 }"
        />
        <text
          :x="stage.x + stage.w / 2"
          :y="stage.y + stage.h / 2 + 4"
          text-anchor="middle"
          font-size="11"
          :style="{ fill: 'var(--color-ink-soft)' }"
        >
          {{ stage.label }}
        </text>

        <!-- tables -->
        <g v-for="t in tables" :key="t.id">
          <template v-if="t.id === highlightTableId">
            <circle
              :cx="t.x"
              :cy="t.y"
              :r="(t.r || 24) + 6"
              stroke-width="2"
              class="animate-ping"
              :style="{
                fill: 'none',
                stroke: tone === 'groom' ? 'var(--color-groom)' : 'var(--color-bride)',
                opacity: 0.55,
                transformOrigin: 'center',
                transformBox: 'fill-box',
              }"
            />
          </template>

          <rect
            v-if="t.shape === 'rect'"
            :x="t.x - t.w / 2"
            :y="t.y - t.h / 2"
            :width="t.w"
            :height="t.h"
            :rx="t.r"
            :stroke-width="t.id === highlightTableId ? 2 : 1"
            :style="{
              fill: t.id === highlightTableId ? (tone === 'groom' ? 'var(--color-groom)' : 'var(--color-bride)') : 'var(--color-ivory-deep)',
              stroke: t.id === highlightTableId ? 'var(--color-leaf-deep)' : 'var(--color-ink-soft)',
              strokeOpacity: 0.6,
            }"
          />
          <circle
            v-else
            :cx="t.x"
            :cy="t.y"
            :r="t.r"
            :stroke-width="t.id === highlightTableId ? 2.5 : 1"
            :style="{
              fill: t.id === highlightTableId ? (tone === 'groom' ? 'var(--color-groom)' : 'var(--color-bride)') : 'var(--color-ivory-deep)',
              stroke: t.id === highlightTableId ? 'var(--color-leaf-deep)' : 'var(--color-ink-soft)',
              strokeOpacity: 0.6,
            }"
          />

          <text
            :x="t.x"
            :y="t.y + 4"
            text-anchor="middle"
            :font-size="t.id === highlightTableId ? 13 : 11"
            :font-weight="t.id === highlightTableId ? 700 : 500"
            :style="{ fill: t.id === highlightTableId ? 'var(--color-paper)' : 'var(--color-ink-soft)' }"
          >
            {{ t.number }}
          </text>
        </g>

        <!-- entrance -->
        <text
          :x="entrance.x"
          :y="entrance.y"
          text-anchor="middle"
          font-size="11"
          :style="{ fill: 'var(--color-ink-soft)' }"
        >
          ▲ {{ entrance.label }}
        </text>
      </g>
    </svg>

    <button
      class="absolute bottom-3 right-3 rounded-full bg-paper/90 px-3.5 py-1.5 text-xs font-medium text-ink-soft shadow ring-1 ring-black/5 backdrop-blur"
      @click="toggle"
    >
      {{ isOverview ? '放大我的座位' : '查看整場座位圖' }}
    </button>
  </div>
</template>
