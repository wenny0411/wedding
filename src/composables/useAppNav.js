import { ref } from 'vue'

export const TABS = [
  { id: 'home', label: '首頁' },
  { id: 'timeline', label: '流程' },
  { id: 'dresscode', label: 'Dress Code' },
  { id: 'traffic', label: '交通' },
  { id: 'album', label: '相簿' },
  { id: 'seat', label: '座位查詢' },
]

const activeTab = ref('home')

function goTab(tab) {
  activeTab.value = tab
}

export function useAppNav() {
  return { activeTab, goTab, TABS }
}
