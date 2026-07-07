interface LoaderProps {
  progress: number
  visible: boolean
}

export function Loader({ progress, visible }: LoaderProps) {
  if (!visible) return null

  const pct = Math.min(100, Math.round(progress))

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050508] transition-opacity duration-700">
      <p className="font-display text-2xl font-light tracking-[0.2em] text-white/80 md:text-3xl">
        RC Cinematic
      </p>
      <p className="mt-8 font-display text-4xl font-light text-white/30">{pct}%</p>
      <div className="mt-4 h-px w-32 overflow-hidden bg-white/10">
        <div
          className="h-full bg-[#00d4ff]/60 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
