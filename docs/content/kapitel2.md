# Kapitel 2 – Vom Pseudocode zum ersten Programm

{{ fortschritt(2) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Abläufe in **sprachneutralem Pseudocode** beschreiben – zur Planung, zur Verständigung und als Grundlage für **Testfälle**
- Aus Pseudocode Schritt für Schritt **gut lesbaren C#-Code** ableiten
- **Visual Studio** einrichten, dich in der Oberfläche zurechtfinden, ein Konsolenprojekt anlegen, erstellen (**Build**) und starten (**Run**)
- Mit `Console.Write`, `Console.WriteLine` und `Console.ReadLine` Texte **aus- und eingeben**
- Ein vollständiges kleines Programm nach dem **EVA-Prinzip** lesen und typische Anfangsprobleme selbst beheben
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Lege das erste Projekt in Visual Studio **wirklich mit an** – nur lesen reicht hier nicht.
3. Bearbeite die **Kurzübungen**. Im **Praxis-Teil** arbeitest du danach mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Du erklärst einer Kollegin im Call, wie sie die Fläche eines Zimmers berechnet – ohne Fachbegriffe, Schritt für Schritt.
    **Schreib deine Schritte in den Chat.** Wir vergleichen: Welche Reihenfolge? Was muss sie vorher wissen?

---

## 2.1 Pseudocode und das EVA-Prinzip

Niemand baut ein Haus, indem er einfach anfängt zu mauern – erst kommt der Plan. Beim Programmieren ist die Versuchung groß, sofort zu tippen. Das rächt sich: Man kämpft gleichzeitig mit dem Problem **und** mit Semikolons und Klammern. Der Bauplan eines Programms heißt **Pseudocode**.

Pseudocode beschreibt einen Ablauf in einer Mischung aus Alltagssprache und festen Schlüsselwörtern. Er ist **sprachneutral** – derselbe Pseudocode lässt sich in C#, Python oder Java umsetzen. Du kennst ihn aus M3.2; hier dient er als Bauplan für echten Code und erfüllt drei Zwecke:

- **Planung:** Du löst zuerst das Problem und kümmerst dich erst danach um Semikolons und Klammern.
- **Verständigung:** Auch Personen ohne C#-Kenntnisse können den Ablauf lesen und prüfen.
- **Testfälle:** Aus jedem Schritt und jeder Bedingung ergibt sich, was später getestet werden muss.

### Regeln für guten Pseudocode

Pseudocode ist nicht genormt, aber ein paar Regeln haben sich bewährt – auch in Prüfungen:

| Regel | Beispiel |
|---|---|
| **Eine Anweisung pro Zeile** | `EINGABE bestellwert` |
| **Schlüsselwörter großschreiben** | `EINGABE`, `AUSGABE`, `WENN … DANN … SONST … ENDE WENN` |
| **Zuweisung mit Pfeil** | `rabatt ← 10` (lies: „rabatt wird zu 10") |
| **Sprechende Namen** | `bestellwert` statt `b` |
| **Einrücken, was zusammengehört** | die Zeilen zwischen `WENN` und `ENDE WENN` |
| **Keine sprachspezifischen Details** | kein `int`, kein `;`, kein `Console.WriteLine` |

Ein Online-Shop gibt ab 100 Euro Bestellwert 10 Prozent Rabatt. Zwei Versuche, das aufzuschreiben:

=== "So nicht"

    ```text
    Der Benutzer gibt was ein und dann schauen wir, ob es mehr als 100 ist,
    dann gibt es Rabatt, sonst nicht. int r = 10; Am Ende ausgeben.
    ```

=== "Pseudocode"

    ```text
    EINGABE bestellwert
    WENN bestellwert >= 100 DANN
        rabatt ← 10
    SONST
        rabatt ← 0
    ENDE WENN
    AUSGABE rabatt
    ```

=== "Struktogramm"

    <div class="nsd">
      <div class="nsd-action">Eingabe: bestellwert</div>
      <div class="nsd-condition">bestellwert &gt;= 100 ?</div>
      <div class="nsd-branches">
        <div class="nsd-branch"><div class="nsd-branch-label">Ja</div><div class="nsd-branch-body">rabatt ← 10</div></div>
        <div class="nsd-branch"><div class="nsd-branch-label">Nein</div><div class="nsd-branch-body">rabatt ← 0</div></div>
      </div>
      <div class="nsd-action">Ausgabe: rabatt</div>
    </div>

Der erste Versuch ist ein Fließtext: Die Reihenfolge ist unklar („mehr als 100" oder „mindestens 100"?), Namen fehlen, und mittendrin steht plötzlich C#. Der zweite sagt in sieben Zeilen eindeutig, was passiert. Das **Struktogramm** zeigt denselben Ablauf als Bild – beide Darstellungen sind gleichwertig.

### Das EVA-Prinzip

Fast jedes Programm – vom Taschenrechner bis zum Online-Shop – folgt demselben Grundmuster:

```mermaid
flowchart LR
    E([Eingabe<br>Welche Daten kommen hinein?]) --> V([Verarbeitung<br>Was passiert damit?]) --> A([Ausgabe<br>Was wird sichtbar?])
```

Im Rabatt-Beispiel ist der Bestellwert die **Eingabe**, das Prüfen und Festlegen des Rabatts die **Verarbeitung** und der angezeigte Rabatt die **Ausgabe**. Bevor du Pseudocode schreibst, beantworte diese drei Fragen in je einem Satz. Gelingt das nicht, ist die Aufgabe noch nicht klar genug – dann hilft auch kein Code.

??? info "Exkurs: Struktogramm oder Programmablaufplan?"
    Für die grafische Darstellung von Abläufen gibt es zwei genormte Formen. Das **Struktogramm** (Nassi-Shneiderman-Diagramm, DIN 66261) besteht aus ineinander geschachtelten Kästen – so wie oben. Der **Programmablaufplan** (PAP, DIN 66001) verbindet Symbole mit Pfeilen: Rechtecke für Anweisungen, Rauten für Entscheidungen.

    Das Struktogramm erzwingt einen sauberen Aufbau, weil es keine Pfeile gibt, mit denen man kreuz und quer springen könnte. Der PAP ist für Laien oft leichter zu lesen. In der Abschlussprüfung können beide Formen und Pseudocode vorkommen – der Ablauf dahinter ist immer derselbe.

{{ widget("k2", "eva") }}

---

## 2.2 Vom Pseudocode zu C# – und zu Testfällen

Ein guter Plan macht das Programmieren fast zur Übersetzungsarbeit. Wir planen ein Programm, das Länge und Breite eines Rechtecks abfragt und die Fläche ausgibt. Jede Pseudocode-Zeile wird zu **einer** C#-Zeile; Namen und Reihenfolge bleiben erhalten. So kann jeder beide Fassungen nebeneinanderlegen und vergleichen.

=== "Pseudocode"

    ```text
    AUSGABE "Länge in cm: "
    EINGABE laenge
    AUSGABE "Breite in cm: "
    EINGABE breite
    flaeche ← laenge * breite
    AUSGABE "Fläche: ", flaeche, " cm²"
    ```

=== "C#"

    ```csharp
    Console.Write("Länge in cm: ");
    int laenge = int.Parse(Console.ReadLine());
    Console.Write("Breite in cm: ");
    int breite = int.Parse(Console.ReadLine());
    int flaeche = laenge * breite;
    Console.WriteLine("Fläche: " + flaeche + " cm²");
    ```

=== "Testfälle"

    | Nr. | Länge | Breite | Erwartete Ausgabe | Warum dieser Test? |
    |---|---|---|---|---|
    | 1 | 400 | 300 | `Fläche: 120000 cm²` | Normalfall |
    | 2 | 1 | 1 | `Fläche: 1 cm²` | kleinster sinnvoller Wert |
    | 3 | 0 | 250 | `Fläche: 0 cm²` | Grenzfall: eine Seite ist 0 |
    | 4 | abc | – | *im Pseudocode nicht geregelt* | Fehleingabe |

### Zeile für Zeile übersetzen

| Pseudocode | C# | Was neu ist |
|---|---|---|
| `AUSGABE "Text"` | `Console.Write("Text");` | fester Befehl, Klammern, Semikolon |
| `EINGABE laenge` | `int laenge = int.Parse(Console.ReadLine());` | ein **Datentyp** (`int` für ganze Zahlen) und die Umwandlung von Text in eine Zahl |
| `flaeche ← laenge * breite` | `int flaeche = laenge * breite;` | `=` statt Pfeil |

Neu in C# sind nur Details: ein **Datentyp** (`int` für ganze Zahlen), `=` statt Pfeil, Klammern und das **Semikolon** am Zeilenende. Gerechnet wird in beiden Fassungen mit `+`, `-`, `*` (mal) und `/` (geteilt); es gilt Punkt vor Strich, und runde Klammern wirken wie in der Mathematik: `2 * (laenge + breite)`. Die einzelnen Befehle erklären die Abschnitte 2.4 und 2.5 genau.

### Testfälle aus dem Pseudocode ableiten

Die Testfälle entstehen schon **vor** dem Programmieren. Ein Testfall besteht immer aus konkreten **Eingaben** und dem **erwarteten Ergebnis**, das du von Hand ausgerechnet hast. Drei Arten solltest du immer dabeihaben:

- **Normalfall:** typische Werte, mit denen das Programm im Alltag arbeitet.
- **Grenzfall:** der kleinste oder größte sinnvolle Wert, die Null, genau die Schwelle einer Bedingung.
- **Fehleingabe:** etwas, das eigentlich nicht vorgesehen ist – Text statt Zahl, eine leere Eingabe.

Testfall 4 zeigt den Wert des Vorgehens: Der Pseudocode regelt nicht, was bei Text statt Zahl passiert. Solche Lücken findest du auf dem Papier, nicht erst beim Kunden.

{{ widget("k2", "pseudo_zu_csharp") }}

---

## 2.3 Visual Studio: Projekt anlegen, Build und Run

Theoretisch könntest du C#-Code im Windows-Editor schreiben und den Compiler von Hand aufrufen. Praktisch macht das niemand: Eine **Entwicklungsumgebung** (*IDE*, Integrated Development Environment) bündelt Editor, Compiler und Fehlersuche in einem Programm. Für C# ist das **Visual Studio** von Microsoft.

Installiere die kostenlose **Community Edition** (2022 oder neuer) und wähle im Installer die Workload **„.NET-Desktopentwicklung"**. Auf macOS und Linux nutzt du stattdessen Visual Studio Code mit dem *C# Dev Kit* und legst das Projekt mit `dotnet new console --use-program-main` an.

!!! live "Live-Coding"
    Ich teile meinen Bildschirm – klicke jeden Schritt direkt mit:

    1. Visual Studio starten → **„Neues Projekt erstellen"**
    2. Vorlage **„Konsolen-App"** mit dem Etikett **C#** wählen (nicht „.NET Framework")
    3. Projektname `ErstesProgramm`, Framework **.NET 8** oder neuer
    4. Häkchen bei **„Keine Anweisungen der obersten Ebene verwenden"** setzen → *Erstellen*
    5. Mit ++ctrl+f5++ starten – in der Konsole erscheint `Hello, World!`

Durch das Häkchen zeigt Visual Studio in `Program.cs` das vollständige Grundgerüst mit `namespace`, `class` und `Main` – die Details klären wir in Kapitel 3. Für heute gilt: **Dein Code steht zwischen den geschweiften Klammern von `Main`**, dort, wo jetzt `Console.WriteLine("Hello, World!");` steht.

### Die Oberfläche

Visual Studio wirkt am Anfang überladen. Für diese Woche brauchst du nur vier Bereiche:

| Bereich | Wo | Wozu |
|---|---|---|
| **Editor** | Mitte | Hier schreibst du den Code. Farben zeigen, was der Editor erkannt hat; Wellenlinien markieren Probleme. |
| **Projektmappen-Explorer** | rechts | Zeigt alle Dateien des Projekts. Ein Doppelklick auf `Program.cs` öffnet den Code. |
| **Fehlerliste** | unten | Listet nach dem Build alle Fehler und Warnungen mit Zeilennummer auf. |
| **Konsolenfenster** | eigenes Fenster | Erscheint beim Start – hier läuft dein Programm. |

Beim Tippen schlägt der Editor passende Befehle vor: Nach `Console.` erscheint eine Liste, aus der du mit den Pfeiltasten auswählst und mit ++tab++ übernimmst. Das spart Tipparbeit und verhindert Schreibfehler.

### Build und Run

Der Code muss übersetzt werden, bevor er läuft (Kapitel 1). In Visual Studio sind das zwei Schritte, die meist zusammen ausgelöst werden: Beim **Build** („Erstellen") prüft und übersetzt der Compiler den Code. Beim **Run** („Starten") wird das fertige Programm ausgeführt.

| Tasten | Wirkung |
|---|---|
| ++ctrl+shift+b++ | **erstellt** nur (Build) – gut, um schnell auf Fehler zu prüfen |
| ++f5++ | erstellt und startet **mit** Debugger (Werkzeug zur Fehlersuche, kommt später) |
| ++ctrl+f5++ | erstellt und startet **ohne** Debugger – unser Standard in dieser Woche |

Schlägt der Build fehl, startet nichts. Dann steht in der **Fehlerliste** am unteren Rand, in welcher Zeile das Problem liegt. Eine **rote** Wellenlinie im Code markiert einen Fehler, eine **grüne** nur eine Warnung.

??? info "Exkurs: Was beim Build auf der Festplatte passiert"
    Im Projektordner legt Visual Studio beim Build zwei Unterordner an. In **`obj`** liegen Zwischenergebnisse des Compilers – die kannst du ignorieren. In **`bin\Debug\net8.0`** (die Zahl hängt von der .NET-Version ab) liegt das fertige Programm: `ErstesProgramm.dll` enthält den IL-Code aus Kapitel 1, `ErstesProgramm.exe` ist ein kleiner Starter dafür.

    Du kannst die `.exe` per Doppelklick starten – ganz ohne Visual Studio. Beide Ordner darfst du jederzeit löschen; beim nächsten Build entstehen sie neu.

---

## 2.4 Ausgaben in der Konsole

Ein Programm, das rechnet, aber nichts anzeigt, nützt niemandem. Die einfachste Form der Ausgabe ist Text in der **Konsole** – dem Textfenster, in dem unser Programm läuft. Dafür gibt es zwei Befehle, die sich nur in einem Punkt unterscheiden:

```csharp
Console.Write("Guten ");            // bleibt in derselben Zeile
Console.WriteLine("Morgen!");       // schreibt und springt in die nächste Zeile
Console.WriteLine();                // ganz ohne Text: eine Leerzeile
Console.WriteLine("Bis bald.");

// Ausgabe:
// Guten Morgen!
//
// Bis bald.
```

`Console.WriteLine("Text");` gibt Text aus und springt **in die nächste Zeile**. `Console.Write("Text");` bleibt **in derselben Zeile** – praktisch für eine Frage, hinter der direkt getippt werden soll. `Console.WriteLine();` ganz ohne Text gibt eine **Leerzeile** aus.

Der Text steht immer in **doppelten Anführungszeichen**. Alles dazwischen wird Zeichen für Zeichen ausgegeben – auch Leerzeichen. Vergisst du das Leerzeichen hinter `"Guten "`, steht in der Konsole `GutenMorgen!`.

### Texte und Variablen verbinden

Meist soll nicht nur fester Text erscheinen, sondern auch ein berechneter Wert. Dafür gibt es zwei Wege:

```csharp
string name = "Mia";
int alter = 31;

// Weg 1: Verkettung mit +
Console.WriteLine("Hallo " + name + ", du bist " + alter + " Jahre alt.");

// Weg 2: String-Interpolation mit $
Console.WriteLine($"Hallo {name}, du bist {alter} Jahre alt.");

// Beide geben aus: Hallo Mia, du bist 31 Jahre alt.
```

Bei der **Verkettung** hängt `+` Texte und Werte aneinander. Das funktioniert, wird bei längeren Sätzen aber unübersichtlich: viele Anführungszeichen, und die Leerzeichen vergisst man leicht.

Bei der **String-Interpolation** steht vor dem Anführungszeichen ein `$`, und alles in geschweiften Klammern wird durch den Wert der Variable ersetzt. Der Satz bleibt als Ganzes lesbar. In den Klammern darf sogar gerechnet werden: `{alter + 1}`.

!!! warning "Das vergessene Dollarzeichen"
    Ohne das `$` ist `"Hallo {name}"` ein ganz normaler Text – in der Konsole steht dann wörtlich `Hallo {name}`. Der Compiler meldet dabei **keinen** Fehler. Siehst du geschweifte Klammern in deiner Ausgabe, fehlt fast immer das `$`.

??? info "Exkurs: Anführungszeichen und Zeilenumbrüche im Text"
    Wie gibt man ein Anführungszeichen aus, wenn es doch das Ende des Textes markiert? Mit einem vorangestellten Rückstrich (*Backslash*). Solche Kombinationen heißen **Escape-Zeichen**:

    | Schreibweise | Bedeutung |
    |---|---|
    | `\"` | ein Anführungszeichen im Text |
    | `\n` | Zeilenumbruch |
    | `\t` | Tabulator (Einrückung) |
    | `\\` | ein einzelner Rückstrich |

    `Console.WriteLine("Sie sagte: \"Hallo\"");` gibt `Sie sagte: "Hallo"` aus. Und `Console.WriteLine("Zeile 1\nZeile 2");` schreibt mit einem Befehl zwei Zeilen.

{{ widget("k2", "write_writeline") }}

---

## 2.5 Eingaben von der Tastatur

Bisher stehen alle Werte fest im Code. Wirklich nützlich wird ein Programm erst, wenn es auf den Menschen vor dem Bildschirm reagiert. Den Gegenpart zu `WriteLine` bildet `Console.ReadLine()`.

`Console.ReadLine()` hält das Programm an, bis der Benutzer etwas tippt und ++enter++ drückt. Das Ergebnis ist **immer Text** (`string`) – auch wenn `42` getippt wurde. Einen Text speicherst du direkt in einer `string`-Variable; zum Rechnen wandelst du ihn mit `int.Parse(…)` in eine ganze Zahl um:

```csharp
Console.Write("Wie heißt du? ");
string name = Console.ReadLine();
Console.Write("Wie alt bist du? ");
int alter = int.Parse(Console.ReadLine());
Console.WriteLine($"{name}, nächstes Jahr bist du {alter + 1}.");
```

### Fragen – lesen – umwandeln

Für jede Eingabe wiederholt sich dasselbe Muster aus zwei Zeilen: Erst stellt `Console.Write` die **Frage**, dann **liest** `Console.ReadLine()` die Antwort. Ohne die Frage sähe der Benutzer nur einen blinkenden Cursor und wüsste nicht, was das Programm von ihm will.

Soll mit der Antwort gerechnet werden, kommt als dritter Schritt das **Umwandeln** dazu. `int.Parse(Console.ReadLine())` liest von innen nach außen: Erst liefert `ReadLine` den Text `"42"`, dann macht `int.Parse` daraus die Zahl `42`.

Warum ist das nötig? Für den Computer sind `"42"` und `42` zwei völlig verschiedene Dinge: ein Text aus den Zeichen 4 und 2 – und eine Zahl, mit der man rechnen kann. Vergisst du das Umwandeln, lehnt der Compiler die Zeile ab:

```csharp
int alter = Console.ReadLine();    // Compilerfehler: Text passt nicht in eine int-Variable
```

!!! warning "Grüne Wellenlinie unter ReadLine"
    Visual Studio unterstreicht `Console.ReadLine()` hier grün. Das ist eine **Warnung**, kein Fehler – dein Programm läuft. Tippt jemand bei `int.Parse` etwas wie `abc` ein, bricht das Programm ab; in der Konsole steht dann eine Meldung mit `System.FormatException`. Was hinter beidem steckt und wie du den Abbruch verhinderst, klären wir in **Kapitel 5**.

{{ widget("k2", "eingabe_trace") }}

---

## 2.6 Ein ganzes Programm – und erste Hilfe

Zum Schluss alles zusammen: ein vollständiges Programm, das den Weg dieses Kapitels zeigt. Es berechnet, was ein Kinobesuch kostet. Die grauen Zeilen hinter `//` sind **Kommentare** – Notizen für Menschen, die der Compiler ignoriert (mehr dazu in Kapitel 3).

```csharp
// Eingabe
Console.Write("Welcher Film? ");
string film = Console.ReadLine();
Console.Write("Wie viele Karten? ");
int karten = int.Parse(Console.ReadLine());
Console.Write("Preis pro Karte in Euro: ");
int kartenpreis = int.Parse(Console.ReadLine());

// Verarbeitung
int gesamtpreis = karten * kartenpreis;

// Ausgabe
Console.WriteLine();
Console.WriteLine($"{karten} Karten für {film} kosten {gesamtpreis} Euro.");
```

Mit den Eingaben `Dune`, `3` und `12` erscheint nach einer Leerzeile `3 Karten für Dune kosten 36 Euro.` Das **EVA-Prinzip** ist direkt im Code sichtbar: Erst werden alle Daten eingelesen, dann wird gerechnet, zuletzt ausgegeben. Halte diese Reihenfolge ein – Programme, die Eingabe, Rechnung und Ausgabe wild mischen, sind schwer zu lesen und schwer zu testen.

### Wenn es nicht klappt

Am ersten Tag stolpert fast jeder über dieselben Dinge. Bevor du im Chat fragst, wirf einen Blick in diese Tabelle:

| Was du siehst | Wahrscheinliche Ursache | Lösung |
|---|---|---|
| Das Programm startet nicht, rote Wellenlinie im Code | Compilerfehler | **Fehlerliste** lesen: Sie nennt die Zeile. Meist fehlt ein Semikolon, eine Klammer oder ein Anführungszeichen. |
| In der Ausgabe steht `{name}` statt des Namens | Das `$` vor dem Text fehlt | `$` ergänzen |
| Wörter kleben aneinander (`HalloMia`) | Leerzeichen im Text vergessen | Leerzeichen **innerhalb** der Anführungszeichen ergänzen |
| Das Programm wartet und tut nichts | Es steht bei `ReadLine` und wartet auf deine Eingabe | etwas tippen und ++enter++ drücken |
| Das Programm bricht nach einer Eingabe ab | Text statt Zahl bei `int.Parse` eingegeben | nur ganze Zahlen eingeben – die saubere Lösung kommt in Kapitel 5 |
| Der Build schlägt fehl, obwohl der Code stimmt | Das Programm läuft noch in einem offenen Konsolenfenster | Konsolenfenster schließen, neu starten |

---

## Kurzübungen

{{ task(file="tasks/k2_01.yaml") }}

{{ task(file="tasks/k2_02.yaml") }}

{{ task(file="tasks/k2_03.yaml") }}

---

## Praxis-Teil

{{ praxis("k2") }}

---

## Kapitel-Quiz

{{ widget("k2", "abschlussquiz") }}
