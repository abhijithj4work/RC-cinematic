export function ScrollProgress({ progress }: { progress: number }) {
  const pct = Math.round(progress * 100)

  return (
    <div className="pointer-events-none fixed bottom-8 right-8 z-50 font-display text-sm font-light tracking-widest text-white/40">
      {pct}%
    </div>
  )
}
