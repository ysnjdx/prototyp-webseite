const projects = [
  { name: 'TaskFlow', tag: 'Produktivität', gradient: 'from-pink-500 to-rose-400' },
  { name: 'PixelShop', tag: 'E-Commerce', gradient: 'from-purple-500 to-indigo-400' },
  { name: 'FitTrack', tag: 'Gesundheit', gradient: 'from-orange-500 to-amber-400' },
  { name: 'NoteNest', tag: 'Notizen', gradient: 'from-emerald-500 to-teal-400' },
  { name: 'EventGo', tag: 'Events', gradient: 'from-sky-500 to-cyan-400' },
  { name: 'BudgetBee', tag: 'Finanzen', gradient: 'from-fuchsia-500 to-pink-400' },
]

export default function Showcase() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
          Gebaut von der Community
        </h2>
        <p className="mt-4 text-lg text-white/60">
          Tausende Apps wurden bereits erstellt. Hier ein paar Lieblinge.
        </p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <a
            key={p.name}
            href="#"
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-transform hover:-translate-y-1"
          >
            <div className={`h-40 bg-gradient-to-br ${p.gradient} relative`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_50%)]" />
            </div>
            <div className="flex items-center justify-between p-5">
              <div>
                <h3 className="font-semibold">{p.name}</h3>
                <span className="text-sm text-white/45">{p.tag}</span>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70 transition-colors group-hover:bg-white/20">
                Ansehen
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
