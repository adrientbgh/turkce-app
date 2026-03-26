import { create } from 'zustand'

interface ProgressStore {
  totalXP: number
  currentStreak: number
  addXP: (amount: number) => void
  incrementStreak: () => void
}

export const useProgressStore = create<ProgressStore>((set) => ({
  totalXP: 340,
  currentStreak: 7,
  addXP: (amount) => set((state) => ({ totalXP: state.totalXP + amount })),
  incrementStreak: () => set((state) => ({ currentStreak: state.currentStreak + 1 })),
}))
