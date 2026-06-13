import { Heart } from 'lucide-react'

const columns = [
  { title: 'Produkt', links: ['Features', 'Preise', 'Enterprise', 'Changelog'] },
  { title: 'Ressourcen', links: ['Dokumentation', 'Lernen', 'Community', 'Support'] },
  { title: 'Unternehmen', links: ['Über uns', 'Blog', 'Karriere', 'Kontakt'] },
  { title: 'Rechtliches', links: ['Datenschutz', 'AGB', 'Impressum'] },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(4,1fr)]">
          <div>
            <a href="#" className="flex items-center gap-2 font-bold">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-pink-500 to-orange-400">
                <Heart className="h-4 w-4 fill-white text-white" />
              </span>
              <span className="text-lg">Lovable</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-white/45">
              Die schnellste Art, von der Idee zur App zu kommen. Einfach chatten.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white/80">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-white/45 transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-sm text-white/40">© {new Date().getFullYear()} Lovable. Alle Rechte vorbehalten.</p>
          <p className="text-sm text-white/40">Mit ❤️ gebaut</p>
        </div>
      </div>
    </footer>
  )
}
