import { create } from 'zustand'

interface LessonStore {
  activeLessonId: string | null
  isLive: boolean
  elapsedSeconds: number
  setActiveLessonId: (id: string | null) => void
  setIsLive: (live: boolean) => void
  setElapsedSeconds: (seconds: number) => void
}

export const useLessonStore = create<LessonStore>((set) => ({
  activeLessonId: null,
  isLive: false,
  elapsedSeconds: 0,
  setActiveLessonId: (id) => set({ activeLessonId: id }),
  setIsLive: (live) => set({ isLive: live }),
  setElapsedSeconds: (seconds) => set({ elapsedSeconds: seconds }),
}))
