<script setup>
import { motion } from 'motion-v'
import { useAppNav, TABS } from '../../composables/useAppNav'

const { activeTab, goTab } = useAppNav()

const ICONS = {
  home: 'M4 11.5L12 5l8 6.5M6 10v9a1 1 0 001 1h4v-6h2v6h4a1 1 0 001-1v-9',
  timeline: 'M8 3v3M16 3v3M4 9h16M5 6h14a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1z',
  dresscode: 'M9 4l3 2 3-2 4 3-2 3-2-1v9a1 1 0 01-1 1h-4a1 1 0 01-1-1v-9l-2 1-2-3z',
  traffic: 'M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10zM12 11.5a2 2 0 100-4 2 2 0 000 4z',
  album: 'M4 6a1 1 0 011-1h14a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V6zM4 16l4.5-5 3.5 4 2.5-3L20 16',
  seat: 'M7 3v11a2 2 0 002 2h6a2 2 0 002-2V3M7 21v-3M17 21v-3M9 3h6',
}
</script>

<template>
  <nav
    class="shrink-0 border-t border-leaf-soft/40 bg-paper/95 backdrop-blur lg:border-b lg:border-t-0"
    style="padding-bottom: env(safe-area-inset-bottom)"
  >
    <ul class="mx-auto flex max-w-md items-stretch justify-between px-1 lg:max-w-3xl">
      <li v-for="tab in TABS" :key="tab.id" class="flex-1">
        <motion.button
          class="flex w-full flex-col items-center gap-1 py-2.5 text-[11px] lg:flex-row lg:justify-center lg:gap-2 lg:py-4 lg:text-sm"
          :class="activeTab === tab.id ? 'text-leaf-deep' : 'text-ink-soft'"
          :while-tap="{ scale: 0.9 }"
          @click="goTab(tab.id)"
        >
          <svg
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            :stroke="activeTab === tab.id ? 'var(--color-leaf-deep)' : 'var(--color-ink-soft)'"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path :d="ICONS[tab.id]" />
          </svg>
          <span :class="activeTab === tab.id ? 'font-medium' : ''">{{ tab.label }}</span>
          <span
            class="h-1 w-1 rounded-full transition-opacity lg:hidden"
            :class="activeTab === tab.id ? 'bg-leaf-deep opacity-100' : 'opacity-0'"
          />
        </motion.button>
      </li>
    </ul>
  </nav>
</template>
