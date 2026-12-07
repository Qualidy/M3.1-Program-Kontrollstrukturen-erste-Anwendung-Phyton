# Kapitel 9 – Fehler finden und beheben

{{ fortschritt(9) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- **Syntax-, Laufzeit- und Logikfehler** unterscheiden und benennen
- Einen **Traceback** lesen: Fehlertyp, Meldung, Datei und Zeile
- Die häufigsten Fehlermeldungen einordnen – von `IndentationError` über `ValueError` bis `FileNotFoundError`
- Mit **`try`** und **`except`** gezielt auf Fehler reagieren, statt das Programm abstürzen zu lassen
- Eingaben und Dateizugriffe **robust** machen und **klare Fehlermeldungen** formulieren
- Fehler **schrittweise** eingrenzen: kleine Schritte, Kontrollausgaben, Debugger, Testprotokoll
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Bearbeite die **Kurzübungen** der Reihe nach – von Grundlagen bis Experte.
3. Im **Praxis-Teil** arbeitest du mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Du hast diese Woche schon viele rote Fehlermeldungen gesehen. Welche hat dich am längsten aufgehalten – und woran lag es am Ende?
    Schreibt je **eine Fehlermeldung** (oder was ihr davon noch wisst) und die **Ursache** in den Chat. Wir sortieren sie gleich gemeinsam.

---

## 9.1 Drei Arten von Fehlern

Fehler gehören zum Programmieren wie Tippfehler zum Schreiben. Auch Profis machen sie täglich – sie sind nur schneller darin, sie zu **finden**. Der erste Schritt dazu: erkennen, mit welcher Art von Fehler du es zu tun hast. Es gibt drei, und sie zeigen sich zu ganz unterschiedlichen Zeitpunkten.

| Fehlerart | Wann fällt er auf? | Woran erkennst du ihn? | Beispiel |
|---|---|---|---|
| **Syntaxfehler** | **vor** dem Start – Python versteht den Text nicht | `SyntaxError` oder `IndentationError`, **keine einzige Zeile** läuft | fehlender Doppelpunkt nach `if` |
| **Laufzeitfehler** | **während** das Programm läuft | Traceback mit einem Fehlertyp wie `ValueError`; alles davor wurde ausgeführt | `int("abc")`, Datei nicht gefunden |
| **Logikfehler** | oft erst beim **Testen** – oder gar nicht | **keine** Fehlermeldung, aber ein falsches Ergebnis | `+` statt `-`, `>` statt `>=` |

```mermaid
flowchart TD
    A([Programm starten]) --> B{"Versteht Python<br>den Quelltext?"}
    B -- nein --> C[Syntaxfehler:<br>nichts wird ausgeführt]
    B -- ja --> D{"Läuft es ohne<br>Abbruch durch?"}
    D -- nein --> E[Laufzeitfehler:<br>Abbruch mit Traceback]
    D -- ja --> F{"Stimmt das<br>Ergebnis?"}
    F -- nein --> G[Logikfehler:<br>keine Meldung!]
    F -- ja --> H([Alles gut])
```

Syntaxfehler sind die harmlosesten: Python zeigt dir die Stelle, und solange der Fehler da ist, passiert nichts. Laufzeitfehler hängen oft von den **Daten** ab – das Programm läuft hundertmal durch und stürzt erst ab, wenn jemand `zwölf` statt `12` eintippt. Logikfehler sind die tückischsten: Python ist zufrieden, nur das Ergebnis ist falsch. Sie findest du ausschließlich durch **Testen** mit Werten, deren richtiges Ergebnis du vorher kennst.

!!! warning "Keine Fehlermeldung heißt nicht: kein Fehler"
    Ein Programm, das ohne Meldung durchläuft, ist nur **syntaktisch** in Ordnung. Ob es richtig rechnet, zeigt erst der Vergleich mit deiner **erwarteten Ausgabe** – genau dafür führst du seit Kapitel 4 Testtabellen.

{{ widget("k9", "fehlerarten") }}

---

## 9.2 Den Traceback lesen

Bricht ein Programm mit einem Laufzeitfehler ab, druckt Python einen **Traceback** – wörtlich eine „Rückverfolgung". Er sieht auf den ersten Blick einschüchternd aus, beantwortet aber genau drei Fragen: **Was** ist passiert? **Wo** ist es passiert? Und **auf welchem Weg** ist das Programm dorthin gekommen?

Dieses Programm teilt eine Rechnung durch die Anzahl der Personen:

```python
def berechne_anteil(betrag, personen):
    return betrag / personen


def main():
    betrag = 90
    personen = 0
    anteil = berechne_anteil(betrag, personen)
    print(f"Jeder zahlt {anteil} Euro.")


main()
```

Beim Start erscheint:

```text
Traceback (most recent call last):
  File "rechnung.py", line 12, in <module>
    main()
  File "rechnung.py", line 8, in main
    anteil = berechne_anteil(betrag, personen)
  File "rechnung.py", line 2, in berechne_anteil
    return betrag / personen
           ~~~~~~~^~~~~~~~~~
ZeroDivisionError: division by zero
```

**Lies von unten nach oben:**

1. **Die letzte Zeile** nennt den **Fehlertyp** (`ZeroDivisionError`) und dahinter die **Meldung** (`division by zero`). Das ist die wichtigste Zeile – oft reicht sie schon.
2. **Der Block direkt darüber** zeigt, **wo** es geknallt hat: Datei, Zeilennummer, Funktion und die Zeile selbst. Die kleinen Markierungen (`~~~^~~~`) unterstreichen den Teil der Zeile, der das Problem ausgelöst hat.
3. **Die Blöcke weiter oben** zeigen den **Weg** dorthin: Zeile 12 hat `main()` aufgerufen, `main` hat in Zeile 8 `berechne_anteil` aufgerufen. `<module>` steht für den Code außerhalb aller Funktionen.

Die Zeile, in der es **knallt**, ist nicht immer die Zeile mit der **Ursache**. Hier ist an Zeile 2 nichts falsch – die Division ist korrekt. Der Fehler liegt in Zeile 7: `personen` hätte nie 0 sein dürfen. Der Traceback gibt dir den Weg vor, auf dem du rückwärts suchen kannst.

!!! info "Fehlermeldungen sind auf Englisch"
    Die Meldungen lassen sich nicht auf Deutsch umstellen. Das hat einen Vorteil: Kopierst du die **letzte Zeile** in eine Suchmaschine, findest du fast immer jemanden, der dasselbe Problem schon gelöst hat. Die Vokabeln wiederholen sich – nach diesem Kapitel kennst du die wichtigsten.

{{ widget("k9", "traceback_lesen") }}

---

## 9.3 Syntax- und Einrückungsfehler

Bevor Python die erste Zeile ausführt, liest es die **ganze Datei** und prüft, ob sie den Regeln der Sprache entspricht. Findet es einen Verstoß, startet das Programm gar nicht – auch nicht die Zeilen, die vor dem Fehler stehen.

```python
alter = 20
if alter >= 18
    print("volljaehrig")
```

```text
  File "einlass.py", line 2
    if alter >= 18
                  ^
SyntaxError: expected ':'
```

Die Meldung ist kürzer als ein Traceback: Datei, Zeile, ein Pfeil (`^`) auf die Stelle und die Erklärung. Die häufigsten Meldungen:

| Meldung | Bedeutung | Typische Ursache |
|---|---|---|
| `SyntaxError: expected ':'` | Doppelpunkt erwartet | `:` nach `if`, `elif`, `else`, `while`, `for`, `def` vergessen |
| `SyntaxError: '(' was never closed` | Klammer nie geschlossen | `print("Hallo"` – schließende Klammer fehlt |
| `SyntaxError: unterminated string literal` | Text nicht beendet | schließendes Anführungszeichen fehlt |
| `SyntaxError: invalid syntax` | „Das verstehe ich nicht." | z. B. `if alter = 18:` – `=` statt `==` |
| `IndentationError: expected an indented block` | eingerückter Block erwartet | Zeile nach dem Doppelpunkt nicht eingerückt |
| `IndentationError: unexpected indent` | unerwartete Einrückung | Zeile eingerückt, obwohl kein Block beginnt |
| `IndentationError: unindent does not match any outer indentation level` | Ausrückung passt zu keiner Ebene | Zeile z. B. mit 2 statt 4 oder 0 Leerzeichen eingerückt |

### Der Fehler steckt manchmal eine Zeile weiter oben

Python meldet die Stelle, an der es **nicht mehr weiterweiß** – und das ist nicht immer die Stelle, an der du dich vertippt hast. Vor allem eine vergessene Klammer fällt oft erst in der **nächsten** Zeile auf:

```python
preis = float(input("Preis: ")
menge = int(input("Menge: "))
```

Je nach Python-Version zeigt die Meldung auf Zeile 1 („`'(' was never closed`") oder auf Zeile 2 („`invalid syntax`"). Faustregel: Findest du in der gemeldeten Zeile nichts, **schau eine Zeile höher** – und zähle dort die Klammern.

### Einrückung ist Syntax

In Python legt die Einrückung fest, welche Zeilen zu einem Block gehören. Deshalb ist eine falsche Einrückung kein Schönheitsfehler, sondern ein echter Syntaxfehler mit eigenem Namen: `IndentationError`.

```python
alter = 20
if alter >= 18:
print("volljaehrig")
```

```text
  File "einlass.py", line 3
    print("volljaehrig")
    ^^^^^
IndentationError: expected an indented block after 'if' statement on line 2
```

Noch gemeiner ist die Einrückung, die Python **akzeptiert**, obwohl sie nicht das ausdrückt, was du meinst. Rutscht eine Zeile versehentlich aus dem Block heraus, gibt es keine Meldung – aus dem Syntaxfehler wird ein **Logikfehler**:

```python
if alter < 18:
    print("Zu jung.")
print("Bitte geh nach Hause.")      # läuft immer – gehört nicht mehr zum if
```

!!! warning "Tabs und Leerzeichen nicht mischen"
    Ein Tabulator und vier Leerzeichen sehen gleich aus, sind für Python aber verschieden – das Ergebnis ist ein `TabError` oder ein rätselhafter `IndentationError`. VS Code wandelt die Tab-Taste standardmäßig in vier Leerzeichen um. Kopierst du Code aus dem Internet, hilft **„Einzug in Leerzeichen konvertieren"** aus der Befehlspalette (++f1++).

??? info "Exkurs: Warum VS Code manche Fehler schon vor dem Start anzeigt"
    Die Python-Erweiterung liest deinen Code während des Tippens mit. Syntaxfehler unterstreicht sie **rot**, verdächtige Stellen – etwa einen Namen, der nirgends definiert wird – **gelb**. Alle Funde stehen gesammelt im Bereich **Probleme** (++ctrl+shift+m++).

    Das ist kein Ersatz für das Ausführen: Laufzeitfehler, die von einer Eingabe abhängen, und Logikfehler kann der Editor nicht sehen. Aber eine rote Wellenlinie vor dem Start zu beheben, ist die billigste Art der Fehlersuche.

{{ widget("k9", "syntaxfehler") }}

---

## 9.4 Laufzeitfehler: Namen, Typen, Werte

Ist die Syntax in Ordnung, startet das Programm – und kann trotzdem mittendrin abbrechen. Python nennt solche Laufzeitfehler **Ausnahmen** (englisch *exceptions*). Jede Ausnahme hat einen Typ, und der Typ verrät dir die Richtung, in der du suchen musst.

| Fehlertyp | Bedeutung | Beispiel | Typische Ursache |
|---|---|---|---|
| `NameError` | Name unbekannt | `print(anzal)` | Tippfehler im Namen, Variable noch nicht angelegt |
| `TypeError` | Operation passt nicht zum **Datentyp** | `"Alter: " + 18` | Text und Zahl gemischt, `input()` nicht umgewandelt |
| `ValueError` | Typ stimmt, aber der **Wert** passt nicht | `int("zwölf")` | Eingabe ist keine Zahl, Komma statt Punkt |
| `ZeroDivisionError` | Division durch 0 | `90 / 0` | Zähler oder leere Liste nicht geprüft |
| `IndexError` | Position gibt es nicht | `noten[3]` bei drei Elementen | Zählung beginnt bei 0, Liste ist leer |
| `KeyError` | Schlüssel gibt es nicht | `preise["Birne"]` | Schreibweise, Schlüssel nie angelegt |

### `TypeError` und `ValueError` – die Klassiker der Typumwandlung

Seit Kapitel 3 weißt du: `input()` liefert **immer** einen Text. Daraus entstehen die beiden häufigsten Anfängerfehler. Sie klingen ähnlich, bedeuten aber Verschiedenes.

**`TypeError`: falsche Sorte.** Du hast die Umwandlung vergessen und rechnest mit einem Text:

```python
alter = input("Alter: ")        # Eingabe: 18  →  alter ist "18"
print(alter + 1)
```

```text
TypeError: can only concatenate str (not "int") to str
```

Übersetzt: „An einen Text (`str`) kann ich nur Text anhängen, keine ganze Zahl (`int`)." Die Lösung ist `int(input("Alter: "))`.

**`ValueError`: richtige Sorte, unbrauchbarer Inhalt.** Du wandelst um – aber der Text ist keine Zahl:

```python
alter = int(input("Alter: "))   # Eingabe: zwölf
```

```text
ValueError: invalid literal for int() with base 10: 'zwölf'
```

Übersetzt: „Der Text `'zwölf'` ist keine gültige Schreibweise für eine ganze Zahl." Am Ende der Meldung steht in Anführungszeichen **genau der Wert**, der das Problem verursacht hat. Lies ihn aufmerksam – er verrät oft mehr als der Rest:

| Aufruf | Meldung endet mit | Ursache |
|---|---|---|
| `int("zwölf")` | `'zwölf'` | Wort statt Ziffern |
| `int("")` | `''` | leere Eingabe – nur ++enter++ gedrückt |
| `int("3.5")` | `'3.5'` | Kommazahl – `int()` wandelt nur ganze Zahlen um |
| `float("3,5")` | `'3,5'` | deutsches Komma – Python erwartet einen Punkt |

Leerzeichen am Rand sind dagegen kein Problem: `int(" 42 ")` ergibt `42`.

### `NameError` – meist ein Tippfehler

```python
anzahl = 3
print(anzal)
```

```text
NameError: name 'anzal' is not defined. Did you mean: 'anzahl'?
```

Neuere Python-Versionen schlagen sogar den Namen vor, den du vermutlich gemeint hast. Ein `NameError` entsteht auch, wenn du eine Variable **benutzt, bevor** sie einen Wert bekommen hat – etwa weil die Zuweisung in einem `if`-Block steht, der nicht durchlaufen wurde.

??? info "Exkurs: `AttributeError` und der Wert `None`"
    Ein weiterer häufiger Fehler lautet `AttributeError: 'NoneType' object has no attribute …`. Er bedeutet: Du willst mit einem Wert arbeiten, der `None` ist – also „nichts".

    Die Ursache ist fast immer eine Funktion ohne `return` (Kapitel 6) oder eine Methode, die ihr Objekt **verändert**, statt ein neues zurückzugeben: `namen = namen.sort()` sortiert die Liste und speichert dann `None` in `namen`. Richtig ist `namen.sort()` allein – oder `namen = sorted(namen)`.

---

## 9.5 Fehler abfangen mit `try` und `except`

Manche Fehler kannst du nicht verhindern, weil sie nicht in deiner Hand liegen: Du weißt nicht, was jemand eintippt. Bisher hast du Eingaben mit `.isdigit()` **vorab geprüft**. Das stößt schnell an Grenzen – `"-5".isdigit()` und `"3.5".isdigit()` sind beide `False`, obwohl es brauchbare Zahlen sind.

Python bietet deshalb einen zweiten Weg: **Probier es einfach – und reagiere, falls es schiefgeht.**

=== "Pseudocode"

    ```text
    VERSUCHE
        zahl ← eingabe als ganze Zahl
    BEI FEHLER "kein gültiger Wert"
        AUSGABE "Keine Zahl!"
        zahl ← 0
    ENDE VERSUCHE
    AUSGABE "Weiter mit", zahl
    ```

=== "Python"

    ```python
    eingabe = "abc"
    try:
        zahl = int(eingabe)
        print("Umwandlung geklappt")
    except ValueError:
        print("Keine Zahl!")
        zahl = 0
    print(f"Weiter mit {zahl}")
    ```

Die Ausgabe lautet `Keine Zahl!` und `Weiter mit 0`. So läuft es ab:

- Python führt den **`try`-Block** Zeile für Zeile aus.
- Tritt dabei ein `ValueError` auf, wird der **Rest des `try`-Blocks übersprungen** – `Umwandlung geklappt` erscheint nicht – und es geht im **`except`-Block** weiter.
- Tritt **kein** Fehler auf, wird der `except`-Block übersprungen.
- In beiden Fällen läuft das Programm danach **normal weiter**. Kein Absturz, kein Traceback.

{{ widget("k9", "try_ablauf") }}

### Robuste Eingabe: so lange fragen, bis es passt

Zusammen mit dem Muster `while True` + `break` aus Kapitel 5 entsteht daraus eine Eingabe, die sich nicht aus dem Tritt bringen lässt. Verpackt in eine Funktion (Kapitel 6) kannst du sie in jedem Programm wiederverwenden:

```python
def lies_ganzzahl(frage):
    while True:
        eingabe = input(frage)
        try:
            zahl = int(eingabe)
        except ValueError:
            print(f"'{eingabe}' ist keine ganze Zahl. Bitte noch einmal.")
            continue
        return zahl


alter = lies_ganzzahl("Alter: ")
print(f"In zehn Jahren bist du {alter + 10}.")
```

```text
Alter: zwölf
'zwölf' ist keine ganze Zahl. Bitte noch einmal.
Alter: 3.5
'3.5' ist keine ganze Zahl. Bitte noch einmal.
Alter: 31
In zehn Jahren bist du 41.
```

Scheitert die Umwandlung, springt `continue` zurück zum Schleifenanfang. Klappt sie, beendet `return` die Funktion – und damit auch die Schleife.

{{ widget("k9", "robuste_eingabe") }}

### Gezielt abfangen – nicht pauschal

Hinter `except` nennst du den Fehlertyp, mit dem du **rechnest**. Mehrere `except`-Blöcke nacheinander sind erlaubt – wie bei `elif` gewinnt der erste passende:

```python
try:
    anzahl = int(input("Anzahl Personen: "))
    anteil = 100 / anzahl
except ValueError:
    print("Bitte eine ganze Zahl eingeben.")
except ZeroDivisionError:
    print("Durch 0 Personen kann man nicht teilen.")
else:
    print(f"Jeder zahlt {anteil} Euro.")
finally:
    print("Abrechnung beendet.")
```

Die beiden letzten Blöcke sind freiwillig: **`else`** läuft nur, wenn im `try`-Block **kein** Fehler aufgetreten ist. **`finally`** läuft **immer** – mit oder ohne Fehler – und eignet sich für Aufräumarbeiten und Abschlussmeldungen.

!!! warning "Kein nacktes `except:`"
    Ein `except:` **ohne Fehlertyp** fängt alles ab – auch den Tippfehler im Variablennamen (`NameError`) und sogar ++ctrl+c++. Dein Programm meldet dann „Bitte eine Zahl eingeben", obwohl in Wahrheit etwas ganz anderes kaputt ist, und du suchst stundenlang an der falschen Stelle.

    Fange nur ab, **was du erwartest und sinnvoll behandeln kannst**. Alles andere soll ruhig mit einem Traceback abstürzen – der zeigt dir wenigstens, wo der Fehler sitzt. Und halte den `try`-Block klein: nur die Zeilen, die wirklich scheitern können.

### Klare Fehlermeldungen schreiben

Ein abgefangener Fehler ist nur dann ein Gewinn, wenn deine Meldung **besser** ist als der Traceback. Eine gute Meldung beantwortet drei Fragen:

| Frage | Schlecht | Gut |
|---|---|---|
| **Was** ist passiert? | `Fehler!` | `'zwölf' ist keine ganze Zahl.` |
| **Womit** – welcher Wert, welche Datei? | `Ungültige Eingabe.` | `Die Datei noten.csv wurde nicht gefunden.` |
| **Was nun?** | *(nichts)* | `Bitte Ziffern eingeben, zum Beispiel 12.` |

??? info "Exkurs: Die Originalmeldung weiterverwenden mit `as`"
    Mit `except ValueError as fehler:` bekommst du die Ausnahme als Variable. In einem f-String liefert sie den Text der Originalmeldung:

    ```python
    try:
        zahl = int("zwölf")
    except ValueError as fehler:
        print(f"Umwandlung fehlgeschlagen: {fehler}")
    ```

    Für eine Protokolldatei ist das ideal – dort darf ruhig die technische Meldung stehen. Auf dem Bildschirm ist eine eigene, verständliche Formulierung meist besser.

---

## 9.6 Ein-/Ausgabefehler bei Dateien

Bei Dateien liegt besonders viel außerhalb deiner Kontrolle: Die Datei wurde verschoben, ist in einem anderen Programm geöffnet oder wurde mit einer anderen Kodierung gespeichert. In Kapitel 8 hast du mit `os.path.exists` vorab geprüft, ob eine Datei da ist. Das deckt aber nur **einen** der möglichen Fehler ab. Mit `try`/`except` behandelst du alle:

| Fehlertyp | Bedeutung | Typische Ursache |
|---|---|---|
| `FileNotFoundError` | Datei oder Ordner nicht gefunden | Tippfehler im Namen, falsches **Arbeitsverzeichnis**, Dateiendung vergessen |
| `PermissionError` | keine Berechtigung | Datei ist in Excel geöffnet (Windows), schreibgeschützt, oder der Pfad ist ein Ordner |
| `UnicodeDecodeError` | Bytes passen nicht zur Kodierung | Datei wurde nicht als UTF-8 gespeichert, z. B. von einem älteren Excel-Export |

So sieht der bekannteste von ihnen aus:

```text
FileNotFoundError: [Errno 2] No such file or directory: 'noten.txt'
```

Auch hier steht am Ende der **konkrete Wert** – der Dateiname, so wie Python ihn gesucht hat. Fehlt die Datei scheinbar grundlos, prüfe als Erstes das Arbeitsverzeichnis (Kapitel 8): Python sucht dort, wo das Terminal gerade steht, nicht dort, wo die `.py`-Datei liegt.

```python
dateiname = "noten.txt"
try:
    with open(dateiname, encoding="utf-8") as datei:
        inhalt = datei.read()
except FileNotFoundError:
    print(f"Die Datei {dateiname} wurde nicht gefunden.")
    print("Liegt sie im selben Ordner wie das Programm?")
except PermissionError:
    print(f"Keine Berechtigung für {dateiname}. Ist die Datei woanders geöffnet?")
except UnicodeDecodeError:
    print(f"{dateiname} ist nicht als UTF-8 gespeichert.")
else:
    print(f"{len(inhalt)} Zeichen gelesen.")
```

Der `with`-Block steht **im** `try`-Block. Um das Schließen der Datei musst du dich weiterhin nicht kümmern: `with` schließt sie auch dann, wenn mittendrin ein Fehler auftritt.

!!! warning "Der tückischste Dateifehler meldet sich gar nicht"
    Öffnest du eine Datei mit `"w"`, wird sie **sofort geleert** – ohne Rückfrage und ohne Fehlermeldung. Ein Tippfehler im Modus (`"w"` statt `"a"` oder `"r"`) ist deshalb ein Logikfehler mit Datenverlust. Teste Schreibzugriffe immer zuerst mit einer **Kopie** deiner Daten.

### Auch der Inhalt kann kaputt sein

Dass sich eine Datei öffnen lässt, heißt nicht, dass ihr Inhalt stimmt. Beim Einlesen einer CSV-Datei treffen die Fehler aus Abschnitt 9.4 wieder auf: Eine Zeile hat zu wenige Spalten (`IndexError`), in der Zahlenspalte steht Text (`ValueError`). Soll eine einzelne defekte Zeile nicht den ganzen Import abbrechen, gehört das `try` **in** die Schleife:

```python
for zeile in datei:
    teile = zeile.strip().split(";")
    try:
        name = teile[0]
        punkte = int(teile[1])
    except (IndexError, ValueError):
        print(f"Zeile übersprungen: {zeile.strip()}")
        continue
    print(f"{name}: {punkte} Punkte")
```

Mehrere Fehlertypen in **runden Klammern** teilen sich einen `except`-Block. Gib die übersprungene Zeile aus oder zähle sie mit – stillschweigend Daten zu verlieren, wäre der nächste Logikfehler.

??? info "Exkurs: `OSError` – der Oberbegriff"
    `FileNotFoundError` und `PermissionError` sind Sonderfälle von **`OSError`** – so heißen alle Fehler, die das Betriebssystem beim Zugriff auf Dateien, Ordner oder Laufwerke meldet (volle Festplatte, abgezogener USB-Stick …). Mit `except OSError as fehler:` fängst du sie alle auf einmal ab:

    ```python
    try:
        with open("gibtsnicht.txt", encoding="utf-8") as datei:
            print(datei.read())
    except OSError as fehler:
        print(f"Dateifehler: {fehler}")
    ```

    Das ist bequem, aber ungenauer: Du kannst keine passende Hilfestellung mehr geben. Bewährt hat sich die Reihenfolge **speziell vor allgemein** – erst `FileNotFoundError` mit eigenem Hinweis, danach `OSError` als Auffangnetz. `UnicodeDecodeError` gehört nicht zu `OSError`, sondern ist ein Sonderfall von `ValueError`.

{{ widget("k9", "dateifehler") }}

---

## 9.7 Schrittweise testen und debuggen

Fehlermeldungen lesen hilft bei Syntax- und Laufzeitfehlern. Für Logikfehler – und für alle Fälle, in denen die Meldung allein nicht reicht – brauchst du eine **Methode**. Planloses Herumprobieren („vielleicht hilft ein `int()` hier …") kostet am meisten Zeit.

### In kleinen Schritten arbeiten

Die wirksamste Fehlersuche ist die, die du gar nicht brauchst. Schreibe **wenige Zeilen**, starte das Programm, prüfe das Ergebnis – und erst dann die nächsten Zeilen. Geht etwas schief, kann der Fehler nur in dem liegen, was seit dem letzten erfolgreichen Lauf dazugekommen ist. Wer dagegen 80 Zeilen am Stück tippt und dann zum ersten Mal startet, sucht in 80 Zeilen.

### Die Fehlersuche als Kreislauf

```mermaid
flowchart LR
    A([Fehler<br>reproduzieren]) --> B[Meldung lesen,<br>Stelle eingrenzen]
    B --> C[Vermutung<br>aufstellen]
    C --> D[Vermutung<br>überprüfen]
    D -- widerlegt --> C
    D -- bestätigt --> E[EINE Sache<br>ändern]
    E --> F([Alle Testfälle<br>erneut laufen lassen])
```

1. **Reproduzieren:** Mit welcher Eingabe tritt der Fehler auf? Erst wenn du ihn zuverlässig auslösen kannst, kannst du später auch prüfen, ob er weg ist.
2. **Eingrenzen:** Bei einem Traceback liefert er die Zeile. Bei einem Logikfehler: Bis wohin stimmen die Werte noch?
3. **Vermuten und prüfen:** Formuliere eine konkrete Vermutung („`summe` wird überschrieben statt erhöht") und überprüfe sie – mit einer Kontrollausgabe oder dem Debugger.
4. **Eine Sache ändern:** Nie mehrere Korrekturen gleichzeitig. Sonst weißt du nicht, welche geholfen hat – oder welche den nächsten Fehler eingebaut hat.
5. **Erneut testen:** Nicht nur den einen Fall, sondern **alle** Testfälle aus deiner Tabelle. Eine Korrektur an der einen Stelle macht gern an anderer Stelle etwas kaputt.

### Kontrollausgaben mit `print`

Das einfachste Werkzeug kennst du längst: Lass dir Zwischenwerte anzeigen. Diese Funktion soll den Durchschnitt berechnen, liefert für `[2, 3, 4]` aber `1.3333333333333333` statt `3.0`:

```python
def durchschnitt(noten):
    summe = 0
    for note in noten:
        summe = note
        print(f"DEBUG note={note} summe={summe}")     # Kontrollausgabe
    return summe / len(noten)
```

```text
DEBUG note=2 summe=2
DEBUG note=3 summe=3
DEBUG note=4 summe=4
```

Die Ausgabe zeigt sofort: `summe` wächst nicht, sondern wird jedes Mal ersetzt – es muss `summe += note` heißen. Kennzeichne Kontrollausgaben einheitlich (z. B. mit `DEBUG`), damit du sie nach der Fehlersuche wiederfindest und **entfernst**.

### Der Debugger in VS Code

Für längere Programme ist der **Debugger** bequemer: Er hält das Programm an einer Stelle deiner Wahl an und zeigt dir **alle** Variablen – ohne eine einzige zusätzliche Zeile Code.

| Aktion | Taste | Bedeutung |
|---|---|---|
| Haltepunkt setzen | Klick links neben die Zeilennummer oder ++f9++ | roter Punkt: Hier soll das Programm anhalten |
| Debuggen starten | ++f5++ | läuft bis zum ersten Haltepunkt |
| Prozedurschritt | ++f10++ | führt die aktuelle Zeile aus, Funktionsaufrufe in einem Rutsch |
| Einzelschritt | ++f11++ | springt **in** die aufgerufene Funktion hinein |
| Weiter | ++f5++ | läuft bis zum nächsten Haltepunkt |
| Beenden | ++shift+f5++ | bricht das Debuggen ab |

Links im Bereich **Variablen** siehst du nach jedem Schritt die aktuellen Werte – genau wie in den Schritt-für-Schritt-Bausteinen dieses Wikis, nur mit deinem eigenen Programm.

!!! live "Live-Coding"
    Bei geteiltem Bildschirm jagen wir Fehler in einem **Notenrechner**, der eine CSV-Datei einliest:

    1. Das Programm startet nicht: Syntax- und Einrückungsfehler anhand der Meldungen beheben.
    2. Es stürzt beim Einlesen ab: Traceback von unten nach oben lesen, `try`/`except` für die defekte Zeile ergänzen.
    3. Es läuft – aber der Durchschnitt stimmt nicht: Haltepunkt in die Schleife setzen und mit ++f10++ durchgehen. Eure Vermutungen sammeln wir im Chat, **bevor** wir nachsehen.

### Das Testprotokoll

Am Ende steht – wie in jedem Kapitel seit Kapitel 4 – die Tabelle mit erwarteter und tatsächlicher Ausgabe. Neu ist, dass du jetzt gezielt **Fehlerfälle** hineinschreibst, also Eingaben und Situationen, die dein Programm früher zum Absturz gebracht hätten:

| Nr. | Eingabe / Situation | Erwartet | Tatsächlich | OK? |
|---|---|---|---|---|
| 1 | `31` | `In zehn Jahren bist du 41.` | | |
| 2 | `zwölf` | Hinweis, erneute Frage | | |
| 3 | leere Eingabe | Hinweis, erneute Frage | | |
| 4 | `3.5` | Hinweis, erneute Frage | | |
| 5 | Datei `noten.txt` fehlt | verständliche Meldung, kein Traceback | | |

Ein Programm gilt erst als fertig, wenn es sich in **jedem** dieser Fälle so verhält, wie du es vorher festgelegt hast.

---

## Kurzübungen

{{ task(file="tasks/k9_01.yaml") }}

{{ task(file="tasks/k9_02.yaml") }}

{{ task(file="tasks/k9_03.yaml") }}

---

## Praxis-Teil

{{ praxis("k9") }}

---

## Kapitel-Quiz

{{ widget("k9", "abschlussquiz") }}
