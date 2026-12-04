# Kapitel 4 – Variablen und Datentypen

{{ fortschritt(4) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Variablen **deklarieren**, **initialisieren**, ihnen neue Werte **zuweisen** und sie sinnvoll **benennen**
- Die wichtigsten Datentypen und ihre **Grenzen** kennen und den **passenden Typ auswählen**
- `var` und `const` richtig einsetzen
- Den Unterschied zwischen **Werttypen** und **Referenztypen** erklären
- Wissen, **wo** eine Variable gültig ist und welchen **Standardwert** ein Typ hat
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Bearbeite die **Kurzübungen** der Reihe nach – von Grundlagen bis Experte.
3. Im **Praxis-Teil** arbeitest du mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Ein Online-Shop speichert zu jedem Artikel: Bezeichnung, Preis, Lagerbestand und „ist lieferbar?".
    Schreibt in den Chat: **Womit davon kann man rechnen, womit nicht?** Was ginge schief, wenn der Computer alles einfach als Text speichern würde?

---

## 4.1 Variablen anlegen und verändern

Ein Programm, das sich nichts merken kann, ist nutzlos: Es müsste den Benutzer bei jeder Rechnung erneut nach seinem Namen und seinen Zahlen fragen. Programme brauchen also ein **Gedächtnis** – und das besteht aus Variablen.

Eine **Variable** ist ein benannter Speicherplatz. Stell sie dir als beschriftete Schublade vor: Das Etikett ist der **Name**, die Form der Schublade der **Datentyp**, und drin liegt genau **ein Wert**. Legst du einen neuen Wert hinein, ist der alte weg.

In C# musst du jede Schublade erst **anlegen**, bevor du sie benutzt. Dabei steht der Typ immer **vor** dem Namen:

```csharp
int punkte;                // Deklaration: Variable mit Typ und Namen anlegen
punkte = 10;               // Zuweisung: Wert speichern (die erste heißt Initialisierung)
int bonus = 5;             // Deklaration + Initialisierung in einem Schritt – der Normalfall
punkte = punkte + bonus;   // erst rechts rechnen, dann links speichern
Console.WriteLine(punkte); // 15
```

Die vierte Zeile wirkt mathematisch unsinnig – `punkte` kann ja nicht gleich `punkte + bonus` sein. Das `=` bedeutet in C# aber nicht „ist gleich", sondern **„wird zu"**: Erst wird die rechte Seite vollständig berechnet (10 + 5), dann wird das Ergebnis links gespeichert.

| Begriff | Bedeutung | Beispiel |
|---|---|---|
| **Deklaration** | Variable mit Typ und Namen anlegen | `int punkte;` |
| **Initialisierung** | der Variable zum ersten Mal einen Wert geben | `punkte = 10;` |
| **Zuweisung** | einen (neuen) Wert speichern | `punkte = 25;` |

!!! warning "Erst zuweisen, dann lesen"
    Eine lokale Variable ohne Wert darfst du nicht verwenden: `int anzahl; Console.WriteLine(anzahl);` führt zum Compilerfehler **CS0165**. Initialisiere Variablen deshalb direkt bei der Deklaration. Und: Jeder Name darf im selben Block nur **einmal** deklariert werden – beim zweiten Mal schreibst du nur noch `punkte = …`, ohne `int` davor.

### Gute Namen

Der Compiler akzeptiert auch `x`, `a2` oder `zahl`. Du selbst verstehst deinen Code in drei Wochen aber nur, wenn die Namen sagen, **was** in der Schublade liegt. Aus Kapitel 3 kennst du die Regeln für Bezeichner – für Variablen kommen diese Gewohnheiten dazu:

- **camelCase:** klein beginnen, jedes weitere Wort groß – `anzahlKunden`, `preisProStueck`.
- **Sprechend statt kurz:** `lagerbestand` statt `lb`. Tipparbeit nimmt dir Visual Studio mit der Autovervollständigung ab.
- **Wahrheitswerte als Aussage:** `istLieferbar`, `hatRabatt` – das liest sich später wie ein Satz.
- **Umlaute und ß vermeiden:** erlaubt, aber sie machen in manchen Werkzeugen Ärger. Schreibe `groesse` statt `größe`.

{{ widget("k4", "variable_leben") }}

---

## 4.2 Die wichtigsten Datentypen

Für den Computer ist alles im Speicher nur eine Folge aus Nullen und Einsen. Ob das Muster `01000001` die Zahl 65 oder der Buchstabe A ist, steht nirgends dabei. Genau das klärt der **Datentyp**: Er legt fest, **wie viel Platz** ein Wert bekommt, **wie** die Bits zu lesen sind und **was man mit dem Wert tun kann** – rechnen, vergleichen, aneinanderhängen.

Weil C# statisch typisiert ist (Kapitel 1), bleibt der Typ einer Variable für immer gleich. Der Compiler kann deshalb schon beim Build prüfen, ob du versuchst, Text in eine Zahl-Schublade zu legen.

| Typ | Wofür | Beispiel | Besonderheit |
|---|---|---|---|
| `int` | ganze Zahlen | `int anzahl = 42;` | Standard, ca. ±2,1 Milliarden |
| `long` | sehr große ganze Zahlen | `long einwohner = 8100000000L;` | Suffix `L` |
| `double` | Kommazahlen | `double temperatur = 21.5;` | im Code **Punkt** als Dezimaltrenner; ca. 15 Stellen genau |
| `float` | Kommazahlen mit wenig Speicher | `float gewicht = 72.5f;` | Suffix `f`; nur ca. 7 Stellen genau |
| `decimal` | Geldbeträge | `decimal preis = 19.99m;` | Suffix `m` ist Pflicht; 28 Stellen genau |
| `bool` | Wahrheitswert | `bool istAktiv = true;` | nur `true` oder `false` |
| `char` | **ein** Zeichen | `char note = 'A';` | **einfache** Anführungszeichen |
| `string` | Text | `string name = "Ada";` | **doppelte** Anführungszeichen |

### Literale und ihre Suffixe

Ein fester Wert im Code – ein **Literal** – hat selbst schon einen Typ. `42` ist ein `int`, `"42"` ein `string`, und eine Zahl mit Punkt wie `19.99` ist für den Compiler **immer** ein `double`. Willst du einen anderen Kommatyp, hängst du einen Buchstaben an:

```csharp
double  temperatur = 21.5;      // ohne Suffix: double
float   gewicht    = 72.5f;     // f wie float
decimal preis      = 19.99m;    // m wie money
decimal falsch     = 19.99;     // Fehler CS0664: double-Literal passt nicht in decimal

Console.WriteLine(temperatur);  // 21,5  – die Ausgabe nutzt auf deutschem Windows das Komma
```

Im **Code** steht also immer ein Punkt, in der **Ausgabe** auf einem deutschen System ein Komma. Lange Zahlen darfst du zur besseren Lesbarkeit mit Unterstrichen gliedern: `int einwohner = 1_500_000;`.

In der Praxis nimmst du für Kommazahlen `double` und für Geld `decimal`. `float` begegnet dir vor allem in der Spieleentwicklung und bei großen Datenmengen, wo Speicher zählt.

### Jeder Typ hat Grenzen

Eine Schublade hat eine feste Größe. Ein `int` belegt 4 Byte und reicht von −2.147.483.648 bis 2.147.483.647. Zu große **Literale** lehnt der Compiler ab. Entsteht der zu große Wert aber erst beim **Rechnen**, passiert etwas Tückisches:

```csharp
int groesste = 2147483647;      // größter int-Wert
groesste = groesste + 1;
Console.WriteLine(groesste);    // -2147483648  – kein Fehler, sondern ein Überlauf!
```

Der Wert „läuft über" und springt ans andere Ende des Wertebereichs – wie ein Kilometerzähler, der nach 999999 wieder bei 000000 beginnt. Erwartest du sehr große Zahlen, nimm von Anfang an `long`. Im Labor kannst du für jeden Ganzzahltyp ausprobieren, welche Werte hineinpassen.

??? info "Exkurs: Bits, Bytes und warum es genau 2.147.483.647 sind"
    Ein **Bit** ist eine einzelne 0 oder 1, acht Bits bilden ein **Byte**. Mit einem Byte lassen sich 2⁸ = 256 verschiedene Muster bilden – der Typ `byte` reicht deshalb von 0 bis 255.

    Ein `int` hat 4 Byte = 32 Bit, also 2³² ≈ 4,29 Milliarden Muster. Die eine Hälfte steht für negative Zahlen, die andere für die Null und die positiven – daher die Grenzen −2.147.483.648 und +2.147.483.647.

    | Typ | Speicher | Typ | Speicher |
    |---|---|---|---|
    | `bool` | 1 Byte | `float` | 4 Byte |
    | `char` | 2 Byte | `double` | 8 Byte |
    | `int` | 4 Byte | `decimal` | 16 Byte |
    | `long` | 8 Byte | `string` | je nach Länge |

{{ lab("range", "Datentyp-Labor: Passt der Wert in den Typ?") }}

---

## 4.3 Den passenden Typ wählen

Meist kommst du mit `int`, `double`, `string` und `bool` aus. Drei Entscheidungen brauchen etwas Nachdenken – und sind beliebte Prüfungsfragen.

### Geld gehört in `decimal`

`double` ist schnell und für Messwerte ideal, rechnet intern aber **binär**. Viele Dezimalbrüche, die für uns harmlos aussehen, lassen sich binär nicht exakt darstellen – so wie sich ⅓ nicht exakt als Dezimalzahl schreiben lässt. Die Abweichungen sind winzig, bei Geld summieren sie sich aber zu falschen Cent-Beträgen:

```csharp
double a = 0.1 + 0.2;
Console.WriteLine(a);        // 0,30000000000000004

decimal b = 0.1m + 0.2m;
Console.WriteLine(b);        // 0,3
```

`decimal` rechnet dezimal, so wie wir auf Papier. Dafür ist es langsamer und braucht doppelt so viel Speicher – ein Preis, den man für korrekte Rechnungen gern zahlt.

??? info "Exkurs: Warum ist 0,1 + 0,2 nicht 0,3?"
    Im Dezimalsystem ist ⅓ = 0,3333… – die Ziffernfolge endet nie, irgendwo muss man abschneiden. Im Binärsystem trifft dasselbe Schicksal die 0,1: Sie ist binär 0,000110011001100… und endet ebenfalls nie.

    Ein `double` hat nur 64 Bit Platz und speichert deshalb einen Wert, der **ganz knapp neben** 0,1 liegt. Dasselbe gilt für 0,2. Addiert man die beiden winzigen Fehler, landet das Ergebnis knapp neben 0,3 – und genau das zeigt die Ausgabe.

    Das ist kein Fehler von C#: Python, Java und JavaScript rechnen genauso, weil alle denselben Standard (IEEE 754) verwenden.

### Nicht alles aus Ziffern ist eine Zahl

Mit einer Postleitzahl wie `01067` oder einer Telefonnummer rechnest du nie – niemand addiert zwei Postleitzahlen. Als `int` gespeichert, ginge außerdem die führende Null verloren: Aus `01067` würde `1067`. Solche Werte gehören in einen `string`.

Umgekehrt gilt: Ein Alter oder eine Stückzahl als `string` zu speichern, ist genauso falsch – mit `"3"` kann der Computer nicht rechnen.

### Typen beim Rechnen mischen

Beim Rechnen mit `+`, `-`, `*` und `/` darfst du ein `int` mit einem `double` oder einem `decimal` mischen – das Ergebnis hat dann den Kommatyp: `4.99m * 3` ist ein `decimal`. Nur `double` und `decimal` lassen sich **nicht** direkt miteinander verrechnen; das meldet der Compiler als Fehler.

```csharp
decimal einzelpreis = 4.99m;
int menge = 3;
decimal gesamt = einzelpreis * menge;    // decimal * int → decimal
Console.WriteLine(gesamt);               // 14,97
```

!!! info "Faustregel"
    Frag dich: **„Will ich damit rechnen?"** Nein → `string`. Ja: ganze Zahl → `int`, Geld → `decimal`, sonstige Kommazahl → `double`. Ja/Nein-Aussage → `bool`.

{{ widget("k4", "typwahl") }}

---

## 4.4 `var` und `const`

### `var` – der Compiler denkt mit

In `string name = "Ada";` steht die Information „das ist Text" eigentlich doppelt da: einmal im Typ, einmal im Literal. Mit **`var`** überlässt du dem Compiler, den Typ aus dem zugewiesenen Wert **abzuleiten**.

Wichtig: `var` ist nur eine Schreibabkürzung. Der Typ wird beim Build einmal festgelegt und bleibt für immer gleich – C# wird dadurch **nicht** dynamisch wie Python.

```csharp
var anzahl = 42;          // int – vom Compiler abgeleitet
var preis = 19.99m;       // decimal
var name = "Ada";         // string
anzahl = "viele";         // Fehler CS0029: string passt nicht in int
```

Weil der Typ aus dem Wert abgeleitet wird, braucht `var` **immer** sofort einen Wert: `var x;` allein ist ein Compilerfehler.

### `const` – Werte, die sich nie ändern

Manche Werte stehen fest: der Mehrwertsteuersatz, die Anzahl der Monate, die maximale Zahl an Login-Versuchen. Schreibst du davor **`const`**, bekommt die Variable ihren Wert bei der Deklaration und darf danach nicht mehr geändert werden.

```csharp
const decimal MwStSatz = 0.19m;   // Konstanten beginnen mit Großbuchstaben
decimal netto = 100m;
decimal steuer = netto * MwStSatz;
Console.WriteLine(steuer);        // 19,00

MwStSatz = 0.07m;                 // Fehler CS0131: Konstante kann nicht geändert werden
```

Konstanten haben zwei Vorteile. Sie machen Code **lesbar**: `MaxVersuche` sagt mehr als eine nackte `3` irgendwo im Programm. Und sie machen ihn **änderbar**: Ändert sich der Steuersatz, passt du genau eine Zeile an – statt zwanzig Stellen zu suchen.

Für dieses Modul gilt: Schreibe den Typ am Anfang **aus** (`int anzahl = 42;`). So trainierst du, in Datentypen zu denken; `var` lernst du lesen, weil es dir in fremdem Code ständig begegnet.

---

## 4.5 Werttypen und Referenztypen

Kopierst du ein Dokument am Kopierer, hast du zwei unabhängige Blätter. Schickst du dagegen einer Kollegin den **Link** zu einem geteilten Dokument, gibt es weiterhin nur eines – ändert sie etwas, siehst du es auch. Genau diese zwei Arten zu „kopieren" gibt es in C#.

### Werttypen: Die Variable enthält den Wert

Bei `int`, `double`, `decimal`, `bool` und `char` liegt der Wert **direkt** in der Variable. Eine Zuweisung kopiert ihn – danach gibt es zwei unabhängige Werte:

```csharp
int a = 5;
int b = a;                  // der Wert 5 wird kopiert
b = 99;
Console.WriteLine(a);       // 5   – a hat von der Änderung nichts mitbekommen
Console.WriteLine(b);       // 99
```

### Referenztypen: Die Variable enthält einen Verweis

Der einfachste Referenztyp ist ein **Array**, eine Liste mehrerer Werte desselben Typs: `int[] zahlen = { 1, 2, 3 };`. Auf einzelne Elemente greifst du per Index zu – er beginnt bei **0**: `zahlen[0]` ist die `1`, und `zahlen[0] = 99;` überschreibt sie. Mehr zu Arrays folgt in Kapitel 8.

Ein Array kann sehr groß sein. Es liegt deshalb nicht in der Variable selbst, sondern in einem eigenen Speicherbereich, dem **Heap**. In der Variable steht nur ein **Verweis** (eine Referenz) dorthin – der „Link". Eine Zuweisung kopiert nur diesen Verweis:

```csharp
int[] x = { 1, 2, 3 };
int[] y = x;                // der Verweis wird kopiert – nicht das Array!
y[0] = 99;
Console.WriteLine(x[0]);    // 99  – x und y zeigen auf dasselbe Array
```

```mermaid
flowchart LR
    subgraph V[Variablen]
        a["a = 5"]
        b["b = 99"]
        x["x"]
        y["y"]
    end
    subgraph H[Heap]
        arr["Array: 99, 2, 3"]
    end
    x --> arr
    y --> arr
```

| | Werttyp | Referenztyp |
|---|---|---|
| Die Variable enthält … | den **Wert selbst** | einen **Verweis** auf ein Objekt im Speicher (Heap) |
| `b = a` kopiert … | den **Wert** – zwei unabhängige Werte | den **Verweis** – beide zeigen auf **dasselbe** Objekt |
| Beispiele | `int`, `long`, `double`, `decimal`, `bool`, `char` | `string`, Arrays (`int[]`), später Objekte |

!!! warning "Die häufigste Überraschung"
    `int[] b = a;` erzeugt **kein zweites Array**. Es gibt weiterhin nur eines – mit zwei Namen. Wer eine echte Kopie braucht, muss ein neues Array anlegen und die Werte einzeln übertragen.

### Sonderfall `string`

Auch `string` ist ein Referenztyp – Texte können schließlich beliebig lang werden. Trotzdem verhält er sich beim Kopieren unauffällig, denn Strings sind **unveränderlich**: Jede „Änderung" erzeugt einen neuen String, der alte bleibt, wie er war.

```csharp
string s = "Hallo";
string t = s;               // beide zeigen auf denselben Text
t = t + " Welt";            // erzeugt einen NEUEN Text, t zeigt jetzt darauf
Console.WriteLine(s);       // Hallo
Console.WriteLine(t);       // Hallo Welt
```

??? info "Exkurs: Stack und Heap genauer"
    Der Speicher eines Programms hat zwei Bereiche. Der **Stack** (Stapel) ist klein, aufgeräumt und sehr schnell: Hier liegen die lokalen Variablen einer Methode. Endet die Methode, wird ihr Teil des Stapels sofort wieder freigegeben.

    Der **Heap** (Haufen) ist groß und flexibel: Hier liegen Objekte, deren Größe erst zur Laufzeit feststeht – Arrays, Texte, später eigene Objekte. Auf dem Stack liegt dann nur der Verweis auf die Stelle im Heap.

    Zeigt kein Verweis mehr auf ein Objekt im Heap, kann niemand es mehr erreichen. Der **Garbage Collector** der CLR (Kapitel 1) räumt solche Objekte von selbst weg – in C# musst du Speicher nie von Hand freigeben.

{{ widget("k4", "referenzkopie") }}

---

## 4.6 Gültigkeitsbereich und Standardwerte

### Wo eine Variable „lebt"

Ein Notizzettel auf deinem Schreibtisch hilft den Kollegen im Nachbarbüro nicht – sie sehen ihn nicht. Ähnlich ist es mit Variablen: Jede ist nur in dem **Block** bekannt, in dem sie deklariert wurde, also zwischen dessen geschweiften Klammern. Dieser Bereich heißt **Gültigkeitsbereich** (englisch *Scope*).

```csharp
int aussen = 1;
{
    int innen = 2;
    Console.WriteLine(aussen + innen);   // 3 – von innen sieht man nach außen
}
Console.WriteLine(innen);                // Fehler CS0103: innen ist hier nicht bekannt
```

Von **innen** sieht man also alles, was weiter **außen** deklariert wurde – umgekehrt nicht. Mit der schließenden Klammer endet das Leben von `innen`. Eine Variable, die in `Main` deklariert ist, gilt bis zum Ende von `Main`; man nennt sie **lokale Variable**.

Jetzt wirkt das noch wie eine Nebensache. Ab Kapitel 7 bildest du mit `if`, Schleifen und Methoden ständig neue Blöcke – dann entscheidet der Gültigkeitsbereich darüber, **wo** du eine Variable deklarieren musst.

### Standardwerte

Aus Abschnitt 4.1 weißt du: Eine lokale Variable hat ohne Zuweisung **keinen** Wert, der Compiler verbietet das Lesen. Anders ist es bei den Plätzen eines Arrays, das du mit einer festen Größe anlegst – sie bekommen automatisch den **Standardwert** ihres Typs:

```csharp
int[] punkte = new int[3];       // ein Array mit 3 Plätzen, noch ohne eigene Werte
Console.WriteLine(punkte[0]);    // 0

bool[] bestanden = new bool[2];
Console.WriteLine(bestanden[0]); // False
```

| Typ | Standardwert |
|---|---|
| `int`, `long` | `0` |
| `double`, `float`, `decimal` | `0` |
| `bool` | `false` (in der Ausgabe `False`) |
| `string` und andere Referenztypen | `null` – „zeigt auf nichts", siehe Kapitel 5 |

Merke dir die Zeile für `string`: Der Standardwert ist **nicht** der leere Text `""`, sondern `null`. Was das bedeutet und warum es Programme zum Absturz bringen kann, ist Thema von Kapitel 5.

!!! live "Live-Coding"
    Gemeinsam im Call, der Dozent teilt den Bildschirm:

    1. Variablen für einen Artikel anlegen (Bezeichnung, Preis als `decimal`, Bestand, lieferbar) und ausgeben.
    2. Absichtlich Fehler einbauen: `m`-Suffix weglassen, `'Text'` in einfachen Anführungszeichen – Fehlermeldungen gemeinsam lesen.
    3. `int b = a;` und `int[] y = x;` nebeneinander schreiben, jeweils die Kopie ändern, beide ausgeben.
    4. Haltepunkt setzen (++f9++), mit ++f10++ schrittweise ausführen und das Fenster **Lokal** beobachten.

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
