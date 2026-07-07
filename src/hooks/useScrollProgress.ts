import { createContext, useContext, useRef, type MutableRefObject } from 'react'

export interface ScrollProgressContextValue {
  progressRef: MutableRefObject<number>
  reducedMotion: boolean
}

export const ScrollProgressContext = createContext<ScrollProgressContextValue | null>(null)

export function useScrollProgress() {
  const ctx = useContext(ScrollProgressContext)
  if (!ctx) {
    throw new Error('useScrollProgress must be used within ScrollProgressProvider')
  }
  return ctx
}

export function useScrollProgressRef() {
  const progressRef = useRef(0)
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return { progressRef, reducedMotion }
}
