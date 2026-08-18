# Statische Veröffentlichung ohne Node.js auf dem Webserver

Der Webserver erhält ausschließlich die fertigen Dateien aus dem Ordner `out/`.
Node.js wird nur während der automatischen Erstellung bei GitHub verwendet.

## Automatik

Der mitgelieferte GitHub-Workflow läuft bei Änderungen und zusätzlich alle sechs Stunden. Er:

1. ermittelt das neueste Video von `@maxximumvoice`,
2. schreibt dessen ID in `public/data/latest-video.json`,
3. erzeugt die vollständig statische Website in `out/`,
4. veröffentlicht sie über GitHub Pages.

## GitHub Pages aktivieren

Unter **Settings → Pages → Build and deployment** als Quelle **GitHub Actions** auswählen. Die Domain `www.maxximumvoice.com` ist bereits in `public/CNAME` vorbereitet.

## Eigener FTP-/Apache-/Nginx-Webspace

Wenn nicht GitHub Pages, sondern eigener Webspace verwendet werden soll, wird nur der Inhalt von `out/` in das öffentliche Webverzeichnis kopiert. Der Server benötigt dafür weder Node.js noch Docker.

Für eine vollautomatische Übertragung zum eigenen Webspace kann der Workflow später um SFTP oder rsync ergänzt werden. Dafür werden Hostname, Zielpfad und ein Deployment-Zugang als verschlüsselte GitHub-Secrets benötigt.
