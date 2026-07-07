import { SectionOverlay } from './SectionOverlay'

const everyoneBeats = [
  {
    title: 'Developers',
    body: 'Build on a unified compute layer with clean APIs and predictable execution paths.',
  },
  {
    title: 'Engineers',
    body: 'Design systems with direct interconnects, cleaner routing, and efficient data flow.',
  },
  {
    title: 'Builders',
    body: 'Ship faster with a foundation built for scale, reliability, and changing workloads.',
  },
]

export function ScrollSections() {
  return (
    <div className="scroll-container relative z-10">
      {/* Hero — 12% */}
      <section data-section="hero" className="h-[120vh]">
        <SectionOverlay
          eyebrow="Tech at Peak"
          title="RC Cinematic"
          subtitle="Scroll to start"
        />
      </section>

      {/* One Core — 16% */}
      <section data-section="one-core" className="h-[160vh]">
        <SectionOverlay
          eyebrow="One Core"
          title="Compute. Connect. Scale."
          subtitle="A unified architecture for processing, routing, and scaling through single-core design."
          align="left"
        />
      </section>

      {/* Data Flows — 20% */}
      <section data-section="data-flows" className="h-[200vh]">
        <SectionOverlay
          eyebrow="Where Data"
          title="Flows"
          subtitle="Smoother execution, more efficient pipelines, and better resource use across the system."
          align="right"
        />
      </section>

      {/* For Everyone — 24% (pinned beats) */}
      <section data-section="for-everyone" className="h-[240vh]">
        <div className="sticky top-0 flex min-h-screen flex-col items-center justify-center px-6">
          <p className="section-overlay mb-12 font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#00d4ff]/70">
            Made for Everyone
          </p>
          <div className="grid w-full max-w-5xl gap-8 md:grid-cols-3">
            {everyoneBeats.map((beat) => (
              <div
                key={beat.title}
                data-beat
                className="rounded-lg border border-white/5 bg-white/[0.02] p-8 backdrop-blur-sm"
              >
                <h3 className="font-display text-2xl font-medium text-white">{beat.title}</h3>
                <p className="mt-4 font-sans text-sm font-light leading-relaxed text-white/45">
                  {beat.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ReDefined — 16% */}
      <section data-section="redefined" className="h-[160vh]">
        <SectionOverlay
          eyebrow="ReDefined"
          title="A new model for deeper, cleaner, and more efficient compute."
          align="center"
        />
      </section>

      {/* CTA — 12% */}
      <section data-section="cta" className="h-[120vh]">
        <div className="section-overlay pointer-events-auto flex min-h-screen flex-col items-center justify-center px-6">
          <h2 className="font-display text-center text-4xl font-light tracking-tight text-white md:text-6xl">
            One Core
            <br />
            Every Function
          </h2>
          <p className="mt-6 max-w-md text-center font-sans text-base font-light text-white/45">
            Building a more efficient foundation for on-chain and off-chain systems.
          </p>
          <button
            type="button"
            className="mt-10 rounded-full border border-[#00d4ff]/30 bg-[#00d4ff]/10 px-10 py-4 font-sans text-sm font-medium tracking-widest text-[#00d4ff] uppercase transition-colors hover:bg-[#00d4ff]/20"
          >
            Launch — Coming Soon
          </button>
          <div className="mt-16 flex gap-8">
            <a
              href="#"
              className="font-sans text-xs tracking-widest text-white/30 uppercase transition-colors hover:text-white/60"
            >
              Telegram
            </a>
            <a
              href="#"
              className="font-sans text-xs tracking-widest text-white/30 uppercase transition-colors hover:text-white/60"
            >
              Twitter
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
