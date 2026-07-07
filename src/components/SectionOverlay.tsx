interface SectionOverlayProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
}

export function SectionOverlay({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: SectionOverlayProps) {
  const alignClass =
    align === 'left' ? 'items-start text-left' : align === 'right' ? 'items-end text-right' : 'items-center text-center'

  return (
    <div
      className={`section-overlay pointer-events-none flex min-h-screen flex-col justify-center px-6 md:px-16 ${alignClass}`}
    >
      {eyebrow && (
        <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#00d4ff]/70 md:text-sm">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display max-w-4xl text-4xl font-light leading-[1.1] tracking-tight text-white md:text-6xl lg:text-7xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-6 max-w-xl font-sans text-base font-light leading-relaxed text-white/50 md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  )
}
