# Kapitel 2 – Vom Algorithmus zum ersten Programm

{{ fortschritt(2) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Probleme **algorithmisch** angehen: in eindeutige, kleine Schritte zerlegen
- Abläufe in **sprachneutralem Pseudocode** beschreiben – zur Planung, zur Verständigung und als Grundlage für **Testfälle**
- Den Weg vom **Quellcode zur Ausführung** nachvollziehen und die Werkzeuge dafür einrichten: **REPL**, **VS Code** und das **Terminal**
- Dein erstes Programm schreiben: **„Hello World"** und Ausgaben mit **`print()`**
- **Fehlermeldungen** lesen und typische Anfangsprobleme selbst beheben
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Tippe die Beispiele ab Abschnitt 2.4 **wirklich mit** – nur lesen reicht hier nicht.
3. Bearbeite die **Kurzübungen**. Im **Praxis-Teil** arbeitest du danach mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Du erklärst einer Kollegin im Call, wie sie die Fläche eines Zimmers berechnet – ohne Fachbegriffe, Schritt für Schritt.
    **Schreib deine Schritte in den Chat.** Wir vergleichen: Welche Reihenfolge? Was muss sie vorher wissen?

---

## 2.1 Algorithmisch denken

Ein Computer ist schnell, aber er denkt nicht mit. Sagst du einem Menschen „Koch mir bitte einen Kaffee", klappt das – er weiß, wo die Tassen stehen, und merkt selbst, wenn das Wasser fehlt. Ein Computer braucht jede Kleinigkeit ausdrücklich und in der richtigen Reihenfolge. Eine solche Schritt-für-Schritt-Anleitung heißt **Algorithmus**.

Algorithmen kennst du aus dem Alltag: ein Kochrezept, die Aufbauanleitung für ein Regal, die schriftliche Division aus der Schule. Damit eine Anleitung als Algorithmus taugt, muss sie drei Eigenschaften haben:

| Eigenschaft | Bedeutung | Gegenbeispiel |
|---|---|---|
| **Eindeutig** | Jeder Schritt lässt nur eine Deutung zu. | „etwas Salz", „kurz umrühren" |
| **Ausführbar** | Jeder Schritt ist für den Ausführenden machbar. | „Finde die beste Lösung" |
| **Endlich** | Nach endlich vielen Schritten ist Schluss. | „Rühre, bis es perfekt ist" |

### Zerlegen, bis jeder Schritt klar ist

Algorithmisches Denken bedeutet vor allem: **zerlegen**. Du nimmst ein Problem und teilst es so lange in kleinere Schritte, bis jeder Schritt offensichtlich ist. „Berechne den Preis für den Kinobesuch" ist noch zu grob. Zerlegt wird daraus:

1. Frage, wie viele Karten gebraucht werden.
2. Frage, was eine Karte kostet.
3. Multipliziere die Anzahl mit dem Kartenpreis.
4. Nenne das Ergebnis.

Erst jetzt könnte es auch jemand ausführen, der nie im Kino war – oder eben ein Computer.

### Drei Bausteine genügen

So verschieden Programme sind: Ihre Abläufe bestehen immer aus denselben drei Bausteinen. Diese Bausteine begleiten dich durch die ganze Woche:

| Baustein | Bedeutung | Alltagsbeispiel | Kapitel |
|---|---|---|---|
| **Sequenz** | Schritte nacheinander, von oben nach unten | Wasser einfüllen, Pulver einfüllen, einschalten | 2 und 3 |
| **Verzweigung** | je nach Bedingung den einen oder anderen Weg gehen | Wenn kein Wasser da ist, erst nachfüllen | 4 |
| **Wiederholung** | Schritte mehrfach ausführen | Rühre, bis sich der Zucker aufgelöst hat | 5 |

Heute bleiben wir bei der Sequenz: Programme, die stur von oben nach unten laufen.

---

## 2.2 Pseudocode und das EVA-Prinzip

Niemand baut ein Haus, indem er einfach anfängt zu mauern – erst kommt der Plan. Beim Programmieren ist die Versuchung groß, sofort zu tippen. Das rächt sich: Man kämpft gleichzeitig mit dem Problem **und** mit Klammern und Anführungszeichen. Der Bauplan eines Programms heißt **Pseudocode**.

Pseudocode beschreibt einen Algorithmus in einer Mischung aus Alltagssprache und festen Schlüsselwörtern. Er ist **sprachneutral** – derselbe Pseudocode lässt sich in Python, C# oder Java umsetzen. Er erfüllt drei Zwecke:

- **Planung:** Du löst zuerst das Problem und kümmerst dich erst danach um die Schreibweise der Programmiersprache.
- **Verständigung:** Auch Personen ohne Python-Kenntnisse können den Ablauf lesen und prüfen.
- **Testfälle:** Aus jedem Schritt und jeder Bedingung ergibt sich, was später getestet werden muss.

### Regeln für guten Pseudocode

Pseudocode ist nicht genormt, aber ein paar Regeln haben sich bewährt – auch in Prüfungen:

| Regel | Beispiel |
|---|---|
| **Eine Anweisung pro Zeile** | `EINGABE bestellwert` |
| **Schlüsselwörter großschreiben** | `EINGABE`, `AUSGABE`, `WENN … DANN … SONST … ENDE WENN` |
| **Zuweisung mit Pfeil** | `rabatt ← 10` (lies: „rabatt wird zu 10") |
| **Sprechende Namen** | `bestellwert` statt `b` |
| **Einrücken, was zusammengehört** | die Zeilen zwischen `WENN` und `ENDE WENN` |
| **Keine sprachspezifischen Details** | kein `print`, kein `input`, keine Python-Schreibweise |

Ein Online-Shop gibt ab 100 Euro Bestellwert 10 Prozent Rabatt. Zwei Versuche, das aufzuschreiben:

=== "So nicht"

    ```text
    Der Benutzer gibt was ein und dann schauen wir, ob es mehr als 100 ist,
    dann gibt es Rabatt, sonst nicht. print(r) Am Ende ausgeben.
    ```

=== "Pseudocode"

    ```text
    EINGABE bestellwert
    WENN bestellwert >= 100 DANN
        rabatt ← 10
    SONST
        rabatt ← 0
    ENDE WENN
    AUSGABE rabatt
    ```

=== "Struktogramm"

    <div class="nsd">
      <div class="nsd-action">Eingabe: bestellwert</div>
      <div class="nsd-condition">bestellwert &gt;= 100 ?</div>
      <div class="nsd-branches">
        <div class="nsd-branch"><div class="nsd-branch-label">Ja</div><div class="nsd-branch-body">rabatt ← 10</div></div>
        <div class="nsd-branch"><div class="nsd-branch-label">Nein</div><div class="nsd-branch-body">rabatt ← 0</div></div>
      </div>
      <div class="nsd-action">Ausgabe: rabatt</div>
    </div>

Der erste Versuch ist ein Fließtext: Die Reihenfolge ist unklar („mehr als 100" oder „mindestens 100"?), Namen fehlen, und mittendrin steht plötzlich Python. Der zweite sagt in sieben Zeilen eindeutig, was passiert. Das **Struktogramm** zeigt denselben Ablauf als Bild – beide Darstellungen sind gleichwertig.

### Das EVA-Prinzip

Fast jedes Programm – vom Taschenrechner bis zum Online-Shop – folgt demselben Grundmuster:

```mermaid
flowchart LR
    E([Eingabe<br>Welche Daten kommen hinein?]) --> V([Verarbeitung<br>Was passiert damit?]) --> A([Ausgabe<br>Was wird sichtbar?])
```

Im Rabatt-Beispiel ist der Bestellwert die **Eingabe**, das Prüfen und Festlegen des Rabatts die **Verarbeitung** und der angezeigte Rabatt die **Ausgabe**. Bevor du Pseudocode schreibst, beantworte diese drei Fragen in je einem Satz. Gelingt das nicht, ist die Aufgabe noch nicht klar genug – dann hilft auch kein Code.

??? info "Exkurs: Struktogramm oder Programmablaufplan?"
    Für die grafische Darstellung von Abläufen gibt es zwei genormte Formen. Das **Struktogramm** (Nassi-Shneiderman-Diagramm, DIN 66261) besteht aus ineinander geschachtelten Kästen – so wie oben. Der **Programmablaufplan** (PAP, DIN 66001) verbindet Symbole mit Pfeilen: Rechtecke für Anweisungen, Rauten für Entscheidungen.

    Das Struktogramm erzwingt einen sauberen Aufbau, weil es keine Pfeile gibt, mit denen man kreuz und quer springen könnte. Der PAP ist für Laien oft leichter zu lesen. In der Abschlussprüfung können beide Formen und Pseudocode vorkommen – der Ablauf dahinter ist immer derselbe.

{{ widget("k2", "eva") }}

---

## 2.3 Vom Pseudocode zu Python – und zu Testfällen

Ein guter Plan macht das Programmieren fast zur Übersetzungsarbeit. Wir planen ein Programm, das Länge und Breite eines Rechtecks abfragt und die Fläche ausgibt. Der Python-Code daneben ist eine **Vorschau**: Du musst ihn heute noch nicht selbst schreiben können – wichtig ist, dass du den Plan darin wiedererkennst. Namen und Reihenfolge bleiben erhalten.

=== "Pseudocode"

    ```text
    AUSGABE "Länge in cm: "
    EINGABE laenge
    AUSGABE "Breite in cm: "
    EINGABE breite
    flaeche ← laenge * breite
    AUSGABE "Fläche: ", flaeche, " cm²"
    ```

=== "Python"

    ```python
    laenge = int(input("Länge in cm: "))
    breite = int(input("Breite in cm: "))
    flaeche = laenge * breite
    print("Fläche:", flaeche, "cm²")
    ```

=== "Testfälle"

    | Nr. | Länge | Breite | Erwartete Ausgabe | Warum dieser Test? |
    |---|---|---|---|---|
    | 1 | 400 | 300 | `Fläche: 120000 cm²` | Normalfall |
    | 2 | 1 | 1 | `Fläche: 1 cm²` | kleinster sinnvoller Wert |
    | 3 | 0 | 250 | `Fläche: 0 cm²` | Grenzfall: eine Seite ist 0 |
    | 4 | abc | – | *im Pseudocode nicht geregelt* | Fehleingabe |

### Zeile für Zeile übersetzen

| Pseudocode | Python | Was neu ist |
|---|---|---|
| `AUSGABE "Text"` | `print("Text")` | fester Befehl, runde Klammern |
| `AUSGABE "Frage"` + `EINGABE laenge` | `laenge = int(input("Frage"))` | Frage und Eingabe verschmelzen zu einer Zeile; `int(…)` macht aus dem getippten Text eine ganze Zahl |
| `flaeche ← laenge * breite` | `flaeche = laenge * breite` | `=` statt Pfeil |

Der Python-Code ist kaum länger als der Plan – deshalb gilt Python als gut lesbar. Gerechnet wird in beiden Fassungen mit `+`, `-`, `*` (mal) und `/` (geteilt); es gilt Punkt vor Strich, und runde Klammern wirken wie in der Mathematik: `2 * (laenge + breite)`. Ausgaben mit `print` schreibst du ab Abschnitt 2.5 selbst; Eingaben mit `input` und alles rund um Variablen folgen in **Kapitel 3**.

Wie das Programm abläuft, kannst du trotzdem schon verfolgen:

{{ widget("k2", "vorschau_trace") }}

### Testfälle aus dem Pseudocode ableiten

Die Testfälle entstehen schon **vor** dem Programmieren. Ein Testfall besteht immer aus konkreten **Eingaben** und dem **erwarteten Ergebnis**, das du von Hand ausgerechnet hast. Drei Arten solltest du immer dabeihaben:

- **Normalfall:** typische Werte, mit denen das Programm im Alltag arbeitet.
- **Grenzfall:** der kleinste oder größte sinnvolle Wert, die Null, genau die Schwelle einer Bedingung.
- **Fehleingabe:** etwas, das eigentlich nicht vorgesehen ist – Text statt Zahl, eine leere Eingabe.

Testfall 4 zeigt den Wert des Vorgehens: Der Pseudocode regelt nicht, was bei Text statt Zahl passiert. Solche Lücken findest du auf dem Papier, nicht erst beim Kunden.

{{ widget("k2", "pseudo_zu_python") }}

---

## 2.4 Vom Quellcode zur Ausführung: deine Werkzeuge

Ein Python-Programm ist zunächst nur Text: der **Quellcode**. Er steht in einer Datei mit der Endung **`.py`**. Damit etwas passiert, muss der **Python-Interpreter** diese Datei lesen und Zeile für Zeile ausführen (Kapitel 1). Ohne Interpreter ist eine `.py`-Datei so nützlich wie ein Rezept ohne Koch.

```mermaid
flowchart LR
    A([Du schreibst<br>hallo.py]) --> B([Interpreter<br>python hallo.py]) --> C([Ausgabe<br>im Terminal])
```

Dafür brauchst du drei Werkzeuge – alle kostenlos:

| Werkzeug | Was es ist | Wozu |
|---|---|---|
| **Python-Interpreter** | das Programm `python`, Download von python.org (Version 3.12 oder neuer) | führt deinen Code aus |
| **Terminal** | Textfenster für Befehle (unter Windows: PowerShell) | startet den Interpreter und zeigt die Ausgaben |
| **VS Code** | Editor von Microsoft, mit der **Python-Erweiterung** | hier schreibst du den Code – mit Farben, Vorschlägen und eingebautem Terminal |

!!! warning "Windows: das Häkchen beim Installieren"
    Setze im Python-Installer auf der ersten Seite das Häkchen **„Add python.exe to PATH"**. Ohne es findet das Terminal den Befehl `python` nicht. Ob alles geklappt hat, zeigt `python --version` im Terminal – es antwortet mit etwas wie `Python 3.13.1`. Auf macOS und Linux heißt der Befehl meist `python3`.

### Die REPL: Python zum Ausprobieren

Tippst du im Terminal nur `python` und drückst ++enter++, startet der Interpreter im **interaktiven Modus**. Die drei Pfeile `>>>` bedeuten: Python wartet auf deine Eingabe. Jede Zeile wird sofort ausgeführt und das Ergebnis angezeigt:

```pycon
>>> 2 + 3 * 4
14
>>> (2 + 3) * 4
20
>>> 10 / 4
2.5
>>> print("Hallo")
Hallo
```

Dieser Modus heißt **REPL** – *Read, Evaluate, Print, Loop*: lesen, auswerten, ausgeben, von vorn. Die REPL ist dein Taschenrechner und dein Versuchslabor: Wenn du nicht sicher bist, was ein Befehl tut, probier ihn dort aus. Mit `exit()` verlässt du sie wieder. Dezimalzahlen schreibt Python mit **Punkt** statt Komma – also `2.5`, nicht `2,5`.

Der Haken: Schließt du die REPL, ist alles Getippte weg. Für Programme, die bleiben sollen, brauchst du eine Datei.

### Ein Programm als Datei: Schreiben, Speichern, Starten

!!! live "Live-Coding"
    Ich teile meinen Bildschirm – klicke jeden Schritt direkt mit:

    1. Lege einen Ordner `python-kurs` an und öffne ihn in VS Code über **Datei → Ordner öffnen**.
    2. Erstelle im Explorer links die Datei `hallo.py` – die Endung `.py` ist wichtig.
    3. Tippe `print("Hallo Welt!")` und speichere mit ++ctrl+s++.
    4. Öffne das Terminal über **Terminal → Neues Terminal** und starte mit `python hallo.py`.
    5. Im Terminal erscheint `Hallo Welt!` – dein erstes Programm läuft.

Statt den Befehl zu tippen, kannst du auch oben rechts auf das Dreieck **▷ (Python-Datei ausführen)** klicken; VS Code tippt den Befehl dann für dich ins Terminal. Der Weg ist immer derselbe Kreislauf: **schreiben → speichern → starten → Ausgabe lesen**. Vergisst du das Speichern, läuft noch die alte Fassung – ein weißer Punkt am Dateireiter zeigt ungespeicherte Änderungen.

Für diese Woche brauchst du in VS Code nur drei Bereiche:

| Bereich | Wo | Wozu |
|---|---|---|
| **Explorer** | links | Zeigt die Dateien deines Ordners. Ein Klick öffnet eine Datei. |
| **Editor** | Mitte | Hier schreibst du den Code. Farben zeigen, was der Editor erkannt hat; Wellenlinien markieren Probleme. |
| **Terminal** | unten | Hier startest du das Programm, und hier erscheinen Ausgaben und Fehlermeldungen. |

REPL oder Datei? Beide führen denselben Python-Code aus – sie haben nur unterschiedliche Stärken:

{{ widget("k2", "repl_oder_datei") }}

??? info "Exkurs: IDE, Editor – und Alternativen zu VS Code"
    Eine **IDE** (*Integrated Development Environment*) bündelt Editor, Ausführung und Fehlersuche in einem Programm. VS Code ist streng genommen ein Editor, der erst durch Erweiterungen zur IDE wird. Eine „große" Python-IDE ist **PyCharm**; besonders einfach sind **IDLE** (wird mit Python mitinstalliert) und **Thonny**.

    Welches Werkzeug du benutzt, ist dem Interpreter egal: Eine `.py`-Datei ist reiner Text und läuft überall gleich. Wir arbeiten mit VS Code, weil es kostenlos ist, auf allen Betriebssystemen läuft und dir auch in späteren Modulen wieder begegnet.

---

## 2.5 Hello World und `print()`

Das erste Programm in einer neuen Sprache gibt traditionell „Hello World" aus. In Python ist es eine einzige Zeile:

```python
print("Hello World!")
```

`print` ist eine **Funktion** – ein fertiger Befehl, den Python mitbringt. Hinter dem Namen stehen **runde Klammern**, und in den Klammern steht, **was** ausgegeben werden soll. Text steht in **Anführungszeichen**; alles dazwischen wird Zeichen für Zeichen ausgegeben, auch Leerzeichen. Python erlaubt doppelte (`"Text"`) und einfache (`'Text'`) Anführungszeichen – wichtig ist nur, dass Anfang und Ende zusammenpassen. Wir verwenden doppelte.

Jedes `print` beendet seine Ausgabe mit einem **Zeilenumbruch**. Mehrere `print`-Zeilen ergeben also mehrere Ausgabezeilen, und `print()` ganz ohne Inhalt erzeugt eine **Leerzeile**:

```python
print("Guten Morgen!")
print()
print("Bis bald.")

# Ausgabe:
# Guten Morgen!
#
# Bis bald.
```

Die Zeilen hinter `#` sind **Kommentare** – Notizen für Menschen, die der Interpreter überspringt (mehr dazu in Kapitel 3).

### Text oder Rechnung?

Ob etwas in Anführungszeichen steht, macht einen großen Unterschied:

```python
print("2 + 3")      # Text: wird genau so ausgegeben   -> 2 + 3
print(2 + 3)        # Rechnung: wird erst ausgerechnet -> 5
```

In Anführungszeichen ist `2 + 3` nur eine Folge von fünf Zeichen. Ohne Anführungszeichen rechnet Python zuerst und gibt dann das Ergebnis aus.

### Mehrere Werte in einer Zeile

Meist soll beides zusammen erscheinen: ein erklärender Text und ein berechneter Wert. Dafür übergibst du `print` mehrere Werte, **durch Kommas getrennt**:

```python
print("Karten:", 3)
print("Gesamtpreis:", 3 * 12, "Euro")

# Ausgabe:
# Karten: 3
# Gesamtpreis: 36 Euro
```

Die Werte in den Klammern heißen **Argumente**. `print` gibt sie nacheinander aus und setzt zwischen zwei Argumente **automatisch ein Leerzeichen** – du musst es nicht selbst in den Text schreiben.

!!! warning "Komma oder Punkt?"
    Das Komma **trennt Argumente** – es ist kein Dezimalkomma. `print(1,5 + 2)` gibt deshalb `1 7` aus: erst die `1`, dann das Ergebnis von `5 + 2`. Gemeint war `print(1.5 + 2)`, und das ergibt `3.5`.

Beim Teilen fällt dir etwas auf: `print(8 / 2)` gibt `4.0` aus, nicht `4`. Eine Division mit `/` liefert in Python immer eine Dezimalzahl. Warum das so ist und wie du es änderst, klären wir in Kapitel 3.

??? info "Exkurs: Anführungszeichen und Zeilenumbrüche im Text"
    Wie gibt man ein Anführungszeichen aus, wenn es doch das Ende des Textes markiert? Mit einem vorangestellten Rückstrich (*Backslash*). Solche Kombinationen heißen **Escape-Zeichen**:

    | Schreibweise | Bedeutung |
    |---|---|
    | `\"` | ein Anführungszeichen im Text |
    | `\n` | Zeilenumbruch |
    | `\t` | Tabulator (Einrückung) |
    | `\\` | ein einzelner Rückstrich |

    `print("Sie sagte: \"Hallo\"")` gibt `Sie sagte: "Hallo"` aus. Und `print("Zeile 1\nZeile 2")` schreibt mit einem Befehl zwei Zeilen. Oft geht es einfacher: Steht der Text in **einfachen** Anführungszeichen, dürfen doppelte ohne Rückstrich darin vorkommen – `print('Sie sagte: "Hallo"')`.

{{ widget("k2", "print_ausgabe") }}

---

## 2.6 Ein ganzes Programm – und erste Hilfe

Zum Schluss alles zusammen: ein vollständiges Programm, das berechnet, was ein Kinobesuch kostet. Die Werte stehen noch fest im Code – drei Karten zu je 12 Euro und zweimal Popcorn zu je 5 Euro.

```python
# Kinobesuch: 3 Karten zu je 12 Euro, 2 x Popcorn zu je 5 Euro

print("Kinobesuch: Dune")
print("----------------")
print("Karten: ", 3 * 12, "Euro")
print("Popcorn:", 2 * 5, "Euro")
print()
print("Gesamt: ", 3 * 12 + 2 * 5, "Euro")
print("Pro Person:", (3 * 12 + 2 * 5) / 2, "Euro")
```

```text
Kinobesuch: Dune
----------------
Karten:  36 Euro
Popcorn: 10 Euro

Gesamt:  46 Euro
Pro Person: 23.0 Euro
```

Das Programm läuft als **Sequenz** von oben nach unten: Jede Zeile wird genau einmal ausgeführt. In der letzten Zeile sorgen die Klammern dafür, dass erst addiert und dann geteilt wird.

Zwei Schwächen fallen auf: Die Rechnung `3 * 12` steht mehrfach im Code, und für einen anderen Film musst du das Programm umschreiben. Beides lösen **Variablen** und **Eingaben** – das Thema von Kapitel 3. Dann wird auch das EVA-Prinzip vollständig sichtbar; im Moment fehlt unserem Programm noch das E.

### Fehlermeldungen lesen

Früher oder später antwortet Python statt mit einer Ausgabe mit einer **Fehlermeldung**. Das ist kein Grund zur Sorge, sondern eine Hilfe: Der Interpreter sagt dir, **wo** er nicht weiterkam und **warum**. Fehlt zum Beispiel das schließende Anführungszeichen, erscheint:

```text
  File "hallo.py", line 1
    print("Hallo Welt!)
          ^
SyntaxError: unterminated string literal (detected at line 1)
```

So liest du die Meldung: Die **letzte Zeile** nennt die Art des Fehlers und eine Beschreibung – hier ein `SyntaxError`, ein Verstoß gegen die Schreibregeln („nicht abgeschlossener Text"). Darüber stehen **Datei** und **Zeilennummer**, und das Zeichen `^` zeigt auf die Stelle, an der Python gestolpert ist. Die Meldungen sind englisch; die wichtigsten lernst du schnell kennen:

| Meldung (letzte Zeile) | Bedeutung | Typische Ursache |
|---|---|---|
| `SyntaxError: unterminated string literal` | Ein Text wurde nicht beendet. | Anführungszeichen am Ende fehlt |
| `SyntaxError: '(' was never closed` | Eine Klammer wurde nie geschlossen. | `)` am Zeilenende fehlt |
| `NameError: name 'Print' is not defined` | Python kennt diesen Namen nicht. | Tippfehler oder Großschreibung – es heißt `print` |
| `NameError: name 'Hallo' is not defined` | Python hält das Wort für einen Namen. | Anführungszeichen um den Text vergessen |
| `IndentationError: unexpected indent` | Die Zeile ist unerwartet eingerückt. | Leerzeichen am Zeilenanfang |

!!! warning "Python achtet auf Großschreibung und Einrückung"
    `print`, `Print` und `PRINT` sind für Python drei verschiedene Namen – nur der erste existiert. Und Leerzeichen am **Zeilenanfang** haben in Python eine Bedeutung (ab Kapitel 4 bilden sie Blöcke). Beginne deshalb jede Zeile vorerst ganz links.

Ein Syntaxfehler verhindert, dass das Programm überhaupt startet – auch die fehlerfreien Zeilen davor werden dann nicht ausgeführt. Behebe immer **einen** Fehler, speichere, starte neu. Alles Weitere zur Fehlersuche folgt in Kapitel 9.

{{ widget("k2", "erste_fehler") }}

### Wenn es nicht klappt

Am ersten Tag stolpert fast jeder über dieselben Dinge. Bevor du im Chat fragst, wirf einen Blick in diese Tabelle:

| Was du siehst | Wahrscheinliche Ursache | Lösung |
|---|---|---|
| Das Terminal meldet, `python` sei nicht gefunden | Python ist nicht installiert oder nicht im PATH | Installation prüfen (Häkchen „Add python.exe to PATH"), auf macOS `python3` verwenden |
| `can't open file … No such file or directory` | Das Terminal steht im falschen Ordner, oder der Dateiname ist falsch geschrieben | In VS Code den richtigen **Ordner** öffnen, Dateinamen prüfen |
| `SyntaxError`, obwohl die Zeile wie Python aussieht | Du hast `python hallo.py` **in der REPL** getippt (`>>>`) | REPL mit `exit()` verlassen, dann den Befehl im Terminal eingeben |
| Die alte Ausgabe erscheint trotz Änderung | Datei nicht gespeichert | ++ctrl+s++ drücken, neu starten |
| Wörter kleben aneinander (`HalloMia`) | Alles steht in **einem** Text ohne Leerzeichen | Leerzeichen im Text ergänzen oder zwei Argumente mit Komma übergeben |
| In der Ausgabe steht die Rechnung statt des Ergebnisses | Die Rechnung steht in Anführungszeichen | Anführungszeichen um die Rechnung entfernen |

---

## Kurzübungen

{{ task(file="tasks/k2_01.yaml") }}

{{ task(file="tasks/k2_02.yaml") }}

{{ task(file="tasks/k2_03.yaml") }}

---

## Praxis-Teil

{{ praxis("k2") }}

---

## Kapitel-Quiz

{{ widget("k2", "abschlussquiz") }}
