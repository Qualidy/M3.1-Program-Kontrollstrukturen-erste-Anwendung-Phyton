# Kapitel 6 – Funktionen

{{ fortschritt(6) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Logik mit **`def`** in **Funktionen** kapseln, statt Code zu kopieren
- Funktionen mit **Parametern** und **Rückgabewerten** schreiben und aufrufen
- **`return`** von **`print`** unterscheiden und erklären, woher `None` kommt
- **Standardwerte** und **benannte Argumente** einsetzen
- Erklären, wo **lokale Variablen** gültig sind
- Ein Programm nach dem Muster **Eingabe → Verarbeitung → Ausgabe** gliedern, **dokumentieren** und Funktionen mit **Beispielwerten testen**
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Bearbeite die **Kurzübungen** der Reihe nach – von Grundlagen bis Experte.
3. Im **Praxis-Teil** arbeitest du mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    In Kapitel 5 hast du den Block „fragen, prüfen, wiederholen" kennengelernt. In einem Programm mit drei Eingaben steht er dreimal fast identisch da.
    Schreib in den Chat: **Was passiert, wenn darin ein Fehler steckt – oder die Fehlermeldung anders lauten soll?**

---

## 6.1 Warum Funktionen – und wie sie aufgebaut sind

Bisher stand dein gesamter Code einfach untereinander in der Datei. Bei zwanzig Zeilen ist das in Ordnung, bei zweihundert findet niemand mehr etwas wieder. Dazu kommt das Problem aus dem Einstieg: Kopierter Code enthält kopierte Fehler – und jede Änderung muss an jeder Kopie einzeln erfolgen.

Eine **Funktion** ist ein benannter Block von Anweisungen. Du schreibst ihn **einmal** und rufst ihn über seinen Namen **beliebig oft** auf.

=== "Vorher: alles kopiert"

    ```python
    flaeche_bad = 2 * 3
    print(f"Bad: {flaeche_bad} m²")
    flaeche_kueche = 3 * 4
    print(f"Küche: {flaeche_kueche} m²")
    flaeche_flur = 1 * 5
    print(f"Flur: {flaeche_flur} m²")
    ```

=== "Nachher: mit Funktion"

    ```python
    def zeige_flaeche(raum, laenge, breite):
        flaeche = laenge * breite
        print(f"{raum}: {flaeche} m²")


    zeige_flaeche("Bad", 2, 3)        # Bad: 6 m²
    zeige_flaeche("Küche", 3, 4)      # Küche: 12 m²
    zeige_flaeche("Flur", 1, 5)       # Flur: 5 m²
    ```

Soll die Ausgabe künftig „qm" statt „m²" lauten, änderst du in der zweiten Fassung **eine** Zeile. Funktionen bringen damit drei Vorteile: **keine Wiederholungen**, ein Hauptprogramm, das sich liest wie ein **Inhaltsverzeichnis**, und Bausteine, die sich **einzeln testen** lassen.

Du benutzt Funktionen schon seit Montag: `print(...)`, `input(...)`, `int(...)` und `range(...)` sind Funktionen, die Python mitbringt. Neu ist nur, dass du jetzt eigene schreibst.

### Der Aufbau einer Funktion

```python
def addiere(a, b):            # Funktionskopf: def, Name, Parameterliste, Doppelpunkt
    summe = a + b             # Rumpf – eingerückt
    return summe              # Ergebnis zurückgeben


ergebnis = addiere(3, 4)      # Aufruf
print(ergebnis)               # 7
```

Die erste Zeile heißt **Funktionskopf**. Er besteht aus vier Teilen:

| Teil | Im Beispiel | Bedeutung |
|---|---|---|
| **Schlüsselwort** | `def` | kurz für *define* – „hier wird eine Funktion definiert" |
| **Name** | `addiere` | snake_case wie bei Variablen, beginnt mit einem Verb – `berechne_summe`, `zeige_menue`, `ist_gueltig` |
| **Parameterliste** | `(a, b)` | welche Werte die Funktion erwartet. Leere Klammern `()`, wenn sie nichts braucht |
| **Doppelpunkt** | `:` | leitet den Block ein – wie bei `if`, `while` und `for` |

Darunter folgt der **Rumpf**: alle Zeilen, die um vier Leerzeichen eingerückt sind. Die erste Zeile, die wieder ganz links beginnt, gehört nicht mehr zur Funktion. Zwischen einer Funktion und dem übrigen Code lässt man üblicherweise **zwei Leerzeilen** – das ist reine Lesbarkeit, Python verlangt es nicht.

### Erst definieren, dann aufrufen

Python liest eine Datei von oben nach unten. Bei einem `def` merkt es sich die Funktion nur – **ausgeführt** wird der Rumpf erst beim Aufruf. Deshalb muss die Definition im Ablauf **vor** dem ersten Aufruf stehen:

```python
begruesse("Mia")              # NameError: name 'begruesse' is not defined


def begruesse(name):
    print(f"Hallo {name}!")
```

Die Regel für deine Programme: **oben** alle Funktionen, **darunter** das Hauptprogramm, das sie aufruft.

!!! info "DRY – Don't Repeat Yourself"
    Wenn du Code **kopierst und leicht anpasst**, fehlt fast immer eine Funktion. Was sich zwischen den Kopien unterscheidet, wird zum **Parameter**.

{{ widget("k6", "funktionskopf_cloze") }}

---

## 6.2 Aufruf, Parameter und Rückgabewert

Eine Funktion zu schreiben bewirkt noch nichts – sie läuft erst, wenn sie **aufgerufen** wird. Was passiert bei `ergebnis = addiere(3, 4)` genau?

1. Das Programm **springt** aus dem Hauptprogramm in die Funktion `addiere`.
2. Die Parameter erhalten die übergebenen Werte: `a` wird 3, `b` wird 4.
3. Der Rumpf läuft von oben nach unten.
4. `return summe` beendet die Funktion und schickt den Wert 7 **zurück an die Aufrufstelle**.
5. Dort steht jetzt sinngemäß `ergebnis = 7` – das Hauptprogramm läuft weiter.

{{ widget("k6", "aufruf_trace") }}

### Parameter und Argumente

Die **Parameter** `a` und `b` sind die Platzhalter in der Definition. Die **Argumente** `3` und `4` sind die konkreten Werte beim Aufruf. Die Anzahl muss zusammenpassen – sonst bricht Python an der Aufrufstelle mit einem `TypeError` ab:

```python
addiere(3, 4)         # passt: zwei Argumente für zwei Parameter
addiere(3)            # TypeError: addiere() missing 1 required positional argument: 'b'
addiere(3, 4, 5)      # TypeError: addiere() takes 2 positional arguments but 3 were given
```

Die Meldungen sind wörtlich zu nehmen: Beim ersten Fehler **fehlt** das Argument für `b`, beim zweiten wurden drei Werte übergeben, obwohl die Funktion nur zwei annimmt.

Als Argument darf alles stehen, was einen Wert liefert: ein fester Wert, eine Variable, eine Rechnung oder sogar ein weiterer Funktionsaufruf – `addiere(preis, 2 * menge)` oder `addiere(int(input("Zahl: ")), 10)`.

!!! warning "Python prüft die Typen nicht beim Aufruf"
    Welchen Datentyp ein Parameter haben soll, steht nirgends im Funktionskopf. `addiere("3", 4)` wird deshalb zunächst akzeptiert – der Fehler tritt erst **im Rumpf** auf, wenn `"3" + 4` gerechnet werden soll. Umso wichtiger sind sprechende Parameternamen und Tests.

### `return` und Funktionen ohne Rückgabe

=== "Mit Rückgabewert"

    ```python
    def verdopple(zahl):
        return zahl * 2


    # Aufruf: Das Ergebnis wird weiterverwendet
    doppelt = verdopple(21)           # 42
    print(verdopple(5))               # 10 – direkt ausgeben geht auch
    ```

=== "Ohne Rückgabewert"

    ```python
    def zeige_trennlinie():
        print("-" * 20)


    # Aufruf: steht als eigene Anweisung
    zeige_trennlinie()
    ```

- `return` **beendet** die Funktion sofort und liefert den Wert dahinter an die Aufrufstelle.
- Eine Funktion mit Rückgabewert **liefert** nur – sie gibt nichts auf dem Bildschirm aus. Wer das Ergebnis nicht speichert oder weiterverwendet, verliert es.
- Eine Funktion ohne `return` **tut** etwas (zum Beispiel ausgeben), liefert aber nichts Brauchbares.

### `return` ist nicht `print`

Das ist die häufigste Verwechslung in diesem Kapitel. `print` zeigt einen Wert **dem Menschen** vor dem Bildschirm. `return` gibt einen Wert **dem Programm** zurück, damit es damit weiterarbeiten kann.

```python
def flaeche_mit_print(laenge, breite):
    print(laenge * breite)            # zeigt 12 an – und liefert nichts


def flaeche_mit_return(laenge, breite):
    return laenge * breite            # liefert 12 – und zeigt nichts an


kosten = flaeche_mit_return(3, 4) * 25    # 300 – mit dem Ergebnis lässt sich rechnen
kosten = flaeche_mit_print(3, 4) * 25     # zeigt 12 an, dann TypeError
```

Die letzte Zeile scheitert, weil jede Funktion **ohne** `return` automatisch den besonderen Wert **`None`** zurückgibt – „nichts". Und `None * 25` kann Python nicht rechnen. Siehst du irgendwo ein unerwartetes `None` in der Ausgabe, fehlt fast immer ein `return`.

Enthält die Funktion eine Verzweigung, braucht **jeder** Weg ein `return`:

```python
def bewerte(punkte):
    if punkte >= 50:
        return "bestanden"        # Funktion endet hier
    return "nicht bestanden"      # wird nur erreicht, wenn die Bedingung falsch war
```

Fehlt die letzte Zeile, liefert `bewerte(30)` kein Ergebnis, sondern `None` – ohne jede Fehlermeldung.

{{ widget("k6", "return_oder_print") }}

---

## 6.3 Standardwerte und benannte Argumente

Ein Shop rechnet Nettopreise in Bruttopreise um. Fast immer gilt der Steuersatz 19 %, nur bei Büchern und Lebensmitteln sind es 7 %. Muss man die 19 deshalb bei jedem Aufruf hinschreiben? Nein – ein Parameter kann einen **Standardwert** bekommen:

```python
def berechne_brutto(netto, steuersatz=19):
    return netto * (1 + steuersatz / 100)


print(berechne_brutto(100))        # 119.0 – steuersatz ist 19
print(berechne_brutto(100, 7))     # 107.0 – steuersatz ist 7
```

Lässt du das Argument weg, gilt der Standardwert; gibst du eines an, ersetzt es ihn. Das kennst du bereits von `print`: Dessen Parameter `sep` und `end` haben die Standardwerte `" "` und `"\n"`.

!!! warning "Standardwerte stehen hinten"
    Parameter **mit** Standardwert müssen in der Parameterliste **hinter** denen ohne stehen. `def berechne_brutto(steuersatz=19, netto):` ist ein `SyntaxError` – Python könnte beim Aufruf `berechne_brutto(100)` nicht entscheiden, welcher Parameter gemeint ist.

### Benannte Argumente

Bisher hat die **Position** entschieden: das erste Argument für den ersten Parameter, das zweite für den zweiten. Du darfst beim Aufruf aber auch den **Namen** des Parameters dazuschreiben:

```python
def begruesse(name, gruss="Hallo"):
    print(f"{gruss}, {name}!")


begruesse("Mia")                          # Hallo, Mia!
begruesse("Mia", "Guten Morgen")          # Guten Morgen, Mia!
begruesse("Mia", gruss="Moin")            # Moin, Mia!
begruesse(gruss="Servus", name="Mia")     # Servus, Mia! – Reihenfolge egal
```

Benannte Argumente machen Aufrufe **lesbar**: Bei `berechne_brutto(100, steuersatz=7)` muss niemand in der Definition nachschlagen, was die 7 bedeutet. Auch das kennst du schon – `print("a", "b", sep="-")` ist ein Aufruf mit benanntem Argument.

Zwei Regeln gelten beim Mischen:

| Aufruf | Ergebnis | Begründung |
|---|---|---|
| `begruesse("Mia", gruss="Moin")` | funktioniert | erst Position, dann Name |
| `begruesse(gruss="Moin", "Mia")` | `SyntaxError` | nach einem benannten Argument darf kein Positionsargument mehr folgen |
| `begruesse("Mia", name="Ben")` | `TypeError` | `name` bekäme zwei Werte – einmal per Position, einmal per Name |
| `begruesse()` | `TypeError` | `name` hat keinen Standardwert und fehlt |

{{ widget("k6", "aufrufe_sort") }}

---

## 6.4 Lokale Variablen und Gültigkeitsbereich

Eine Funktion soll den Punktestand verdoppeln. Sie rechnet richtig – und trotzdem steht danach der alte Wert da. Dieser Effekt überrascht fast jeden, der mit Funktionen anfängt.

```python
def verdopple_falsch(zahl):
    zahl = zahl * 2               # ändert nur die lokale Variable zahl


punkte = 10
verdopple_falsch(punkte)
print(punkte)                     # 10 – unverändert!
```

Der Parameter `zahl` ist eine **eigene Variable**, die beim Aufruf den Wert 10 bekommt. Weist die Funktion ihrem Parameter etwas Neues zu, bleibt die Variable des Aufrufers unberührt. Ein Ergebnis kommt nur über `return` zurück – richtig wäre also `punkte = verdopple(punkte)` mit der Funktion aus Abschnitt 6.2.

### Lokal heißt: nur in der Funktion

Parameter und alle Variablen, denen du **in** einer Funktion etwas zuweist, sind **lokal**: Sie entstehen beim Aufruf und verschwinden, sobald die Funktion endet. Außerhalb sind sie unbekannt:

```python
def addiere(a, b):
    summe = a + b
    return summe


addiere(1, 2)
print(summe)                      # NameError: name 'summe' is not defined
```

| Frage | Antwort |
|---|---|
| Kennt das Hauptprogramm die Variable `summe` aus `addiere`? | Nein – `NameError`. |
| Dürfen zwei Funktionen je eine Variable `summe` haben? | Ja – es sind zwei völlig verschiedene Variablen. |
| Wie kommt ein Wert **hinein** in eine Funktion? | Als Argument über einen Parameter. |
| Wie kommt ein Wert **heraus**? | Über `return`. |

Diese Abschottung ist gewollt: Eine Funktion kann nicht versehentlich Variablen einer anderen verändern. Du musst beim Schreiben nur die Funktion selbst im Kopf haben, nicht das ganze Programm.

### Variablen des Hauptprogramms

Variablen, die außerhalb aller Funktionen entstehen, heißen **global**. Eine Funktion kann sie **lesen** – technisch funktioniert das:

```python
steuersatz = 19


def berechne_brutto(netto):
    return netto * (1 + steuersatz / 100)     # liest die globale Variable
```

Guter Stil ist es nicht. Die Funktion hängt jetzt von etwas ab, das irgendwo anders im Programm steht: Ihr Ergebnis lässt sich aus dem Aufruf `berechne_brutto(100)` nicht mehr vorhersagen, und testen kannst du sie nur, wenn die globale Variable passend gesetzt ist. Die Fassung aus Abschnitt 6.3 mit dem Parameter `steuersatz=19` ist die bessere.

!!! info "Die Regel für dieses Modul"
    Alles, was eine Funktion braucht, bekommt sie als **Parameter**. Alles, was sie liefert, gibt sie mit **`return`** zurück. Globale Variablen verwenden wir nur für feste Werte, die sich nie ändern.

??? info "Exkurs: `global` – wenn die Funktion doch eine globale Variable ändern soll"
    Versucht eine Funktion, einer globalen Variable etwas zuzuweisen, legt Python stattdessen eine **neue lokale** Variable an. Das führt zu einer verwirrenden Meldung:

    ```python
    zaehler = 0


    def erhoehe():
        zaehler = zaehler + 1     # UnboundLocalError: cannot access local variable 'zaehler' ...


    erhoehe()
    ```

    Wegen der Zuweisung gilt `zaehler` in der ganzen Funktion als lokal – und hat rechts vom `=` noch keinen Wert. Mit der Zeile `global zaehler` am Anfang des Rumpfs ließe sich das erzwingen. In fremdem Code wirst du das sehen; für eigene Funktionen ist `zaehler = erhoehe(zaehler)` mit `return` fast immer die klarere Lösung.

{{ widget("k6", "funktionen_bughunt") }}

---

## 6.5 Ein Programm mit Funktionen strukturieren

Wie zerlegt man ein Programm sinnvoll in Funktionen? Die beste Vorlage kennst du seit Kapitel 2: das **EVA-Prinzip**. Ein gut gegliedertes Programm zeigt es direkt im Code: Das Hauptprogramm enthält nur die Abfolge der Schritte, die Details stecken in **Eingabe-**, **Verarbeitungs-** und **Ausgabe-Funktionen**.

| Art | Aufgabe | Typische Namen | Nutzt `input`/`print`? |
|---|---|---|---|
| **Eingabe** | fragt, prüft, liefert einen gültigen Wert | `lies_ganzzahl`, `lies_preis` | ja |
| **Verarbeitung** | rechnet oder entscheidet, liefert ein Ergebnis | `berechne_flaeche`, `ist_volljaehrig` | **nein** |
| **Ausgabe** | zeigt Ergebnisse an | `zeige_ergebnis`, `zeige_menue` | ja |

Verarbeitungs-Funktionen kommen ohne `input` und `print` aus – so kannst du sie mit festen Werten testen (Abschnitt 6.6) und später in einem Programm mit Fenstern oder einer Webseite wiederverwenden.

```python
def lies_ganzzahl(frage):
    """Fragt so lange, bis eine ganze Zahl ab 0 eingegeben wurde."""
    while True:
        eingabe = input(frage).strip()
        if eingabe.isdigit():
            return int(eingabe)
        print("Bitte eine ganze Zahl eingeben.")


def berechne_flaeche(laenge, breite):
    """Gibt die Fläche eines Rechtecks zurück."""
    return laenge * breite


def main():
    laenge = lies_ganzzahl("Länge in m: ")            # Eingabe
    breite = lies_ganzzahl("Breite in m: ")
    flaeche = berechne_flaeche(laenge, breite)        # Verarbeitung
    print(f"Fläche: {flaeche} m²")                    # Ausgabe


main()
```

Drei Dinge sind neu:

**Das Eingabe-Muster als Funktion.** `lies_ganzzahl` ist die Schleife „wiederholen bis gültig" aus Kapitel 5 – nur steht sie jetzt **einmal** im Programm und wird zweimal aufgerufen. Das `return` mitten in der Schleife beendet Schleife und Funktion zugleich; ein `break` ist nicht mehr nötig. Die unterschiedliche Frage ist der Parameter.

**Der Docstring.** Der Text in dreifachen Anführungszeichen direkt unter dem Funktionskopf heißt **Docstring**. Er beschreibt in einem Satz, **was** die Funktion tut – nicht, wie. VS Code zeigt ihn an, wenn du mit der Maus über einen Aufruf fährst, und `help(berechne_flaeche)` gibt ihn in der REPL aus.

**Die Funktion `main`.** Auch das Hauptprogramm steckt in einer Funktion; ganz unten steht nur noch der Aufruf `main()`. So sind `laenge`, `breite` und `flaeche` lokale Variablen von `main` – keine andere Funktion kann sie versehentlich benutzen. Der Name `main` ist eine Konvention, kein Schlüsselwort.

!!! info "Eine Funktion – eine Aufgabe"
    Brauchst du im Namen ein „und" (`lies_und_berechne_und_zeige`), sind es eigentlich mehrere Funktionen. Passt die Funktion nicht mehr auf eine Bildschirmseite, gilt dasselbe.

??? info "Exkurs: Die Zeile `if __name__ == '__main__':`"
    In fast jedem größeren Python-Programm endet die Datei so:

    ```python
    if __name__ == "__main__":
        main()
    ```

    Python setzt die Variable `__name__` automatisch: Sie hat den Wert `"__main__"`, wenn die Datei **direkt gestartet** wird. Wird die Datei dagegen von einer anderen Datei aus eingebunden, um ihre Funktionen wiederzuverwenden, hat `__name__` einen anderen Wert – und `main()` läuft dann nicht ungefragt los. Solange dein Programm aus einer einzigen Datei besteht, verhalten sich beide Schreibweisen gleich.

??? info "Exkurs: Mehrere Werte zurückgeben"
    Hinter `return` dürfen mehrere Werte stehen, durch Komma getrennt. Beim Aufruf verteilst du sie auf ebenso viele Variablen:

    ```python
    def kleinste_und_groesste(a, b, c):
        return min(a, b, c), max(a, b, c)


    kleinste, groesste = kleinste_und_groesste(3, 9, 5)
    print(kleinste, groesste)         # 3 9
    ```

    Genau genommen liefert die Funktion **einen** Wert – ein *Tupel* aus zwei Teilen, das Python beim Zuweisen wieder auspackt. Tupel lernst du in Kapitel 7 kennen.

---

## 6.6 Funktionen testen

Ein Programm aus einem Stück kannst du nur als Ganzes testen: starten, Eingaben tippen, Ausgabe ablesen. Eine Verarbeitungs-Funktion dagegen lässt sich **einzeln** prüfen – mit festen Beispielwerten, ganz ohne Tastatur. Die Testfälle leitest du ab wie in Kapitel 4: jeder Pfad einmal, dazu die Grenzwerte.

Beispiel: Eine Funktion ermittelt den Eintrittspreis im Schwimmbad.

```python
def ermittle_preis(alter):
    """Gibt den Eintrittspreis in Euro zurück."""
    if alter < 6:
        return 0
    elif alter < 18:
        return 3
    return 6
```

Die Testtabelle hat pro Zeile einen **Aufruf** und das **erwartete Ergebnis**:

| Nr. | Aufruf | Warum dieser Fall? | Erwartet | Tatsächlich |
|---|---|---|---|---|
| 1 | `ermittle_preis(5)` | direkt unter der Grenze 6 | `0` | |
| 2 | `ermittle_preis(6)` | genau die Grenze | `3` | |
| 3 | `ermittle_preis(17)` | direkt unter der Grenze 18 | `3` | |
| 4 | `ermittle_preis(18)` | genau die Grenze | `6` | |
| 5 | `ermittle_preis(40)` | Normalfall Erwachsene | `6` | |

Die Spalte **Tatsächlich** füllst du am schnellsten in der REPL oder mit ein paar `print`-Zeilen am Dateiende: `print(ermittle_preis(5))`.

### Tests, die sich selbst prüfen: `assert`

Fünf Ausgaben mit einer Tabelle zu vergleichen ist mühsam – und nach jeder Änderung an der Funktion müsstest du es wiederholen. Mit **`assert`** („stelle sicher") prüft Python selbst:

```python
assert ermittle_preis(5) == 0
assert ermittle_preis(6) == 3
assert ermittle_preis(17) == 3
assert ermittle_preis(18) == 6
assert ermittle_preis(40) == 6
print("Alle Tests bestanden.")
```

Hinter `assert` steht eine Bedingung. Ist sie **wahr**, passiert nichts und es geht weiter. Ist sie **falsch**, bricht das Programm an dieser Zeile mit einem `AssertionError` ab – die Zeilennummer in der Fehlermeldung verrät, welcher Testfall gescheitert ist. Erscheint am Ende „Alle Tests bestanden.", stimmen alle fünf.

Hätte sich jemand vertippt und `alter <= 6` geschrieben, würde der zweite `assert` anschlagen: Genau die Grenze deckt den Fehler auf.

!!! warning "Vorsicht bei Kommazahlen"
    Rechnen mit `float` ist nicht immer exakt: `0.1 + 0.2 == 0.3` ergibt `False`. Vergleiche Kommazahlen in Tests deshalb gerundet – zum Beispiel `assert round(durchschnitt, 2) == 1.67`.

Mit `assert` testest du nur Funktionen, die etwas **zurückgeben**. Auch deshalb lohnt die Trennung aus Abschnitt 6.5: Was rechnet oder entscheidet, steht in Verarbeitungs-Funktionen mit `return` – und ist damit automatisch testbar. Eingabe- und Ausgabe-Funktionen prüfst du weiterhin von Hand mit einem Testprotokoll.

{{ widget("k6", "tests_quiz") }}

!!! live "Live-Coding"
    Bei geteiltem Bildschirm bauen wir einen **Temperatur-Umrechner** um:

    1. Ausgangspunkt ist ein Programm ohne Funktionen, in dem die Umrechnungsformel dreimal kopiert ist.
    2. Wir ziehen `celsius_in_fahrenheit(celsius)` und `lies_ganzzahl(frage)` heraus und lassen ein `return` absichtlich weg – woran erkennen wir den Fehler?
    3. Wir schreiben drei `assert`-Zeilen (0 °C, 100 °C, −40 °C) und bauen einen Tippfehler in die Formel ein. Welche Zeile meldet sich?

---

## Kurzübungen

{{ task(file="tasks/k6_01.yaml") }}

{{ task(file="tasks/k6_02.yaml") }}

{{ task(file="tasks/k6_03.yaml") }}

---

## Praxis-Teil

{{ praxis("k6") }}

---

## Kapitel-Quiz

{{ widget("k6", "abschlussquiz") }}
