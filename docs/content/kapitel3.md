# Kapitel 3 – Grundgerüst und Syntax

{{ fortschritt(3) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Erklären, wie **Projektmappe**, **Projekt** und **Assembly** zusammenhängen
- Das **Grundgerüst** eines C#-Programms erläutern: `namespace`, `class`, `Main` und die Rolle von `using`-Direktiven
- **Groß-/Kleinschreibung**, **Semikolons** und **geschweifte Klammern** korrekt einsetzen
- Typische **Syntaxfehler** erkennen und mit der Fehlerliste **systematisch beheben**
- **Bezeichner**, **Schlüsselwörter**, **Literale** und **Kommentare** (`//`, `/* */`) richtig verwenden
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Öffne parallel dein Projekt aus Kapitel 2 und **probiere die Beispiele aus** – auch die fehlerhaften.
3. Bearbeite die **Kurzübungen**. Im **Praxis-Teil** arbeitest du danach mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Um die eine Zeile `Console.WriteLine("Hello, World!");` herum hat Visual Studio etwa zehn weitere Zeilen erzeugt.
    **Schreib in den Chat:** Welches Wort darin kommt dir bekannt vor, welches wirkt völlig fremd – und wozu könnte es da sein?

---

## 3.1 Vom Projekt zum Grundgerüst

In Kapitel 2 hast du auf „Neues Projekt" geklickt und eine Zeile Code geschrieben. Auf der Festplatte liegt danach aber nicht eine Datei, sondern ein ganzer Ordner voller Dateien. Wer weiß, was davon wozu da ist, findet sich in jedem fremden Projekt zurecht – und weiß, was er weitergeben muss und was nicht.

### Projektmappe, Projekt, Assembly

Ein Programm besteht in der Praxis selten aus einer einzigen Datei. Visual Studio ordnet deshalb alles in zwei Ebenen: Die **Projektmappe** (englisch *Solution*) ist die Klammer um alles, was zusammengehört. Ein **Projekt** darin ist die Bauanleitung für genau **ein** Programm oder eine Bibliothek.

| Datei / Ordner | Was es ist | Wer es anfasst |
|---|---|---|
| `.sln` (in neueren Versionen `.slnx`) | **Projektmappe**: Liste der zugehörigen Projekte | Visual Studio – per Doppelklick öffnest du damit alles |
| `.csproj` | **Projekt**: Bauanleitung (Ziel-Framework, Einstellungen) | meist Visual Studio |
| `Program.cs` | **Quellcode** – hier schreibst du | du |
| `bin` | Ergebnis des Builds: die **Assembly** | der Compiler |
| `obj` | Zwischendateien des Compilers | der Compiler |

Beim Build entsteht aus allen `.cs`-Dateien eines Projekts die **Assembly** – eine `.dll`- bzw. `.exe`-Datei mit dem IL-Code aus Kapitel 1. Sie liegt im Ordner `bin` (genauer: `bin\Debug\net8.0`). Die Ordner `bin` und `obj` darfst du jederzeit löschen: Der nächste Build erzeugt sie neu.

??? info "Exkurs: Was steht in der .csproj-Datei?"
    Ein Doppelklick auf das Projekt im Projektmappen-Explorer zeigt die Datei. Sie ist erstaunlich kurz:

    ```xml
    <Project Sdk="Microsoft.NET.Sdk">
      <PropertyGroup>
        <OutputType>Exe</OutputType>
        <TargetFramework>net8.0</TargetFramework>
        <ImplicitUsings>enable</ImplicitUsings>
        <Nullable>enable</Nullable>
      </PropertyGroup>
    </Project>
    ```

    `OutputType` sagt: Es entsteht ein startbares Programm. `TargetFramework` legt die .NET-Version fest. `ImplicitUsings` begegnet dir in Abschnitt 3.2, `Nullable` in Kapitel 5 – es ist für die grüne Wellenlinie bei `Console.ReadLine()` verantwortlich.

### Das Grundgerüst Zeile für Zeile

Der Quellcode selbst ist wie eine Matrjoschka aufgebaut – jede Hülle steckt in der nächstgrößeren:

```csharp
using System;

namespace ErstesProgramm
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Hallo Welt!");
        }
    }
}
```

- **Zeile 1 – `using`-Direktive:** macht Namen aus dem Namensraum `System` direkt nutzbar (Abschnitt 3.2).
- **Zeile 3 – `namespace`:** ein „Nachname" für deinen Code, der Namenskonflikte verhindert. Visual Studio nimmt dafür den Projektnamen.
- **Zeile 5 – `class Program`:** In C# steht jeder Code in einer Klasse. Was Klassen wirklich können, lernst du in der Objektorientierung – vorerst ist `Program` einfach der Behälter für `Main`.
- **Zeile 7 – `Main`:** der **Einstiegspunkt**. Hier beginnt das Programm – immer, egal wo die Methode in der Datei steht.
- **Zeile 9 – Anweisung:** Hier steht dein eigentlicher Code.
- **`{` und `}`** bilden **Blöcke** und zeigen, was wozu gehört.

Die Wörter rund um `Main` musst du vorerst nur wiedererkennen. Damit sie nicht wie Zauberformeln wirken:

| Wort | Bedeutung in einem Satz |
|---|---|
| `internal` | Die Klasse ist nur innerhalb dieses Projekts sichtbar. |
| `static` | `Main` lässt sich direkt aufrufen, ohne dass vorher ein Objekt erzeugt wird. |
| `void` | `Main` gibt kein Ergebnis zurück (mehr dazu in Kapitel 9). |
| `string[] args` | Texte, die man dem Programm beim Start mitgeben könnte – wir nutzen sie nicht. |

!!! info "Und die Kurzform aus Kapitel 1?"
    Seit C# 9 darf man das Gerüst weglassen (**Top-Level-Statements**); der Compiler ergänzt es unsichtbar. Wir verwenden die klassische Form, weil sie zeigt, was wirklich passiert. Wo Beispiele das Gerüst aus Platzgründen weglassen, gilt: **Der Code steht in `Main`.**

??? info "Exkurs: Top-Level-Statements genauer"
    Lässt du beim Anlegen das Häkchen „Keine Anweisungen der obersten Ebene verwenden" weg, besteht `Program.cs` nur aus einer Zeile: `Console.WriteLine("Hello, World!");`. Der Compiler baut daraus beim Build selbst eine Klasse mit einer Einstiegsmethode – das Programm ist also dasselbe, du siehst das Gerüst nur nicht.

    Zwei Regeln gelten dabei: Nur **eine** Datei im Projekt darf solche losen Anweisungen enthalten, und sie müssen **vor** allen eigenen Klassen stehen. Für kleine Werkzeuge ist die Kurzform praktisch. In größeren Projekten, in älterem Code und in Prüfungsaufgaben triffst du fast immer auf die klassische Form.

{{ widget("k3", "grundgeruest_cloze") }}

---

## 3.2 using-Direktiven und Namensräume

Die .NET-Klassenbibliothek enthält Tausende Klassen – und jedes Team schreibt eigene dazu. Früher oder später wollen zwei Leute ihre Klasse `Kunde` oder `Datei` nennen. Wie hält der Compiler die beiden auseinander?

Die Antwort sind **Namensräume**: Klassen werden einsortiert wie Dateien in Ordner. Zwei Dateien dürfen gleich heißen, solange sie in verschiedenen Ordnern liegen. Die Klasse `Console` liegt im Namensraum `System`; ihr vollständiger Name lautet deshalb `System.Console`.

=== "Mit using"

    ```csharp
    using System;

    Console.WriteLine("Hallo");
    ```

=== "Ohne using – voll qualifiziert"

    ```csharp
    System.Console.WriteLine("Hallo");
    ```

Eine `using`-Direktive ist also nur eine **Abkürzung**: Sie sagt dem Compiler, in welchen Namensräumen er nach einem Namen suchen soll. Sie steht ganz oben in der Datei, vor dem `namespace`. Ein verbreitetes Missverständnis: `using` **lädt, installiert oder kopiert nichts** – es erspart dir nur Schreibarbeit.

Fehlt die passende Direktive, kennt der Compiler den kurzen Namen nicht und meldet **CS0103** („Der Name ‚Console' ist im aktuellen Kontext nicht vorhanden"). Visual Studio bietet dann über die Glühbirne am Zeilenrand an, die fehlende `using`-Zeile einzufügen.

### Implizite usings

Im Code, den Visual Studio für ein neues Projekt erzeugt, fehlt `using System;` – und `Console` funktioniert trotzdem. Der Grund ist die Einstellung **implizite usings**: Neue Projekte binden eine Handvoll häufiger Namensräume, darunter `System`, automatisch in jede Datei ein.

Schreibst du die Zeile trotzdem hin, schadet das nicht; Visual Studio zeigt sie lediglich ausgegraut als überflüssig an. In älteren Projekten und in Prüfungsaufgaben steht `using System;` fast immer da – du solltest die Zeile also lesen und erklären können.

---

## 3.3 Die wichtigsten Syntaxregeln

Ein Mensch versteht den Satz „Ich habe gestern Brot gekauft" auch dann, wenn ein Komma fehlt oder ein Wort kleingeschrieben ist. Ein Compiler nicht. **Syntax** ist die Grammatik der Sprache, und der Compiler ist dabei unerbittlich: Ein falsches Zeichen genügt, und das Programm wird nicht erstellt.

Das klingt streng, ist aber ein Vorteil: Weil es nur **eine** gültige Schreibweise gibt, kann der Compiler nie raten, was du gemeint hast – und rät deshalb auch nie falsch.

| Regel | Richtig | Falsch |
|---|---|---|
| **Groß-/Kleinschreibung zählt** | `Console.WriteLine("Hi");` | `console.writeline("Hi");` |
| **Jede Anweisung endet mit `;`** | `int alter = 30;` | `int alter = 30` |
| **Blöcke stehen in `{ }`**, jede Klammer wird geschlossen | `{ … }` | `{ …` |
| **Kein `;` nach einem Blockkopf** | `class Program` | `class Program;` |
| **Text steht in doppelten Anführungszeichen** | `"Hallo"` | `'Hallo'` |

### Groß und klein sind verschiedene Buchstaben

Für C# sind `Main` und `main`, `Console` und `console`, `alter` und `Alter` jeweils **zwei völlig verschiedene Namen**. Das ist die häufigste Fehlerquelle der ersten Wochen. Verlass dich auf die Autovervollständigung: Tippe die ersten Buchstaben und übernimm den Vorschlag mit ++tab++ – dann stimmt die Schreibweise.

### Das Semikolon beendet die Anweisung

Eine **Anweisung** ist ein einzelner Befehl, etwa eine Ausgabe oder eine Berechnung. Ihr Ende markiert nicht der Zeilenumbruch, sondern das Semikolon – so wie der Punkt einen Satz beendet. Deshalb darf eine lange Anweisung über mehrere Zeilen gehen:

```csharp
Console.WriteLine("Dieser Text ist ziemlich lang, " +
                  "deshalb geht die Anweisung in der nächsten Zeile weiter.");
```

Kein Semikolon steht dagegen hinter Zeilen, die einen **Block eröffnen** – also nach `namespace …`, `class …` oder `static void Main(…)`. Dort folgt direkt die öffnende Klammer.

### Klammern bilden Blöcke

Geschweifte Klammern fassen zusammen, was zusammengehört: alle Anweisungen von `Main`, alle Methoden einer Klasse. Zu jeder `{` gehört genau eine `}`. Klickst du in Visual Studio neben eine Klammer, wird ihr Gegenstück hervorgehoben – so findest du schnell heraus, welche fehlt.

### Einrückung ist für Menschen

Leerzeichen, Zeilenumbrüche und **Einrückungen** sind dem Compiler egal. Beide Fassungen unten sind für ihn dasselbe Programm:

=== "Unformatiert"

    ```csharp
    static void Main(string[] args){Console.WriteLine("Hallo");
    Console.WriteLine("Welt");}
    ```

=== "Formatiert"

    ```csharp
    static void Main(string[] args)
    {
        Console.WriteLine("Hallo");
        Console.WriteLine("Welt");
    }
    ```

Für dich ist der Unterschied gewaltig: Nur in der zweiten Fassung siehst du auf einen Blick, wo `Main` beginnt und endet. Halte dich an die Regel: **nach jeder `{` eine Stufe einrücken, vor der `}` wieder zurück.** Visual Studio räumt mit ++ctrl+k++ gefolgt von ++ctrl+d++ das ganze Dokument für dich auf.

{{ widget("k3", "syntax_bughunt") }}

---

## 3.4 Fehler systematisch beheben

Fehler sind beim Programmieren kein Zeichen von Unfähigkeit, sondern Alltag – auch nach zwanzig Berufsjahren. Der Unterschied zwischen Anfängern und Profis liegt nicht in der Zahl der Fehler, sondern darin, wie schnell sie gefunden werden. Und das ist eine Frage der **Methode**, nicht des Talents.

### Drei Arten von Fehlern

| Fehlerart | Wann fällt sie auf? | Beispiel | Wie findest du sie? |
|---|---|---|---|
| **Compilerfehler** | beim Build – das Programm startet gar nicht | `Console.WriteLine("Hi")` ohne Semikolon | Fehlerliste |
| **Laufzeitfehler** | während das Programm läuft – es bricht ab | `int.Parse` bekommt die Eingabe `abc` | Programm ausprobieren, auch mit „dummen" Eingaben |
| **Logikfehler** | gar nicht von selbst – das Programm läuft, rechnet aber falsch | `flaeche = laenge + breite` statt `*` | nur durch **Testen** mit bekannten Ergebnissen |

Compilerfehler sind die angenehmsten: Der Compiler zeigt mit dem Finger auf die Stelle. Logikfehler sind die teuersten, weil sie niemand meldet – im Zweifel bemerkt sie erst der Kunde auf der Rechnung.

### Die Fehlerliste lesen

Bei Compilerfehlern hilft die **Fehlerliste** (falls nicht sichtbar: Menü *Ansicht → Fehlerliste*): Sie nennt Code, Beschreibung, Datei und Zeile. Einträge mit gelbem Dreieck sind nur **Warnungen** – sie verhindern den Build nicht und dürfen vorerst stehen bleiben. Die häufigsten Fehlercodes:

| Code | Meldung (sinngemäß) | Typische Ursache |
|---|---|---|
| `CS1002` | `; erwartet` | Semikolon vergessen |
| `CS1513` | `} erwartet` | Schließende Klammer fehlt |
| `CS0103` | Der Name „x" ist im aktuellen Kontext nicht vorhanden | Tippfehler, Groß-/Kleinschreibung, Variable nie deklariert |
| `CS1061`, `CS0117` | „Typ" enthält keine Definition für „x" | Tippfehler hinter dem Punkt, z. B. `name.Lenght` oder `Console.Writeline` |
| `CS0029` | Typ „string" kann nicht implizit in „int" konvertiert werden | Text in eine Zahl-Variable geschrieben |
| `CS0165` | Verwendung der nicht zugewiesenen lokalen Variablen „x" | Variable ohne Wert benutzt |
| `CS1012` | Zu viele Zeichen im Zeichenliteral | Text in einfachen statt doppelten Anführungszeichen |
| `CS5001` | Das Programm enthält keine als Einstiegspunkt geeignete „Main"-Methode | `Main` falsch geschrieben, z. B. `main` – die Meldung hat **keine** Zeilenangabe |

Den Code musst du nicht auswendig kennen. Er ist aber der beste Suchbegriff: Wer `CS0103` in eine Suchmaschine tippt, landet direkt bei der Erklärung von Microsoft.

### Vorgehen in fünf Schritten

1. **Den obersten Fehler zuerst** – ein einziger Fehler erzeugt oft viele Folgefehler.
2. Meldung **vollständig lesen**, per Doppelklick zur Stelle springen.
3. Steht dort nichts Auffälliges, **eine Zeile darüber** schauen: Ein fehlendes Semikolon bemerkt der Compiler oft erst in der Folgezeile.
4. **Genau einen Fehler beheben**, neu erstellen (++ctrl+shift+b++), wiederholen.
5. Ist die Liste leer: **testen**, ob das Programm auch das Richtige tut.

Warum nur ein Fehler pro Durchgang? Weil der Compiler nach dem ersten Fehler den Faden verlieren kann. Fehlt eine schließende Klammer, hält er alles Folgende für falsch – und meldet zwanzig Fehler, von denen neunzehn mit der einen Klammer verschwinden.

!!! live "Live-Coding"
    Ich teile meinen Bildschirm, ihr sagt im Chat voraus, was der Compiler meldet:

    1. Semikolon löschen → Build → Welcher Code, welche Zeile?
    2. `Console` kleinschreiben → Build → Meldung vergleichen
    3. Die letzte `}` löschen → Wo meldet der Compiler den Fehler?
    4. Drei Fehler gleichzeitig einbauen und nach dem Vorgehen oben beheben

{{ widget("k3", "programm_bughunt") }}

---

## 3.5 Bezeichner und Schlüsselwörter

In der Zeile `int alter = 30; // Jahre` stecken alle vier Grundbausteine der Sprache: das Schlüsselwort `int`, der Bezeichner `alter`, das Literal `30` und ein Kommentar. Die ersten beiden sind **Wörter** – der Unterschied: Das eine gehört der Sprache, das andere denkst du dir aus.

### Schlüsselwörter gehören der Sprache

Ein **Schlüsselwort** hat in C# eine feste Bedeutung: `int`, `class`, `static`, `void`, `namespace`, `using`, `true`. Es gibt knapp 80 davon, und sie sind **reserviert** – du darfst sie nicht als eigenen Namen verwenden. Visual Studio färbt sie blau, daran erkennst du sie sofort.

### Bezeichner vergibst du

Ein **Bezeichner** (englisch *Identifier*) ist ein Name, den jemand vergeben hat: für eine Variable, eine Methode, eine Klasse, einen Namensraum. `alter` hast du dir ausgedacht, `Main` und `WriteLine` haben andere festgelegt – Bezeichner sind es alle drei. Der Compiler verlangt:

- erlaubt sind **Buchstaben, Ziffern und der Unterstrich** `_`
- das erste Zeichen darf **keine Ziffer** sein
- **keine** Leerzeichen, Bindestriche oder Sonderzeichen
- **kein** Schlüsselwort

| Bezeichner | Gültig? | Begründung |
|---|---|---|
| `anzahlKunden` | ja | nur Buchstaben |
| `spieler2` | ja | Ziffer steht nicht am Anfang |
| `_summe` | ja | der Unterstrich zählt wie ein Buchstabe |
| `2fach` | **nein** | beginnt mit einer Ziffer |
| `gesamt preis` | **nein** | enthält ein Leerzeichen |
| `e-mail` | **nein** | der Bindestrich wäre ein Minus |
| `class` | **nein** | Schlüsselwort |

### Konventionen: Was der Compiler nicht prüft

Für Bezeichner gelten zusätzlich **Konventionen**, die der Compiler nicht prüft, dein Team aber schon: lokale Variablen in **camelCase** (`gesamtPreis`), Klassen, Methoden und Namensräume in **PascalCase** (`Program`, `WriteLine`, `ErstesProgramm`) – und immer **sprechende Namen**: `anzahlKunden` statt `a`.

Der Nutzen zeigt sich beim Lesen: Siehst du `WriteLine`, weißt du am großen Anfangsbuchstaben, dass es eine Methode ist. Siehst du `gesamtPreis`, ist es eine Variable. Einheitliche Schreibweisen sind wie eine gemeinsame Handschrift im Team.

??? info "Exkurs: Schlüsselwörter, die nur manchmal welche sind"
    Neben den reservierten Schlüsselwörtern kennt C# **kontextuelle Schlüsselwörter** wie `var`, `value` oder `async`. Sie haben nur an bestimmten Stellen eine Sonderbedeutung und dürfen sonst als Name dienen. So konnte Microsoft die Sprache erweitern, ohne dass alter Code mit einer Variable namens `value` plötzlich nicht mehr kompilierte.

    Und wer unbedingt ein reserviertes Wort als Namen braucht, stellt ein `@` davor: `@class` ist ein gültiger Bezeichner. Das braucht man fast nie – aber es erklärt, warum dir das Zeichen in fremdem Code begegnen kann.

---

## 3.6 Literale

Ein Programm braucht feste Werte: die 19 der Mehrwertsteuer, den Text einer Frage, ein Ja oder Nein. Ein solcher Wert, der **direkt im Code steht**, heißt **Literal**. An seiner Schreibweise erkennt der Compiler, um welche Art von Wert es sich handelt:

```csharp
Console.WriteLine(42);          // ganze Zahl
Console.WriteLine(3.14);        // Kommazahl – im Code mit Punkt
Console.WriteLine("Hallo");     // Text (string) – doppelte Anführungszeichen
Console.WriteLine('A');         // genau ein Zeichen (char) – einfache Anführungszeichen
Console.WriteLine(true);        // Wahrheitswert – Ausgabe: True
```

| Art | Schreibweise | Typische Fehler |
|---|---|---|
| Ganze Zahl | `42`, `-7`, `0` | Tausenderpunkte: `1.000` ist für C# die Kommazahl Eins |
| Kommazahl | `3.14`, `0.5` | Komma statt Punkt: `3,14` versteht der Compiler nicht als Zahl |
| Text | `"Hallo"`, `""` (leer) | einfache statt doppelte Anführungszeichen (CS1012) |
| Zeichen | `'A'`, `'7'`, `' '` | mehr als ein Zeichen zwischen den Strichen |
| Wahrheitswert | `true`, `false` | Großschreibung: `True` kennt C# nicht |

Manche Zeichen lassen sich in einem Text nicht einfach hinschreiben – etwa ein Anführungszeichen, denn das würde den Text beenden. Dafür gibt es **Escape-Sequenzen**, die mit einem umgekehrten Schrägstrich beginnen:

```csharp
Console.WriteLine("Sie sagte: \"Hallo\"");   // Sie sagte: "Hallo"
Console.WriteLine("Zeile 1\nZeile 2");       // \n = Zeilenumbruch → zwei Zeilen
Console.WriteLine("Name:\tAda");             // \t = Tabulator → Lücke bis zur nächsten Spalte
Console.WriteLine("C:\\Projekte");           // \\ = ein einzelner Schrägstrich: C:\Projekte
```

!!! warning "Zahl oder Text?"
    `42` ist eine Zahl, mit der du rechnen kannst. `"42"` ist ein Text aus den Zeichen 4 und 2. `42 + 1` ergibt `43`, `"42" + 1` ergibt den Text `421`. Diese Unterscheidung wird in Kapitel 4 und 5 wichtig.

---

## 3.7 Kommentare

Code sagt dem Computer, **was** er tun soll. Warum er es tun soll, steht nirgends – es sei denn, jemand schreibt es dazu. Genau dafür sind **Kommentare** da: Notizen für Menschen, die der Compiler vollständig ignoriert.

```csharp
// Ein Zeilenkommentar reicht bis zum Ende der Zeile.
int alter = 30;   // Er darf auch hinter einer Anweisung stehen.

/* Ein Blockkommentar beginnt mit Schrägstrich-Stern
   und reicht über beliebig viele Zeilen
   bis zum Stern-Schrägstrich. */
```

### Gute und überflüssige Kommentare

Ein Kommentar, der nur wiederholt, was im Code ohnehin steht, kostet Lesezeit und veraltet schnell. Gute Kommentare erklären das **Warum** – also das, was man dem Code nicht ansieht:

| Überflüssig | Hilfreich |
|---|---|
| `// setzt alter auf 18` | `// gesetzliches Mindestalter für den Tarif` |
| `// gibt Text aus` | `// Leerzeile, damit die Tabelle lesbar bleibt` |
| `// Variable für den Preis` | `// Preis in Cent, um Rundungsfehler zu vermeiden` |

Die beste Dokumentation sind ohnehin **sprechende Namen**: `mindestalter` braucht keinen Kommentar, `m` schon. Und ein **falscher** Kommentar ist schlimmer als gar keiner – wer Code ändert, muss den Kommentar daneben mitändern.

### Code vorübergehend abschalten

Mit `//` lässt sich eine Zeile auch stilllegen, ohne sie zu löschen („auskommentieren") – nützlich bei der Fehlersuche. Markiere die Zeilen und drücke ++ctrl+k++ gefolgt von ++ctrl+c++; mit ++ctrl+k++ gefolgt von ++ctrl+u++ machst du es rückgängig. Auskommentierter Code sollte aber nicht auf Dauer im Programm bleiben.

??? info "Exkurs: Dokumentationskommentare mit ///"
    Tippst du über einer Methode drei Schrägstriche, erzeugt Visual Studio ein Gerüst wie `/// <summary> … </summary>`. Das ist ein **Dokumentationskommentar**: Sein Text erscheint später als Tooltip, wenn jemand die Methode verwendet.

    Genau daher stammen die Erklärungen, die du siehst, wenn du mit der Maus über `WriteLine` fährst – die Entwickler von .NET haben sie so in den Code geschrieben. Ab Kapitel 9 kannst du deine eigenen Methoden auf dieselbe Weise beschreiben.

{{ widget("k3", "kommentar_predict") }}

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
