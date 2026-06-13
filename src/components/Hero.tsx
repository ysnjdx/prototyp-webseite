import { Heart } from 'lucide-react'
import PromptBox from './PromptBox'

export default function Hero({ onSubmit }: { onSubmit: (prompt: string) => void }) {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-5 pt-28 pb-20 text-center">
      {/* glow */}
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-pink-500/20 blur-[140px]" />

      <a
        href="#"
        className="mb-8 inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/70 backdrop-blur transition-colors hover:bg-white/10"
      >
        <span className="h-2 w-2 rounded-full bg-pink-400" />
        Neu: Erstelle ganze Apps mit einem Prompt
      </a>

      <h1 className="animate-fade-up text-balance text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
        Baue etwas{' '}
        <span className="relative inline-flex items-center">
          <Heart className="mx-1 inline h-12 w-12 fill-pink-500 text-pink-500 md:h-16 md:w-16" />
        </span>{' '}
        <br className="hidden sm:block" />
        <span className="bg-gradient-to-r from-pink-400 via-rose-300 to-orange-300 bg-clip-text text-transparent">
          Lovable
        </span>
      </h1>

      <p className="mt-6 max-w-xl animate-fade-up text-lg text-white/60">
        Erstelle Apps und Websites, indem du einfach mit KI chattest. Keine Einrichtung, kein
        Boilerplate — beschreibe deine Idee und sieh sie live entstehen.
      </p>

      <div className="mt-10 w-full animate-fade-up">
        <PromptBox onSubmit={onSubmit} />
      </div>
    </section>
  )
}
