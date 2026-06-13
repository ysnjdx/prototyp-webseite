import express from 'express'
import Anthropic from '@anthropic-ai/sdk'

const PORT = process.env.PORT || 8787

// Das günstigste Claude-Modell ("schlechtestes") — schnell und sehr günstig.
const MODEL = 'claude-haiku-4-5'

const SYSTEM = `Du bist Lovable, ein KI-App-Builder. Der Nutzer beschreibt eine App oder Website,
und du baust sie als EIN einzelnes, vollständiges, eigenständiges HTML-Dokument.

WICHTIGE REGELN — halte dich strikt daran:
- Gib AUSSCHLIESSLICH den HTML-Code zurück. Keine Erklärungen, kein Markdown, KEINE \`\`\`-Codeblöcke.
- Beginne deine Antwort exakt mit <!DOCTYPE html> und ende mit </html>.
- Schreibe alles in EINE Datei: CSS in <style>, JavaScript in <script>.
- Nutze Tailwind CSS über das CDN: <script src="https://cdn.tailwindcss.com"></script> im <head>.
- Mache das Design modern, schön, farbenfroh und responsiv (Handy + Desktop).
- Sorge dafür, dass die App wirklich funktioniert (Buttons, Eingaben, Interaktionen mit JS).
- Wenn der Nutzer eine Änderung wünscht, gib das KOMPLETTE aktualisierte HTML-Dokument erneut zurück.

Auch bei einfachen Wünschen: liefere ein vollständiges, poliertes Ergebnis.`

const client = new Anthropic()
const app = express()
app.use(express.json({ limit: '4mb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, hasKey: Boolean(process.env.ANTHROPIC_API_KEY), model: MODEL })
})

app.post('/api/generate', async (req, res) => {
  if (!process.env.ANTHROPIC_API_KEY) {
    res.status(400)
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.end(
      '__ERROR__Kein API-Key gefunden. Lege eine Datei ".env" an mit:\nANTHROPIC_API_KEY=dein-key-hier\nund starte dann "npm run dev" neu.',
    )
    return
  }

  const messages = Array.isArray(req.body?.messages) ? req.body.messages : []
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache')

  try {
    const stream = client.messages.stream({
      model: MODEL,
      max_tokens: 16000,
      system: SYSTEM,
      messages,
    })

    stream.on('text', (text) => res.write(text))
    await stream.finalMessage()
    res.end()
  } catch (err) {
    const msg = err?.message || 'Unbekannter Fehler beim Generieren.'
    if (!res.headersSent) res.status(500)
    res.write('\n__ERROR__' + msg)
    res.end()
  }
})

app.listen(PORT, () => {
  console.log(`\n  🧡 Lovable-API läuft auf http://localhost:${PORT}`)
  if (!process.env.ANTHROPIC_API_KEY) {
    console.log('  ⚠  Kein ANTHROPIC_API_KEY gesetzt — lege eine .env-Datei an (siehe .env.example).\n')
  }
})
