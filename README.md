# Lovable — Landingpage Klon

Eine originalgetreue Nachbildung der Lovable-Landingpage: dunkles Theme, zentrales
Prompt-Eingabefeld mit Glow-Effekt, Feature-Grid, Community-Showcase und Footer.

Gebaut mit **React + Vite + TypeScript + Tailwind CSS** — genau dem Stack, den Lovable selbst nutzt.

## Entwicklung

```bash
npm install      # Abhängigkeiten installieren
npm run dev      # Dev-Server starten (http://localhost:5173)
npm run build    # Produktions-Build erzeugen
npm run preview  # Build lokal ansehen
```

## Struktur

```
src/
  App.tsx               # Seitenaufbau
  components/
    Navbar.tsx          # Navigation mit Mobile-Menü
    Hero.tsx            # Hero-Sektion mit Glow
    PromptBox.tsx       # Zentrales Chat-/Prompt-Feld + Vorschläge
    Features.tsx        # Feature-Grid
    Showcase.tsx        # Community-Projekte
    CTA.tsx             # Call-to-Action-Banner
    Footer.tsx          # Footer mit Link-Spalten
```

> Hinweis: Dies ist eine eigenständige Design-Nachbildung zu Lern- und Prototyping-Zwecken
> und steht in keiner Verbindung zu Lovable.
