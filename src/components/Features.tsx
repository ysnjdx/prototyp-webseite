import { Code2, Rocket, Sparkles, Layers, GitBranch, Smartphone } from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: 'Im Chat erstellen',
    desc: 'Beschreibe, was du willst, in normaler Sprache. Die KI schreibt den Code für dich.',
  },
  {
    icon: Code2,
    title: 'Echter, sauberer Code',
    desc: 'Du bekommst React, Tailwind und modernes JavaScript — keine Black Box.',
  },
  {
    icon: Rocket,
    title: 'Mit einem Klick live',
    desc: 'Veröffentliche deine App sofort und teile einen Link mit der ganzen Welt.',
  },
  {
    icon: Layers,
    title: 'Komponenten-Bibliothek',
    desc: 'Schöne, vorgefertigte Bausteine, die sich an dein Design anpassen.',
  },
  {
    icon: GitBranch,
    title: 'Versioniert',
    desc: 'Jede Änderung wird gespeichert. Springe jederzeit zurück.',
  },
  {
    icon: Smartphone,
    title: 'Responsive by default',
    desc: 'Sieht auf Handy, Tablet und Desktop von Haus aus gut aus.',
  },
]

export default function Features() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
          Von der Idee zur App,{' '}
          <span className="bg-gradient-to-r from-pink-400 to-orange-300 bg-clip-text text-transparent">
            in Minuten
          </span>
        </h2>
        <p className="mt-4 text-lg text-white/60">
          Alles, was du brauchst, um Software zu bauen — ohne eine Zeile selbst zu schreiben.
        </p>
      </div>

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
          >
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-pink-500/20 to-orange-400/20 text-pink-300 transition-transform group-hover:scale-110">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/55">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
