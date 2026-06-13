import { ArrowUp, Globe, Paperclip, Sparkles } from 'lucide-react'
import { useState } from 'react'

const suggestions = [
  'Eine Landingpage für mein Startup',
  'Ein Taschenrechner',
  'Eine Todo-Liste',
  'Ein Memory-Spiel',
]

export default function PromptBox({ onSubmit }: { onSubmit: (prompt: string) => void }) {
  const [value, setValue] = useState('')

  const submit = () => {
    const trimmed = value.trim()
    if (trimmed) onSubmit(trimmed)
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="group relative rounded-2xl bg-gradient-to-br from-pink-500/40 via-purple-500/30 to-orange-400/40 p-[1.5px] shadow-2xl shadow-pink-500/10">
        <div className="rounded-2xl bg-panel/90 backdrop-blur-xl">
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                submit()
              }
            }}
            rows={3}
            placeholder="Bitte Lovable, eine App zu erstellen, die …"
            className="w-full resize-none bg-transparent px-5 pt-5 text-base text-white placeholder:text-white/40 focus:outline-none"
          />
          <div className="flex items-center justify-between px-4 pb-4">
            <div className="flex items-center gap-1.5">
              <button className="grid h-9 w-9 place-items-center rounded-lg text-white/60 transition-colors hover:bg-white/5 hover:text-white">
                <Paperclip className="h-[18px] w-[18px]" />
              </button>
              <button className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm text-white/60 transition-colors hover:bg-white/5 hover:text-white">
                <Globe className="h-[18px] w-[18px]" />
                Öffentlich
              </button>
            </div>
            <button
              onClick={submit}
              className="grid h-9 w-9 place-items-center rounded-full bg-white text-black transition-transform hover:scale-110 disabled:opacity-40"
              disabled={!value.trim()}
              aria-label="Senden"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="flex items-center gap-1.5 text-sm text-white/40">
          <Sparkles className="h-4 w-4" /> Versuch:
        </span>
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => onSubmit(s)}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/70 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
