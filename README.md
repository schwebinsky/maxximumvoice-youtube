# MAXXIMUM Voice

Zweisprachige Website für individuelles Vocal Coaching und Gesangsunterricht in Berlin und Brandenburg.

## Was dieses Repository erledigt

- responsive Website auf Deutsch und Englisch
- SEO-Metadaten, Sitemap und robots.txt für Berlin/Brandenburg
- automatische Ermittlung des neuesten Videos von [`@maxximumvoice`](https://www.youtube.com/@maxximumvoice)
- statische Ausgabe ohne Node.js auf dem Zielserver
- Kontaktformular an `maxximumvoice@schwebi.com`
- automatische Veröffentlichung über GitHub Pages

## Automatische Veröffentlichung

Der Workflow `.github/workflows/static-website.yml` läuft bei jedem Push auf `main`, manuell und alle sechs Stunden. Er aktualisiert die Video-ID, baut die statische Website in `out/` und veröffentlicht sie über GitHub Pages.

In GitHub einmal unter **Settings → Pages → Build and deployment** als Quelle **GitHub Actions** auswählen. Die Domain `www.maxximumvoice.com` ist in `public/CNAME` vorbereitet.

## Eigener Webserver ohne Node.js

Lokal oder in GitHub Actions wird mit folgendem Befehl gebaut:

```bash
npm ci
npm run youtube:update
npm run build:static
```

Anschließend nur den Inhalt von `out/` in das öffentliche Verzeichnis des Webservers kopieren. Der Zielserver benötigt weder Node.js noch eine Datenbank.

Weitere Hinweise stehen in [STATIC-HOSTING.md](STATIC-HOSTING.md).

## Kontaktformular einmalig freischalten

Das Formular nutzt FormSubmit. Beim ersten Testversand wird eine Bestätigungs-E-Mail an `maxximumvoice@schwebi.com` geschickt. Erst nach Klick auf den Bestätigungslink werden Formularanfragen zugestellt.

## Entwicklung

Voraussetzung: Node.js 22 oder neuer.

```bash
npm ci
npm run dev
```

Die wichtigsten Inhalte liegen in `components/SitePage.tsx`; die Gestaltung in `app/globals.css`.
