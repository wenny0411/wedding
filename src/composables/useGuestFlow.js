import { ref, computed } from 'vue'
import guestList from '../data/guests.json'
import tablesData from '../data/tables.json'

const STEPS = ['side', 'name', 'result']

const step = ref('side')
const selectedSide = ref(null)
const selectedGuest = ref(null)
const searchQuery = ref('')

function selectSide(side) {
  selectedSide.value = side
  searchQuery.value = ''
  step.value = 'name'
}

function selectGuest(guest) {
  selectedGuest.value = guest
  step.value = 'result'
}

function backToSide() {
  selectedGuest.value = null
  step.value = 'side'
}

function reset() {
  step.value = 'side'
  selectedSide.value = null
  selectedGuest.value = null
  searchQuery.value = ''
}

const guestsForSide = computed(() =>
  guestList.filter((g) => g.side === selectedSide.value)
)

const filteredGuests = computed(() => {
  const q = searchQuery.value.trim()
  if (!q) return guestsForSide.value
  return guestsForSide.value.filter((g) => g.name.includes(q))
})

const selectedTable = computed(() => {
  if (!selectedGuest.value) return null
  return tablesData.tables.find((t) => t.id === selectedGuest.value.tableId) || null
})

const tablemateCount = computed(() => {
  if (!selectedGuest.value) return 0
  return guestList.filter((g) => g.tableId === selectedGuest.value.tableId).length
})

export function useGuestFlow() {
  return {
    STEPS,
    step,
    selectedSide,
    selectedGuest,
    searchQuery,
    guestsForSide,
    filteredGuests,
    selectedTable,
    tablemateCount,
    selectSide,
    selectGuest,
    backToSide,
    reset,
  }
}
