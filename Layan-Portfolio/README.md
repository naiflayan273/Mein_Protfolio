# Layan Naif – Bewerbungsportfolio

Komplette statische Website. Kein Build, kein npm und kein Backend nötig.

## In IntelliJ IDEA öffnen
1. ZIP-Datei entpacken.
2. IntelliJ IDEA öffnen: File → Open, den entpackten Ordner `Layan-Portfolio` auswählen.
3. `index.html` öffnen und rechts oben über das Browser-Symbol starten (Open in Browser).
4. Für den lokalen Webserver alternativ im IntelliJ-Terminal `python3 -m http.server 8000` ausführen und im Browser `http://localhost:8000` öffnen.

Alle Unterseiten, Bilder und Videos befinden sich bereits in diesem Ordner. Die Projektvideos laufen automatisch stumm in einer Schleife; über die Player-Steuerung kannst du pausieren oder den Ton einschalten. Verschiebe oder lösche `assets/` nicht.

## Dateien
- index.html – Startseite, Projekte, Kenntnisse, Werdegang, Kontakt
- gestaltung.html – Galerie mit Smart Cloth, Outer Space und GUM-Arbeiten
- web.html – UNSEEN mit Video-Rundgang und Smart Cloth-Web-Mockup
- interaktion.html / interaktion.js – ZoomBoom-Video, GitHub-Verweis und neuer Browser-Rennprototyp
- programmieren.html / programmieren.js – Python-Demo Bloom Lab; Python steht im HTML in script type="text/python"
- style.css – gesamtes Layout und Farbvariablen ganz oben
- main.js – Menü und Bildgalerie
- assets/ – Bilder, Lebenslauf-Kopie und lokale Python-Bibliothek sowie UNSEEN- und ZoomBoom-Videos

## Später auf GitHub Pages veröffentlichen
Den **Inhalt** von Layan-Portfolio (mit index.html direkt im Stammverzeichnis) in ein eigenes Repository hochladen. GitHub Pages unter Settings → Pages auf den gewünschten Branch/Root einstellen. Die Seite funktioniert ohne Build. Vor einer öffentlichen Veröffentlichung persönliche Daten und Rechte für Bilder prüfen. Die Website ist bisher nicht veröffentlicht.

## Datenschutz und Projektintegrität
Im Portfolio wird die Bewerbungskontakt-E-Mail aus dem Lebenslauf angezeigt; Telefonnummer, Straßenanschrift und Matrikelnummern sind nicht enthalten. Die PDF-Kopie des Lebenslaufs wurde ohne den Kontaktblock exportiert. Referenzfotos aus GUM (Seiten 1 und 3) sind nicht enthalten; die eigenen Illustrationen sind als Bilder vorhanden. ZoomBoom ist über das Original-GitHub-Repository verlinkt; Pink Circuit und Bloom Lab wurden als neue Portfolio-Demos erstellt. Smart Cloth ist ein fiktives Corporate-Design-Hochschulprojekt. Original-Gestaltungsfarben wurden nicht verändert.

## Bibliotheken
Brython 3.12.4 (BSD-3-Clause). Lizenztext im Ordner assets/vendor. Die Bibliothek ist lokal enthalten. Die Website selbst benötigt keine externen CDN-Verbindungen. Externe Links (GitHub und Mail) benötigen die jeweilige Anwendung/Internet.
