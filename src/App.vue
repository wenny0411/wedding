<script setup>
import { computed } from 'vue'
import { useAppNav } from './composables/useAppNav'
import { useGuestFlow } from './composables/useGuestFlow'
import TabBar from './components/nav/TabBar.vue'
import HomeScreen from './components/tabs/HomeScreen.vue'
import TimelineScreen from './components/tabs/TimelineScreen.vue'
import DressCodeScreen from './components/tabs/DressCodeScreen.vue'
import TrafficScreen from './components/tabs/TrafficScreen.vue'
import AlbumScreen from './components/tabs/AlbumScreen.vue'
import SideSelectScreen from './components/screens/SideSelectScreen.vue'
import NameSelectScreen from './components/screens/NameSelectScreen.vue'
import SeatResultScreen from './components/screens/SeatResultScreen.vue'

const { activeTab } = useAppNav()
const { step } = useGuestFlow()

const infoTabs = {
  home: HomeScreen,
  timeline: TimelineScreen,
  dresscode: DressCodeScreen,
  traffic: TrafficScreen,
  album: AlbumScreen,
}

const seatSteps = {
  side: SideSelectScreen,
  name: NameSelectScreen,
  result: SeatResultScreen,
}

const currentScreen = computed(() =>
  activeTab.value === 'seat' ? seatSteps[step.value] : infoTabs[activeTab.value]
)

const transitionKey = computed(() => (activeTab.value === 'seat' ? `seat-${step.value}` : activeTab.value))
</script>

<template>
  <div class="mx-auto flex h-dvh max-w-md flex-col overflow-hidden bg-ivory lg:max-w-5xl lg:flex-col-reverse lg:shadow-xl lg:ring-1 lg:ring-black/5">
    <div class="min-h-0 flex-1 overflow-y-auto">
      <Transition name="screen" mode="out-in">
        <component :is="currentScreen" :key="transitionKey" />
      </Transition>
    </div>
    <TabBar />
  </div>
</template>

<style>
.screen-enter-active,
.screen-leave-active {
  transition:
    opacity 0.28s ease,
    transform 0.28s ease;
}
.screen-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.screen-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
