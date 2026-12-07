# Kapitel 1 – Programmiersprachen und Python

{{ fortschritt(1) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Erklären, warum es Programmiersprachen gibt, und sie nach **Zweck** und **Paradigma** einordnen (imperativ, objektorientiert, funktional, Skript)
- Den Unterschied zwischen **Compiler** und **Interpreter** erklären
- Beschreiben, wie aus Python-Quellcode ein laufendes Programm wird
- **Python** einordnen: Herkunft, Einsatzgebiete, Stärken und Grenzen
- Den Unterschied zwischen **statischer** und **dynamischer Typisierung** an einem Beispiel zeigen
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Bearbeite die **Kurzübungen** der Reihe nach – von Grundlagen bis Experte.
3. Im **Praxis-Teil** arbeitest du mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Welche Programmiersprachen kennst du bereits – auch nur dem Namen nach? Schreib sie in den Chat.
    Danach überlegen wir im Call: **Warum gibt es eigentlich so viele verschiedene Sprachen?**

---

## 1.1 Wozu so viele Programmiersprachen?

Ein Prozessor kann erstaunlich wenig: Zahlen aus dem Speicher holen, sie addieren oder vergleichen, das Ergebnis ablegen und zu einer anderen Stelle im Programm springen. Jeder dieser Befehle ist für ihn nur ein Muster aus Nullen und Einsen – der **Maschinencode**.

Menschen können so nicht arbeiten. Programmiersprachen sind deshalb eine **Brücke**: Wir schreiben auf, was wir meinen, und ein Übersetzungsprogramm macht daraus Befehle für die Maschine. Je weiter eine Sprache vom Prozessor entfernt ist, desto bequemer ist sie für uns.

### Von der Maschine zur Hochsprache

Dieselbe Aufgabe – „zähle zwei Zahlen zusammen und merke dir das Ergebnis" – auf drei Ebenen:

| Ebene | So sieht es aus | Für wen gemacht |
|---|---|---|
| **Maschinencode** | `10001011 01000101 11111100 00000011 …` | für den Prozessor |
| **Assembler** | `mov eax, [a]` · `add eax, [b]` · `mov [summe], eax` | für Menschen, aber sehr nah an der Maschine |
| **Hochsprache** (z. B. Python) | `summe = a + b` | für Menschen |

Die Hochsprache hat drei Vorteile: Sie ist **lesbar**, sie ist **kürzer**, und derselbe Quellcode lässt sich auf **verschiedenen Prozessoren** ausführen. Python, Java, JavaScript und C# sind alle Hochsprachen.

### Für jede Aufgabe das passende Werkzeug

Trotzdem gibt es nicht *die eine* Hochsprache. Ein Werkzeugkasten enthält auch nicht nur einen Hammer: Die Aufgaben sind zu verschieden.

| Zweck | Worauf es ankommt | Typische Sprachen |
|---|---|---|
| Datenanalyse, KI, Automatisierung | schnell etwas ausprobieren, viele Bibliotheken | **Python**, R |
| Geschäftsanwendungen, Web-Backends | Wartbarkeit, große Teams, Stabilität | C#, Java |
| Webseiten im Browser | läuft in jedem Browser | JavaScript, TypeScript |
| Betriebssysteme, Treiber, Embedded | Geschwindigkeit, Kontrolle über Hardware | C, C++, Rust |
| Systemadministration | Abläufe automatisieren | PowerShell, Bash, Python |
| Datenbankabfragen | Daten beschreiben und abfragen | SQL |

In der Praxis entscheidet selten die Sprache allein. Mindestens genauso wichtig sind: Auf welcher **Plattform** soll das Programm laufen? Welche Sprache beherrscht das **Team**? Gibt es fertige **Bibliotheken** für das Problem? Und wie **lange** muss die Software gepflegt werden?

Die Frage ist deshalb nie „Welche Sprache ist die beste?", sondern **„Welche Sprache passt zu dieser Aufgabe?"**

??? info "Exkurs: Welche Sprache ist die beliebteste?"
    Dazu gibt es regelmäßig Ranglisten – und sie widersprechen sich. Der **TIOBE-Index** zählt Suchanfragen, die **Stack-Overflow-Umfrage** fragt Entwicklerinnen und Entwickler direkt, **GitHub** wertet aus, in welchen Sprachen öffentlicher Code geschrieben wird.

    Je nach Messmethode liegt eine andere Sprache vorn. Seit vielen Jahren tauchen aber dieselben Namen im oberen Bereich auf: Python, JavaScript, Java, C, C++ und C#. Für dich heißt das: Mit Python lernst du eine Sprache, die verbreitet ist und bleibt – und wer eine Sprache gründlich kann, lernt die zweite deutlich schneller. Genau das passiert im nächsten Modul mit C#.

---

## 1.2 Programmierparadigmen

Drei Leute sollen dasselbe Problem lösen und kommen mit drei völlig verschieden aufgebauten Programmen zurück – alle richtig. Der Unterschied liegt nicht in der Sprache, sondern in der **Denkweise**. Eine solche Denkweise heißt **Paradigma**: die Art, wie man ein Problem in ein Programm zerlegt.

| Paradigma | Grundidee | Beispiel-Sprachen |
|---|---|---|
| **Imperativ / prozedural** | Das Programm ist eine Folge von Anweisungen: „Tu erst dies, dann das." Variablen werden Schritt für Schritt verändert. | C, Pascal |
| **Objektorientiert (OOP)** | Daten und das dazugehörige Verhalten werden zu **Objekten** gebündelt. Baupläne dafür heißen **Klassen**. | Java, C# |
| **Funktional** | Das Programm besteht aus **Funktionen**, die Eingaben auf Ausgaben abbilden – möglichst ohne Daten zu verändern. | Haskell, F# |
| **Skriptsprachen** | Kein eigenes Paradigma, sondern ein Einsatzzweck: kurze Programme, die schnell geschrieben und direkt ausgeführt werden. | Python, PowerShell, Bash, JavaScript |

Ein Bild aus der Küche hilft: **Imperativ** ist ein Rezept – Schritt 1, Schritt 2, Schritt 3. **Objektorientiert** ist eine Restaurantküche, in der jede Station (Grill, Salat, Dessert) ihre Zutaten hat und weiß, was sie damit tut. **Funktional** ist eine Formel: Aus denselben Zutaten entsteht immer dasselbe Ergebnis, und die Zutaten selbst bleiben unverändert.

Die vierte Zeile der Tabelle fällt aus der Reihe. „Skriptsprache" sagt nichts über die Denkweise, sondern über den **Gebrauch**: Ein Skript ist ein kurzes Programm, das eine Aufgabe automatisiert – Dateien umbenennen, einen Bericht erzeugen, Benutzerkonten anlegen. Man schreibt es in eine Textdatei und führt es sofort aus, ohne Zwischenschritt. Ein Skript kann dabei imperativ, objektorientiert oder funktional aufgebaut sein.

### Dieselbe Aufgabe, drei Denkweisen

Die Aufgabe lautet: „Berechne die Summe der Zahlen 1 bis 5." Alle drei Fassungen sind Python – du musst den Code noch nicht verstehen, achte nur auf den **Aufbau**.

=== "Imperativ"

    ```python
    summe = 0
    for i in range(1, 6):
        summe = summe + i       # Zustand Schritt für Schritt verändern
    print(summe)                # 15
    ```

=== "Objektorientiert"

    ```python
    # Ein Objekt kennt seine Daten und kann selbst etwas damit tun.
    # Die Klasse Zahlenreihe müsste man dafür erst schreiben.
    reihe = Zahlenreihe(1, 5)
    print(reihe.berechne_summe())    # 15
    ```

=== "Funktional"

    ```python
    # Beschreiben, WAS berechnet wird – nicht WIE Schritt für Schritt.
    print(sum(range(1, 6)))    # 15
    ```

Im imperativen Programm siehst du jeden einzelnen Schritt. Im objektorientierten fragst du ein Objekt nach dem Ergebnis. Im funktionalen beschreibst du nur noch das Ziel.

### Mehrere Paradigmen in einer Sprache

Die meisten modernen Sprachen legen sich nicht fest. **Python ist eine Multiparadigmen-Sprache**: Du kannst imperativ, objektorientiert und funktional programmieren – wie die drei Beispiele zeigen – und Python ist zugleich eine der beliebtesten Skriptsprachen. Dasselbe gilt für JavaScript und C#.

In diesem Modul arbeiten wir fast ausschließlich **imperativ** – das ist die Grundlage für alles Weitere. Objektorientierung folgt in einem späteren Modul.

{{ widget("k1", "paradigmen") }}

---

## 1.3 Compiler und Interpreter

Quellcode ist nur Text. Damit daraus ein laufendes Programm wird, muss ihn jemand in Befehle für die Maschine übersetzen. Dafür gibt es zwei Grundansätze – vergleichbar mit einem Buch und einem Gespräch:

- Ein **Compiler** arbeitet wie eine Buchübersetzerin: Sie übersetzt das **ganze Werk vorab**. Danach kann es jeder lesen, ohne dass sie dabei sein muss.
- Ein **Interpreter** arbeitet wie ein Simultandolmetscher: Er übersetzt **Satz für Satz**, während gesprochen wird – und muss bei jedem Gespräch wieder dabei sein.

| | Compiler | Interpreter |
|---|---|---|
| Arbeitsweise | Übersetzt das **gesamte Programm vorab** in eine ausführbare Datei | Liest das Programm und führt es **Anweisung für Anweisung** aus |
| Zum Ausführen braucht man … | nur die erzeugte Datei | den Quellcode **und** den Interpreter |
| Fehler | Viele Fehler fallen **vor dem Start** auf | Viele Fehler fallen erst auf, **wenn die Zeile erreicht wird** |
| Geschwindigkeit | Ausführung meist schneller | Ausführung meist langsamer |
| Komfort | Zusätzlicher Übersetzungsschritt (Build) | Sofort ausprobieren, kein Build |
| Typische Vertreter | C, C++, Rust | **Python**, Bash, PowerShell, klassisches JavaScript |

Der wichtigste Unterschied für den Alltag steckt in der Zeile „Fehler". Ein Compiler liest und prüft das ganze Programm, bevor irgendetwas läuft: Ein falsch geschriebener Befehl in Zeile 500 fällt sofort auf – auch wenn diese Zeile nur einmal im Jahr ausgeführt würde. Ein Interpreter bemerkt denselben Fehler erst in dem Moment, in dem er bei Zeile 500 ankommt.

### Der Weg eines Python-Programms

Python ist eine **Interpreter-Sprache**. Das Programm, das deinen Code ausführt, heißt selbst `python` – du installierst es in Kapitel 2.

```mermaid
flowchart LR
    A([Quellcode<br>hallo.py]) -->|"Start: python hallo.py"| B[Python-Interpreter<br>liest die Datei]
    B --> C[führt Anweisung<br>für Anweisung aus]
    C --> D([Ausgabe erscheint])
```

1. Du schreibst **Quellcode** in eine Textdatei mit der Endung `.py`.
2. Du startest sie mit dem **Python-Interpreter**. Einen Build gibt es nicht.
3. Der Interpreter prüft zuerst, ob die Datei **formal** richtig geschrieben ist – ob also zum Beispiel jede Klammer wieder geschlossen wird. Ist das nicht der Fall, startet das Programm gar nicht.
4. Dann arbeitet er die Anweisungen **von oben nach unten** ab. Alles andere – etwa ein falsch geschriebener Befehl oder eine unmögliche Rechnung – fällt erst auf, wenn die betroffene Zeile an der Reihe ist.

Was das praktisch bedeutet, zeigt dieses Programm. In Zeile 3 steht eine Rechnung, die nicht geht:

```python
print("Zeile 1 läuft")
print("Zeile 2 läuft")
print(10 / 0)
print("Zeile 4 läuft")
```

```text
Zeile 1 läuft
Zeile 2 läuft
Traceback (most recent call last):
  File "beispiel.py", line 3, in <module>
    print(10 / 0)
          ~~~^~~
ZeroDivisionError: division by zero
```

Die ersten beiden Zeilen wurden **bereits ausgeführt**, bevor Python den Fehler bemerkt hat. Erst bei Zeile 3 bricht das Programm ab – Zeile 4 läuft nicht mehr. Die Fehlermeldung nennt die Datei, die Zeilennummer und die Ursache: Division durch null. Ein Compiler hätte das Programm als Ganzes übersetzt, bevor die erste Ausgabe erscheint.

### Was heißt das für dich?

Der fehlende Build ist der Grund, warum Python als einsteigerfreundlich gilt: schreiben, starten, Ergebnis sehen – in Sekunden. Der Preis dafür: Dass ein Programm **startet**, heißt noch lange nicht, dass es **fehlerfrei** ist. Ein Fehler kann in einem Programmteil schlummern, der beim Ausprobieren zufällig nie erreicht wurde. Deshalb gehört in diesem Modul zu jedem Programm das **Testen** – mit Testfällen, die jeden Weg durch das Programm mindestens einmal gehen.

??? info "Exkurs: Ganz so einfach ist es nicht – Bytecode und virtuelle Maschine"
    Streng genommen arbeitet Python in **zwei Stufen**. Der Interpreter übersetzt den Quelltext zuerst in einen kompakten Zwischencode, den **Bytecode**. Diesen führt dann die **virtuelle Maschine** von Python (kurz PVM) Befehl für Befehl aus. Aus `summe = a + b` wird ungefähr:

    ```text
    LOAD_NAME    a        Wert von a laden
    LOAD_NAME    b        Wert von b laden
    BINARY_OP    +        beide addieren
    STORE_NAME   summe    Ergebnis unter dem Namen summe ablegen
    ```

    Diese Übersetzung passiert automatisch und unsichtbar bei jedem Start. Für Dateien, die ein Programm von anderen einbindet, hebt Python den Bytecode im Ordner `__pycache__` auf (Endung `.pyc`), damit der nächste Start schneller geht – wundere dich also nicht, wenn dieser Ordner später in deinen Projekten auftaucht.

    Der Bytecode erklärt auch Schritt 3 von oben: Um ihn zu erzeugen, muss Python die **ganze Datei** einmal lesen. Formale Fehler fallen deshalb auf, bevor die erste Zeile läuft.

    Sprachen wie Java und C# nutzen dieselbe Idee, erzeugen den Zwischencode aber in einem eigenen Build-Schritt und prüfen dabei deutlich mehr. „Compiler oder Interpreter?" ist also eher eine Skala als ein Entweder-oder. Python steht darauf klar auf der Interpreter-Seite.

{{ widget("k1", "compiler_quiz") }}

---

## 1.4 Python im Überblick

Python wurde vom Niederländer **Guido van Rossum** entwickelt und erschien **1991**. Sein Ziel: eine Sprache, deren Code sich fast wie englischer Text liest und die man schnell lernt. Seit 2008 gibt es **Python 3**, mit dem wir arbeiten; die Vorgängerversion Python 2 wird nicht mehr gepflegt. Etwa einmal im Jahr erscheint eine neue Version (3.12, 3.13, 3.14 …) – alter Python-3-Code läuft dabei in aller Regel weiter. Entwickelt wird Python von einer weltweiten Gemeinschaft unter dem Dach der gemeinnützigen *Python Software Foundation*; die Sprache ist kostenlos und Open Source.

| Eigenschaft | Bedeutung |
|---|---|
| **Interpretiert** | Kein Build – der Interpreter führt den Quellcode direkt aus (siehe 1.3) |
| **Dynamisch typisiert** | Datentypen werden nicht hingeschrieben, sondern erst zur Laufzeit geprüft (mehr in 1.5) |
| **Multiparadigmatisch** | Imperativ, objektorientiert und funktional – und ideal für Skripte |
| **Gut lesbar** | Wenige Sonderzeichen; zusammengehörige Zeilen werden durch **Einrückung** gekennzeichnet |
| **Plattformunabhängig** | Derselbe Code läuft unter Windows, Linux und macOS |
| **„Batteries included"** | Eine große **Standardbibliothek** wird mitgeliefert – z. B. für Dateien, Datum, Mathematik und CSV |
| **Automatische Speicherverwaltung** | Python räumt nicht mehr benötigte Daten selbst auf |

### Lesbarkeit als Programm

Das auffälligste Merkmal siehst du, wenn dasselbe Programm in zwei Sprachen nebeneinandersteht. Es fragt nach dem Alter und gibt aus, ob die Person volljährig ist – links in Python, rechts in C#, das du im nächsten Modul kennenlernst:

=== "Python"

    ```python
    alter = int(input("Wie alt bist du? "))

    if alter >= 18:
        print("Du bist volljährig.")
    else:
        print("Du bist minderjährig.")
    ```

=== "C#"

    ```csharp
    Console.Write("Wie alt bist du? ");
    int alter = int.Parse(Console.ReadLine());

    if (alter >= 18)
    {
        Console.WriteLine("Du bist volljährig.");
    }
    else
    {
        Console.WriteLine("Du bist minderjährig.");
    }
    ```

Beide Programme tun dasselbe und sind gleich aufgebaut: fragen, Eingabe in eine Zahl umwandeln, vergleichen, ausgeben. Die Unterschiede liegen in der **Schreibweise**: C# nennt den Datentyp (`int alter`), beendet jede Anweisung mit einem Semikolon und fasst zusammengehörige Zeilen mit geschweiften Klammern ein. Python verzichtet auf all das. Eine Anweisung endet am Zeilenende, und was zum `if` gehört, erkennt Python daran, dass es **eingerückt** ist. Die Einrückung ist in Python also keine Geschmacksfrage, sondern Teil der Sprache – das wird dich ab Kapitel 4 täglich begleiten.

### Wo Python eingesetzt wird

| Bereich | Typische Bibliotheken | Beispiel |
|---|---|---|
| Datenanalyse und Statistik | pandas, NumPy, Matplotlib | Umsatzdaten aus Excel-Dateien auswerten und als Diagramm darstellen |
| Künstliche Intelligenz | PyTorch, TensorFlow, scikit-learn | Ein Modell trainieren, das Bilder erkennt |
| Automatisierung und Administration | Standardbibliothek | Skript, das jede Nacht Logdateien auswertet und alte löscht |
| Web-Backends | Django, Flask, FastAPI | Der Server hinter einer Webseite oder App |
| Testen und Werkzeuge | pytest | Automatische Tests, Hilfsprogramme für die Kommandozeile |
| Lehre und Wissenschaft | Jupyter | Erste Programmiersprache an vielen Schulen und Hochschulen |

Für Fachinformatikerinnen und Fachinformatiker ist Python vor allem ein **Alltagswerkzeug**: Daten umformen, Abläufe automatisieren, Systeme abfragen, schnell etwas ausprobieren. Genau solche Programme schreibst du in diesem Modul – zuerst auf der Konsole, am Ende mit Dateien.

### Wo Python an Grenzen stößt

Keine Sprache passt für alles. Python ist nicht die erste Wahl, wenn …

- es auf **maximale Geschwindigkeit** ankommt – ein interpretiertes Programm rechnet deutlich langsamer als ein kompiliertes. (Bibliotheken wie NumPy umgehen das, weil ihr Kern in C geschrieben ist.)
- das Programm direkt auf **Hardware** oder in sehr kleinen Geräten laufen soll – das ist die Domäne von C, C++ und Rust.
- eine Oberfläche **im Browser** oder eine **Smartphone-App** entstehen soll – dort herrschen JavaScript, Kotlin und Swift.
- ein **sehr großes Programm** über viele Jahre von vielen Leuten gepflegt wird – dann helfen die strengen Prüfungen eines Compilers, wie sie Java und C# mitbringen (siehe 1.5).

??? info "Exkurs: Woher kommt der Name Python?"
    Nicht von der Schlange: Guido van Rossum war Fan der britischen Komikergruppe **Monty Python** und suchte einen kurzen, einprägsamen Namen. Das Schlangen-Logo kam erst später dazu. In Python-Anleitungen findest du bis heute Anspielungen auf die Sketche – Beispielvariablen heißen dort gern `spam` und `eggs`.

    Die Grundhaltung der Sprache ist im „Zen of Python" festgehalten, einer Sammlung von 19 Leitsätzen. Zwei davon passen gut an den Anfang jeder Programmierlaufbahn: *„Readability counts"* – Lesbarkeit zählt – und *„Simple is better than complex"* – einfach ist besser als kompliziert.

Im folgenden Baustein gehst du ein kleines Python-Programm Zeile für Zeile durch:

{{ widget("k1", "erstes_programm") }}

---

## 1.5 Statisch oder dynamisch typisiert?

Im Vergleich aus Abschnitt 1.4 stand in C# `int alter`, in Python nur `alter`. Dahinter steckt – neben Compiler und Interpreter – der zweite große Unterschied zwischen Programmiersprachen.

Ein **Datentyp** legt fest, welche Art von Wert vorliegt: eine ganze Zahl, ein Text, ein Wahrheitswert. Davon hängt ab, was man mit dem Wert tun darf – mit Zahlen kann man rechnen, mit Text nicht. Die Frage ist, **wann** der Typ feststeht und geprüft wird.

- **Statisch typisiert** (z. B. C#, Java): Der Typ gehört zur **Variable**. Du legst ihn beim Anlegen fest, und er ändert sich nie. Der Compiler prüft **vor dem Start**, ob alles zusammenpasst.
- **Dynamisch typisiert** (z. B. Python, JavaScript): Der Typ gehört zum **Wert**. Dieselbe Variable kann erst eine Zahl und später einen Text enthalten. Geprüft wird erst **während der Ausführung**, wenn die Zeile an der Reihe ist.

=== "Python – dynamisch"

    ```python
    anzahl = 3
    anzahl = "drei"      # erlaubt – die Variable enthält jetzt Text
    ```

=== "C# – statisch"

    ```csharp
    int anzahl = 3;
    anzahl = "drei";     // Compilerfehler: Text passt nicht in eine int-Variable
    ```

In C# startet das Programm gar nicht erst: Der Fehler steht mit Zeilennummer in der Fehlerliste. In Python sind beide Zeilen gültig. Ein Problem entsteht erst später, falls mit `anzahl` gerechnet werden soll – und nur, wenn diese Stelle im Programm tatsächlich ausgeführt wird:

```python
anzahl = "drei"
print(anzahl + 1)
```

```text
TypeError: can only concatenate str (not "int") to str
```

Python sagt hier sinngemäß: „An einen Text (`str`) kann ich nur Text anhängen, keine ganze Zahl (`int`)." Die Sprache ist also keineswegs gleichgültig gegenüber Typen – sie prüft sie nur **spät**.

| | Statisch (C#, Java) | Dynamisch (Python) |
|---|---|---|
| Der Typ gehört … | zur Variable | zum Wert |
| Der Typ steht fest … | beim Schreiben des Codes | erst zur Laufzeit |
| Typfehler fallen auf … | beim Build – immer, überall | erst, wenn die Zeile läuft |
| Schreibaufwand | etwas mehr | weniger |
| Besonders stark bei … | großen, langlebigen Programmen | kurzen Skripten, schnellem Ausprobieren |

Kein Ansatz ist „besser". Dynamische Typisierung macht Python kurz und flexibel; statische Typisierung findet Fehler früher. Für dich folgt daraus eine Arbeitsregel, die das ganze Modul begleitet: Weil dir kein Compiler die Typen prüft, musst **du** wissen, was in deinen Variablen steckt – und es mit Tests überprüfen. Sprechende Namen wie `anzahl` oder `kundenname` helfen dabei mehr, als man anfangs glaubt.

**Merke:** In Python hat nicht die Variable einen Typ, sondern der **Wert**, der gerade darin liegt. Was das für die tägliche Arbeit bedeutet, siehst du ab Kapitel 3 – spätestens, wenn du eine Tastatureingabe in eine Zahl umwandeln musst.

{{ widget("k1", "typisierung") }}

---

## 1.6 Ausblick: Was diese Woche auf dich zukommt

Du kennst jetzt die Landkarte: Python ist eine **interpretierte**, **dynamisch typisierte** Hochsprache, die mehrere Paradigmen unterstützt und besonders oft für Skripte, Automatisierung und Daten eingesetzt wird. Ab dem nächsten Kapitel schreibst du selbst.

| Tag | Kapitel | Was du danach kannst |
|---|---|---|
| Montag | 1 · Programmiersprachen und Python<br>2 · Vom Algorithmus zum ersten Programm | Sprachen einordnen; Abläufe in Pseudocode planen; ein erstes Programm schreiben und starten |
| Dienstag | 3 · Eingabe, Ausgabe und Variablen<br>4 · Verzweigungen | Werte einlesen, speichern, umwandeln und ausgeben; Programme Entscheidungen treffen lassen |
| Mittwoch | 5 · Schleifen<br>6 · Funktionen | Abläufe wiederholen; Programme in wiederverwendbare Bausteine zerlegen |
| Donnerstag | 7 · Listen und Dictionaries<br>8 · Dateien lesen und schreiben | Viele Werte verwalten; Ergebnisse dauerhaft in Text- und CSV-Dateien speichern |
| Freitag | 9 · Fehler finden und beheben | Fehlermeldungen lesen, Ursachen benennen und Programme robust machen |

Drei Dinge ziehen sich durch die ganze Woche: Du **planst**, bevor du tippst (Pseudocode). Du schreibst Code, den andere **lesen** können (sprechende Namen, saubere Einrückung, Kommentare). Und du **testest** jedes Programm mit Beispielwerten, statt dich darauf zu verlassen, dass es einmal gelaufen ist.

!!! live "Live-Coding"
    Ich teile meinen Bildschirm und zeige ein Python-Programm in Aktion – ihr schaut heute nur zu:

    1. Das Altersprogramm aus Abschnitt 1.4 starten – es läuft sofort, ohne Build.
    2. In die **letzte** Ausgabezeile einen Tippfehler einbauen (`prnt` statt `print`) und mit der Eingabe `30` starten: Das Programm läuft fehlerfrei durch. Schreibt in den Chat, **warum**.
    3. Noch einmal starten, diesmal mit der Eingabe `12` – jetzt erscheint die Fehlermeldung. Wir lesen sie gemeinsam.
    4. Zum Schluss eine schließende Klammer löschen: Jetzt startet das Programm gar nicht mehr. Was ist anders als beim Tippfehler?

---

## Kurzübungen

{{ task(file="tasks/k1_01.yaml") }}

{{ task(file="tasks/k1_02.yaml") }}

{{ task(file="tasks/k1_03.yaml") }}

---

## Praxis-Teil

{{ praxis("k1") }}

---

## Kapitel-Quiz

{{ widget("k1", "abschlussquiz") }}
