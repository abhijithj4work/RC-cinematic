import { useEffect, useState } from 'react'
import { ScrollProgressContext, useScrollProgressRef } from './hooks/useScrollProgress'
import { useLenis } from './hooks/useLenis'
import { initScrollTimeline } from './lib/scrollTimeline'
import { Scene } from './components/Scene'
import { ScrollSections } from './components/ScrollSections'
import { ScrollProgress } from './components/ScrollProgress'
import { Loader } from './components/Loader'

function App() {
  const { progressRef, reducedMotion } = useScrollProgressRef()
  const [loaderProgress, setLoaderProgress] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [loaderVisible, setLoaderVisible] = useState(true)

  useLenis(reducedMotion)

  useEffect(() => {
    const interval = setInterval(() => {
      setLoaderProgress((prev) => Math.min(prev + Math.random() * 15 + 5, 95))
    }, 120)

    const timer = setTimeout(() => {
      clearInterval(interval)
      setLoaderProgress(100)
      setLoaded(true)
      setTimeout(() => setLoaderVisible(false), 600)
    }, 1800)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (!loaded) return

    const cleanup = initScrollTimeline(progressRef, reducedMotion, setScrollProgress)
    return cleanup
  }, [loaded, progressRef, reducedMotion])

  return (
    <ScrollProgressContext.Provider value={{ progressRef, reducedMotion }}>
      <Loader progress={loaderProgress} visible={loaderVisible} />
      <div className="noise-overlay" />
      {loaded && (
        <>
          <Scene />
          <ScrollSections />
          <ScrollProgress progress={scrollProgress} />
        </>
      )}
    </ScrollProgressContext.Provider>
  )
}

export default App
