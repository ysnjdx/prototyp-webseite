import { Heart, Menu, X } from 'lucide-react'
import { useState } from 'react'

const links = ['Community', 'Pricing', 'Enterprise', 'Learn', 'Launched']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-pink-500 to-orange-400">
            <Heart className="h-4 w-4 fill-white text-white" />
          </span>
          <span className="text-lg">Lovable</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l}
              href="#"
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              {l}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#" className="text-sm text-white/70 transition-colors hover:text-white">
            Anmelden
          </a>
          <a
            href="#"
            className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-transform hover:scale-105"
          >
            Loslegen
          </a>
        </div>

        <button
          className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menü"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="mx-4 rounded-2xl border border-white/10 bg-panel/95 p-4 backdrop-blur md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a key={l} href="#" className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/5">
                {l}
              </a>
            ))}
            <a href="#" className="mt-2 rounded-full bg-white px-4 py-2 text-center text-sm font-medium text-black">
              Loslegen
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
