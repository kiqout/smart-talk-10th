# Smart Talk — 10 Jahre gemeinsam gewachsen

Eine statische, responsive Jubiläums-Website mit dem klassischen Smart-Talk-Auftritt zum 10-jährigen Jubiläum und einer integrierten Galerie der Chamäleon-Kreationen.

## Lokal öffnen

`index.html` im Browser öffnen. Für lokale Tests kann ein Webserver verwendet werden:

```bash
python -m http.server 8000
```

Danach `http://localhost:8000` öffnen.

## Veröffentlichung

Den gesamten Projektordner auf das bestehende Git-Repository bzw. einen statischen Hosting-Anbieter hochladen. Es gibt keinen Build-Schritt und kein Backend.

## Inhalt

- `index.html` — Jubiläums-Startseite, Galerie und Porträts in einer Seite
- `styles.css` — Gestaltung und responsive Layouts
- `script.js` — Menü, Galerie-Filter, Foto-Lightbox, stumme Video-Vorschauen und Vollbild-Player mit Ton
- `assets/gallery/` — Bilder der Arbeiten und Porträts, einschliesslich des Chamäleon-Gemäldes von Nina Shvidchenko
- `assets/video/` — fünf Videos; Vorschauen laufen ohne Ton, einschliesslich des Malprozess-Videos von Nina Shvidchenko
- `assets/zeitung-smart-talk-dezember-2026.pdf` — finale Jubiläumszeitung als PDF (8 Seiten)
- `assets/zeitung-cover.webp` — Webvorschau der Zeitungstitelseite
- `assets/chameleon.png` — neues Chamäleon im Hero und in der kleinen Seitenanimation
- `gifts.html` — leitet ältere Links direkt zum Galerieabschnitt weiter

Die Website präsentiert das abgeschlossene Jubiläum als Erinnerung. Aktuelle Wettbewerbsaufrufe, Einsendefristen, Teilnahme-Anleitungen, Checklisten und der frühere Abschnitt über das Zeitungsgeschenk sind entfernt.
