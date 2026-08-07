import { ref, onMounted, onBeforeUnmount } from 'vue'

export function useCountdown(targetISO) {
  const target = new Date(targetISO).getTime()
  const days = ref(0)
  const hours = ref(0)
  const minutes = ref(0)
  const isPast = ref(false)

  function tick() {
    const diff = target - Date.now()
    if (diff <= 0) {
      isPast.value = true
      days.value = 0
      hours.value = 0
      minutes.value = 0
      return
    }
    isPast.value = false
    days.value = Math.floor(diff / 86400000)
    hours.value = Math.floor((diff % 86400000) / 3600000)
    minutes.value = Math.floor((diff % 3600000) / 60000)
  }

  let timer
  onMounted(() => {
    tick()
    timer = setInterval(tick, 60000)
  })
  onBeforeUnmount(() => clearInterval(timer))

  return { days, hours, minutes, isPast }
}
