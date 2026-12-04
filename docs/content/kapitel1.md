# Kapitel 1 – Programmiersprachen und C\#

{{ fortschritt(1) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Erklären, warum es Programmiersprachen gibt, und sie nach **Zweck** und **Paradigma** einordnen (imperativ, objektorientiert, funktional, Skript)
- Den Unterschied zwischen **Compiler** und **Interpreter** erklären
- Beschreiben, wie aus C#-Quellcode ein laufendes Programm wird (**.NET**, IL, CLR)
- **C#** im Vergleich zu **Python** verorten und typische Einsatzszenarien nennen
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
| **Hochsprache** (z. B. C#) | `int summe = a + b;` | für Menschen |

Die Hochsprache hat drei Vorteile: Sie ist **lesbar**, sie ist **kürzer**, und derselbe Quellcode lässt sich für **verschiedene Prozessoren** übersetzen. C#, Python, Java und JavaScript sind alle Hochsprachen.

### Für jede Aufgabe das passende Werkzeug

Trotzdem gibt es nicht *die eine* Hochsprache. Ein Werkzeugkasten enthält auch nicht nur einen Hammer: Die Aufgaben sind zu verschieden.

| Zweck | Worauf es ankommt | Typische Sprachen |
|---|---|---|
| Geschäftsanwendungen, Web-Backends | Wartbarkeit, große Teams, Stabilität | **C#**, Java |
| Datenanalyse, KI, Automatisierung | schnell etwas ausprobieren, viele Bibliotheken | Python, R |
| Webseiten im Browser | läuft in jedem Browser | JavaScript, TypeScript |
| Betriebssysteme, Treiber, Embedded | Geschwindigkeit, Kontrolle über Hardware | C, C++, Rust |
| Systemadministration | Abläufe automatisieren | PowerShell, Bash |
| Datenbankabfragen | Daten beschreiben und abfragen | SQL |

In der Praxis entscheidet selten die Sprache allein. Mindestens genauso wichtig sind: Auf welcher **Plattform** soll das Programm laufen? Welche Sprache beherrscht das **Team**? Gibt es fertige **Bibliotheken** für das Problem? Und wie **lange** muss die Software gepflegt werden?

Die Frage ist deshalb nie „Welche Sprache ist die beste?", sondern **„Welche Sprache passt zu dieser Aufgabe?"**

??? info "Exkurs: Welche Sprache ist die beliebteste?"
    Dazu gibt es regelmäßig Ranglisten – und sie widersprechen sich. Der **TIOBE-Index** zählt Suchanfragen, die **Stack-Overflow-Umfrage** fragt Entwicklerinnen und Entwickler direkt, **GitHub** wertet aus, in welchen Sprachen öffentlicher Code geschrieben wird.

    Je nach Messmethode liegt eine andere Sprache vorn. Seit vielen Jahren tauchen aber dieselben Namen im oberen Bereich auf: Python, JavaScript, Java, C, C++ und C#. Für dich heißt das: Mit C# lernst du eine Sprache, die verbreitet ist und bleibt – und wer eine Sprache gründlich kann, lernt die zweite deutlich schneller.

---

## 1.2 Programmierparadigmen

Drei Leute sollen dasselbe Problem lösen und kommen mit drei völlig verschieden aufgebauten Programmen zurück – alle richtig. Der Unterschied liegt nicht in der Sprache, sondern in der **Denkweise**. Eine solche Denkweise heißt **Paradigma**: die Art, wie man ein Problem in ein Programm zerlegt.

| Paradigma | Grundidee | Beispiel-Sprachen |
|---|---|---|
| **Imperativ / prozedural** | Das Programm ist eine Folge von Anweisungen: „Tu erst dies, dann das." Variablen werden Schritt für Schritt verändert. | C, Pascal |
| **Objektorientiert (OOP)** | Daten und das dazugehörige Verhalten werden zu **Objekten** gebündelt. Baupläne dafür heißen **Klassen**. | C#, Java |
| **Funktional** | Das Programm besteht aus **Funktionen**, die Eingaben auf Ausgaben abbilden – möglichst ohne Daten zu verändern. | Haskell, F# |
| **Skriptsprachen** | Kein eigenes Paradigma, sondern ein Einsatzzweck: kurze Programme, die schnell geschrieben und direkt ausgeführt werden. | Python, PowerShell, Bash, JavaScript |

Ein Bild aus der Küche hilft: **Imperativ** ist ein Rezept – Schritt 1, Schritt 2, Schritt 3. **Objektorientiert** ist eine Restaurantküche, in der jede Station (Grill, Salat, Dessert) ihre Zutaten hat und weiß, was sie damit tut. **Funktional** ist eine Formel: Aus denselben Zutaten entsteht immer dasselbe Ergebnis, und die Zutaten selbst bleiben unverändert.

### Dieselbe Aufgabe, drei Denkweisen

Die Aufgabe lautet: „Berechne die Summe der Zahlen 1 bis 5." Alle drei Fassungen sind C# – du musst den Code noch nicht verstehen, achte nur auf den **Aufbau**.

=== "Imperativ"

    ```csharp
    int summe = 0;
    for (int i = 1; i <= 5; i++)
    {
        summe = summe + i;       // Zustand Schritt für Schritt verändern
    }
    Console.WriteLine(summe);    // 15
    ```

=== "Objektorientiert"

    ```csharp
    // Ein Objekt kennt seine Daten und kann selbst etwas damit tun.
    // Die Klasse Zahlenreihe müsste man dafür erst schreiben.
    Zahlenreihe reihe = new Zahlenreihe(1, 5);
    Console.WriteLine(reihe.BerechneSumme());    // 15
    ```

=== "Funktional"

    ```csharp
    // Beschreiben, WAS berechnet wird – nicht WIE Schritt für Schritt.
    Console.WriteLine(Enumerable.Range(1, 5).Sum());    // 15
    ```

Im imperativen Programm siehst du jeden einzelnen Schritt. Im objektorientierten fragst du ein Objekt nach dem Ergebnis. Im funktionalen beschreibst du nur noch das Ziel.

### Mehrere Paradigmen in einer Sprache

Die meisten modernen Sprachen legen sich nicht fest. **C# ist eine Multiparadigmen-Sprache**: Sie wurde objektorientiert entworfen, erlaubt aber genauso imperative und funktionale Programmierung – wie die drei Beispiele zeigen. Dasselbe gilt für Python und JavaScript.

In dieser Woche arbeiten wir fast ausschließlich **imperativ** – das ist die Grundlage für alles Weitere. Objektorientierung folgt in einem späteren Modul.

{{ widget("k1", "paradigmen") }}

---

## 1.3 Compiler und Interpreter

Quellcode ist nur Text. Damit daraus ein laufendes Programm wird, muss ihn jemand in Maschinencode übersetzen. Dafür gibt es zwei Grundansätze – vergleichbar mit einem Buch und einem Gespräch:

- Ein **Compiler** arbeitet wie eine Buchübersetzerin: Sie übersetzt das **ganze Werk vorab**. Danach kann es jeder lesen, ohne dass sie dabei sein muss.
- Ein **Interpreter** arbeitet wie ein Simultandolmetscher: Er übersetzt **Satz für Satz**, während gesprochen wird – und muss bei jedem Gespräch wieder dabei sein.

| | Compiler | Interpreter |
|---|---|---|
| Arbeitsweise | Übersetzt das **gesamte Programm vorab** | Liest und führt das Programm **Anweisung für Anweisung** aus |
| Fehler | Viele Fehler fallen **vor dem Start** auf | Fehler fallen oft erst auf, **wenn die Zeile erreicht wird** |
| Geschwindigkeit | Ausführung meist schneller | Ausführung meist langsamer |
| Komfort | Zusätzlicher Übersetzungsschritt (Build) | Sofort ausprobieren, kein Build |
| Typische Vertreter | C, C++, Rust | Bash, PowerShell, klassisches JavaScript |

Der wichtigste Unterschied für den Alltag steckt in der Zeile „Fehler": Ein Compiler liest das ganze Programm, bevor irgendetwas läuft. Ein Tippfehler in Zeile 500 fällt deshalb sofort auf – auch wenn diese Zeile nur einmal im Jahr ausgeführt würde.

### Der Weg eines C#-Programms

**C#** nutzt eine Mischform mit Zwischencode:

```mermaid
flowchart LR
    A([Quellcode<br>Program.cs]) -->|C#-Compiler<br>beim Build| B([Zwischencode IL<br>.dll / .exe])
    B -->|CLR mit JIT-Compiler<br>beim Start| C([Maschinencode])
    C --> D([Programm läuft])
```

1. Du schreibst **Quellcode** in einer `.cs`-Datei.
2. Beim **Build** übersetzt der **C#-Compiler** den Code in **IL** (*Intermediate Language*). Dabei prüft er Syntax und Typen – Fehler erscheinen sofort in Visual Studio.
3. Beim Start übersetzt die **CLR** (*Common Language Runtime*, die Laufzeitumgebung von .NET) den IL-Code mit dem **JIT-Compiler** (*Just in Time*) in Maschinencode für genau diesen Rechner.

Warum dieser Umweg? Der Zwischencode ist an **keinen bestimmten Prozessor** gebunden: Dieselbe `.dll` läuft unter Windows, Linux und macOS, weil erst die CLR vor Ort den passenden Maschinencode erzeugt. Trotzdem hat der Compiler vorher schon alle Fehler gefunden, die sich am Text erkennen lassen. C# verbindet so die Strenge des Compilers mit der Flexibilität eines Zwischencodes.

### Was ist .NET?

C# ist die **Sprache**, .NET ist die **Plattform**, auf der C#-Programme laufen. Zu .NET gehören drei Dinge:

- die **Laufzeitumgebung** (CLR), die Programme ausführt und den Speicher verwaltet,
- eine große **Klassenbibliothek** mit fertigen Bausteinen (z. B. `Console` für Ein- und Ausgabe, `Math` für Mathematik),
- **Werkzeuge** wie der Compiler.

.NET ist kostenlos, Open Source und läuft auf Windows, Linux und macOS. Jedes Jahr im November erscheint eine neue Version; die geraden Versionen (.NET 8, .NET 10) werden besonders lange gepflegt und heißen **LTS** (*Long Term Support*).

??? info "Exkurs: Wie sieht der Zwischencode aus?"
    Aus der C#-Zeile `int summe = a + b;` macht der Compiler ungefähr diese IL-Befehle:

    ```text
    ldloc.0     // Wert der ersten Variable (a) laden
    ldloc.1     // Wert der zweiten Variable (b) laden
    add         // beide addieren
    stloc.2     // Ergebnis in der dritten Variable (summe) speichern
    ```

    Das ist schon viel näher an der Maschine als C#, aber noch unabhängig vom Prozessor. Erst der JIT-Compiler macht daraus beim Start echte Maschinenbefehle – und zwar nur für die Programmteile, die tatsächlich gebraucht werden. Mit Werkzeugen wie *ILSpy* kannst du dir den IL-Code jeder .NET-Datei ansehen.

{{ widget("k1", "compiler_quiz") }}

---

## 1.4 C# im Überblick

C# (gesprochen *„C Sharp"*) wurde von Microsoft entwickelt und erschien 2002 zusammen mit der ersten Version von .NET. Seitdem wird die Sprache laufend weiterentwickelt – etwa einmal im Jahr kommt eine neue Version mit zusätzlichen Möglichkeiten. Alter Code läuft dabei in aller Regel weiter.

| Eigenschaft | Bedeutung |
|---|---|
| **Kompiliert** | Quellcode → IL → Maschinencode (siehe 1.3) |
| **Statisch typisiert** | Jede Variable hat einen festen Datentyp, der schon beim Build geprüft wird (mehr in 1.6) |
| **Objektorientiert** – und mehr | Unterstützt auch imperative und funktionale Programmierung |
| **Typsicher** | Der Compiler verhindert z. B., dass du Text in eine Zahl-Variable schreibst |
| **Automatische Speicherverwaltung** | Der *Garbage Collector* räumt nicht mehr benötigten Speicher auf |

### Automatische Speicherverwaltung

In Sprachen wie C muss man Speicher selbst anfordern und wieder freigeben. Vergisst man das Freigeben, wird das Programm immer größer, bis nichts mehr geht; gibt man zu früh frei, stürzt es ab. In C# übernimmt das der **Garbage Collector** (wörtlich „Müllabfuhr"): Er erkennt selbstständig, welche Daten niemand mehr braucht, und gibt deren Speicher frei. Eine ganze Klasse von Fehlern entfällt damit.

### Wo C# eingesetzt wird

| Bereich | Technik | Beispiel |
|---|---|---|
| Windows-Anwendungen | WPF, WinForms, .NET MAUI | Fachanwendung in einem Unternehmen, z. B. Auftragsverwaltung |
| Web-Anwendungen und Schnittstellen | ASP.NET Core, Blazor | Kundenportal, Web-API für eine App |
| Spiele | Unity | Die Spiele-Engine Unity verwendet C# für die Spiellogik |
| Cloud und Hintergrunddienste | Azure Functions, Worker Services | Dienst, der nachts Rechnungen erzeugt |
| Mobile Apps | .NET MAUI | Eine App für Android, iOS und Windows aus einer Codebasis |
| Konsolenprogramme | .NET | Werkzeuge für die Kommandozeile – **damit starten wir** |

Für Fachinformatikerinnen und Fachinformatiker ist C# vor allem in Unternehmen wichtig, die mit Microsoft-Technik arbeiten: Windows, Azure, SQL Server. Dort sind Fachanwendungen und Web-Backends in C# Alltag.

??? info "Exkurs: Woher kommt der Name C#?"
    Das Zeichen `#` steht für das Kreuz aus der Musik: Ein *cis* (englisch *C sharp*) ist ein C, das um einen Halbton erhöht wurde – C# als „erhöhtes C". Gleichzeitig sieht `#` aus wie vier übereinandergelegte Pluszeichen, eine Anspielung auf C++.

    Chefentwickler war Anders Hejlsberg, der vorher Turbo Pascal und Delphi entworfen hatte. Anfangs lief .NET nur unter Windows. Seit 2016 gibt es mit *.NET Core* eine quelloffene Fassung für Windows, Linux und macOS; seit 2020 heißt sie einfach **.NET** und ist der Standard.

Im folgenden Baustein gehst du ein kleines C#-Programm Zeile für Zeile durch:

{{ widget("k1", "erstes_programm") }}

---

## 1.5 C# und Python im Vergleich

Python ist die Sprache, mit der viele heute anfangen – und in Datenanalyse und KI der Standard. Ein direkter Vergleich zeigt gut, was C# ausmacht. Dasselbe Programm in beiden Sprachen: Es fragt nach dem Alter und gibt aus, ob die Person volljährig ist.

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

=== "Python"

    ```python
    alter = int(input("Wie alt bist du? "))

    if alter >= 18:
        print("Du bist volljährig.")
    else:
        print("Du bist minderjährig.")
    ```

Beide Programme tun dasselbe und sind gleich aufgebaut: fragen, Eingabe in eine Zahl umwandeln, vergleichen, ausgeben. Die Unterschiede liegen in der **Schreibweise**: C# nennt den Datentyp (`int alter`), beendet jede Anweisung mit einem Semikolon und fasst zusammengehörige Zeilen mit geschweiften Klammern ein. Python verzichtet auf all das und nutzt stattdessen die Einrückung.

| Merkmal | C# | Python |
|---|---|---|
| Übersetzung | Build vorab (Compiler → IL), dann CLR | Wird beim Start direkt vom Interpreter ausgeführt |
| Typisierung | **Statisch**: `int alter` – der Typ steht fest | **Dynamisch**: `alter` kann später auch Text enthalten |
| Blöcke | Geschweifte Klammern `{ }` | Einrückung |
| Anweisungsende | Semikolon `;` | Zeilenende |
| Fehler finden | Viele schon **beim Build** | Viele erst **zur Laufzeit** |
| Stärken | Große, langlebige Anwendungen; Performance; Werkzeugunterstützung | Schnelles Ausprobieren; Datenanalyse; KI; Skripte |

Gemeinsam ist beiden: Sie laufen auf Windows, Linux und macOS und unterstützen mehrere Paradigmen – auch die Objektorientierung. Python ist kürzer, C# ist strenger. Die Strenge hilft: Der Compiler findet Tipp- und Typfehler, **bevor** das Programm beim Kunden abstürzt.

!!! live "Live-Coding"
    Ich teile meinen Bildschirm und zeige beide Programme nebeneinander:

    1. Das Python-Programm starten – es läuft sofort, ohne Build.
    2. Das C#-Programm erstellen und starten – erst Build, dann Ausführung.
    3. In beiden einen Tippfehler in die **letzte** Ausgabezeile einbauen (`prnt` bzw. `Console.WriteLin`).
    4. Beide mit der Eingabe `30` starten: Python läuft fehlerfrei durch, C# lässt sich gar nicht erst erstellen. Schreibt in den Chat, **warum**.

{{ widget("k1", "csharp_vs_python") }}

---

## 1.6 Statisch oder dynamisch typisiert?

Im Live-Coding lief das fehlerhafte Python-Programm problemlos, solange die kaputte Zeile nicht erreicht wurde. Dahinter steckt der wichtigste Unterschied zwischen beiden Sprachen – und der Grund, warum du in C# so oft Datentypen hinschreiben musst.

Ein **Datentyp** legt fest, welche Art von Wert in einer Variable liegt: eine ganze Zahl, ein Text, ein Wahrheitswert. Die Frage ist, **wann** dieser Typ feststeht und geprüft wird.

- **Statisch typisiert** (C#): Der Typ gehört zur **Variable**. Du legst ihn beim Anlegen fest, und er ändert sich nie. Der Compiler prüft **vor dem Start**, ob alles zusammenpasst.
- **Dynamisch typisiert** (Python): Der Typ gehört zum **Wert**. Dieselbe Variable kann erst eine Zahl und später einen Text enthalten. Geprüft wird erst **während der Ausführung**, wenn die Zeile an der Reihe ist.

=== "C# – statisch"

    ```csharp
    int anzahl = 3;
    anzahl = "drei";     // Compilerfehler: Text passt nicht in eine int-Variable
    ```

=== "Python – dynamisch"

    ```python
    anzahl = 3
    anzahl = "drei"      # erlaubt – die Variable enthält jetzt Text
    ```

In C# startet das Programm gar nicht erst: Der Fehler steht mit Zeilennummer in der Fehlerliste. In Python sind beide Zeilen gültig. Ein Problem entsteht dort erst später, falls mit `anzahl` gerechnet werden soll – und nur, wenn diese Stelle im Programm tatsächlich ausgeführt wird.

| | Statisch (C#) | Dynamisch (Python) |
|---|---|---|
| Der Typ steht fest … | beim Schreiben des Codes | erst zur Laufzeit |
| Typfehler fallen auf … | beim Build – immer, überall | erst, wenn die Zeile läuft |
| Schreibaufwand | etwas mehr | weniger |
| Besonders stark bei … | großen, langlebigen Programmen | kurzen Skripten, schnellem Ausprobieren |

Statische Typisierung hat noch einen zweiten Vorteil: Weil Visual Studio den Typ jeder Variable kennt, kann es beim Tippen **passende Vorschläge** machen und Fehler schon rot unterstreichen, während du schreibst.

**Merke:** In C# darf sich der **Wert** einer Variable ändern, ihr **Typ** nie. Was das für die tägliche Arbeit bedeutet, siehst du ab Kapitel 4 in fast jeder Zeile.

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
