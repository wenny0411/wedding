<script setup>
import { computed } from 'vue'
import { useGuestFlow } from '../../composables/useGuestFlow'

const { selectedSide, searchQuery, filteredGuests, selectGuest, backToSide } = useGuestFlow()

const sideLabel = computed(() => (selectedSide.value === 'groom' ? '男方賓客' : '女方賓客'))
const sideTone = computed(() => (selectedSide.value === 'groom' ? 'groom' : 'bride'))
</script>

<template>
  <div
    class="flex h-full flex-col overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--color-ivory-deep),_var(--color-ivory)_60%)] px-6 pb-6 pt-8"
  >
    <button class="flex w-fit items-center gap-1 text-sm text-ink-soft" @click="backToSide">
      <span aria-hidden="true">←</span> 返回
    </button>

    <div class="mt-5 text-center lg:w-full">
      <p
        class="mx-auto w-fit rounded-full px-4 py-1 font-display text-sm italic tracking-wider"
        :class="sideTone === 'groom' ? 'bg-groom-tint text-groom' : 'bg-bride-tint text-bride'"
      >
        {{ sideLabel }}
      </p>
      <h1 class="mt-3 font-serif-tc text-xl font-semibold text-ink">請找到您的姓名</h1>
    </div>

    <div class="relative mt-6 lg:mx-auto lg:w-full lg:max-w-xl">
      <svg
        class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/60"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" />
      </svg>
      <input
        v-model="searchQuery"
        type="text"
        inputmode="search"
        placeholder="輸入姓名搜尋"
        class="w-full rounded-full border border-leaf-soft/60 bg-paper py-3 pl-11 pr-4 text-base text-ink shadow-sm outline-none placeholder:text-ink-soft/50 focus:border-leaf"
      />
    </div>

    <div class="mt-4 min-h-0 flex-1 overflow-y-auto lg:mx-auto lg:w-full lg:max-w-xl">
      <TransitionGroup
        tag="ul"
        name="list"
        class="relative flex flex-col gap-2.5 pb-6"
      >
        <li v-for="guest in filteredGuests" :key="guest.id">
          <button
            class="flex w-full items-center justify-between rounded-2xl bg-paper px-5 py-4 text-left shadow-sm ring-1 ring-black/5 transition active:scale-[0.98]"
            @click="selectGuest(guest)"
          >
            <span>
              <span class="block font-serif-tc text-lg text-ink">{{ guest.name }}</span>
              <span v-if="guest.relation" class="mt-0.5 block text-xs text-ink-soft">{{ guest.relation }}</span>
            </span>
            <span
              class="text-lg"
              :class="sideTone === 'groom' ? 'text-groom-soft' : 'text-bride-soft'"
              aria-hidden="true"
              >→</span
            >
          </button>
        </li>
      </TransitionGroup>

      <p v-if="filteredGuests.length === 0" class="mt-16 text-center text-sm text-ink-soft">
        查無此姓名，請確認輸入是否正確
      </p>
    </div>
  </div>
</template>

<style scoped>
.list-enter-active {
  transition: all 0.3s ease;
}
.list-leave-active {
  transition: all 0.2s ease;
  position: absolute;
}
.list-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.list-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
.list-move {
  transition: transform 0.3s ease;
}
</style>
