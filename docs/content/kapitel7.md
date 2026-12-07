# Kapitel 7 – Listen und Dictionaries

{{ fortschritt(7) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Viele Werte in einer **Liste** sammeln, per **Index** ansprechen und die Liste verändern
- Listen mit `for` durchlaufen und darauf **Zähl- und Suchmuster** anwenden
- Mit einem **Dictionary** Werte unter einem **Schlüssel** ablegen und wiederfinden
- Listen und Dictionaries zu **Datensätzen** kombinieren und Text mit `split`/`join` zerlegen
- Verstehen, warum **zwei Namen dieselbe Liste** meinen können – und wie du eine echte Kopie anlegst
- Typische Pfade testen: **leere Liste**, **fehlender Schlüssel**, ungültiger Index
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Bearbeite die **Kurzübungen** der Reihe nach – von Grundlagen bis Experte.
3. Im **Praxis-Teil** arbeitest du mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Bisher hatte jede Variable genau **einen** Wert. Wo reicht das nicht mehr?
    Schreibt je ein Beispiel in den Chat, bei dem ein Programm **viele gleichartige Dinge** verwalten muss (Warenkorb, Playlist, Klassenliste …) – und eines, bei dem man etwas **unter einem Namen nachschlägt** (Telefonbuch, Preisliste …).

---

## 7.1 Listen: viele Werte unter einem Namen

Stell dir vor, du sollst die Temperaturen einer Woche auswerten. Mit dem Wissen bis hierher bräuchtest du sieben Variablen: `temp_mo`, `temp_di`, `temp_mi` … Für einen Monat wären es dreißig, und eine Schleife über „alle Temperaturen" könntest du gar nicht schreiben.

Eine **Liste** löst das Problem: Sie fasst beliebig viele Werte unter **einem** Namen zusammen – wie ein Regal mit nummerierten Fächern.

```python
temperaturen = [18, 23, 21, 27, 19]
staedte = ["Kiel", "Bonn", "Ulm"]
leer = []

print(staedte)          # ['Kiel', 'Bonn', 'Ulm']
print(len(staedte))     # 3
```

Die Werte stehen in **eckigen Klammern**, getrennt durch Kommas. Die Reihenfolge bleibt erhalten, Werte dürfen mehrfach vorkommen, und `len()` liefert die Anzahl der Elemente. Eine Liste darf auch leer sein – das ist sogar der übliche Startzustand, wenn ein Programm Werte erst nach und nach sammelt.

### Zugriff über den Index

Jedes Element hat eine Platznummer, den **Index**. Gezählt wird – wie bei `range` in Kapitel 5 – **ab 0**:

| Index | 0 | 1 | 2 |
|---|---|---|---|
| Element | `"Kiel"` | `"Bonn"` | `"Ulm"` |
| negativer Index | -3 | -2 | -1 |

```python
print(staedte[0])       # Kiel  – das erste Element
print(staedte[2])       # Ulm
print(staedte[-1])      # Ulm   – das letzte Element
```

Mit negativen Zahlen zählst du **von hinten**: `-1` ist das letzte Element, `-2` das vorletzte. Das ist praktisch, weil du dafür die Länge nicht kennen musst.

!!! warning "Der letzte Index ist `len(liste) - 1`"
    Eine Liste mit 3 Elementen hat die Indizes 0, 1 und 2. `staedte[3]` gibt es nicht – Python bricht mit einer Fehlermeldung ab:

    ```text
    IndexError: list index out of range
    ```

    Diesen Fehler siehst du am häufigsten bei `liste[len(liste)]` und bei Zugriffen auf eine **leere** Liste – dort gibt es nicht einmal den Index 0.

??? info "Exkurs: Auch Zeichenketten haben Indizes"
    Was du hier über den Index lernst, gilt genauso für Text: `"Python"[0]` ist `"P"`, `"Python"[-1]` ist `"n"`, und `len("Python")` ist 6. Ein String verhält sich in vielem wie eine Liste aus Zeichen – mit einem Unterschied: Er lässt sich **nicht verändern**. `name[0] = "X"` ist ein Fehler.

---

## 7.2 Listen verändern

Anders als ein String ist eine Liste **veränderlich**. Du kannst Elemente ersetzen, anhängen, einfügen und entfernen – die Liste wächst und schrumpft dabei von selbst.

```python
einkauf = ["Brot", "Milch"]

einkauf.append("Eier")          # hinten anhängen
print(einkauf)                  # ['Brot', 'Milch', 'Eier']

einkauf.insert(0, "Kaffee")     # an Index 0 einfügen, der Rest rückt auf
print(einkauf)                  # ['Kaffee', 'Brot', 'Milch', 'Eier']

einkauf[1] = "Vollkornbrot"     # Element an Index 1 ersetzen
einkauf.remove("Milch")         # das erste Element mit diesem Wert entfernen
print(einkauf)                  # ['Kaffee', 'Vollkornbrot', 'Eier']

letztes = einkauf.pop()         # letztes Element entfernen UND zurückgeben
print(letztes)                  # Eier
print(einkauf)                  # ['Kaffee', 'Vollkornbrot']
```

Die Schreibweise mit dem Punkt kennst du von `text.lower()`: `append`, `insert`, `remove` und `pop` sind Funktionen, die **zur Liste gehören** – man nennt sie Methoden.

| Aufruf | Wirkung | Geht schief, wenn … |
|---|---|---|
| `liste.append(x)` | hängt `x` hinten an | – |
| `liste.insert(i, x)` | fügt `x` vor Index `i` ein | – |
| `liste[i] = x` | ersetzt das Element an Index `i` | es den Index nicht gibt (`IndexError`) |
| `liste.remove(x)` | entfernt das erste `x` | `x` nicht enthalten ist (`ValueError`) |
| `liste.pop()` / `liste.pop(i)` | entfernt das letzte Element bzw. das an Index `i` und gibt es zurück | die Liste leer ist (`IndexError`) |

!!! warning "`append` liefert nichts zurück"
    `append`, `insert` und `remove` ändern die Liste **direkt** und geben `None` zurück. Wer `einkauf = einkauf.append("Eier")` schreibt, hat danach keine Liste mehr, sondern `None`. Richtig ist die Zeile ohne Zuweisung.

### Ist etwas enthalten?

Bevor du etwas entfernst oder suchst, kannst du mit **`in`** fragen, ob ein Wert vorkommt. Das Ergebnis ist ein Wahrheitswert – also genau das, was ein `if` braucht:

```python
if "Milch" in einkauf:
    einkauf.remove("Milch")
else:
    print("Milch steht nicht auf der Liste.")
```

Das Gegenstück heißt `not in`. So vermeidest du den `ValueError` von `remove`, ohne dass das Programm abstürzt.

### Sortieren und Ausschnitte

`sorted(liste)` liefert eine **neue**, sortierte Liste – das Original bleibt, wie es ist. Mit einem **Slice** `liste[von:bis]` schneidest du einen Ausschnitt heraus; wie bei `range` gehört `von` dazu, `bis` nicht mehr:

```python
zahlen = [5, 2, 9, 1]

print(sorted(zahlen))   # [1, 2, 5, 9]
print(zahlen)           # [5, 2, 9, 1]  – unverändert
print(zahlen[1:3])      # [2, 9]        – Index 1 und 2
print(zahlen[:2])       # [5, 2]        – die ersten zwei
```

{{ widget("k7", "liste_aendern") }}

---

## 7.3 Listen durchlaufen: zählen, summieren, suchen

Die `for`-Schleife aus Kapitel 5 läuft nicht nur über `range` und über die Zeichen eines Textes – sie läuft über **jede Liste**. In jedem Durchlauf steht das nächste Element in der Schleifenvariable:

```python
staedte = ["Kiel", "Bonn", "Ulm"]

for stadt in staedte:
    print(f"Nächster Halt: {stadt}")
```

Gib der Liste einen Namen in der **Mehrzahl** und der Schleifenvariable denselben in der **Einzahl** (`staedte` – `stadt`, `preise` – `preis`). Dann liest sich die Schleife fast wie ein deutscher Satz.

Brauchst du zusätzlich die **Position**, läufst du über die Indizes:

```python
for i in range(len(staedte)):
    print(f"{i + 1}. {staedte[i]}")
```

`range(len(staedte))` liefert 0, 1, 2 – genau die gültigen Indizes. Deshalb passt die Regel „`bis` gehört nicht mehr dazu" so gut zu Listen.

### Die Muster aus Kapitel 5 – jetzt mit echten Daten

Zählen, Summieren und Suchen funktionieren wie gewohnt: ein Startwert **vor** der Schleife, eine Prüfung oder Rechnung **in** der Schleife, das Ergebnis **danach**.

```python
temperaturen = [18, 23, 21, 27, 19]

warme_tage = 0                      # Zählmuster
for wert in temperaturen:
    if wert > 20:
        warme_tage = warme_tage + 1

hoechste = temperaturen[0]          # Suchmuster: Maximum
for wert in temperaturen:
    if wert > hoechste:
        hoechste = wert

print(f"{warme_tage} warme Tage, Höchstwert {hoechste} Grad")   # 3 warme Tage, Höchstwert 27 Grad
```

Beim Maximum ist der Startwert das **erste Element** – nicht 0. Mit 0 als Startwert bekämst du bei lauter Minusgraden ein falsches Ergebnis.

{{ widget("k7", "maximum_suchen") }}

### Fertige Helfer: `sum`, `min`, `max`

Für die häufigsten Auswertungen bringt Python eigene Funktionen mit:

```python
print(sum(temperaturen))                        # 108
print(min(temperaturen), max(temperaturen))     # 18 27
print(sum(temperaturen) / len(temperaturen))    # 21.6  – der Durchschnitt
```

Nutze sie, wo sie passen. Die Muster von Hand brauchst du trotzdem: sobald eine **Bedingung** dazukommt („nur Tage über 20 Grad") oder du nicht den Wert suchst, sondern etwas **dazu** – etwa den Wochentag mit der höchsten Temperatur.

!!! warning "Leere Listen"
    `sum([])` ist 0, aber `max([])` und `min([])` brechen mit einem `ValueError` ab – und der Durchschnitt einer leeren Liste teilt durch 0. Prüfe bei Auswertungen zuerst, ob überhaupt etwas da ist: `if len(werte) == 0:`.

??? info "Exkurs: List Comprehension"
    Oft entsteht aus einer Liste eine neue: alle Werte verdoppelt, nur die großen Werte, alle Namen in Kleinbuchstaben. Python hat dafür eine Kurzschreibweise, die du in fremdem Code häufig siehst:

    ```python
    zahlen = [5, 2, 9, 1]
    doppelt = [z * 2 for z in zahlen]       # [10, 4, 18, 2]
    grosse = [z for z in zahlen if z > 3]   # [5, 9]
    ```

    Lies sie von der Mitte aus: „für jedes `z` in `zahlen` nimm `z * 2`". Dasselbe leistet eine `for`-Schleife mit `append` – nur in vier Zeilen statt einer. In diesem Modul genügt die ausführliche Form.

---

## 7.4 Dictionaries: nachschlagen statt abzählen

Eine Preisliste als Liste wäre unpraktisch: `preise[2]` – welches Getränk war das noch? Hier willst du nicht über eine **Platznummer** zugreifen, sondern über einen **Namen**. Genau dafür gibt es das **Dictionary** (kurz: dict), auf Deutsch „Wörterbuch": Unter einem **Schlüssel** schlägst du den zugehörigen **Wert** nach.

```python
preise = {"Kaffee": 2.5, "Tee": 2.0, "Kakao": 3.0}

print(preise["Tee"])        # 2.0
print(len(preise))          # 3  – drei Schlüssel-Wert-Paare
```

Ein Dictionary steht in **geschweiften Klammern**; jedes Paar hat die Form `schlüssel: wert`. Beim Zugriff schreibst du den Schlüssel in **eckige** Klammern – so wie bei der Liste den Index. Als Schlüssel nimmst du meist Text, erlaubt sind auch Zahlen. Jeder Schlüssel kommt nur **einmal** vor.

### Eintragen, ändern, löschen

Für Hinzufügen und Ändern gibt es nur eine einzige Schreibweise – die Zuweisung:

```python
preise["Saft"] = 2.8        # Schlüssel gibt es noch nicht -> neuer Eintrag
preise["Tee"] = 2.2         # Schlüssel gibt es schon      -> Wert wird überschrieben
del preise["Kakao"]         # Eintrag löschen

print(preise)               # {'Kaffee': 2.5, 'Tee': 2.2, 'Saft': 2.8}
```

Das ist bequem, hat aber eine Tücke: Ein **Tippfehler im Schlüssel** legt stillschweigend einen neuen Eintrag an. `preise["tee"] = 2.2` ändert nicht den Tee-Preis, sondern erzeugt einen zweiten Eintrag – Groß- und Kleinschreibung zählt.

### Fehlende Schlüssel

Fragst du nach einem Schlüssel, den es nicht gibt, bricht das Programm ab:

```text
KeyError: 'Limo'
```

Die Meldung nennt den Schlüssel, der fehlt. Du hast zwei Wege, das zu verhindern:

```python
getraenk = "Limo"

if getraenk in preise:                      # 1. vorher fragen
    print(preise[getraenk])
else:
    print("Das führen wir nicht.")

print(preise.get(getraenk))                 # 2. get: None statt Absturz
print(preise.get(getraenk, 0))              #    ... oder ein Ersatzwert: 0
```

`in` prüft bei einem Dictionary die **Schlüssel**, nicht die Werte. `get` eignet sich, wenn ein Ersatzwert sinnvoll ist; brauchst du eine eigene Meldung, nimm `if … in`.

### Ein Dictionary durchlaufen

Mit **`items()`** bekommst du in jedem Durchlauf Schlüssel **und** Wert – die Schleife hat dann zwei Variablen:

```python
for getraenk, preis in preise.items():
    print(f"{getraenk}: {preis:.2f} Euro")
```

```text
Kaffee: 2.50 Euro
Tee: 2.20 Euro
Saft: 2.80 Euro
```

Die Reihenfolge entspricht der Reihenfolge des Eintragens. Brauchst du nur eine Hälfte, liefern `preise.keys()` alle Schlüssel und `preise.values()` alle Werte – zum Beispiel für `sum(preise.values())`.

### Zählen mit einem Dictionary

Ein häufiges Muster: Wie oft kommt jeder Wert vor? Der Schlüssel ist das, **was** gezählt wird, der Wert die bisherige Anzahl. `get` mit dem Ersatzwert 0 erspart die Frage, ob der Schlüssel schon existiert:

```python
stimmen = ["Pizza", "Pasta", "Pizza", "Salat", "Pizza"]

anzahl = {}
for gericht in stimmen:
    anzahl[gericht] = anzahl.get(gericht, 0) + 1

print(anzahl)       # {'Pizza': 3, 'Pasta': 1, 'Salat': 1}
```

{{ widget("k7", "dict_luecken") }}

---

## 7.5 Datensätze: Listen und Dictionaries kombinieren

Welche Struktur wann passt, entscheidet die Frage, **wie** du auf die Daten zugreifen willst:

| | Liste | Dictionary |
|---|---|---|
| Zugriff über | Position (Index 0, 1, 2 …) | Schlüssel (meist Text) |
| Typische Frage | „Was steht an dritter Stelle?" · „Gib mir alle der Reihe nach." | „Was gehört zu *Tee*?" |
| Doppelte Einträge | erlaubt | jeder Schlüssel nur einmal |
| Beispiele | Messwerte, Warteschlange, Einkaufszettel | Preisliste, Lagerbestand, Einstellungen |

{{ widget("k7", "liste_oder_dict") }}

### Eine Liste von Dictionaries

Richtig stark werden die beiden zusammen. Ein Dictionary beschreibt **ein Ding** mit mehreren Eigenschaften – einen Datensatz. Eine Liste sammelt **viele** solcher Datensätze. Das Ergebnis sieht aus wie eine Tabelle: jede Zeile ein Dictionary, jede Spalte ein Schlüssel.

```python
kurs = [
    {"name": "Anna", "punkte": 82},
    {"name": "Ben", "punkte": 67},
    {"name": "Cem", "punkte": 91},
]

print(kurs[0]["name"])              # Anna – erst der Index, dann der Schlüssel

for person in kurs:
    if person["punkte"] >= 80:
        print(f"{person['name']}: {person['punkte']} Punkte")
```

```text
Anna: 82 Punkte
Cem: 91 Punkte
```

`kurs[0]` ist das erste Dictionary, `["name"]` schlägt darin nach. In der Schleife ist `person` jeweils ein ganzes Dictionary. Achte im f-String auf die Anführungszeichen: außen doppelte, für den Schlüssel innen einfache.

Diese Form begegnet dir ständig – in Kapitel 8 liest du genau solche Datensätze aus Dateien.

### Text zerlegen und zusammensetzen

Daten kommen oft als **eine Textzeile** an, etwa `Anna;Berlin;34`. **`split`** zerlegt einen Text an einem Trennzeichen in eine Liste, **`join`** setzt eine Liste von Texten wieder zusammen:

```python
zeile = "Anna;Berlin;34"

teile = zeile.split(";")
print(teile)                    # ['Anna', 'Berlin', '34']
print(teile[1])                 # Berlin

print(" - ".join(teile))        # Anna - Berlin - 34
print("eins zwei  drei".split())    # ['eins', 'zwei', 'drei']
```

Ohne Argument trennt `split()` an Leerraum – beliebig viele Leerzeichen zählen als eine Trennstelle. Bei `join` steht das **Trennzeichen vorn** und die Liste in den Klammern. Alle Teile sind Texte: Die `'34'` musst du mit `int()` umwandeln, bevor du damit rechnest.

??? info "Exkurs: Tupel – die unveränderliche Verwandte der Liste"
    Schreibst du Werte in **runde** statt eckige Klammern, entsteht ein **Tupel**: `punkt = (3, 5)`. Zugriff und `len` funktionieren wie bei der Liste, aber ein Tupel lässt sich nach dem Anlegen **nicht mehr ändern** – `punkt[0] = 1` führt zu einem `TypeError`.

    Tupel eignen sich für Werte, die fest zusammengehören: eine Koordinate, ein Datum aus Tag, Monat und Jahr. Du hast sie schon benutzt, ohne es zu merken – `items()` liefert Paare aus Schlüssel und Wert, und eine Funktion mit `return a, b` gibt ein Tupel zurück.

---

## 7.6 Zwei Namen, eine Liste

Jetzt kommt die Stelle, an der Listen und Dictionaries sich überraschend anders verhalten als Zahlen und Texte. Was gibt dieses Programm aus?

```python
meine_liste = ["Brot", "Milch"]
deine_liste = meine_liste

deine_liste.append("Eier")

print(meine_liste)      # ['Brot', 'Milch', 'Eier']
```

Auch `meine_liste` enthält die Eier – obwohl nur an `deine_liste` angehängt wurde. Der Grund: Die Zuweisung `deine_liste = meine_liste` **kopiert die Liste nicht**. Eine Variable ist ein **Namensschild**, das an einem Wert hängt. Nach der Zuweisung hängen zwei Schilder an **derselben** Liste. Egal über welchen Namen du sie änderst – es ist immer dieselbe.

Bei Zahlen und Texten fällt das nie auf, weil sie unveränderlich sind: `b = a` und danach `b = b + 1` hängt das Schild `b` an eine **neue** Zahl um, `a` bleibt unberührt. Listen und Dictionaries dagegen werden **an Ort und Stelle** verändert.

Willst du wirklich zwei unabhängige Listen, verlange ausdrücklich eine Kopie:

```python
kopie = meine_liste.copy()
kopie.append("Tee")

print(meine_liste)      # ['Brot', 'Milch', 'Eier']         – unverändert
print(kopie)            # ['Brot', 'Milch', 'Eier', 'Tee']
```

Dictionaries haben dieselbe Methode `copy()`. Geh das Beispiel Schritt für Schritt durch und beobachte, wie viele Listen es tatsächlich gibt:

{{ widget("k7", "referenz_kopie") }}

### Listen als Funktionsparameter

Dasselbe passiert beim Funktionsaufruf: Der Parameter ist nur ein weiteres Namensschild an der übergebenen Liste. Ändert die Funktion die Liste, sieht das auch der Aufrufer.

```python
def rabatt_abziehen(preise):
    for i in range(len(preise)):
        preise[i] = preise[i] * 0.9

tagespreise = [10.0, 20.0]
rabatt_abziehen(tagespreise)
print(tagespreise)      # [9.0, 18.0]
```

Das kann gewollt sein – die Funktion „bearbeitet" die Liste und braucht kein `return`. Es kann aber auch ein schwer zu findender Fehler sein, wenn der Aufrufer nicht damit rechnet. Schreib deshalb im Docstring dazu, ob eine Funktion ihre Liste **verändert** oder ein **neues Ergebnis** zurückgibt.

---

## 7.7 Typische Pfade testen

In Kapitel 4 hast du Testfälle aus den Pfaden einer Verzweigung abgeleitet, in Kapitel 5 Schleifen mit 0, 1 und vielen Durchläufen geprüft. Bei Listen und Dictionaries kommen ein paar Stellen hinzu, an denen Programme besonders gern scheitern:

| Pfad | Typischer Fehler | Vorbeugung |
|---|---|---|
| **Leere Liste** | `IndexError` bei `liste[0]`, `ValueError` bei `max`, Division durch 0 beim Durchschnitt | `if len(liste) == 0:` zuerst behandeln |
| **Genau ein Element** | Startwert oder Schleife falsch gewählt | als eigenen Testfall aufnehmen |
| **Index am Rand** | `IndexError` bei `liste[len(liste)]` | letzter Index ist `len(liste) - 1` bzw. `-1` |
| **Fehlender Schlüssel** | `KeyError` | `in` oder `get` |
| **Gesuchtes nicht vorhanden** | `ValueError` bei `remove`, falsches Suchergebnis | mit `in` prüfen, „nicht gefunden" als Ergebnis vorsehen |
| **Übergebene Liste** | Funktion verändert die Daten des Aufrufers | Kopie anlegen oder dokumentieren |

Am einfachsten testest du, wenn die Logik in einer **Funktion** steckt (Kapitel 6). Dann rufst du sie mit Beispielwerten auf und vergleichst mit dem erwarteten Ergebnis:

```python
def durchschnitt(werte):
    """Liefert den Mittelwert der Liste, bei leerer Liste 0."""
    if len(werte) == 0:
        return 0
    return sum(werte) / len(werte)

assert durchschnitt([2, 4]) == 3        # Normalfall
assert durchschnitt([5]) == 5           # genau ein Element
assert durchschnitt([]) == 0            # leere Liste
print("Alle Tests bestanden.")
```

Der dritte Test ist der wichtigste: Ohne die Prüfung am Anfang der Funktion endet er mit `ZeroDivisionError: division by zero`. Was bei einer leeren Liste herauskommen **soll** – 0, `None` oder eine Meldung –, ist eine fachliche Entscheidung. Triff sie bewusst und halte sie im Docstring fest.

{{ widget("k7", "fehler_finden") }}

!!! live "Live-Coding"
    Bei geteiltem Bildschirm bauen wir ein **Vokabelheft**:

    1. Ein Dictionary `vokabeln` mit drei Einträgen anlegen und mit `items()` ausgeben.
    2. In einer Schleife nach einem Wort fragen: Übersetzung ausgeben oder – wenn es fehlt – eine neue erfragen und eintragen.
    3. Den `KeyError` einmal absichtlich auslösen und die Meldung gemeinsam lesen. Testfälle (bekanntes Wort, unbekanntes Wort, leere Eingabe) sammeln wir im Chat.

---

## Kurzübungen

{{ task(file="tasks/k7_01.yaml") }}

{{ task(file="tasks/k7_02.yaml") }}

{{ task(file="tasks/k7_03.yaml") }}

---

## Praxis-Teil

{{ praxis("k7") }}

---

## Kapitel-Quiz

{{ widget("k7", "abschlussquiz") }}
