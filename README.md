# Smart Talk — 10 Jahre

Eine responsive, statische Jubiläumswebsite für Smart Talk. Sie verwendet nur HTML, CSS und JavaScript – ohne Framework, Build-Schritt oder Backend.

## Lokal öffnen

`index.html` im Browser öffnen. Für die Clipboard-Funktion und lokale Tests wird alternativ ein kleiner lokaler Webserver empfohlen:

```bash
python -m http.server 8000
```

Danach `http://localhost:8000` öffnen.

## Veröffentlichung

Den gesamten Ordner `smart-talk-10th` auf Netlify ziehen oder den Ordner mit einem Git-Repository verbinden. Es ist kein Build-Befehl und kein Publish-Verzeichnis wie `dist` nötig; die `index.html` liegt direkt im Projektordner.

## Vor der Veröffentlichung prüfen

- Den tatsächlichen Kontakt bzw. Einsendeweg für Fotos und Beiträge ergänzen. Im gelieferten Text war keine E-Mail-Adresse oder URL angegeben.
- Prüfen, ob der Einsendeschluss „Bis Ende November“ und die Übergabe am „08. Januar“ weiterhin stimmen.
- Falls vorhanden, später echte Chamäleon-Fotos und Beiträge in einer Galerie ergänzen.

## Dateien

- `index.html` — Inhalt und Seitenstruktur
- `styles.css` — Design, Responsive Layout und Animationen
- `script.js` — mobiles Menü, Scroll-Reveal, Checklisten-Kopie und zufälliges Chamäleon-Untertauchen
- `assets/` — Smart Talk-Logo, extrahiertes Chamäleon und Dschungel-Hintergrund

Das Chamäleon schaut in unregelmässigen Abständen abwechselnd links und rechts hervor, bleibt kurz sichtbar und zieht sich dann langsam zurück. Es überquert nicht mehr den Bildschirm. Die Seite respektiert `prefers-reduced-motion` und deaktiviert Bewegungsanimationen, wenn diese Systemeinstellung aktiviert ist.

## Kreativ-Galerie

- `gifts.html` — zweite Seite als Prototyp für die kreativen Geschenke und Beiträge der Teilnehmenden.
- Die Kategorien lassen sich filtern (Kunst & Zeichnung, Handgemacht, Geschichten).
- Die sechs Karten sind ausdrücklich Platzhalter und keine echten Einsendungen. Sie können später durch Fotos und kurze Texte der Teilnehmenden ersetzt werden.
- Das Smart-Talk-Logo liegt zusätzlich als `assets/smart-talk-logo-transparent.png` vor. Die weisse Fläche wurde transparent gemacht und die graue Chamäleon-Grafik leicht aufgehellt, damit sie auf dem dunklen Hintergrund besser lesbar ist.
