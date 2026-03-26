import { create } from 'zustand'

type Section = 'lessons' | 'exercises' | 'students' | 'vocabulary' | 'settings'

interface UIStore {
  activeSection: Section
  sidePanelTab: 'vocab' | 'grammar' | 'notes'
  setActiveSection: (section: Section) => void
  setSidePanelTab: (tab: 'vocab' | 'grammar' | 'notes') => void
}

export const useUIStore = create<UIStore>((set) => ({
  activeSection: 'lessons',
  sidePanelTab: 'vocab',
  setActiveSection: (section) => set({ activeSection: section }),
  setSidePanelTab: (tab) => set({ sidePanelTab: tab }),
}))
