# Kapitel 8 – Dateien lesen und schreiben

{{ fortschritt(8) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Dateien mit **`open()`** öffnen und die Modi **`"r"`**, **`"w"`** und **`"a"`** gezielt einsetzen
- Mit dem **`with`-Kontextmanager** dafür sorgen, dass Dateien zuverlässig geschlossen werden
- Textdateien **lesen** (`read()`, zeilenweise mit `for`) und **schreiben** (`write()`, `\n`)
- **Pfade**, das **Arbeitsverzeichnis** und die **Zeichenkodierung** (`encoding="utf-8"`) einordnen
- **CSV-Dateien** von Hand und mit dem Modul `csv` verarbeiten
- Ergebnisse in einer **Protokolldatei** mit Zeitstempel festhalten
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Bearbeite die **Kurzübungen** der Reihe nach – von Grundlagen bis Experte.
3. Im **Praxis-Teil** arbeitest du mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Alle Programme bisher hatten ein kurzes Gedächtnis: Fenster zu – Daten weg.
    Schreibt in den Chat: Welche Programme auf eurem Rechner **merken sich etwas** über das Beenden hinaus – und was genau (Spielstand, Einstellungen, Verlauf …)?

---

## 8.1 Dateien, Pfade und das Arbeitsverzeichnis

Deine Inventarliste aus Kapitel 7 lebt in einer Variablen – also im **Arbeitsspeicher**. Sobald das Programm endet, räumt Python alles weg. Beim nächsten Start beginnt die Liste wieder leer.

Soll etwas **dauerhaft** bleiben, muss es auf die Festplatte: in eine **Datei**. Dateien sind außerdem die einfachste Art, Daten mit anderen Programmen auszutauschen – eine Textdatei öffnet jeder Editor, eine CSV-Datei jede Tabellenkalkulation.

```mermaid
flowchart LR
    A[("Datei auf der Festplatte<br>bleibt erhalten")] -- lesen --> B["Programm<br>Variablen im Arbeitsspeicher"]
    B -- schreiben --> A
    B -. "Programmende:<br>Variablen sind weg" .-> C((" "))
```

In diesem Kapitel arbeiten wir mit **Textdateien**: Dateien, deren Inhalt aus lesbaren Zeichen besteht – `.txt`, `.csv`, `.log`, aber auch deine `.py`-Dateien. Bilder, PDFs oder Word-Dokumente sind **Binärdateien** und brauchen eigene Werkzeuge.

### Wo sucht Python eine Datei?

Um eine Datei zu öffnen, nennst du ihren **Pfad**. Davon gibt es zwei Sorten:

| | Beispiel | Bedeutung |
|---|---|---|
| **Relativer Pfad** | `"noten.csv"` · `"daten/noten.csv"` | ausgehend vom **Arbeitsverzeichnis** |
| **Absoluter Pfad** | `"C:/Users/aylin/kurs/noten.csv"` | vollständig, ab dem Laufwerk bzw. der Wurzel |

Das **Arbeitsverzeichnis** ist der Ordner, „in dem das Programm gerade steht". Im Terminal ist es der Ordner, der vor dem Prompt angezeigt wird – in VS Code normalerweise der **geöffnete Projektordner**, nicht unbedingt der Ordner, in dem deine `.py`-Datei liegt. Im Zweifel fragst du Python selbst:

```python
import os

print(os.getcwd())      # z. B. C:\Users\aylin\kurs
```

Mit `import os` holst du dir das Modul `os` dazu – eine Sammlung fertiger Funktionen rund um das Betriebssystem. `getcwd` steht für *get current working directory*.

!!! warning "Öffne in VS Code immer den Ordner"
    Arbeite mit **Datei → Ordner öffnen** und lege Programm und Datendateien in **denselben** Ordner. Dann stimmen Arbeitsverzeichnis und Speicherort überein, und ein einfacher Dateiname wie `"noten.csv"` genügt. Die meisten „Datei nicht gefunden"-Fehler entstehen, weil das Programm in einem anderen Ordner sucht als du.

### Pfade unter Windows

Windows trennt Ordner mit dem Backslash `\`. In einem Python-String leitet der Backslash aber **Sonderzeichen** ein – `\n` ist ein Zeilenumbruch, `\t` ein Tabulator. Ein Pfad wie `"C:\neu\tabelle.txt"` enthält deshalb plötzlich einen Zeilenumbruch und einen Tabulator. Zwei Auswege:

```python
pfad = "C:/kurs/neu/tabelle.txt"       # Schrägstriche funktionieren auch unter Windows
pfad = r"C:\kurs\neu\tabelle.txt"      # r"..." = roher String: Backslashes bleiben, wie sie sind
```

Am wenigsten Ärger hast du mit **relativen Pfaden und Schrägstrichen**: `"daten/noten.csv"` läuft unverändert unter Windows, macOS und Linux.

??? info "Exkurs: Pfade zusammensetzen"
    Wer Pfade aus Einzelteilen baut, überlässt das Trennzeichen am besten Python: `os.path.join("daten", "noten.csv")` ergibt unter Windows `daten\noten.csv`, unter macOS und Linux `daten/noten.csv`. In neuerem Code siehst du dafür oft das Modul `pathlib` – es kann dasselbe, nur objektorientiert: `Path("daten") / "noten.csv"`.

---

## 8.2 Dateien lesen

Der Umgang mit einer Datei folgt immer demselben Dreischritt – wie bei einem Aktenordner: **aufschlagen, benutzen, zuklappen**.

=== "Pseudocode"

    ```text
    ÖFFNE Datei "einkauf.txt" zum Lesen
    LIES den Inhalt
    SCHLIESSE die Datei
    AUSGABE Inhalt
    ```

=== "Python"

    ```python
    with open("einkauf.txt", "r", encoding="utf-8") as datei:
        inhalt = datei.read()

    print(inhalt)
    ```

Lege zum Ausprobieren im Projektordner eine Datei `einkauf.txt` mit drei Zeilen an: `Brot`, `Käse`, `Äpfel`. Dann nimm die erste Zeile des Programms auseinander:

| Teil | Bedeutung |
|---|---|
| `open("einkauf.txt", …)` | öffnet die Datei mit diesem Pfad |
| `"r"` | der **Modus**: *read*, also lesen. `"r"` ist der Standard und darf wegfallen. |
| `encoding="utf-8"` | die **Zeichenkodierung** – mehr dazu in Abschnitt 8.4. Gib sie **immer** an. |
| `as datei` | der Name, unter dem du die geöffnete Datei im Block ansprichst |
| `with … :` | der **Kontextmanager**: Am Ende des eingerückten Blocks wird die Datei automatisch geschlossen |

`open()` liefert kein Stück Text, sondern ein **Dateiobjekt** – eine Art Lesezeichen in der geöffneten Datei. Erst Methoden wie `read()` holen den Inhalt.

### Warum `with`?

Eine geöffnete Datei ist beim Betriebssystem „ausgeliehen". Wird sie nicht geschlossen, können geschriebene Daten unvollständig auf der Festplatte ankommen, und andere Programme dürfen die Datei unter Umständen nicht anfassen. `with` nimmt dir das Schließen ab – auch dann, wenn im Block ein Fehler auftritt.

Daraus folgt: Alles, was die **Datei** braucht, steht **eingerückt im Block**. Die gelesenen **Daten** stecken danach in normalen Variablen und bleiben erhalten – deshalb steht `print(inhalt)` oben schon wieder außerhalb.

??? info "Exkurs: Öffnen und Schließen von Hand"
    In älterem Code findest du die Langform:

    ```python
    datei = open("einkauf.txt", encoding="utf-8")
    inhalt = datei.read()
    datei.close()
    ```

    Das funktioniert – solange niemand das `close()` vergisst und zwischen Öffnen und Schließen kein Fehler passiert. `with` erledigt beides zuverlässig und ist heute der Standard.

### Zeile für Zeile

`read()` liefert die **gesamte** Datei als einen einzigen String, inklusive aller Zeilenumbrüche: `'Brot\nKäse\nÄpfel\n'`. Meistens willst du aber jede Zeile einzeln verarbeiten. Dafür durchläufst du das Dateiobjekt mit `for` – genau wie eine Liste:

```python
with open("einkauf.txt", encoding="utf-8") as datei:
    for zeile in datei:
        print(zeile)
```

```text
Brot

Käse

Äpfel

```

Woher kommen die Leerzeilen? Jede Zeile in der Datei endet mit dem unsichtbaren Zeichen `\n`. Das gehört zum gelesenen Text – und `print` hängt noch einen eigenen Zeilenumbruch an. Die Lösung kennst du von `input()`: **`strip()`** entfernt Leerzeichen und Zeilenumbrüche an beiden Enden.

```python
nummer = 1

with open("einkauf.txt", encoding="utf-8") as datei:
    for zeile in datei:
        artikel = zeile.strip()
        print(f"{nummer}. {artikel}")
        nummer += 1
```

```text
1. Brot
2. Käse
3. Äpfel
```

!!! warning "Aus einer Datei kommt immer Text"
    Wie bei `input()` liefert das Lesen **immer `str`** – auch wenn in der Datei `42` steht. Zum Rechnen wandelst du um: `int(zeile.strip())`. Praktisch: `int()` und `float()` stören sich nicht an Leerzeichen oder einem Zeilenumbruch am Rand, an einer **leeren Zeile** aber sehr wohl.

Drei Wege zum Lesen im Überblick:

| Aufruf | Liefert | Passt, wenn … |
|---|---|---|
| `datei.read()` | einen String mit dem ganzen Inhalt | du den Text am Stück brauchst |
| `for zeile in datei:` | Zeile für Zeile, je ein String mit `\n` am Ende | du jede Zeile einzeln verarbeitest – der Normalfall |
| `datei.readlines()` | eine Liste aller Zeilen | du die Zeilen mehrfach oder per Index brauchst |

Im folgenden Baustein liest ein Programm Messwerte aus einer Datei – mit einer leeren Zeile mittendrin. Verfolge, was in `zeile` und `text` jeweils steht:

{{ widget("k8", "lesen_trace") }}

---

## 8.3 Schreiben und Anhängen

Zum Schreiben öffnest du die Datei in einem anderen **Modus** – und genau hier lauert die größte Gefahr dieses Kapitels.

| Modus | Bedeutung | Datei fehlt | Datei existiert |
|---|---|---|---|
| `"r"` | lesen (*read*) | **Fehler** | wird gelesen |
| `"w"` | schreiben (*write*) | wird angelegt | wird **sofort geleert** |
| `"a"` | anhängen (*append*) | wird angelegt | neuer Text kommt **ans Ende** |

```python
with open("einkauf.txt", "w", encoding="utf-8") as datei:
    datei.write("Brot\n")
    datei.write("Käse\n")
    datei.write("Äpfel\n")
```

**`write()`** schreibt genau den Text, den du übergibst – und **keinen Zeilenumbruch**. Anders als `print` beendet `write` die Zeile nicht von selbst; das `\n` gehört deshalb fast immer dazu. Ohne es stünde in der Datei `BrotKäseÄpfel`.

!!! warning "Modus `w` löscht ohne Rückfrage"
    Schon das **Öffnen** im Modus `"w"` leert eine vorhandene Datei – auch wenn danach gar nichts geschrieben wird. Es gibt keinen Papierkorb und keine Nachfrage. Prüfe den Dateinamen zweimal, und nimm `"a"`, wenn vorhandene Daten erhalten bleiben sollen.

### Anhängen mit `"a"`

Im Modus `"a"` bleibt der bisherige Inhalt stehen, und alles Neue landet dahinter. Das ist der richtige Modus für alles, was über mehrere Programmläufe **wächst**:

```python
artikel = input("Was fehlt noch? ")

with open("einkauf.txt", "a", encoding="utf-8") as datei:
    datei.write(artikel + "\n")
```

Starte das Programm dreimal – die Datei hat danach drei Zeilen mehr.

### `write()` nimmt nur Text

So wie beim Lesen immer `str` herauskommt, darf beim Schreiben nur `str` hinein. Eine Zahl direkt zu übergeben, endet mit `TypeError: write() argument must be str, not int`. Am bequemsten baust du die Zeile mit einem f-String – der wandelt Zahlen automatisch um:

```python
name = "Aylin"
punkte = 87

with open("ergebnis.txt", "w", encoding="utf-8") as datei:
    datei.write(f"{name}: {punkte} Punkte\n")
```

### Eine Liste speichern

Mit einer Schleife wandert eine ganze Liste in die Datei – ein Element pro Zeile:

```python
aufgaben = ["Bericht schreiben", "Müll rausbringen", "Python üben"]

with open("aufgaben.txt", "w", encoding="utf-8") as datei:
    for aufgabe in aufgaben:
        datei.write(aufgabe + "\n")

print(f"{len(aufgaben)} Aufgaben gespeichert.")
```

Und beim nächsten Programmstart liest du sie mit dem Muster aus Abschnitt 8.2 wieder ein: leere Liste anlegen, Datei zeilenweise durchlaufen, jede Zeile mit `strip()` säubern und per `append` anhängen. Damit hat dein Programm zum ersten Mal ein Gedächtnis.

??? info "Exkurs: `print` kann auch in Dateien schreiben"
    `print` kennt den Parameter `file`: `print("Punkte:", punkte, file=datei)` schreibt in die geöffnete Datei statt auf den Bildschirm – mit allem Komfort von `print`: Zahlen werden umgewandelt, und der Zeilenumbruch kommt automatisch. Wir bleiben in diesem Kapitel bei `write()`, weil du damit genau siehst, was in der Datei landet.

{{ widget("k8", "modi") }}

{{ widget("k8", "ueberschreiben") }}

---

## 8.4 Zeichenkodierung: Warum `encoding="utf-8"`?

Auf der Festplatte gibt es keine Buchstaben – nur **Bytes**, also Zahlen von 0 bis 255. Eine **Zeichenkodierung** ist die Tabelle, die festlegt, welche Bytes für welches Zeichen stehen. Solange Schreiber und Leser dieselbe Tabelle benutzen, merkst du davon nichts. Benutzen sie verschiedene, entsteht Zeichensalat.

Für die Buchstaben a–z, Ziffern und gängige Satzzeichen sind sich praktisch alle Kodierungen einig. Unterschiede gibt es bei allem anderen – und damit im Deutschen bei **ä, ö, ü, ß** und dem **€**-Zeichen.

| Kodierung | Wo sie dir begegnet | Das Zeichen `ü` wird zu … |
|---|---|---|
| **UTF-8** | Standard im Web, unter Linux und macOS, in VS Code; kann **alle** Schriftzeichen und Emojis | zwei Bytes: `C3 BC` |
| **cp1252** (auch „Windows-1252" oder „ANSI") | ältere Windows-Programme, viele Excel-Exporte | ein Byte: `FC` |

Wird eine UTF-8-Datei mit der falschen Tabelle gelesen, hält das Programm die zwei Bytes von `ü` für zwei einzelne Zeichen:

```python
with open("gruss.txt", "w", encoding="utf-8") as datei:
    datei.write("Grüße aus Köln\n")

with open("gruss.txt", encoding="cp1252") as datei:      # falsche Tabelle!
    print(datei.read())
```

```text
GrÃ¼ÃŸe aus KÃ¶ln
```

Umgekehrt – eine cp1252-Datei als UTF-8 lesen – bricht Python mit einer Fehlermeldung ab, weil das einzelne Byte `FC` in UTF-8 nicht gültig ist:

```text
UnicodeDecodeError: 'utf-8' codec can't decode byte 0xfc in position 2: invalid start byte
```

### Was passiert ohne Angabe?

Lässt du `encoding` weg, nimmt Python die **Standardkodierung des Systems**. Unter macOS und Linux ist das UTF-8, unter einem deutschen **Windows** dagegen in der Regel **cp1252** – jedenfalls bis einschließlich Python 3.14; ab Python 3.15 gilt überall UTF-8. Dasselbe Programm kann sich also je nach Rechner und Python-Version unterschiedlich verhalten: Die Datei, die deine Kollegin am Mac geschrieben hat, zeigt bei dir unter Windows plötzlich `Ã¼`.

!!! warning "Immer die Kodierung angeben"
    Schreibe die Kodierung bei **jedem** `open()` einer Textdatei dazu – beim Lesen **und** beim Schreiben. Dann verhält sich dein Programm auf jedem Rechner gleich. Einzige Ausnahme: Du bekommst eine Datei, die nachweislich anders kodiert ist (etwa ein alter Excel-Export) – dann nennst du beim Lesen deren Kodierung, zum Beispiel `encoding="cp1252"`.

So erkennst du das Problem in der Praxis:

- **`Ã¼`, `Ã¤`, `ÃŸ` statt Umlauten:** Eine UTF-8-Datei wurde als cp1252 gelesen.
- **`UnicodeDecodeError`:** Eine Datei in einer anderen Kodierung wurde als UTF-8 gelesen.
- VS Code zeigt die Kodierung der geöffneten Datei **unten rechts in der Statusleiste** an. Ein Klick darauf öffnet die Datei mit einer anderen Kodierung oder speichert sie um.

??? info "Exkurs: Zeilenenden unter Windows"
    Auch beim Zeilenende gibt es zwei Traditionen: Linux und macOS speichern ein Zeichen (`\n`), Windows zwei (`\r\n`). Im Textmodus gleicht Python das für dich aus: Beim Lesen wird aus beiden Varianten `\n`, beim Schreiben wird `\n` unter Windows zu `\r\n`. In deinem Programm rechnest du deshalb **immer nur mit `\n`** – egal, auf welchem System es läuft.

{{ widget("k8", "kodierung") }}

---

## 8.5 CSV-Dateien

Eine Zeile pro Artikel reicht für eine Einkaufsliste. Sobald zu jedem Eintrag aber **mehrere Angaben** gehören – Name, Fach, Punkte –, brauchst du eine Tabelle. Das einfachste Tabellenformat ist **CSV** (*comma-separated values*): eine Textdatei, in der jede Zeile ein Datensatz ist und ein **Trennzeichen** die Spalten trennt.

```text
name;fach;punkte
Aylin;Mathe;87
Ben;Deutsch;64
Chris;Mathe;92
```

Die erste Zeile ist üblicherweise die **Kopfzeile** mit den Spaltennamen. Als Trennzeichen ist international das Komma üblich; im deutschsprachigen Raum meist das **Semikolon**, weil das Komma schon als Dezimalzeichen vergeben ist – ein deutsches Excel schreibt und erwartet Semikolons. Wir verwenden in diesem Kurs das Semikolon.

### CSV von Hand: `split` und `join`

Für einfache Dateien genügt, was du aus Kapitel 7 kennst: `split(";")` zerlegt eine Zeile in eine Liste, `join` setzt eine Liste wieder zu einer Zeile zusammen.

```python
with open("noten.csv", encoding="utf-8") as datei:
    datei.readline()                          # Kopfzeile lesen und verwerfen
    for zeile in datei:
        teile = zeile.strip().split(";")      # ["Aylin", "Mathe", "87"]
        name = teile[0]
        punkte = int(teile[2])
        print(f"{name}: {punkte} Punkte")
```

```text
Aylin: 87 Punkte
Ben: 64 Punkte
Chris: 92 Punkte
```

`readline()` liest genau **eine** Zeile; die Schleife macht danach bei der zweiten weiter. Die Reihenfolge `strip()` vor `split()` ist wichtig – sonst hängt das `\n` an der letzten Spalte.

Beim Schreiben geht es umgekehrt. `join` verbindet nur Strings, Zahlen wandelst du vorher um – oder du baust die Zeile gleich als f-String:

```python
name = "Dana"
fach = "Englisch"
punkte = 78

with open("noten.csv", "a", encoding="utf-8") as datei:
    datei.write(f"{name};{fach};{punkte}\n")
```

### Wo die Handarbeit endet

Was passiert, wenn ein Wert selbst ein Semikolon enthält – etwa der Name `Müller; Tom`? `split(";")` kann das nicht wissen und macht aus drei Spalten vier. Das CSV-Format löst das mit Anführungszeichen um den Wert: `"Müller; Tom";Mathe;55`. Solche Regeln selbst zu programmieren, ist fehleranfällig. Dafür bringt Python das Modul **`csv`** mit.

### Das Modul `csv`

```python
import csv

with open("noten.csv", encoding="utf-8", newline="") as datei:
    leser = csv.reader(datei, delimiter=";")
    next(leser)                               # Kopfzeile überspringen
    for zeile in leser:
        print(zeile)
```

```text
['Aylin', 'Mathe', '87']
['Ben', 'Deutsch', '64']
['Chris', 'Mathe', '92']
```

Der **`csv.reader`** liefert jede Zeile fertig zerlegt als **Liste von Strings** – `strip()` und `split()` entfallen, und Anführungszeichen wertet er korrekt aus. `next(leser)` holt eine Zeile ab, ohne sie zu verwenden. Auch hier gilt: Es kommen **Strings** heraus; `int(zeile[2])` bleibt deine Aufgabe.

Zum Schreiben gibt es das Gegenstück **`csv.writer`**. Seine Methode `writerow` nimmt eine Liste entgegen, wandelt Zahlen selbst um, setzt die Trennzeichen und – wo nötig – die Anführungszeichen:

```python
import csv

with open("noten_neu.csv", "w", encoding="utf-8", newline="") as datei:
    schreiber = csv.writer(datei, delimiter=";")
    schreiber.writerow(["name", "fach", "punkte"])
    schreiber.writerow(["Dana", "Englisch", 78])
    schreiber.writerow(["Müller; Tom", "Mathe", 55])
```

```text
name;fach;punkte
Dana;Englisch;78
"Müller; Tom";Mathe;55
```

!!! warning "CSV-Dateien mit `newline` öffnen"
    Das Modul `csv` kümmert sich selbst um die Zeilenenden. Öffne CSV-Dateien deshalb immer mit `newline=""` – so empfiehlt es die Python-Dokumentation. Fehlt die Angabe beim Schreiben, entsteht unter **Windows** nach jeder Datenzeile eine **Leerzeile**.

| | Von Hand (`split`/`join`) | Modul `csv` |
|---|---|---|
| Aufwand | kein Import, gut zum Verstehen | zwei Zeilen mehr |
| Trennzeichen im Wert | geht schief | wird korrekt behandelt |
| Zahlen beim Schreiben | selbst in Text umwandeln | erledigt `writerow` |
| Passt für | einfache, selbst erzeugte Dateien | Dateien aus fremden Quellen, Austausch mit Excel |

??? info "Exkurs: `DictReader` – Spalten mit Namen ansprechen"
    `teile[2]` ist schwer zu lesen: Was war noch gleich Spalte 2? Der **`csv.DictReader`** verwendet die Kopfzeile als Schlüssel und liefert jede Zeile als **Dictionary**:

    ```python
    import csv

    with open("noten.csv", encoding="utf-8", newline="") as datei:
        for zeile in csv.DictReader(datei, delimiter=";"):
            print(zeile["name"], zeile["punkte"])
    ```

    Die Kopfzeile musst du hier nicht überspringen – der `DictReader` verbraucht sie selbst. Fügt später jemand eine Spalte ein, funktioniert dein Programm weiter, weil es nach Namen sucht und nicht nach Position.

??? info "Exkurs: CSV-Dateien für Excel"
    Excel erkennt UTF-8 bei CSV-Dateien nur zuverlässig, wenn am Dateianfang eine unsichtbare Markierung steht, das sogenannte **BOM**. Python schreibt es mit `encoding="utf-8-sig"`. Wenn Umlaute in deinem Programm stimmen, in Excel aber als `Ã¼` erscheinen, liegt es fast immer daran. Zum Lesen solcher Dateien nimmst du ebenfalls `"utf-8-sig"`.

{{ widget("k8", "csv_luecken") }}

---

## 8.6 Ergebnisse protokollieren

Ein Programm, das nachts Messwerte auswertet oder Rechnungen erzeugt, schaut niemand beim Arbeiten zu. Am nächsten Morgen will man trotzdem wissen: Lief es durch? Wie viele Datensätze waren es? Gab es Auffälligkeiten? Die Antwort steht in einer **Protokolldatei** (englisch *log*) – einem Fahrtenbuch, in das das Programm fortlaufend einträgt, was es getan hat.

Drei Zutaten machen ein brauchbares Protokoll aus: der **Anhängemodus** (`"a"`), damit nichts verloren geht, **eine Zeile pro Ereignis** und ein **Zeitstempel**.

### Der Zeitstempel

Datum und Uhrzeit liefert das Modul `datetime`:

```python
from datetime import datetime

jetzt = datetime.now()
print(jetzt)                                    # 2026-03-17 09:41:05.377514
print(jetzt.strftime("%Y-%m-%d %H:%M:%S"))      # 2026-03-17 09:41:05
print(jetzt.strftime("%d.%m.%Y"))               # 17.03.2026
```

`datetime.now()` liefert den aktuellen Zeitpunkt. **`strftime`** formt daraus einen Text nach deinem Muster: `%Y` steht für das Jahr, `%m` für den Monat, `%d` für den Tag, `%H`, `%M`, `%S` für Stunde, Minute und Sekunde. Die Schreibweise Jahr-Monat-Tag hat für Protokolle einen Vorteil: Alphabetisch sortiert ist automatisch zeitlich sortiert.

### Eine Protokollfunktion

Damit das Protokollieren im Programm nur **eine** Zeile kostet, kapselst du es in einer Funktion:

```python
from datetime import datetime


def protokolliere(text):
    """Hängt eine Zeile mit Zeitstempel an die Protokolldatei an."""
    zeit = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    with open("protokoll.log", "a", encoding="utf-8") as datei:
        datei.write(f"{zeit} | {text}\n")


protokolliere("Programm gestartet")
protokolliere("3 Datensätze eingelesen")
```

```text
2026-03-17 09:41:05 | Programm gestartet
2026-03-17 09:41:05 | 3 Datensätze eingelesen
```

Die Funktion öffnet die Datei bei jedem Aufruf neu und schließt sie sofort wieder. Das wirkt umständlich, hat aber einen Grund: Jede Zeile liegt sicher auf der Festplatte, auch wenn das Programm kurz danach abstürzt – und genau dann brauchst du das Protokoll am dringendsten.

Was gehört hinein? Start und Ende des Programms, **Ergebnisse und Mengen** („3 Datensätze eingelesen", „Bericht geschrieben"), Warnungen und alles Ungewöhnliche. **Nicht** hinein gehören Passwörter und unnötige personenbezogene Daten – Protokolle werden oft weitergegeben und lange aufbewahrt.

### Wenn die Datei fehlt

Zum Schluss der häufigste Fehler dieses Kapitels. Öffnest du im Modus `"r"` eine Datei, die es nicht gibt, bricht das Programm ab:

```text
Traceback (most recent call last):
  File "noten.py", line 1, in <module>
    with open("notn.csv", encoding="utf-8") as datei:
         ~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
FileNotFoundError: [Errno 2] No such file or directory: 'notn.csv'
```

Die letzte Zeile nennt Fehlerart und Dateinamen – lies sie genau. Meist ist es ein **Tippfehler** (wie hier), eine **doppelte Endung** (`noten.csv.txt`, weil Windows bekannte Endungen ausblendet) oder das **Arbeitsverzeichnis** aus Abschnitt 8.1. Übrigens: Auch `"w"` und `"a"` melden diesen Fehler, wenn der **Ordner** im Pfad fehlt – Dateien legt `open()` an, Ordner nicht.

Vorerst vermeidest du den Absturz, indem du vorher nachsiehst. **`os.path.exists(pfad)`** liefert `True`, wenn es die Datei gibt:

```python
import os

DATEINAME = "noten.csv"

if os.path.exists(DATEINAME):
    with open(DATEINAME, encoding="utf-8") as datei:
        print(datei.read())
else:
    print(f"Die Datei {DATEINAME} wurde nicht gefunden.")
    print(f"Gesucht in: {os.getcwd()}")
```

Der Dateiname steht hier als **Konstante** in Großbuchstaben am Programmanfang – so musst du ihn bei einer Änderung nur an einer Stelle anpassen. Wie du Fehler wie diesen **abfängst**, statt ihnen nur auszuweichen, lernst du in Kapitel 9 mit `try` und `except`.

{{ widget("k8", "protokoll_puzzle") }}

{{ widget("k8", "fehlersuche") }}

!!! live "Live-Coding"
    Bei geteiltem Bildschirm bauen wir ein **Gästebuch**:

    1. Einen Namen und einen Gruß einlesen und als Zeile `name;gruss` an `gaestebuch.csv` **anhängen**; danach alle Einträge nummeriert anzeigen.
    2. Den Modus versehentlich auf `"w"` stellen – was ist nach dem nächsten Lauf passiert? Anschließend `encoding` beim Lesen auf `"cp1252"` ändern und einen Gruß mit Umlauten ansehen.
    3. Die Datei umbenennen und die Fehlermeldung gemeinsam lesen. Mit `os.path.exists` absichern – weitere Testfälle sammeln wir im Chat.

---

## Kurzübungen

{{ task(file="tasks/k8_01.yaml") }}

{{ task(file="tasks/k8_02.yaml") }}

{{ task(file="tasks/k8_03.yaml") }}

---

## Praxis-Teil

{{ praxis("k8") }}

---

## Kapitel-Quiz

{{ widget("k8", "abschlussquiz") }}
