import { ArrowUp, Code2, Download, Eye, Heart, Loader2, RotateCw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type Role = 'user' | 'assistant'
interface Msg {
  role: Role
  content: string
}

// Entfernt eventuelle ```html ... ``` Code-Zäune, falls das Modell sie doch setzt.
function cleanHtml(text: string): string {
  let t = text.trim()
  t = t.replace(/^```(?:html)?\s*/i, '')
  t = t.replace(/```\s*$/i, '')
  return t.trim()
}

export default function Builder({
  initialPrompt,
  onBack,
}: {
  initialPrompt: string
  onBack: () => void
}) {
  const [messages, setMessages] = useState<Msg[]>([])
  const [html, setHtml] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [tab, setTab] = useState<'preview' | 'code'>('preview')
  const [input, setInput] = useState('')
  const started = useRef(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  async function generate(prompt: string, history: Msg[]) {
    setBusy(true)
    setError('')
    setTab('preview')
    const apiMessages = [...history, { role: 'user' as Role, content: prompt }]

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      })
      if (!res.body) throw new Error('Keine Antwort vom Server.')

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let acc = ''
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        acc += decoder.decode(value, { stream: true })
        if (acc.includes('__ERROR__')) {
          setError(acc.split('__ERROR__')[1]?.trim() || 'Fehler beim Generieren.')
          setBusy(false)
          return
        }
        setHtml(cleanHtml(acc))
      }
      const finalHtml = cleanHtml(acc)
      setHtml(finalHtml)
      setMessages([...apiMessages, { role: 'assistant', content: finalHtml }])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Verbindung zum Server fehlgeschlagen.')
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    if (started.current) return
    started.current = true
    setMessages([{ role: 'user', content: initialPrompt }])
    generate(initialPrompt, [])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, busy])

  const send = () => {
    const trimmed = input.trim()
    if (!trimmed || busy) return
    setInput('')
    setMessages((m) => [...m, { role: 'user', content: trimmed }])
    generate(trimmed, messages)
  }

  const download = () => {
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'meine-app.html'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex h-screen flex-col bg-ink">
      {/* Top bar */}
      <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <button onClick={onBack} className="flex items-center gap-2 font-bold">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-pink-500 to-orange-400">
            <Heart className="h-4 w-4 fill-white text-white" />
          </span>
          Lovable
        </button>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-white/10 p-0.5">
            <button
              onClick={() => setTab('preview')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors ${
                tab === 'preview' ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white'
              }`}
            >
              <Eye className="h-4 w-4" /> Vorschau
            </button>
            <button
              onClick={() => setTab('code')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors ${
                tab === 'code' ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white'
              }`}
            >
              <Code2 className="h-4 w-4" /> Code
            </button>
          </div>
          <button
            onClick={download}
            disabled={!html}
            className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-black transition-transform hover:scale-105 disabled:opacity-40"
          >
            <Download className="h-4 w-4" /> Download
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* Chat panel */}
        <aside className="flex w-full max-w-sm flex-col border-r border-white/10">
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                    m.role === 'user'
                      ? 'bg-gradient-to-br from-pink-500 to-orange-400 text-white'
                      : 'border border-white/10 bg-white/5 text-white/80'
                  }`}
                >
                  {m.role === 'user' ? (
                    m.content
                  ) : (
                    <span className="flex items-center gap-2">
                      <Heart className="h-4 w-4 fill-pink-400 text-pink-400" /> App erstellt ✨
                    </span>
                  )}
                </div>
              </div>
            ))}
            {busy && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/70">
                  <Loader2 className="h-4 w-4 animate-spin" /> Lovable baut deine App …
                </div>
              </div>
            )}
            {error && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
                <p className="mb-1 font-semibold">Fehler</p>
                <p className="whitespace-pre-wrap">{error}</p>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="border-t border-white/10 p-3">
            <div className="flex items-end gap-2 rounded-xl border border-white/10 bg-white/5 p-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    send()
                  }
                }}
                rows={2}
                placeholder="Was soll geändert werden?"
                className="flex-1 resize-none bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                onClick={send}
                disabled={busy || !input.trim()}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-black transition-transform hover:scale-110 disabled:opacity-40"
                aria-label="Senden"
              >
                {busy ? <RotateCw className="h-4 w-4 animate-spin" /> : <ArrowUp className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </aside>

        {/* Preview / Code panel */}
        <main className="min-w-0 flex-1 bg-white">
          {tab === 'preview' ? (
            html ? (
              <iframe
                title="Vorschau"
                srcDoc={html}
                sandbox="allow-scripts allow-forms allow-modals"
                className="h-full w-full border-0"
              />
            ) : (
              <div className="grid h-full place-items-center text-black/40">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" /> Vorschau wird vorbereitet …
                </div>
              </div>
            )
          ) : (
            <pre className="h-full overflow-auto bg-[#0d0d10] p-4 text-xs leading-relaxed text-green-200/90">
              <code>{html || '// Noch kein Code generiert.'}</code>
            </pre>
          )}
        </main>
      </div>
    </div>
  )
}
