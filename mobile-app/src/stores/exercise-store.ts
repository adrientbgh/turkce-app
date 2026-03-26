import { create } from 'zustand'

interface ExerciseStore {
  currentExerciseId: string | null
  setCurrentExerciseId: (id: string | null) => void
}

export const useExerciseStore = create<ExerciseStore>((set) => ({
  currentExerciseId: null,
  setCurrentExerciseId: (id) => set({ currentExerciseId: id }),
}))
