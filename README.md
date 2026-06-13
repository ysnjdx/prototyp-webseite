# Lovable — Klon mit echter KI-Funktion

Eine Nachbildung von Lovable: dunkles Design **und** die echte Kernfunktion — du
beschreibst eine App im Prompt-Feld, und die KI (Claude) baut sie als fertige,
funktionierende Web-App mit **Live-Vorschau**. Nachfragen zum Verbessern sind möglich.

Gebaut mit **React + Vite + TypeScript + Tailwind** (Frontend) und einem kleinen
**Node/Express-Server**, der den Claude-API-Key privat hält.

> Es wird das günstigste Claude-Modell **Haiku** (`claude-haiku-4-5`) verwendet —
> schnell und sehr kostengünstig pro Generierung.

## Einrichtung

1. Abhängigkeiten installieren:
   ```bash
   npm install
   ```

2. API-Key hinterlegen — die Vorlage kopieren und Key eintragen:
   ```bash
   cp .env.example .env      # Mac/Linux
   copy .env.example .env    # Windows
   ```
   Dann in der `.env` den Key eintragen (von https://console.anthropic.com/ → API Keys):
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```
   Die `.env` bleibt privat und wird **nicht** zu GitHub hochgeladen.

3. Starten (Frontend + Server zusammen):
   ```bash
   npm run dev
   ```
   Dann im Browser öffnen: **http://localhost:5173**

## So funktioniert's

- Im Prompt-Feld eine App beschreiben → die KI generiert ein vollständiges HTML-Dokument.
- **Vorschau / Code**: zwischen Live-Ansicht und generiertem Code umschalten.
- **Download**: die fertige App als `.html`-Datei speichern.
- Im Chat links Änderungen anfragen — die App wird neu gebaut.

## Privatsphäre

- Der API-Key liegt nur im Server (`.env`), nie im Browser.
- Lokal über `npm run dev` läuft alles nur auf deinem Rechner.

## Struktur

```
server/index.js          # Lokaler Server, ruft Claude (Haiku) auf, hält den Key privat
src/
  App.tsx                # Landing ↔ Builder-Umschaltung
  components/
    Hero.tsx / PromptBox # Startseite mit Prompt-Feld
    Builder.tsx          # Chat + Live-Vorschau + Code-Ansicht (Kernfunktion)
    Navbar / Features / Showcase / CTA / Footer
```

> Hinweis: Eigenständige Lern-/Prototyping-Nachbildung, steht in keiner Verbindung zu Lovable.
