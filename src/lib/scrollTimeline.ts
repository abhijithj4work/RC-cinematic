import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { MutableRefObject } from 'react'

gsap.registerPlugin(ScrollTrigger)

export interface SectionConfig {
  id: string
  selector: string
}

export const sections: SectionConfig[] = [
  { id: 'hero', selector: '[data-section="hero"]' },
  { id: 'one-core', selector: '[data-section="one-core"]' },
  { id: 'data-flows', selector: '[data-section="data-flows"]' },
  { id: 'for-everyone', selector: '[data-section="for-everyone"]' },
  { id: 'redefined', selector: '[data-section="redefined"]' },
  { id: 'cta', selector: '[data-section="cta"]' },
]

export function initScrollTimeline(
  progressRef: MutableRefObject<number>,
  reducedMotion: boolean,
  onProgressChange?: (progress: number) => void,
) {
  const container = document.querySelector('.scroll-container')
  if (!container) return () => {}

  const master = ScrollTrigger.create({
    trigger: container,
    start: 'top top',
    end: 'bottom bottom',
    scrub: reducedMotion ? false : 1,
    onUpdate: (self) => {
      progressRef.current = self.progress
      onProgressChange?.(self.progress)
    },
  })

  if (!reducedMotion) {
    sections.forEach(({ selector }) => {
      const section = document.querySelector(selector)
      const overlay = section?.querySelector('.section-overlay')
      if (!section || !overlay) return

      gsap.fromTo(
        overlay,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'bottom 40%',
            toggleActions: 'play reverse play reverse',
          },
        },
      )
    })

    const forEveryone = document.querySelector('[data-section="for-everyone"]')
    const beats = forEveryone?.querySelectorAll('[data-beat]')
    beats?.forEach((beat, i) => {
      gsap.fromTo(
        beat,
        { opacity: 0, x: i % 2 === 0 ? -30 : 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: forEveryone,
            start: `top+=${i * 25}% top`,
            end: `top+=${(i + 1) * 25}% top`,
            scrub: 1,
          },
        },
      )
    })
  } else {
    document.querySelectorAll('.section-overlay').forEach((el) => {
      gsap.set(el, { opacity: 1, y: 0 })
    })
    document.querySelectorAll('[data-beat]').forEach((el) => {
      gsap.set(el, { opacity: 1, x: 0 })
    })
  }

  ScrollTrigger.refresh()

  return () => {
    master.kill()
    ScrollTrigger.getAll().forEach((t) => t.kill())
  }
}
