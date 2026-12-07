# Kapitel 5 – Schleifen

{{ fortschritt(5) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Wiederholte Abläufe mit **`while`** und **`for`** programmieren
- Mit **`range()`** zählen – vorwärts, rückwärts und in Schritten
- Schleifen mit **`break`** vorzeitig beenden und mit **`continue`** einen Durchlauf überspringen
- Die Standardmuster **Zählen, Summieren und Suchen** erkennen und selbst anwenden
- Eingaben **so lange wiederholen**, bis sie gültig sind
- Typische Schleifenfehler **erkennen, vermeiden und gezielt testen**
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Bearbeite die **Kurzübungen** der Reihe nach – von Grundlagen bis Experte.
3. Im **Praxis-Teil** arbeitest du mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Die Zahlen von 1 bis 5 gibst du mit fünf `print`-Zeilen aus. **Und wenn es 5.000 sein sollen – oder so viele, wie der Benutzer eingibt?**
    Schreib in den Chat: Wo begegnet dir im Alltag das Muster „Wiederhole, solange …" oder „Für jedes … tue …"?

---

## 5.1 Die `while`-Schleife

Bisher lief jedes Programm einmal von oben nach unten durch – mit Verzweigungen höchstens auf verschiedenen Wegen. Viele Aufgaben bestehen aber aus Wiederholungen: so lange fragen, bis die Eingabe stimmt; jeden Monat Zinsen berechnen; von 10 herunterzählen. Den Code dafür zu kopieren scheitert spätestens, wenn die Anzahl erst beim Ausführen feststeht.

Eine **Schleife** wiederholt einen Block von Anweisungen. Der Block heißt **Rumpf**, ein einzelner Durchgang **Durchlauf** (oder *Iteration*). Die einfachste Schleife ist `while`: Sie wiederholt den Rumpf, **solange** eine Bedingung wahr ist.

```python
zahl = 3                # Startwert
while zahl > 0:         # Bedingung: wird VOR jedem Durchlauf geprüft
    print(zahl)         # 3, dann 2, dann 1
    zahl -= 1           # Veränderung – ohne diese Zeile: Endlosschleife!
print("Start!")         # erst hier geht es weiter, wenn zahl > 0 falsch ist
```

Der Aufbau gleicht dem `if` aus Kapitel 4: Bedingung, **Doppelpunkt**, darunter der **eingerückte** Block. Der Unterschied: Nach dem Block springt Python **zurück zum Schleifenkopf** und prüft die Bedingung erneut. Erst wenn sie falsch ist, geht es mit der ersten nicht eingerückten Zeile weiter.

```mermaid
flowchart TD
    A([Start]) --> B{Bedingung<br>wahr?}
    B -- ja --> C[Rumpf ausführen]
    C --> B
    B -- nein --> D([weiter hinter der Schleife])
```

Weil die Bedingung **am Anfang** steht, kann es sein, dass der Rumpf **kein einziges Mal** läuft – etwa wenn `zahl` schon mit 0 startet. Die Schreibweise `zahl -= 1` ist die Kurzform von `zahl = zahl - 1`; genauso gibt es `+=`, `*=` und `/=`.

!!! info "Drei Zutaten"
    Jede Schleife braucht einen **Startwert**, eine **Bedingung** und eine **Veränderung**, die die Bedingung irgendwann falsch macht. Fehlt eine davon, läuft die Schleife gar nicht – oder für immer.

{{ widget("k5", "while_trace") }}

### Die Endlosschleife

Fehlt die Veränderung oder läuft sie in die falsche Richtung, bleibt die Bedingung für immer wahr. Das Programm „hängt" und gibt endlos dasselbe aus:

```python
i = 1
while i <= 5:
    print(i)            # gibt endlos 1 aus
                        # i += 1 fehlt – die Bedingung bleibt für immer wahr
```

Im Terminal brichst du ein solches Programm mit ++ctrl+c++ ab. Python meldet dann `KeyboardInterrupt` – das ist kein Fehler in deinem Code, sondern nur die Quittung für den Abbruch.

Probiere im Labor aus – **erst vorhersagen, dann einstellen**:

1. Start `0`, Bedingung `<`, Grenze `5`, Schrittweite `1`: Wie viele Durchläufe – und welchen Wert hat `i` danach?
2. Ändere nur die Bedingung auf `<=`. Was ändert sich?
3. Zähle rückwärts von 10 bis 1.
4. Was passiert bei Schrittweite `0`?

{{ lab("loop", "while-Schleife ausprobieren") }}

---

## 5.2 Eingaben wiederholen, bis sie stimmen

In Kapitel 4 hast du Eingaben mit `.isdigit()` geprüft und bei einem Fehler eine Meldung ausgegeben – danach war das Programm zu Ende. Freundlicher ist es, **noch einmal zu fragen**. Wie oft das nötig ist, weiß vorher niemand: ein klarer Fall für `while`.

Das Problem dabei: Du musst erst fragen, bevor du prüfen kannst. Die Abbruchbedingung steht also nicht am Anfang, sondern **mitten im Rumpf**. Dafür schreibt man in Python eine absichtliche Endlosschleife und verlässt sie mit **`break`**, sobald die Eingabe passt:

```python
while True:                                     # läuft, bis break erreicht wird
    eingabe = input("Wie alt bist du? ")
    if eingabe.isdigit():
        break                                   # gültig – Schleife verlassen
    print("Das war keine ganze Zahl.")          # nur bei ungültiger Eingabe

alter = int(eingabe)                            # hier ist die Umwandlung sicher
print(f"Nächstes Jahr bist du {alter + 1}.")
```

`while True` hat eine Bedingung, die immer wahr ist. Der einzige Ausgang ist das `break` – es beendet die Schleife sofort, und das Programm macht hinter ihr weiter. Dieses Muster – **fragen, prüfen, wiederholen** – brauchst du ab jetzt in jedem Programm, das Zahlen einliest.

Soll die Zahl zusätzlich in einem Bereich liegen, erweiterst du die Prüfung mit `and`:

```python
if eingabe.isdigit() and int(eingabe) <= 120:
    break
```

Die Reihenfolge ist wichtig: `int(eingabe)` wird nur ausgewertet, wenn `isdigit()` schon wahr ist – bei `"abc"` käme es sonst zum Absturz.

=== "Pseudocode"

    ```text
    WIEDERHOLE
        EINGABE eingabe
        WENN eingabe ungültig DANN
            AUSGABE "Das war keine ganze Zahl."
        ENDE WENN
    BIS eingabe gültig
    ```

=== "Python"

    ```python
    while True:
        eingabe = input("Wie alt bist du? ")
        if eingabe.isdigit():
            break
        print("Das war keine ganze Zahl.")
    ```

Im Pseudocode erkennst du die Schleifen an ihren Schlüsselwörtern: `SOLANGE bedingung … ENDE SOLANGE` wird zu `while bedingung:`, `WIEDERHOLE … BIS bedingung` zu `while True:` mit `break`.

!!! warning "Genau ein Ausgang"
    Eine `while True`-Schleife ist erlaubt und üblich – solange es einen **gut sichtbaren** Ausgang gibt. Vergisst du das `break` oder steht es in einem Zweig, der nie erreicht wird, hast du eine echte Endlosschleife.

{{ widget("k5", "eingabe_parsons") }}

---

## 5.3 `for` und `range()`

Beim Zählen mit `while` stehen Startwert, Bedingung und Veränderung an drei verschiedenen Stellen – und die Veränderung vergisst man leicht. Wenn du **vorher weißt, wie oft** wiederholt wird, ist `for` die erste Wahl:

```python
for i in range(5):
    print(i)            # 0, 1, 2, 3, 4
```

Lies die Zeile als Satz: „**Für jedes** `i` **in** der Zahlenfolge `range(5)` …". Die **Schleifenvariable** `i` bekommt in jedem Durchlauf automatisch den nächsten Wert – du musst weder hochzählen noch eine Bedingung formulieren. Eine Endlosschleife ist mit `for` praktisch ausgeschlossen.

`range()` liefert die Zahlenfolge. Es gibt drei Formen:

| Aufruf | Bedeutung | Werte |
|---|---|---|
| `range(5)` | von 0 bis **vor** 5 | 0, 1, 2, 3, 4 |
| `range(1, 6)` | von 1 bis **vor** 6 | 1, 2, 3, 4, 5 |
| `range(0, 21, 5)` | von 0 bis vor 21 in Fünferschritten | 0, 5, 10, 15, 20 |
| `range(10, 0, -1)` | rückwärts von 10 bis **vor** 0 | 10, 9, …, 1 |

!!! warning "Der Endwert gehört nicht dazu"
    `range(1, 5)` endet bei **4**. Für „von 1 bis einschließlich n" schreibst du `range(1, n + 1)`. Der Vorteil dieser Regel: `range(5)` läuft genau **5-mal** – die Zahl in der Klammer ist die Anzahl der Durchläufe.

Die Namen der drei Angaben sind **Start**, **Stopp** und **Schrittweite**. Passt die Richtung nicht zusammen – etwa `range(5, 0)` ohne negative Schrittweite –, ist die Folge einfach **leer**: Der Rumpf läuft kein einziges Mal, eine Fehlermeldung gibt es nicht.

Brauchst du die Zahl im Rumpf gar nicht, sondern willst nur etwas mehrfach tun, schreibst du trotzdem `for i in range(3):` – die Variable bleibt dann eben ungenutzt.

Probiere im Labor aus – wieder **erst vorhersagen**:

1. `range(2, 10)`: erster Wert, letzter Wert, Anzahl der Durchläufe?
2. Welche Angaben liefern genau 10, 8, 6, 4, 2?
3. Was passiert bei `range(5, 0)` – und was bei Schrittweite `0`?

{{ lab("range", "range() ausprobieren") }}

### `for` über die Zeichen eines Textes

`for` kann nicht nur Zahlenfolgen durchlaufen. Ein Text ist für Python eine **Folge einzelner Zeichen** – die Schleifenvariable bekommt nacheinander jedes Zeichen:

```python
wort = "Python"
for zeichen in wort:
    print(zeichen)      # P, y, t, h, o, n – jedes in einer eigenen Zeile
```

Es gibt hier keinen Zähler und keine Grenzen, die falsch sein könnten: Die Schleife besucht **jedes Zeichen genau einmal**. In Kapitel 7 wirst du auf dieselbe Weise Listen durchlaufen.

### `for` oder `while`?

Jede `for`-Schleife lässt sich auch als `while` schreiben – dieselbe Aufgabe, zwei Schreibweisen:

=== "for"

    ```python
    for i in range(1, 4):
        print(i)
    ```

=== "while"

    ```python
    i = 1
    while i <= 3:
        print(i)
        i += 1
    ```

Die Wahl ist eine Frage der **Lesbarkeit**: Die passende Schleife zeigt dem Leser sofort, was gemeint ist.

| Situation | Schleife |
|---|---|
| Anzahl der Durchläufe steht **vorher fest** („10-mal", „von 1 bis n") | `for` mit `range()` |
| **Jedes Zeichen** eines Textes (später: jedes Element einer Liste) | `for … in …` |
| Wiederholen, **solange** etwas gilt – eventuell auch gar nicht | `while bedingung:` |
| **Mindestens einmal** ausführen, Abbruch mittendrin (Eingaben, Menüs) | `while True:` mit `break` |

Im Pseudocode steht für die Zählschleife meist `FÜR i VON 1 BIS n … ENDE FÜR` – in Python wird daraus `for i in range(1, n + 1):`.

{{ widget("k5", "range_quiz") }}

---

## 5.4 `break` und `continue`

Du suchst unter tausend Bestellnummern eine bestimmte und findest sie an dritter Stelle. Die restlichen 997 noch zu prüfen wäre Zeitverschwendung. Für solche Fälle gibt es zwei Anweisungen, die in den normalen Ablauf einer Schleife eingreifen. Beide funktionieren in `while` **und** `for`.

### `break` – die Schleife sofort verlassen

`break` kennst du aus Abschnitt 5.2: Es beendet die **gesamte Schleife** sofort. Das Programm macht hinter der Schleife weiter.

```python
for zahl in range(100, 201):
    if zahl % 17 == 0:
        print(f"Erste durch 17 teilbare Zahl: {zahl}")     # 102
        break                                              # gefunden – der Rest interessiert nicht mehr
```

### `continue` – nur diesen Durchlauf überspringen

`continue` überspringt den **Rest des aktuellen Durchlaufs** und macht mit dem nächsten weiter – bei `for` mit dem nächsten Wert, bei `while` mit der nächsten Prüfung der Bedingung.

```python
for i in range(1, 7):
    if i % 2 == 0:
        continue        # gerade Zahlen überspringen
    print(i)            # 1, 3, 5
```

| | `break` | `continue` |
|---|---|---|
| Wirkung | beendet die **ganze** Schleife | beendet nur den **aktuellen** Durchlauf |
| Danach geht es weiter … | hinter der Schleife | mit dem nächsten Durchlauf |
| Typischer Einsatz | Suche abbrechen, Eingabeschleife verlassen | einzelne Werte auslassen |

!!! warning "Sparsam einsetzen"
    Viele `break` und `continue` machen eine Schleife schwer lesbar. Nutze sie dort, wo sie den Code **einfacher** machen. Vorsicht bei `continue` in einer `while`-Schleife: Steht die Veränderung (`i += 1`) **hinter** dem `continue`, wird sie übersprungen – und du hast eine Endlosschleife.

{{ widget("k5", "break_continue_trace") }}

??? info "Exkurs: `for … else` – der Zweig für „nichts gefunden“"
    Python erlaubt ein `else` hinter einer Schleife. Es wird ausgeführt, wenn die Schleife **normal zu Ende** gelaufen ist – also **nicht** durch `break` verlassen wurde:

    ```python
    for zahl in range(20, 23):
        if zahl % 17 == 0:
            print(f"Gefunden: {zahl}")
            break
    else:
        print("Keine passende Zahl im Bereich.")    # wird ausgegeben
    ```

    Das ist praktisch für Suchen, aber selbst erfahrene Entwickler stolpern über die Bedeutung. In diesem Modul verwenden wir stattdessen eine Merkvariable (Abschnitt 5.5).

---

## 5.5 Drei Muster: Zählen, Summieren, Suchen

Fast alle Schleifen, die dir im Berufsalltag begegnen, sind Varianten von drei Mustern. Allen gemeinsam ist eine **Merkvariable**, die du **vor** der Schleife mit einem Startwert anlegst und im Rumpf veränderst. Als Beispiel dient ein Würfelprotokoll – jede Ziffer ist ein Wurf:

```python
wuerfe = "3625146"
```

### Zählen

Wie oft trifft etwas zu? Der Zähler startet bei 0 und wächst bei jedem Treffer um 1.

```python
anzahl_sechsen = 0                  # Zähler – muss VOR der Schleife stehen
for wurf in wuerfe:
    if wurf == "6":
        anzahl_sechsen += 1
print(anzahl_sechsen)               # 2
```

### Summieren

Wie groß ist alles zusammen? Die Summe startet bei 0, in jedem Durchlauf kommt ein Wert dazu.

```python
summe = 0
for wurf in wuerfe:
    summe += int(wurf)              # das Zeichen "3" wird zur Zahl 3
print(summe)                        # 27
```

Stünde `summe = 0` **im** Rumpf, würde die Variable in jedem Durchlauf wieder auf 0 gesetzt – am Ende bliebe nur der letzte Wert übrig. Mit Zähler und Summe zusammen berechnest du auch den **Durchschnitt**: Summe geteilt durch Anzahl.

### Suchen

Beim Suchen gibt es zwei Varianten.

**Der erste Treffer:** Du merkst dir die Fundstelle und brichst mit `break` ab. Der Startwert der Merkvariable bedeutet „noch nichts gefunden" – üblich ist `-1` oder `0`, also ein Wert, der als echtes Ergebnis nicht vorkommen kann.

```python
erste_sechs = 0                     # 0 bedeutet: (noch) keine Sechs gefunden
nummer = 0
for wurf in wuerfe:
    nummer += 1                     # der wievielte Wurf ist das?
    if wurf == "6":
        erste_sechs = nummer
        break
print(erste_sechs)                  # 2
```

Nach der Schleife prüfst du mit `if erste_sechs == 0:`, ob die Suche erfolglos war – diesen Fall darfst du nie vergessen.

**Der größte (oder kleinste) Wert:** Du merkst dir den bisherigen Rekord und ersetzt ihn, sobald ein besserer Wert kommt.

```python
hoechster = 0                       # kleiner als jeder mögliche Wurf
for wurf in wuerfe:
    if int(wurf) > hoechster:
        hoechster = int(wurf)       # neuen Höchstwert merken
print(hoechster)                    # 6
```

!!! warning "Der Startwert entscheidet"
    Beim Maximum muss der Startwert **kleiner** sein als alle möglichen Werte, beim Minimum **größer**. Wer bei Temperaturen das Maximum mit 0 startet, bekommt an einem Frosttag das falsche Ergebnis 0. Sicherer ist es, mit dem **ersten echten Wert** zu starten.

??? info "Exkurs: Das geht doch auch kürzer?"
    Für viele dieser Aufgaben bringt Python fertige Werkzeuge mit: `wuerfe.count("6")` zählt, und für Listen (Kapitel 7) gibt es `sum()`, `min()` und `max()`. Im Alltag nutzt du sie selbstverständlich.

    Die Muster von Hand zu beherrschen bleibt trotzdem wichtig: Sobald die Aufgabe nur ein wenig abweicht – „zähle alle Würfe über 3, aber nur bis zur ersten 1" –, hilft kein fertiges Werkzeug mehr. Außerdem sind sie Standardstoff in Prüfungsaufgaben mit Pseudocode.

---

## 5.6 Verschachtelte Schleifen

Für alles Tabellenartige – Zeilen und Spalten – brauchst du eine Schleife **in** einer Schleife. Die äußere bestimmt die Zeile, die innere läuft für **jede** Zeile alle Spalten komplett durch:

```python
for zeile in range(1, 4):
    for spalte in range(1, 5):
        print(zeile * spalte, end=" ")      # end=" ": in derselben Zeile bleiben
    print()                                 # Zeile abschließen
```

```text
1 2 3 4 
2 4 6 8 
3 6 9 12 
```

Bei 3 äußeren und 4 inneren Durchläufen wird die innerste Zeile 3 · 4 = **12-mal** ausgeführt. Die beiden Schleifenvariablen brauchen verschiedene, sprechende Namen – `zeile` und `spalte` sagen mehr als `i` und `j`.

Achte auf die Einrückung: Das `print()` ohne Argumente steht auf der Ebene der **inneren** `for`-Zeile. Es gehört damit zum Rumpf der äußeren Schleife und läuft einmal pro Zeile. Eine Ebene tiefer eingerückt, würde es nach jeder einzelnen Zahl einen Zeilenumbruch erzeugen.

In verschachtelten Schleifen wirken `break` und `continue` nur auf die **innerste** Schleife, in der sie stehen.

{{ widget("k5", "sterne_predict") }}

!!! live "Live-Coding"
    Bei geteiltem Bildschirm bauen wir eine **abgesicherte Einmaleins-Reihe**:

    1. Start mit `reihe = int(input("Welche Reihe? "))` – mit der Eingabe `abc` zum Absturz bringen.
    2. `while True` mit `isdigit()` und `break` darum legen, dann den Bereich 1 bis 10 ergänzen.
    3. Die Reihe mit `for i in range(1, 11)` ausgeben – und absichtlich `range(1, 10)` schreiben: Wer findet den Fehler zuerst?

---

## 5.7 Typische Fehler – und wie du Schleifen testest

Schleifenfehler sind tückisch: Python meldet meist nichts, und das Programm läuft – nur einmal zu oft, einmal zu wenig oder ohne Ende.

**1. Die Endlosschleife.** Die Veränderung fehlt, steht falsch eingerückt **hinter** der Schleife oder läuft in die falsche Richtung (Abschnitt 5.1).

**2. Der Off-by-one-Fehler.** Ein Durchlauf zu viel oder zu wenig – meist, weil der Stopp-Wert von `range()` nicht mitgezählt wird oder `<` und `<=` verwechselt wurden:

```python
for i in range(1, 10):      # soll 1 bis 10 ausgeben – endet aber bei 9
    print(i)
```

**3. Der Startwert im Rumpf.** Zähler oder Summe werden in jedem Durchlauf zurückgesetzt (Abschnitt 5.5).

**4. Falsche Einrückung.** Eine Zeile, die eine Ebene zu weit links steht, gehört nicht mehr zum Rumpf und läuft nur **einmal** – nach der Schleife. Eine Zeile zu weit rechts läuft dagegen in **jedem** Durchlauf:

```python
summe = 0
for i in range(1, 4):
    summe += i
    print(summe)            # zu weit eingerückt: gibt 1, 3 und 6 aus statt nur 6
```

### Schleifen testen: null, einer, viele

Bei Verzweigungen hast du Testfälle aus den **Pfaden** abgeleitet. Bei Schleifen kommt die **Anzahl der Durchläufe** dazu. Drei Fälle decken die meisten Fehler auf:

| Testfall | Beispiel: Summe von 1 bis n | Was er aufdeckt |
|---|---|---|
| **kein** Durchlauf | n = 0 → Summe 0 | Absturz oder falscher Startwert, wenn der Rumpf nie läuft |
| **genau ein** Durchlauf | n = 1 → Summe 1 | Off-by-one-Fehler am Anfang |
| **viele** Durchläufe | n = 100 → Summe 5050 | Fehler in der Veränderung, Off-by-one am Ende |

Dazu kommen bei Suchmustern die Fälle **„Treffer ganz vorn"**, **„Treffer ganz hinten"** und **„kein Treffer"**. Frage dich bei jeder Schleife: Was ist der **erste** Wert, was der **letzte**? Und was passiert bei **null** Durchläufen?

??? info "Exkurs: Einer Schleife bei der Arbeit zusehen"
    Wenn eine Schleife nicht tut, was sie soll, hilft Zusehen mehr als Grübeln. Die einfachste Methode: Setze **vorübergehend** ein `print` in den Rumpf, das die wichtigen Variablen zeigt.

    ```python
    summe = 0
    for i in range(1, 4):
        summe += i
        print(f"i={i}, summe={summe}")      # Kontrollausgabe – später wieder löschen
    ```

    So erkennst du sofort, ob die Schleife einmal zu oft läuft oder sich eine Variable gar nicht bewegt. In Kapitel 9 lernst du den **Debugger** von VS Code kennen, der dasselbe ohne zusätzliche Zeilen leistet.

{{ widget("k5", "schleifen_bughunt") }}

---

## Kurzübungen

{{ task(file="tasks/k5_01.yaml") }}

{{ task(file="tasks/k5_02.yaml") }}

{{ task(file="tasks/k5_03.yaml") }}

---

## Praxis-Teil

{{ praxis("k5") }}

---

## Kapitel-Quiz

{{ widget("k5", "abschlussquiz") }}
