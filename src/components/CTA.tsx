import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="relative mx-auto max-w-5xl px-5 py-24">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-pink-500/15 via-purple-500/10 to-orange-400/15 px-8 py-16 text-center">
        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-pink-500/30 blur-[120px]" />
        <h2 className="relative text-3xl font-bold tracking-tight md:text-5xl">
          Bereit, etwas Lovable zu bauen?
        </h2>
        <p className="relative mx-auto mt-4 max-w-md text-white/60">
          Starte kostenlos. Keine Kreditkarte nötig. Deine erste App ist nur einen Prompt entfernt.
        </p>
        <a
          href="#"
          className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-black transition-transform hover:scale-105"
        >
          Jetzt loslegen
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}
