# Kapitel 4 – Verzweigungen

{{ fortschritt(4) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Mit **Vergleichsoperatoren** Bedingungen formulieren, die `True` oder `False` ergeben
- Mit **`if`**, **`else`** und **`elif`** Entscheidungen programmieren – und verstehen, warum die **Einrückung** dabei zum Programm gehört
- Bedingungen mit **`and`**, **`or`** und **`not`** kombinieren oder Verzweigungen **verschachteln**
- **Eingaben prüfen**, bevor du mit ihnen rechnest
- Typische Fehler in Verzweigungen erkennen und aus den Pfaden **Testfälle** ableiten
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Bearbeite die **Kurzübungen** der Reihe nach – von Grundlagen bis Experte.
3. Im **Praxis-Teil** arbeitest du mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Bisher liefen unsere Programme stur von oben nach unten. Wo muss ein Programm **entscheiden**?
    Schreibt je ein Alltagsbeispiel als Satz mit **„Wenn …, dann …, sonst …"** in den Chat (Geldautomat, Online-Shop, Login …).

---

## 4.1 Vergleiche und Wahrheitswerte

Alle Programme aus Kapitel 3 hatten etwas gemeinsam: Jede Zeile wurde genau einmal ausgeführt, von oben nach unten. Ein Geldautomat, der **immer** Geld ausgibt – egal, ob die PIN stimmt –, wäre aber unbrauchbar. Programme müssen auf Situationen **reagieren** können.

Dafür braucht das Programm zuerst eine **Frage, die sich mit Ja oder Nein beantworten lässt**: Ist die PIN richtig? Ist der Kontostand hoch genug? Solche Fragen stellst du mit **Vergleichsoperatoren**. Das Ergebnis ist immer ein Wahrheitswert – der Datentyp `bool` aus Kapitel 3 mit seinen beiden Werten `True` und `False`.

| Operator | Bedeutung | Beispiel | Ergebnis |
|---|---|---|---|
| `==` | gleich | `7 == 7` | `True` |
| `!=` | ungleich | `7 != 7` | `False` |
| `<` | kleiner als | `3 < 5` | `True` |
| `>` | größer als | `3 > 5` | `False` |
| `<=` | kleiner oder gleich | `5 <= 5` | `True` |
| `>=` | größer oder gleich | `4 >= 5` | `False` |

Probiere es in der REPL aus – ein Vergleich ist ein Ausdruck wie jede Rechnung und liefert einen Wert:

```pycon
>>> alter = 20
>>> alter >= 18
True
>>> alter == 18
False
>>> ist_volljaehrig = alter >= 18
>>> ist_volljaehrig
True
```

!!! warning "`=` weist zu, `==` vergleicht"
    Ein einzelnes Gleichheitszeichen **speichert** einen Wert in einer Variablen. Erst das doppelte **fragt**, ob zwei Werte gleich sind. Lies `alter = 18` als „alter **wird** 18" und `alter == 18` als „**ist** alter gleich 18?".

### Texte vergleichen

Auch Texte lassen sich vergleichen. Python nimmt es dabei genau: Jedes Zeichen zählt, auch Groß- und Kleinschreibung und Leerzeichen.

```python
print("Anna" == "Anna")     # True
print("Anna" == "anna")     # False – großes A ist nicht kleines a
print("ja" == "ja ")        # False – das Leerzeichen am Ende zählt mit
```

### Die Falle: Text ist keine Zahl

`input()` liefert immer Text (Kapitel 3). Vergleichst du diesen Text mit einer Zahl, passiert eines von zwei Dingen – beides ist nicht, was du willst:

```python
eingabe = "18"              # so kommt der Wert von input()

print(eingabe == 18)        # False – ein Text ist nie gleich einer Zahl
print(eingabe >= 18)        # TypeError: '>=' not supported between instances of 'str' and 'int'
```

`==` antwortet still mit `False`, die Größer-kleiner-Vergleiche brechen mit einem Fehler ab. Die Lösung kennst du schon: **erst umwandeln, dann vergleichen** – `int(eingabe) >= 18`.

{{ widget("k4", "wahrheitswerte") }}

---

## 4.2 `if` und `else`

Mit einer Bedingung allein passiert noch nichts. Erst eine **Verzweigung** hängt Konsequenzen daran: Abhängig von der Bedingung nimmt das Programm den einen oder den anderen Weg.

```mermaid
flowchart TD
    A([Alter einlesen]) --> B{"alter >= 18 ?"}
    B -- ja --> C[Ausgabe: volljährig]
    B -- nein --> D[Ausgabe: minderjährig]
    C --> E([weiter im Programm])
    D --> E
```

Das Muster kennst du aus dem Pseudocode in Kapitel 2. In Python sieht es fast genauso aus:

=== "Pseudocode"

    ```text
    WENN alter >= 18 DANN
        AUSGABE "Du bist volljährig."
    SONST
        AUSGABE "Du bist minderjährig."
    ENDE WENN
    ```

=== "Python"

    ```python
    if alter >= 18:
        print("Du bist volljährig.")
    else:
        print("Du bist minderjährig.")
    ```

Ist die Bedingung wahr, läuft der Block unter `if`, sonst der Block unter `else` – es wird also immer **genau einer** der beiden ausgeführt. Danach geht das Programm mit der nächsten nicht eingerückten Zeile normal weiter.

### Doppelpunkt und Einrückung

Zwei Dinge fallen auf, wenn du Pseudocode und Python vergleichst: Es gibt kein `DANN` und kein `ENDE WENN`. Python erkennt den Aufbau an zwei Merkmalen:

- Der **Doppelpunkt** am Ende der `if`- und der `else`-Zeile kündigt an: Jetzt folgt ein Block.
- Die **Einrückung** legt fest, welche Zeilen zum Block gehören: alle, die gleich weit eingerückt sind. Üblich sind **4 Leerzeichen** – VS Code setzt sie automatisch, sobald du nach dem Doppelpunkt ++enter++ drückst.

Der Block endet einfach dort, wo die Einrückung wieder aufhört:

```python
alter = int(input("Alter: "))

if alter >= 18:
    print("Du bist volljährig.")        # gehört zum if
    print("Du darfst wählen.")          # gehört auch zum if
else:
    print("Du bist minderjährig.")      # gehört zum else

print("Danke für deine Angabe.")        # nicht eingerückt: läuft immer
```

!!! warning "Einrückung ist in Python kein Schmuck"
    In vielen Sprachen ist Einrückung nur eine Frage der Lesbarkeit – in Python **verändert sie das Programm**. Rückst du die letzte Zeile ein, gehört sie plötzlich zum `else`-Block und erscheint nur noch bei Minderjährigen. Was du siehst, ist also genau das, was Python ausführt.

### `if` ohne `else`

Der `else`-Teil ist freiwillig. Soll nur **zusätzlich** etwas passieren, lässt du ihn weg – trifft die Bedingung nicht zu, wird der Block einfach übersprungen:

```python
bestellwert = 120
versand = 5

if bestellwert >= 100:
    versand = 0
    print("Gratisversand!")

print(f"Versand: {versand} Euro")       # Versand: 0 Euro
```

Beachte, dass `versand` schon **vor** dem `if` einen Startwert bekommt. Würdest du die Variable erst im Block anlegen, gäbe es sie bei einem Bestellwert von 50 Euro gar nicht – und die letzte Zeile bräche mit `NameError: name 'versand' is not defined` ab. Faustregel: Braucht das Programm eine Variable auf jeden Fall, bekommt sie vor der Verzweigung einen Startwert oder in **jedem** Zweig einen Wert.

---

## 4.3 Mehrere Fälle: `elif`

Die Welt besteht selten aus nur zwei Möglichkeiten. Eine Wetter-App soll je nach Temperatur einen anderen Hinweis zeigen: Frost, kühl oder mild. Dafür hängst du weitere Bedingungen mit **`elif`** an – kurz für „else if", also „sonst, wenn":

```python
temperatur = 8

if temperatur < 0:
    hinweis = "Frost – Glättegefahr"
elif temperatur < 15:
    hinweis = "kühl – Jacke mitnehmen"
else:
    hinweis = "mild"

print(hinweis)      # kühl – Jacke mitnehmen
```

Python prüft die Bedingungen **von oben nach unten** und führt den **ersten** Block aus, dessen Bedingung zutrifft. Alle weiteren werden übersprungen – auch wenn ihre Bedingung ebenfalls wahr wäre. Das abschließende `else` fängt alles auf, was vorher nicht gepasst hat. Du darfst beliebig viele `elif` einfügen; `else` steht höchstens einmal und immer am Ende.

Deshalb genügt in der zweiten Bedingung `temperatur < 15`. Dass es mindestens 0 Grad sind, steht schon fest – sonst wäre das Programm gar nicht bis hierher gekommen. Geh den Notenrechner mit 73 Punkten Schritt für Schritt durch:

{{ widget("k4", "notenrechner") }}

### Die Reihenfolge entscheidet

Weil die erste passende Bedingung gewinnt, kann eine falsche Reihenfolge ganze Zweige unerreichbar machen:

```python
punkte = 95

if punkte >= 60:
    print("befriedigend")       # wird ausgegeben – 95 >= 60 stimmt ja
elif punkte >= 90:
    print("sehr gut")           # wird nie erreicht
```

!!! warning "Vom Speziellen zum Allgemeinen"
    Sortiere die Bedingungen so, dass der **engste Fall zuerst** kommt: bei „größer als" mit dem größten Grenzwert beginnen, bei „kleiner als" mit dem kleinsten. Python meldet hier keinen Fehler – so etwas findest du nur durch Testen.

### `elif` oder mehrere `if`?

Eine `elif`-Kette beantwortet **eine** Frage mit mehreren möglichen Antworten – genau ein Block läuft. Mehrere `if` hintereinander sind dagegen **unabhängige** Fragen: Jede wird für sich geprüft, es können mehrere Blöcke laufen oder keiner.

```python
zahl = 12

if zahl > 0:                    # Frage 1: Vorzeichen
    print("positiv")
elif zahl < 0:
    print("negativ")
else:
    print("null")

if zahl % 2 == 0:               # Frage 2, unabhängig von Frage 1
    print("gerade")
```

??? info "Exkurs: Feste Werte unterscheiden mit `match`"
    Vergleichst du **eine** Variable mit einer Reihe fester Werte – etwa die Punkte eines Menüs –, kennt Python seit Version 3.10 eine zweite Schreibweise:

    ```python
    auswahl = input("Auswahl (1-3): ")

    match auswahl:
        case "1":
            print("Neues Spiel")
        case "2" | "3":             # zwei Werte, ein Block
            print("Spiel laden")
        case _:                     # alles andere – wie else
            print("Ungültige Auswahl")
    ```

    Das liest sich wie eine Liste und entspricht dem `switch`, das du in M3.2 in C# kennenlernst. Alles, was `match` kann, geht auch mit `if`/`elif` – in diesem Modul bleiben wir deshalb bei `elif`.

---

## 4.4 Bedingungen verknüpfen: `and`, `or`, `not`

Am Einlass eines Konzerts gelten zwei Regeln: mindestens 18 Jahre **und** ein Ticket. Hängt eine Entscheidung von mehreren Dingen ab, verknüpfst du die Einzelbedingungen mit den **logischen Operatoren**. In Python sind das einfach die englischen Wörter:

| Operator | Bedeutung | Wahr, wenn … | Beispiel |
|---|---|---|---|
| `and` | und | **beide** Seiten wahr sind | `alter >= 18 and hat_ticket` |
| `or` | oder | **mindestens eine** Seite wahr ist | `tag == "Sa" or tag == "So"` |
| `not` | nicht | die Bedingung **falsch** ist | `not hat_ticket` |

```python
alter = 20
hat_ticket = False

print(alter >= 18 and hat_ticket)       # False – das Ticket fehlt
print(alter >= 18 or hat_ticket)        # True – eine Seite reicht
print(not hat_ticket)                   # True
```

Eine `bool`-Variable ist bereits eine fertige Bedingung. Schreibe `if hat_ticket:` statt `if hat_ticket == True:` und `if not hat_ticket:` statt `if hat_ticket == False:` – das liest sich wie ein Satz.

Mischst du die Operatoren, gilt eine feste Rangfolge: erst die Vergleiche, dann `not`, dann `and`, zuletzt `or`. Merken musst du dir das nicht – **setze Klammern**, sobald `and` und `or` gemeinsam vorkommen. Dann sieht jeder sofort, was gemeint ist:

```python
if (land == "AT" or land == "CH") and bestellwert >= 100:
    print("Gratisversand in die Alpen")
```

!!! warning "Jede Seite braucht einen vollständigen Vergleich"
    Im Deutschen sagst du: „Wenn die Antwort j oder J ist." In Python muss auf **beiden** Seiten von `or` eine vollständige Bedingung stehen:

    ```python
    if antwort == "j" or antwort == "J":      # richtig
    if antwort == "j" or "J":                 # läuft – ist aber IMMER wahr
    ```

    Die zweite Zeile fragt: „Ist `antwort` gleich `"j"` – oder ist `"J"` wahr?" Ein nicht leerer Text gilt in Python als wahr, also läuft der Block bei jeder Eingabe. Kein Fehler, keine Warnung.

??? info "Exkurs: Bereiche in einem Zug prüfen"
    Ob ein Wert **zwischen** zwei Grenzen liegt, schreibst du mit `and`: `alter >= 6 and alter < 18`. Python erlaubt dafür auch die Schreibweise aus dem Mathematikunterricht:

    ```python
    if 6 <= alter < 18:
        print("Jugendtarif")
    ```

    Das bedeutet exakt dasselbe. In den meisten anderen Sprachen – auch in C# – gibt es diese Kurzform nicht.

### Kombinieren oder verschachteln?

Statt zwei Bedingungen mit `and` zu **einer** zusammenzufassen, kannst du auch zwei `if` ineinander **verschachteln**. Der innere Block wird dann einfach eine Stufe weiter eingerückt:

=== "Kombiniert"

    ```python
    if alter >= 18 and hat_ticket:
        print("Einlass")
    else:
        print("Kein Einlass")
    ```

=== "Verschachtelt"

    ```python
    if alter >= 18:
        if hat_ticket:
            print("Einlass")
        else:
            print("Bitte erst ein Ticket kaufen.")
    else:
        print("Einlass erst ab 18.")
    ```

Die kombinierte Fassung ist kürzer, kann aber nur **eine** Absage formulieren. Die verschachtelte weiß, **woran** es gescheitert ist, und gibt eine passende Meldung aus. Faustregel: kombinieren, wenn dich nur das Gesamtergebnis interessiert – verschachteln, wenn jeder Fall eine eigene Reaktion braucht. Mehr als zwei bis drei Ebenen werden allerdings schnell unlesbar.

Bei der verschachtelten Fassung verrät allein die Einrückung, welches `else` zu welchem `if` gehört: Ein `else` gehört immer zu dem `if`, das **genau gleich weit** eingerückt ist.

{{ widget("k4", "einlass") }}

??? info "Exkurs: Der bedingte Ausdruck"
    Oft soll eine Verzweigung nur **einen von zwei Werten** auswählen. Dafür gibt es eine Kurzform in einer Zeile: *Wert wenn wahr* `if` *Bedingung* `else` *Wert wenn falsch*.

    ```python
    alter = 20
    text = "volljährig" if alter >= 18 else "minderjährig"
    print(text)                                             # volljährig

    tage = 1
    print(f"{tage} {'Tag' if tage == 1 else 'Tage'}")       # 1 Tag
    ```

    Der Ausdruck **liefert einen Wert** – er ersetzt kein `if`, das Anweisungen ausführt. Verwende ihn nur für kurze, eindeutige Fälle; sobald du beim Lesen stockst, ist `if`/`else` die bessere Wahl.

---

## 4.5 Eingaben prüfen

Bisher hast du Eingaben direkt umgewandelt: `int(input("Alter: "))`. Das geht gut, solange alle brav Zahlen eintippen. Gibt jemand `abc` ein oder drückt nur ++enter++, bricht das Programm mit einem `ValueError` ab. Mit einer Verzweigung kannst du die Eingabe **vorher prüfen** – und nur umwandeln, wenn es gefahrlos möglich ist.

Texte bringen dafür eingebaute Helfer mit, die du mit einem Punkt an den Text hängst:

| Aufruf | liefert | Beispiel |
|---|---|---|
| `text.isdigit()` | `True`, wenn der Text nur aus Ziffern besteht (und nicht leer ist) | `"42".isdigit()` → `True` · `"abc".isdigit()` → `False` |
| `text.strip()` | den Text ohne Leerzeichen am Anfang und Ende | `" 42 ".strip()` → `"42"` |
| `text.lower()` | den Text in Kleinbuchstaben | `"JA".lower()` → `"ja"` |
| `text.upper()` | den Text in Großbuchstaben | `"de".upper()` → `"DE"` |

Damit entsteht ein Muster, das du ab jetzt in fast jedem Programm brauchst – **erst prüfen, dann umwandeln**:

```python
eingabe = input("Alter: ").strip()          # Leerzeichen am Rand entfernen

if eingabe.isdigit():
    alter = int(eingabe)                    # jetzt kann nichts mehr schiefgehen
    if alter >= 18:
        print("Du bist volljährig.")
    else:
        print("Du bist minderjährig.")
else:
    print("Bitte eine ganze Zahl eingeben.")
```

`isdigit()` ist streng: Ein Minuszeichen, ein Komma oder ein Punkt sind keine Ziffern. `"-5"`, `"3,5"` und der leere Text ergeben alle `False`. Für Alter, Stückzahlen oder Gewichte in ganzen Kilogramm ist das genau richtig – negative Werte wären dort ohnehin ungültig.

Bei Texteingaben nimmst du der Person vor dem Bildschirm das Rätselraten über Groß- und Kleinschreibung ab, indem du die Eingabe **vereinheitlichst**, bevor du vergleichst:

```python
antwort = input("Weiter (j/n)? ").strip().lower()

if antwort == "j":
    print("Weiter geht's.")
elif antwort == "n":
    print("Abbruch.")
else:
    print("Bitte j oder n eingeben.")
```

Jetzt zählen `j`, `J` und sogar `  J ` als Ja – mit einem einzigen Vergleich.

!!! info "Ausblick"
    Das Programm meldet den Fehler bisher nur und endet dann. In Kapitel 5 lernst du, die Frage so lange zu **wiederholen**, bis die Eingabe passt. Und in Kapitel 9 kommt ein zweiter Weg hinzu, der auch Kommazahlen und negative Zahlen sauber abfängt.

{{ widget("k4", "eingabe_pruefen") }}

---

## 4.6 Typische Fehler in Verzweigungen

Bei Verzweigungen gibt es zwei Sorten von Fehlern. Die einen bemerkt Python sofort und weigert sich zu starten – lästig, aber harmlos, denn die Meldung zeigt auf die Stelle. Die anderen sind tückisch: Das Programm **läuft**, tut aber nicht, was du wolltest.

### Fehler, die Python meldet

**Fehlender Doppelpunkt.** Der häufigste Tippfehler der ersten Wochen:

```text
    if alter >= 18
                  ^
SyntaxError: expected ':'
```

**`=` statt `==`.** In einer Bedingung ist eine Zuweisung nicht erlaubt. Python schlägt sogar die Korrektur vor:

```text
    if alter = 18:
       ^^^^^^^^^^
SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?
```

**Fehlende oder schiefe Einrückung.** Nach dem Doppelpunkt **muss** mindestens eine eingerückte Zeile folgen, und alle Zeilen eines Blocks müssen gleich weit eingerückt sein:

```text
IndentationError: expected an indented block after 'if' statement on line 2
IndentationError: unexpected indent
```

Lies bei solchen Meldungen zuerst die **Zeilennummer** und schau dir diese Zeile und die direkt darüber an.

### Fehler, die Python nicht meldet

**1. Eine Zeile steht außerhalb des Blocks.** Die Einrückung fehlt, also läuft die Zeile immer:

```python
if alter < 18:
    print("Zu jung.")
print("Bitte geh nach Hause.")      # läuft auch bei alter = 30
```

**2. Text mit Zahl verglichen.** Die Eingabe wurde nicht umgewandelt – `==` ergibt dann still `False` (Abschnitt 4.1):

```python
alter = input("Alter: ")
if alter == 18:                     # "18" == 18 ist False – der Block läuft nie
    print("Glückwunsch zur Volljährigkeit!")
```

**3. Unvollständiges `or`.** `antwort == "j" or "J"` ist immer wahr (Abschnitt 4.4).

**4. Überlappende Bereiche in falscher Reihenfolge.** Der allgemeine Fall steht vor dem speziellen und fängt ihn ab (Abschnitt 4.3).

Gegen die zweite Sorte hilft nur eines: **testen** – und zwar gezielt. Wie das geht, zeigt der nächste Abschnitt.

{{ widget("k4", "typische_fehler") }}

??? info "Exkurs: Was Python alles als „wahr" ansieht"
    Hinter `if` darf nicht nur ein `bool` stehen. Python bewertet **jeden** Wert als wahr oder falsch: Als falsch gelten `0`, `0.0`, der leere Text `""` und `None` – alles andere ist wahr.

    ```python
    name = input("Name: ")
    if name:                        # wahr, sobald mindestens ein Zeichen eingegeben wurde
        print(f"Hallo {name}!")
    ```

    Geübte Python-Entwickler nutzen das gern. Für den Anfang gilt: Schreibe lieber aus, was du meinst – `if name != "":` oder `if anzahl > 0:` –, dann überrascht dich die Regel nicht an anderer Stelle (siehe Fehler 3).

---

## 4.7 Verzweigungen testen

Ein Programm ohne Verzweigung hat genau einen Weg – ein Testlauf zeigt, ob er funktioniert. Jede Verzweigung schafft zusätzliche **Pfade**: Der Wetter-Hinweis aus Abschnitt 4.3 hat drei, der Notenrechner vier. Ein einzelner Testlauf prüft davon nur einen.

So leitest du Testfälle systematisch ab – am besten schon aus dem Pseudocode, **bevor** du programmierst:

1. **Jeder Pfad einmal:** ein Testfall pro `if`-, `elif`- und `else`-Block.
2. **Grenzwerte:** der Grenzwert selbst sowie der Wert direkt **darunter** und **darüber** – dort versteckt sich `>` statt `>=`.
3. **Ungültige Eingaben:** Text statt Zahl, negative Werte, leere Eingabe.

Beispiel für das Programm aus Abschnitt 4.5 mit `if alter >= 18:`

| Nr. | Eingabe | Warum dieser Fall? | Erwartete Ausgabe | Tatsächlich |
|---|---|---|---|---|
| 1 | `30` | Normalfall „wahr" | Du bist volljährig. | |
| 2 | `17` | direkt unter der Grenze | Du bist minderjährig. | |
| 3 | `18` | genau die Grenze | Du bist volljährig. | |
| 4 | `19` | direkt über der Grenze | Du bist volljährig. | |
| 5 | `abc` | ungültige Eingabe | Bitte eine ganze Zahl eingeben. | |
| 6 | *(nur Enter)* | leere Eingabe | Bitte eine ganze Zahl eingeben. | |

Trage die **erwartete Ausgabe** ein, **bevor** du das Programm startest. Diese Tabellenform brauchst du in den Praxis-Teilen immer wieder.

Warum sind die Grenzwerte so wichtig? Hätte sich jemand vertippt und `alter > 18` geschrieben, liefen die Testfälle 1, 2, 4, 5 und 6 fehlerfrei durch. Nur Testfall 3 – genau die 18 – deckt den Fehler auf. Die meisten Fehler in Verzweigungen sitzen an solchen Kanten.

{{ widget("k4", "testfaelle") }}

!!! live "Live-Coding"
    Bei geteiltem Bildschirm bauen wir einen **Mini-Taschenrechner**:

    1. Zwei ganze Zahlen und ein Rechenzeichen einlesen, mit `if`/`elif` auswerten.
    2. `else` für unbekannte Rechenzeichen ergänzen und bei `/` die Division durch 0 mit einem verschachtelten `if` abfangen.
    3. Einen Doppelpunkt löschen und eine Zeile falsch einrücken – die Fehlermeldungen gemeinsam lesen. Testfälle sammeln wir im Chat.

---

## Kurzübungen

{{ task(file="tasks/k4_01.yaml") }}

{{ task(file="tasks/k4_02.yaml") }}

{{ task(file="tasks/k4_03.yaml") }}

---

## Praxis-Teil

{{ praxis("k4") }}

---

## Kapitel-Quiz

{{ widget("k4", "abschlussquiz") }}
