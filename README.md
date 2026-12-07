# M3.1 Program: Kontrollstrukturen, erste Anwendung Python – Kurs-Wiki

9 Kapitel (Mo–Do je zwei, Fr eines) als MkDocs-Material-Seite mit interaktiven Bausteinen.

## Webseite lokal ausführen

Virtuelle Umgebung anlegen:

```commandline
python -m venv venv
```

Virtuelle Umgebung aktivieren:

Auf Windows:

```commandline
.\venv\Scripts\Activate.ps1
```

Auf macOS oder Linux:

```commandline
source venv/bin/activate
```

Abhängigkeiten installieren:

```commandline
pip install -r requirements.txt
```

Lokal Webseite ausführen:

```commandline
mkdocs serve
```

## Webseite veröffentlichen (einmalig)

Gehe in Github auf ":octicons-gear-16: Settings".

Gehe auf ":octicons-browser-16: Pages".

Unter "Source" wähle "Deploy from branch" aus.

Unter "Branch" wähle "gh-pages" aus.

Die Webseite ist nach einigen Minuten online und erreichbar.

Wenn der Branch "gh-pages" noch nicht existiert, wird dieser automatisch erstellt, wenn zum ersten mal etwas auf den "main"-Branch gepusht wird (wegen der ci-Pipeline).

## Inhalte veröffentlichen

Um Inhalte zu veröffentlichen, pushe diese einfach in den "main"-Branch.

Die Änderungen sind nach ca. 30-50 Sekunden ausgerollt.

## Aufbau

| Ort | Inhalt |
|---|---|
| `docs/content/kapitelN.md` | Kapiteltexte |
| `interactive/kN.yaml` | Interaktive Bausteine des Kapitels |
| `tasks/kN_0x.yaml` | Kurzübungen (aufklappbar, mit Tipp und Lösung) |
| `tasks/praxis_kN.yaml` | Mehrstündiger Praxis-Teil: `titel`, `dauer`, `intro` und `etappen` (je `title`, `dauer`, `question`, `tip`, `solution`; `bonus: true` für Zusatz-Etappen). Einbinden mit `{{ praxis("kN") }}` |
| `docs/javascripts/interactive.js`, `docs/stylesheets/interactive.css` | Logik und Aussehen der Bausteine |
| `main.py` | Makros (`task`, `praxis`, `widget`, `lab`, `fortschritt`) |

## Interaktive Bausteine

Im Markdown einbinden – auf einer eigenen Zeile, mit Leerzeile davor und danach:

```
{{ widget("k4", "notenrechner") }}  ← Baustein "notenrechner" aus interactive/k4.yaml
{{ lab("parse") }}                  ← Labor: parse | range | expr | loop
```

| `type` | Was es ist | Wichtige Felder |
|---|---|---|
| `quiz` | Multiple Choice mit Sofort-Feedback | `questions: [{q, code?, options, correct, explain}]` – `correct` ist 0-basiert; eine Liste bedeutet Mehrfachauswahl |
| `predict` | „Was wird ausgegeben?" | `code`, `answer`, `explain`, optional `hint`, `input` |
| `parsons` | Code-Zeilen in die richtige Reihenfolge bringen | `lines` (in korrekter Reihenfolge), `prompt`, `explain` |
| `bughunt` | Fehlerhafte Zeilen anklicken | `code`, `bugs: [{line, explain}]` (Zeilen 1-basiert) |
| `sort` | Aussagen Kategorien zuordnen | `categories`, `items: [{text, cat, explain?}]` |
| `cloze` | Lückentext im Code | `code` mit `[[antwort|alternative]]` |
| `trace` | Programm Schritt für Schritt ausführen | `code`, `steps: [{line, set?, del?, heap?, out?, note?}]` – jeder Schritt beschreibt den Zustand **nach** Ausführung der Zeile |

Die vier Labore sind fest in `interactive.js` programmiert:

| Labor | Zeigt |
|---|---|
| `parse` | Was `int(s)`, `float(s)`, `s.strip()`, `s.isdigit()` … aus einer Eingabe machen (inkl. `ValueError`) |
| `expr` | Python-Ausdrücke Schritt für Schritt ausgewertet (`+ - * / // % **`, Vergleiche, `and`/`or`/`not`) |
| `range` | Werte und Durchläufe von `for i in range(start, stopp, schritt)` |
| `loop` | Durchläufe einer `while`-Zählschleife, inkl. Endlosschleife |

Jeder Baustein erscheint als eingeklappte Karte im Stil der Aufgaben; `title` ist die Zeile, die man zuerst sieht. Mit `open: true` ist die Karte beim Laden aufgeklappt. Alle Typen kennen außerdem `prompt`. In Texten funktionieren `` `code` `` und `**fett**`. Code wird als Python hervorgehoben; mit `lang: text` wird die Hervorhebung abgeschaltet (z. B. für Pseudocode oder Fehlermeldungen).

Der `trace`-Baustein führt keinen Code aus – die Schritte sind von Hand hinterlegt. Wer den Code ändert, muss die Schritte anpassen.

Vor dem Veröffentlichen prüfen:

```commandline
python tools/check_wiki.py
```
