# Aufgabenliste (To-Do-Web-App)

Eine interaktive Aufgabenliste mit Prioritätsstufen, Statusfiltern, Aufgabenstatistik und lokaler Datenspeicherung im Browser (localStorage). Entwickelt im Rahmen meines Orientierungsjahres zur Vorbereitung auf eine Ausbildung als Fachinformatikerin für Anwendungsentwicklung.

**Live-Demo:** https://amelia-dudnic.github.io/todo-list-app/

---
## Funktionen

* **Aufgaben verwalten:** Neue Aufgaben hinzufügen, als erledigt markieren, einzeln löschen oder gesammelt bereinigen (*Erledigte löschen* / *Alle Aufgaben löschen*).
* **Prioritäten setzen:** Jede Aufgabe kann mit einer Priorität versehen werden (*Niedrig*, *Mittel*, *Hoch*) und auch nachträglich angepasst werden.
* **Statusfilter:** Schnelles Umschalten zwischen **Alle**, **Offen** und **Erledigt**.
* **Echtzeit-Übersicht:** Automatische Anzeige erledigter und offener Aufgaben.
* **Persistenz:** Alle Änderungen bleiben über `localStorage` auch nach dem Neuladen der Seite erhalten.
 
  ---
## Verwendete Technologien

* **HTML5** – Semantische Struktur der Oberfläche
* **CSS3** – Responsive Gestaltung, Farbpalette, Typografie und Layout
* **JavaScript (ES6+)** – DOM-Manipulation, Event-Handling, Filterlogik und `localStorage`-Anbindung
  
  ---
## Projektstruktur

* `index.html` – Grundstruktur und Eingabeelemente
* `style.css` – Styling und Layout
* `script.js` – Anwendungslogik und Datenspeicherung
