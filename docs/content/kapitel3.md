# Kapitel 3 – Eingabe, Ausgabe und Variablen

{{ fortschritt(3) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Werte in **Variablen** speichern, wieder auslesen und überschreiben
- Die Datentypen **`int`**, **`float`**, **`str`** und **`bool`** unterscheiden und mit `type()` prüfen
- Ausgaben mit **`print`** und **f-Strings** sauber formatieren
- Mit **`input`** Eingaben einlesen und mit `int()`, `float()` und `str()` **umwandeln**
- Mit `+ - * / // % **` rechnen und die **Prioritäten** der Operatoren anwenden
- Code **lesbar** schreiben: sprechende Namen, sinnvolle Kommentare, klare Gliederung
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Öffne parallel VS Code und **probiere die Beispiele aus** – auch die fehlerhaften. Kurze Einzeiler testest du am schnellsten in der REPL.
3. Bearbeite die **Kurzübungen**. Im **Praxis-Teil** arbeitest du danach mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Unsere Programme aus Kapitel 2 geben immer denselben Text aus – egal, wer davorsitzt.
    **Schreib in den Chat:** Welche Angaben müsste ein Programm von dir **erfragen** und sich **merken**, um dir eine Pizza-Bestellung auszurechnen?

---

## 3.1 Variablen: Werten einen Namen geben

Ein Programm, das sich nichts merken kann, ist ein besserer Notizzettel. Sobald es rechnen, vergleichen oder auf eine Eingabe reagieren soll, braucht es einen Ort für Zwischenergebnisse. Dieser Ort heißt **Variable**: ein Name, hinter dem ein Wert steckt.

```python
artikel = "Kaffeebohnen"
menge = 3
einzelpreis = 7.5

print(artikel)              # Kaffeebohnen
print(menge * einzelpreis)  # 22.5
```

Das Gleichheitszeichen ist in Python **kein** „ist gleich" wie in der Mathematik, sondern eine **Zuweisung**. Lies es von rechts nach links: „Nimm den Wert rechts und merke ihn dir unter dem Namen links." Im Pseudocode aus Kapitel 2 stand dafür der Pfeil `←`.

Stell dir eine Variable wie ein **Namensschild** vor, das an einem Wert klebt. Du musst sie nicht vorher anmelden: Mit der ersten Zuweisung entsteht sie.

### Überschreiben

Eine Variable heißt so, weil ihr Wert sich ändern darf. Eine neue Zuweisung ersetzt den alten Wert – er ist danach weg:

```python
punkte = 10
punkte = 25
print(punkte)           # 25

punkte = punkte + 5
print(punkte)           # 30
```

Die Zeile `punkte = punkte + 5` wäre in der Mathematik Unsinn. In Python ist sie völlig normal: **Erst** wird die rechte Seite ausgerechnet (25 + 5), **dann** wird das Ergebnis unter dem Namen `punkte` abgelegt.

{{ widget("k3", "variable_leben") }}

### Erst zuweisen, dann benutzen

Python arbeitet ein Programm von oben nach unten ab. Einen Namen, dem noch nichts zugewiesen wurde, kennt es nicht:

```python
print(rabatt)
rabatt = 10
```

```text
NameError: name 'rabatt' is not defined
```

Derselbe Fehler erscheint bei **Tippfehlern**. `Rabatt`, `rabat` und `rabatt` sind für Python drei verschiedene Namen – auch Groß- und Kleinschreibung zählt. Ein `NameError` heißt deshalb fast immer: verschrieben oder zu früh benutzt.

---

## 3.2 Datentypen: Zahl, Text, Wahrheitswert

Mit `3` kannst du rechnen, mit `"drei"` nicht. Jeder Wert hat einen **Datentyp**, und der Typ legt fest, was du mit dem Wert anstellen darfst. Für den Anfang genügen vier:

| Typ | Bedeutung | Beispiele | Typisch für |
|---|---|---|---|
| `int` | ganze Zahl (*integer*) | `42`, `0`, `-7` | Anzahl, Alter, Jahr |
| `float` | Kommazahl (*floating point*) | `3.14`, `-0.5`, `2.0` | Preis, Messwert, Durchschnitt |
| `str` | Text (*string*) | `"Hallo"`, `'Ada'`, `"42"` | Name, Adresse, Postleitzahl |
| `bool` | Wahrheitswert | `True`, `False` | ja/nein, an/aus |

Ein paar Regeln zur Schreibweise:

- Kommazahlen schreibst du mit **Punkt**: `7.5`, nicht `7,5`.
- Text steht in Anführungszeichen. Ob doppelte (`"Hallo"`) oder einfache (`'Hallo'`), ist egal – Hauptsache vorne und hinten gleich. In diesem Kurs nehmen wir doppelte.
- `True` und `False` beginnen mit einem **Großbuchstaben** und stehen ohne Anführungszeichen.

Welchen Typ ein Wert hat, verrät die Funktion `type()` – am schnellsten in der REPL:

```pycon
>>> type(42)
<class 'int'>
>>> type(7.5)
<class 'float'>
>>> type("42")
<class 'str'>
>>> type(True)
<class 'bool'>
```

Den Typ gibst du nirgends an. Python erkennt ihn **am Wert** – das ist die dynamische Typisierung aus Kapitel 1. Eine Variable darf deshalb sogar nacheinander Werte verschiedener Typen bekommen. Erlaubt ist das, übersichtlich nicht: Gib einer Variable eine Aufgabe und bleib dabei.

!!! warning "Text aus Ziffern ist keine Zahl"
    Die Anführungszeichen entscheiden. `42` ist eine Zahl, `"42"` ist Text aus den Zeichen 4 und 2. Für den Menschen sieht beides gleich aus, für Python sind es völlig verschiedene Dinge – der häufigste Stolperstein dieses Kapitels (siehe 3.4).

### Nicht alles aus Ziffern ist eine Zahl

Postleitzahlen, Telefonnummern und Kundennummern bestehen aus Ziffern, aber gerechnet wird damit nie. Als `int` würde die Postleitzahl `01067` sogar ihre führende Null verlieren. Faustregel: **Wird damit gerechnet? Dann Zahl – sonst Text.**

### Wahrheitswerte entstehen beim Vergleichen

`True` und `False` schreibst du selten von Hand. Meist sind sie das Ergebnis einer Frage, die Python beantwortet:

```pycon
>>> alter = 20
>>> alter >= 18
True
>>> alter == 65
False
```

Richtig wichtig werden solche Vergleiche in Kapitel 4, wenn Programme Entscheidungen treffen.

{{ widget("k3", "typwahl") }}

---

## 3.3 Ausgabe mit `print`

`print` kennst du seit „Hello World". Jetzt lernst du die Stellschrauben kennen.

### Mehrere Werte, `sep` und `end`

Übergibst du mehrere Werte, setzt `print` zwischen sie je **ein Leerzeichen** und beendet die Zeile mit einem **Zeilenumbruch**. Beides lässt sich ändern:

```python
tag = 24
monat = 12
jahr = 2026

print(tag, monat, jahr)                 # 24 12 2026
print(tag, monat, jahr, sep=".")        # 24.12.2026
print("Lade", end=" ... ")
print("fertig")                         # Lade ... fertig
```

`sep` (*separator*) ist das Trennzeichen zwischen den Werten, `end` das, was am Schluss angehängt wird. Ein `print()` ganz ohne Inhalt erzeugt eine Leerzeile.

### f-Strings: Werte in Text einsetzen

Meist willst du Werte **mitten in einen Satz** setzen. Dafür gibt es den **f-String**: ein `f` direkt vor dem Anführungszeichen, und alles in geschweiften Klammern wird durch seinen Wert ersetzt.

```python
name = "Mia"
alter = 34

print(f"{name} ist {alter} Jahre alt.")              # Mia ist 34 Jahre alt.
print(f"In zehn Jahren ist {name} {alter + 10}.")    # In zehn Jahren ist Mia 44.
```

In den Klammern darf ein Variablenname stehen, aber auch eine ganze Rechnung. Der Typ spielt keine Rolle – Zahlen werden automatisch zu Text.

!!! warning "Das vergessene f"
    Ohne das `f` ist es ein ganz normaler Text. `print("Hallo {name}")` gibt wörtlich `Hallo {name}` aus – ohne Fehlermeldung. Siehst du geschweifte Klammern in deiner Ausgabe, fehlt vorne das `f`.

### Zahlen formatieren

Kommazahlen haben oft mehr Nachkommastellen, als du zeigen willst. Hinter einem Doppelpunkt legst du im f-String das **Format** fest:

```python
preis = 7.5
anteil = 2 / 3

print(f"Preis: {preis} Euro")           # Preis: 7.5 Euro
print(f"Preis: {preis:.2f} Euro")       # Preis: 7.50 Euro
print(f"Anteil: {anteil:.3f}")          # Anteil: 0.667
```

`:.2f` bedeutet: als Kommazahl mit **zwei Nachkommastellen** anzeigen – gerundet. Die Variable selbst bleibt unverändert – nur die Anzeige wird gekürzt.

??? info "Exkurs: Anführungszeichen und Zeilenumbrüche im Text"
    Soll ein Text selbst Anführungszeichen enthalten, nimm außen die andere Sorte: `'Sie sagte "Hallo".'`. Oder du stellst einen umgekehrten Schrägstrich davor: `"Sie sagte \"Hallo\"."`.

    Der Schrägstrich leitet auch **Sonderzeichen** ein: `\n` ist ein Zeilenumbruch, `\t` ein Tabulator. `print("Zeile 1\nZeile 2")` gibt zwei Zeilen aus.

??? info "Exkurs: Spalten ausrichten"
    Hinter dem Doppelpunkt kann auch eine **Breite** stehen. `{artikel:<12}` füllt linksbündig auf 12 Zeichen auf, `{preis:>8.2f}` setzt die Zahl rechtsbündig in 8 Zeichen. So entstehen saubere Tabellen:

    ```python
    print(f"{'Kaffee':<12}{7.5:>8.2f}")
    print(f"{'Tee':<12}{12.25:>8.2f}")
    ```

    ```text
    Kaffee          7.50
    Tee            12.25
    ```

{{ widget("k3", "print_ausgabe") }}

---

## 3.4 Eingabe mit `input` – und die Typumwandlung

Bisher standen alle Werte fest im Quelltext. Mit **`input`** fragt das Programm den Menschen an der Tastatur:

```python
name = input("Wie heißt du? ")
print(f"Hallo {name}!")
```

`input` zeigt den Text in den Klammern an, **wartet**, bis jemand etwas eintippt und ++enter++ drückt, und liefert das Eingetippte zurück. Du speicherst es in einer Variable. Das Leerzeichen am Ende der Frage sorgt dafür, dass die Eingabe nicht direkt am Fragezeichen klebt.

### `input` liefert immer Text

Jetzt kommt die wichtigste Regel dieses Kapitels: **`input` liefert immer einen `str`** – auch wenn jemand Ziffern eintippt.

```python
alter = input("Wie alt bist du? ")      # Eingabe: 34
print(alter + 1)
```

```text
TypeError: can only concatenate str (not "int") to str
```

In `alter` steht nicht die Zahl `34`, sondern der Text `"34"`. Text und Zahl lassen sich nicht addieren. Noch tückischer ist es, wenn **kein** Fehler kommt:

```python
a = input("Erste Zahl: ")       # Eingabe: 3
b = input("Zweite Zahl: ")      # Eingabe: 4
print(a + b)                    # 34
```

Bei zwei Texten bedeutet `+` **aneinanderhängen**. Aus `"3"` und `"4"` wird `"34"`.

### Umwandeln mit `int()`, `float()` und `str()`

Die Lösung ist die **Typumwandlung**: Du machst aus dem Text ausdrücklich eine Zahl.

| Funktion | macht aus … | Beispiel | Ergebnis |
|---|---|---|---|
| `int()` | Text oder Kommazahl eine ganze Zahl | `int("34")` | `34` |
| `float()` | Text oder ganzer Zahl eine Kommazahl | `float("7.5")` | `7.5` |
| `str()` | einer Zahl einen Text | `str(34)` | `"34"` |

```python
alter = int(input("Wie alt bist du? "))         # Eingabe: 34
print(alter + 1)                                # 35

preis = float(input("Preis in Euro: "))         # Eingabe: 7.5
print(preis * 2)                                # 15.0
```

Die Zeile liest sich von **innen nach außen**: Erst liefert `input` den Text, dann macht `int` eine Zahl daraus, dann wird sie zugewiesen. Geh den Ablauf einmal Schritt für Schritt durch:

{{ widget("k3", "eingabe_trace") }}

### Wenn die Umwandlung scheitert

Aus `"34"` kann Python eine Zahl machen, aus `"vierunddreißig"` nicht. Dann bricht das Programm mit einem **`ValueError`** ab:

```pycon
>>> int("abc")
ValueError: invalid literal for int() with base 10: 'abc'
>>> int("3.5")
ValueError: invalid literal for int() with base 10: '3.5'
>>> float("3,5")
ValueError: could not convert string to float: '3,5'
```

Die Meldung nennt in Anführungszeichen genau den Text, an dem Python gescheitert ist – lies sie bis zum Ende. Drei Fälle begegnen dir ständig:

- **Buchstaben statt Ziffern** – der Mensch hat sich vertippt.
- **`int()` mit Kommazahl:** `int("3.5")` scheitert. Geht es um Kommazahlen, nimm `float()`.
- **Komma statt Punkt:** `float()` versteht nur den Punkt. Wer `3,5` eintippt, bekommt einen Fehler.

Leerzeichen vor und hinter der Zahl sind dagegen harmlos: `int(" 42 ")` ergibt `42`.

Abfangen kannst du solche Fehler noch nicht – das lernst du in Kapitel 4 (vorher prüfen) und Kapitel 9 (Fehler behandeln). Bis dahin gilt: Schreibe in die Frage, was du erwartest, zum Beispiel `"Preis in Euro (mit Punkt, z. B. 7.5): "`.

{{ lab("parse", "Umwandlungs-Labor: Was passiert mit dieser Eingabe?") }}

??? info "Exkurs: `int()` schneidet ab, `round()` rundet"
    Wendest du `int()` auf eine **Kommazahl** an (nicht auf Text), werden die Nachkommastellen einfach abgeschnitten: `int(3.99)` ergibt `3`. Richtig runden kann `round()`: `round(3.99)` ergibt `4`, `round(3.14159, 2)` ergibt `3.14`.

    Brauchst du nur eine gerundete **Anzeige**, ist `:.2f` im f-String die bessere Wahl – dann rechnest du mit dem genauen Wert weiter.

{{ widget("k3", "eingabe_fehler") }}

---

## 3.5 Rechnen mit Python

Die Grundrechenarten kennst du aus der REPL. Python hat sieben Rechenoperatoren – drei davon lohnen einen zweiten Blick:

| Operator | Bedeutung | Beispiel | Ergebnis |
|---|---|---|---|
| `+` | Addition | `7 + 2` | `9` |
| `-` | Subtraktion | `7 - 2` | `5` |
| `*` | Multiplikation | `7 * 2` | `14` |
| `/` | Division | `7 / 2` | `3.5` |
| `//` | Ganzzahldivision | `7 // 2` | `3` |
| `%` | Rest der Division (Modulo) | `7 % 2` | `1` |
| `**` | Potenz | `7 ** 2` | `49` |

### `/`, `//` und `%`

Die normale Division `/` liefert **immer** einen `float` – auch wenn sie aufgeht: `6 / 2` ergibt `3.0`, nicht `3`.

Die **Ganzzahldivision** `//` beantwortet die Frage „Wie oft passt es ganz hinein?", **Modulo** `%` die Frage „Was bleibt übrig?". Die beiden gehören zusammen wie beim schriftlichen Teilen in der Grundschule: 7 geteilt durch 2 ist 3 Rest 1.

```python
minuten_gesamt = 135

stunden = minuten_gesamt // 60      # 2
minuten = minuten_gesamt % 60       # 15

print(f"{minuten_gesamt} Minuten sind {stunden} h und {minuten} min.")
```

Typische Einsätze: Minuten in Stunden umrechnen, Eier auf Zehnerkartons verteilen, Wechselgeld in Münzen zerlegen. Mit `zahl % 2` erkennst du außerdem gerade Zahlen – der Rest ist dann `0`.

Durch null teilen darf auch Python nicht: `5 / 0` bricht mit einem `ZeroDivisionError` ab.

### Typen beim Rechnen

Rechnest du mit zwei `int`, bleibt das Ergebnis ein `int` (Ausnahme: `/`). Sobald ein `float` beteiligt ist, wird das Ergebnis ein `float`: `3 * 2.5` ergibt `7.5`, `2 + 1.0` ergibt `3.0`.

Auch mit Text „rechnet" Python ein wenig: `+` hängt zwei Texte aneinander, `*` wiederholt einen Text.

```python
print("Guten " + "Morgen")      # Guten Morgen
print("=" * 20)                 # ====================
```

Das zweite ist praktisch für Trennlinien. Text **plus Zahl** geht dagegen nicht – das war der `TypeError` aus Abschnitt 3.4.

### Prioritäten: Wer rechnet zuerst?

Python hält sich an die Regeln aus der Schule und ergänzt sie um die Potenz:

1. **Klammern** `( )`
2. **Potenz** `**`
3. **Punktrechnung** `*`, `/`, `//`, `%`
4. **Strichrechnung** `+`, `-`

Bei gleichem Rang wird von links nach rechts gerechnet.

```python
print(2 + 3 * 4)        # 14 – erst 3 * 4
print((2 + 3) * 4)      # 20 – Klammer zuerst
print(10 - 4 - 3)       # 3  – von links nach rechts
print(2 * 3 ** 2)       # 18 – erst die Potenz
```

Bist du unsicher, setze Klammern. Sie kosten nichts und zeigen jedem Leser, was du meinst. Im Labor siehst du jeden Rechenschritt einzeln:

{{ lab("expr", "Ausdrucks-Labor: In welcher Reihenfolge rechnet Python?") }}

### Kurzschreibweise `+=`

Einen Wert um etwas zu erhöhen, kommt so oft vor, dass es eine Abkürzung gibt. `summe += 5` bedeutet dasselbe wie `summe = summe + 5`. Entsprechend funktionieren `-=`, `*=` und `/=`.

```python
kontostand = 100
kontostand += 50        # 150
kontostand -= 30        # 120
```

??? info "Exkurs: Warum ist 0.1 + 0.2 nicht 0.3?"
    Probier es in der REPL: `0.1 + 0.2` ergibt `0.30000000000000004`. Das ist kein Python-Fehler. Computer speichern Kommazahlen im **Zweiersystem**, und dort lässt sich 0,1 so wenig exakt darstellen wie ein Drittel im Zehnersystem (0,333…). Es bleibt eine winzige Abweichung.

    Für Messwerte ist das unkritisch. Bei der Ausgabe hilft `:.2f`. Wer mit Geld ganz exakt rechnen muss, rechnet in **Cent** als `int` – oder nutzt später das Modul `decimal`.

---

## 3.6 Lesbarer Code

Python ist es gleich, ob deine Variable `x7` oder `gesamtpreis` heißt. Der Mensch, der das Programm in drei Monaten ändern soll, sieht das anders – und dieser Mensch bist oft du selbst. Code wird viel häufiger **gelesen** als geschrieben.

### Sprechende Namen

Ein guter Name sagt, **was** in der Variable steckt. Vergleiche:

=== "Schwer lesbar"

    ```python
    a = 4
    b = 250
    c = a * b
    print(c)
    ```

=== "Gut lesbar"

    ```python
    stueckzahl = 4
    einzelpreis = 250
    gesamtpreis = stueckzahl * einzelpreis
    print(gesamtpreis)
    ```

Beide Fassungen rechnen dasselbe. Nur bei der zweiten erkennst du ohne Nachfragen, **was** gerechnet wird.

Für Namen gelten feste Regeln und zusätzlich Gewohnheiten, an die sich fast alle halten:

| | Regel | Beispiel |
|---|---|---|
| **Pflicht** | nur Buchstaben, Ziffern und Unterstrich; nicht mit einer Ziffer beginnen | `preis2` ja, `2preis` nein |
| **Pflicht** | keine Leerzeichen, keine Bindestriche | `preis_netto`, nicht `preis-netto` |
| **Pflicht** | keine Schlüsselwörter wie `if`, `for`, `class` | `klasse` statt `class` |
| **Konvention** | Kleinbuchstaben, Wörter mit Unterstrich getrennt (**snake_case**) | `preis_pro_stueck` |
| **Konvention** | feste Werte in Großbuchstaben | `MWST_SATZ = 0.19` |
| **Konvention** | keine Umlaute und kein ß | `groesse`, `strasse` |

!!! warning "Eingebaute Namen nicht überschreiben"
    `print`, `input`, `int`, `str` oder `type` sind keine Schlüsselwörter – Python lässt zu, dass du ihnen etwas zuweist. Nach `print = 5` funktioniert in deinem Programm aber kein `print(...)` mehr. Nenne eine Variable deshalb nie wie eine eingebaute Funktion.

### Kommentare

Alles hinter einem `#` ignoriert Python bis zum Zeilenende. Kommentare sind Notizen für Menschen. Ein guter Kommentar erklärt das **Warum** oder liefert etwas, das man dem Code nicht ansieht – eine Einheit, eine Quelle, eine Annahme:

```python
# Schlecht: wiederholt nur den Code
preis = preis * 1.19    # preis mal 1.19

# Gut: erklärt, was man nicht sieht
MWST_FAKTOR = 1.19      # 19 % Mehrwertsteuer, Stand 2026
bruttopreis = nettopreis * MWST_FAKTOR
```

Wenn du einen Kommentar brauchst, um zu erklären, was `x` ist, dann benenne lieber `x` um.

### Luft und Ordnung

Der offizielle Stil-Leitfaden für Python heißt **PEP 8**. Die wichtigsten Punkte für den Anfang:

- **Leerzeichen** um `=` und um Rechenzeichen: `summe = a + b`, nicht `summe=a+b`.
- **Eine Anweisung pro Zeile.**
- **Leerzeilen** trennen Sinnabschnitte – zum Beispiel Eingabe, Verarbeitung, Ausgabe.
- **Keine Leerzeichen am Zeilenanfang.** Einrückung hat in Python eine Bedeutung (ab Kapitel 4); eine zufällig eingerückte Zeile führt zu einem `IndentationError`.

### Ein ganzes Programm

So sieht es aus, wenn alles zusammenkommt. Die drei Blöcke entsprechen dem EVA-Prinzip aus Kapitel 2:

```python
# Tankrechner: Was kostet eine Fahrt?

PREIS_PRO_LITER = 1.75          # Euro, Annahme für die Kalkulation

# Eingabe
strecke_km = int(input("Strecke in km: "))
verbrauch = float(input("Verbrauch in Litern pro 100 km: "))

# Verarbeitung
liter = strecke_km / 100 * verbrauch
kosten = liter * PREIS_PRO_LITER

# Ausgabe
print()
print(f"Benötigter Kraftstoff: {liter:.1f} Liter")
print(f"Kosten der Fahrt:      {kosten:.2f} Euro")
```

```text
Strecke in km: 250
Verbrauch in Litern pro 100 km: 6.4

Benötigter Kraftstoff: 16.0 Liter
Kosten der Fahrt:      28.00 Euro
```

{{ widget("k3", "namen_check") }}

!!! live "Live-Coding"
    Bei geteiltem Bildschirm bauen wir einen **Trinkgeldrechner**:

    1. Rechnungsbetrag und Trinkgeld in Prozent einlesen – zuerst **ohne** Umwandlung. Die Fehlermeldung lesen wir gemeinsam.
    2. `float()` ergänzen, Trinkgeld und Gesamtbetrag berechnen, mit `:.2f` ausgeben.
    3. Den Betrag auf mehrere Personen aufteilen. Welche Eingaben bringen das Programm zum Absturz? Sammelt sie im Chat.

---

## Kurzübungen

{{ task(file="tasks/k3_01.yaml") }}

{{ task(file="tasks/k3_02.yaml") }}

{{ task(file="tasks/k3_03.yaml") }}

---

## Praxis-Teil

{{ praxis("k3") }}

---

## Kapitel-Quiz

{{ widget("k3", "abschlussquiz") }}
