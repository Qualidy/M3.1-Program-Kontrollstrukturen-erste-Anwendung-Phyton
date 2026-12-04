# Kapitel 8 – Schleifen

{{ fortschritt(8) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Wiederholte Abläufe mit **`while`**, **`do-while`**, **`for`** und **`foreach`** programmieren
- **Arrays** und Texte Element für Element durchlaufen
- Schleifen mit **`break`** vorzeitig beenden und mit **`continue`** einen Durchlauf überspringen
- Typische Schleifenfehler **erkennen und vermeiden**
- Entscheiden, **welche Schleife** zu welcher Aufgabe passt
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Bearbeite die **Kurzübungen** der Reihe nach – von Grundlagen bis Experte.
3. Im **Praxis-Teil** arbeitest du mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Die Zahlen von 1 bis 5 gibst du mit fünf `Console.WriteLine` aus. **Und wenn es 5.000 sein sollen – oder so viele, wie der Benutzer eingibt?**
    Schreib in den Chat: Wo begegnet dir im Alltag das Muster „Wiederhole, bis …" oder „Für jedes … tue …"?

---

## 8.1 `while` und `do-while`

Bisher lief jedes Programm einmal von oben nach unten durch. Viele Aufgaben bestehen aber aus Wiederholungen: so lange fragen, bis die Eingabe stimmt; jede Rechnung eines Monats prüfen; von 10 herunterzählen. Den Code dafür zu kopieren scheitert spätestens, wenn die Anzahl erst zur Laufzeit feststeht.

Eine **Schleife** wiederholt einen Block von Anweisungen, **solange** eine Bedingung wahr ist. Der Block heißt **Rumpf**, ein einzelner Durchgang **Durchlauf** (oder *Iteration*).

### `while` – erst prüfen, dann ausführen

Bei `while` steht die Bedingung am Anfang – die Schleife ist **kopfgesteuert**. Ist die Bedingung schon beim ersten Prüfen falsch, läuft der Rumpf **kein einziges Mal**.

```csharp
int zahl = 3;                   // Startwert
while (zahl > 0)                // Bedingung: wird VOR jedem Durchlauf geprüft
{
    Console.WriteLine(zahl);    // 3, dann 2, dann 1
    zahl--;                     // Veränderung – ohne diese Zeile: Endlosschleife!
}
Console.WriteLine("Start!");    // erst hier geht es weiter, wenn zahl > 0 falsch ist
```

Jede Schleife braucht drei Dinge: einen **Startwert**, eine **Bedingung** und eine **Veränderung**, die die Bedingung irgendwann falsch macht. Fehlt eines davon, läuft die Schleife gar nicht – oder für immer.

### `do-while` – erst ausführen, dann prüfen

Bei `do-while` steht die Bedingung am Ende – die Schleife ist **fußgesteuert**. Der Rumpf läuft deshalb **mindestens einmal**. Das passt genau auf Eingaben: Du musst erst fragen, bevor du prüfen kannst, ob die Antwort brauchbar ist.

```csharp
int alter;
bool gueltig;
do
{
    Console.Write("Wie alt bist du? ");
    gueltig = int.TryParse(Console.ReadLine(), out alter);
    if (!gueltig)
    {
        Console.WriteLine("Das war keine ganze Zahl.");
    }
} while (!gueltig);             // Achtung: hier steht ein Semikolon
```

Lies die letzte Zeile als „wiederhole, solange die Eingabe **nicht** gültig ist". Dieses Muster – **fragen, prüfen, wiederholen** – brauchst du ab jetzt in jedem Programm, das Zahlen einliest.

Im `do-while`-Beispiel sind `alter` und `gueltig` **vor** dem `do` deklariert: Die Bedingung hinter `while` steht außerhalb des Blocks und kennt nur Variablen von dort. Soll die Zahl zusätzlich in einem Bereich liegen, hängst du die Prüfung mit `&&` an: `gueltig = int.TryParse(Console.ReadLine(), out alter) && alter >= 0 && alter <= 120;`

```mermaid
flowchart LR
    subgraph W["while – kopfgesteuert"]
        direction TB
        W1([Start]) --> W2{Bedingung<br>wahr?}
        W2 -- ja --> W3[Rumpf ausführen]
        W3 --> W2
        W2 -- nein --> W4([weiter])
    end
    subgraph D["do-while – fußgesteuert"]
        direction TB
        D1([Start]) --> D3[Rumpf ausführen]
        D3 --> D2{Bedingung<br>wahr?}
        D2 -- ja --> D3
        D2 -- nein --> D4([weiter])
    end
```

!!! live "Live-Coding"
    1. Start mit `int.Parse(Console.ReadLine())` – mit der Eingabe `abc` zum Absturz bringen.
    2. Auf `int.TryParse` umstellen und `do-while` darum legen.
    3. Erweitern: Die Zahl muss zusätzlich zwischen 0 und 120 liegen.

??? info "Exkurs: `while (true)` – die Schleife ohne Ende"
    Manchmal steht die Abbruchbedingung weder am Anfang noch am Ende, sondern mittendrin. Dann schreiben viele Entwickler eine absichtliche Endlosschleife und verlassen sie mit `break` (Abschnitt 8.4):

    ```csharp
    while (true)
    {
        Console.Write("Befehl (ende zum Beenden): ");
        string? eingabe = Console.ReadLine();
        if (eingabe == "ende")
        {
            break;                  // einziger Ausgang aus der Schleife
        }
        Console.WriteLine("Du hast eingegeben: " + eingabe);
    }
    ```

    Das ist erlaubt und üblich – solange es **genau einen** gut sichtbaren Ausgang gibt.

{{ widget("k8", "while_trace") }}

---

## 8.2 Die `for`-Schleife

Beim Zählen mit `while` stehen Startwert, Bedingung und Veränderung an drei verschiedenen Stellen – und die Veränderung vergisst man leicht. Wenn du **vorher weißt, wie oft** wiederholt wird, ist `for` die erste Wahl: Alle drei Teile stehen in **einer** Zeile, getrennt durch Semikolons.

```csharp
for (int i = 1; i <= 5; i++)
{
    Console.WriteLine(i);       // 1, 2, 3, 4, 5
}
```

| Teil | Im Beispiel | Wann wird er ausgeführt? |
|---|---|---|
| **Initialisierung** | `int i = 1` | **einmal**, ganz am Anfang |
| **Bedingung** | `i <= 5` | **vor jedem** Durchlauf – bei `false` ist Schluss |
| **Schritt** | `i++` | **nach jedem** Durchlauf |

Der Ablauf ist also: Initialisierung → Bedingung → Rumpf → Schritt → Bedingung → Rumpf → Schritt → … Nach dem fünften Durchlauf wird `i` zu 6, die Bedingung `6 <= 5` ist falsch, und das Programm macht hinter der Schleife weiter.

Die Zählvariable heißt traditionell `i` und existiert nur innerhalb der Schleife. Schleifen lassen sich auch **verschachteln**: Steht eine Schleife im Rumpf einer anderen, läuft die innere bei **jedem** Durchlauf der äußeren komplett durch – bei 3 äußeren und 4 inneren Durchläufen also 12-mal. Die beiden Zählvariablen brauchen dann verschiedene Namen (z. B. `zeile` und `spalte`).

### Rückwärts, in Schritten, mit Summe

Die drei Teile kannst du frei wählen. `for (int i = 10; i >= 1; i--)` zählt **rückwärts** von 10 bis 1, `for (int i = 0; i <= 20; i += 5)` zählt in **Fünferschritten** (0, 5, 10, 15, 20).

Oft soll eine Schleife etwas **aufsammeln**. Dafür legst du **vor** der Schleife eine Variable mit dem Startwert an und veränderst sie in jedem Durchlauf:

```csharp
int summe = 0;                  // Sammelvariable – muss VOR der Schleife stehen
for (int i = 1; i <= 100; i++)
{
    summe += i;                 // in jedem Durchlauf kommt i dazu
}
Console.WriteLine(summe);       // 5050
```

Stünde `int summe = 0;` **im** Rumpf, würde die Variable in jedem Durchlauf neu angelegt – und wäre nach der Schleife gar nicht mehr bekannt.

### Verschachtelte Schleifen

Für alles Tabellenartige – Zeilen und Spalten – brauchst du eine Schleife in einer Schleife. Die äußere bestimmt die Zeile, die innere läuft für jede Zeile alle Spalten durch:

```csharp
for (int zeile = 1; zeile <= 3; zeile++)
{
    for (int spalte = 1; spalte <= 4; spalte++)
    {
        Console.Write(zeile * spalte + " ");
    }
    Console.WriteLine();        // Zeile abschließen
}
// Ausgabe:
// 1 2 3 4
// 2 4 6 8
// 3 6 9 12
```

Probiere im Labor aus – **erst vorhersagen, dann einstellen**:

1. `0`, `<`, `5`, Schritt `1`: Wie viele Durchläufe – und welchen Wert hat `i` danach?
2. Ändere nur die Bedingung auf `<=`. Was ändert sich?
3. Zähle rückwärts von 10 bis 1.
4. Was passiert bei Schrittweite `0`?

{{ lab("loop", "for-Schleife ausprobieren") }}

---

## 8.3 Arrays durchlaufen: `for` und `foreach`

Ein Wetterdienst speichert die Temperaturen eines Monats. Dreißig einzelne Variablen `tag1` bis `tag30` wären unbrauchbar – dafür gibt es das **Array** aus Kapitel 4: viele Werte desselben Typs unter **einem** Namen, angesprochen über den **Index**.

```csharp
int[] temperaturen = { 18, 21, 19, 24 };

Console.WriteLine(temperaturen[0]);         // 18 – der Index beginnt bei 0
Console.WriteLine(temperaturen.Length);     // 4  – Anzahl der Elemente
Console.WriteLine(temperaturen[temperaturen.Length - 1]);   // 24 – das letzte Element
```

`Length` liefert die **Anzahl** der Elemente. Weil der Index bei 0 beginnt, hat das letzte Element den Index `Length - 1`. Erst mit Schleifen werden Arrays richtig nützlich: Der Code bleibt gleich, egal ob vier oder vierhundert Werte darin stehen.

### `for` mit Index

Die Zählvariable dient als Index. Die Standardform lautet: bei `0` beginnen, laufen **solange `i < Length`**.

```csharp
int hoechste = temperaturen[0];             // Startwert: das erste Element
for (int i = 1; i < temperaturen.Length; i++)
{
    if (temperaturen[i] > hoechste)
    {
        hoechste = temperaturen[i];         // neuen Höchstwert merken
    }
}
Console.WriteLine(hoechste);                // 24
```

### `foreach` – jedes Element genau einmal

Brauchst du den Index gar nicht, geht es kürzer. Mit `foreach` besuchst du **jedes Element** genau einmal – ohne Zähler und Grenzen. Lies es wie einen Satz: „**Für jede** `temperatur` **in** `temperaturen` …"

```csharp
foreach (int temperatur in temperaturen)
{
    Console.WriteLine(temperatur + " Grad");    // 18 Grad, 21 Grad, 19 Grad, 24 Grad
}
```

Das funktioniert auch mit den Zeichen (`char`) eines `string` – ein Text ist für `foreach` eine Folge einzelner Zeichen:

```csharp
string wort = "Schleife";
int anzahlE = 0;
foreach (char zeichen in wort)
{
    if (zeichen == 'e')
    {
        anzahlE++;
    }
}
Console.WriteLine(anzahlE);                 // 2
```

| | `for` mit Index | `foreach` |
|---|---|---|
| Position bekannt? | ja, über `i` | nein |
| Elemente ändern? | ja: `zahlen[i] = 0;` | nein – die Schleifenvariable ist nur zum Lesen |
| Nur einen Teil durchlaufen? | ja, über Start und Bedingung | nein, immer alle |
| Fehleranfällig? | Grenzen können falsch sein | praktisch nicht |

Brauchst du die **Position** oder willst du Elemente **ändern**, nimm `for` mit Index. Der Index beginnt bei **0** und endet bei `Length - 1`. In allen anderen Fällen ist `foreach` die sicherere Wahl.

!!! warning "Über das Ende hinaus"
    `temperaturen[4]` gibt es bei vier Elementen nicht. Der Compiler bemerkt das nicht – das Programm stürzt erst zur Laufzeit mit einer **`IndexOutOfRangeException`** ab.

??? info "Exkurs: Warum beginnt das Zählen bei 0?"
    Der Index sagt nicht „das wievielte Element", sondern **wie weit** ein Element vom Anfang des Arrays entfernt ist. Das erste Element liegt direkt am Anfang – Abstand 0. Das zweite liegt ein Element weiter – Abstand 1.

    Der Computer berechnet die Speicheradresse eines Elements als *Anfang + Index × Größe eines Elements*. Mit dem Start bei 0 geht diese Rechnung ohne Korrektur auf. Fast alle verbreiteten Sprachen (C, Java, Python, JavaScript) zählen deshalb ab 0.

---

## 8.4 `break` und `continue`

Du suchst in tausend Bestellungen eine bestimmte Nummer und findest sie an dritter Stelle. Die restlichen 997 noch zu prüfen wäre Zeitverschwendung. Für solche Fälle gibt es zwei Anweisungen, die in den normalen Ablauf einer Schleife eingreifen.

### `break` – die Schleife sofort verlassen

`break` beendet die **gesamte Schleife** sofort. Das Programm macht hinter der schließenden Klammer weiter.

```csharp
int[] bestellungen = { 120, 85, 310, 45, 500 };
int gesucht = 310;
int position = -1;                          // -1 bedeutet: (noch) nicht gefunden

for (int i = 0; i < bestellungen.Length; i++)
{
    if (bestellungen[i] == gesucht)
    {
        position = i;
        break;                              // gefunden – der Rest interessiert nicht mehr
    }
}
Console.WriteLine(position);                // 2
```

### `continue` – nur diesen Durchlauf überspringen

`continue` überspringt den **Rest des aktuellen Durchlaufs** und macht mit dem nächsten weiter. Bei `for` wird vorher noch der Schritt ausgeführt.

```csharp
for (int i = 1; i <= 6; i++)
{
    if (i % 2 == 0)
    {
        continue;                           // gerade Zahlen überspringen
    }
    Console.WriteLine(i);                   // 1, 3, 5
}
```

| | `break` | `continue` |
|---|---|---|
| Wirkung | beendet die **ganze** Schleife | beendet nur den **aktuellen** Durchlauf |
| Danach geht es weiter … | hinter der Schleife | mit dem nächsten Durchlauf |
| Typischer Einsatz | Suche abbrechen, sobald etwas gefunden ist | einzelne Werte auslassen |

!!! warning "Sparsam einsetzen"
    Viele `break` und `continue` machen eine Schleife schwer lesbar. Nutze sie dort, wo sie den Code **einfacher** machen – z. B. um eine Suche zu beenden, sobald etwas gefunden wurde. In verschachtelten Schleifen wirken beide nur auf die **innerste** Schleife.

{{ widget("k8", "break_continue_trace") }}

---

## 8.5 Typische Fehler

Schleifenfehler sind tückisch: Der Compiler ist meist zufrieden, und das Programm läuft – nur einmal zu oft, einmal zu wenig oder ohne Ende. Drei Fehler passieren fast jedem.

### Die Endlosschleife

Die Veränderung fehlt oder läuft in die falsche Richtung. Die Bedingung bleibt für immer wahr, das Programm „hängt". In der Konsole brichst du es mit ++ctrl+c++ ab.

```csharp
int i = 1;
while (i <= 5)
{
    Console.WriteLine(i);       // gibt endlos 1 aus
                                // i++ fehlt – die Bedingung bleibt für immer wahr
}
```

### Der Off-by-one-Fehler

Ein Durchlauf zu viel oder zu wenig – meist durch `<=` statt `<` oder einen falschen Startwert. Bei Arrays endet das mit einem Absturz:

```csharp
int[] zahlen = { 4, 8, 15 };
for (int i = 0; i <= zahlen.Length; i++)    // <= ist ein Durchlauf zu viel
{
    Console.WriteLine(zahlen[i]);           // 4. Durchlauf: IndexOutOfRangeException
}
```

### Das Semikolon nach dem Schleifenkopf

Ein Semikolon direkt hinter der Bedingung ist ein **leerer Rumpf**. Der Block darunter gehört dann nicht mehr zur Schleife.

```csharp
int k = 0;
while (k < 3);                  // Semikolon = leerer Rumpf → Endlosschleife
{
    Console.WriteLine(k);       // wird nie erreicht
    k++;
}
```

Visual Studio unterstreicht ein solches Semikolon grün – nimm diese Warnung ernst.

!!! info "Grenzfälle prüfen"
    Frage dich bei jeder Schleife: Was ist der **erste** Wert, was der **letzte**? Was passiert bei **null** Durchläufen? Bei einem Array mit 3 Elementen sind die Indizes `0`, `1`, `2` – deshalb `i < zahlen.Length`.

??? info "Exkurs: Einer Schleife im Debugger zusehen"
    Wenn eine Schleife nicht tut, was sie soll, hilft Zusehen mehr als Grübeln:

    1. Klicke links neben die Zeile des Schleifenkopfs – ein roter Punkt erscheint (**Haltepunkt**, auch mit ++f9++).
    2. Starte mit ++f5++. Das Programm hält an dieser Zeile an.
    3. Mit ++f10++ führst du jeweils **eine** Zeile aus. Im Fenster **Lokal** siehst du, wie sich die Zählvariable verändert.
    4. Mit ++shift+f5++ beendest du das Debuggen.

    So erkennst du sofort, ob die Schleife einmal zu oft läuft oder die Zählvariable sich gar nicht bewegt.

{{ widget("k8", "schleifen_bughunt") }}

---

## 8.6 Welche Schleife wann?

Grundsätzlich lässt sich jede Schleife durch jede andere ersetzen – dieselbe Aufgabe, zwei Schreibweisen:

=== "for"

    ```csharp
    for (int i = 1; i <= 3; i++)
    {
        Console.WriteLine(i);
    }
    ```

=== "while"

    ```csharp
    int i = 1;
    while (i <= 3)
    {
        Console.WriteLine(i);
        i++;
    }
    ```

Die Wahl ist also keine Frage von richtig oder falsch, sondern der **Lesbarkeit**: Die passende Schleife zeigt dem Leser sofort, was gemeint ist.

| Situation | Schleife |
|---|---|
| Anzahl der Durchläufe steht **vorher fest** („10-mal", „von 1 bis n") | `for` |
| **Jedes Element** eines Arrays oder jedes Zeichen eines Textes | `foreach` |
| Wiederholen, **solange** etwas gilt – eventuell auch gar nicht | `while` |
| **Mindestens einmal** ausführen, danach prüfen (Eingaben, Menüs) | `do-while` |

Zwei Fragen führen fast immer zur richtigen Wahl: **„Weiß ich vorher, wie oft?"** – dann `for` oder `foreach`. Wenn nicht: **„Muss der Rumpf mindestens einmal laufen?"** – dann `do-while`, sonst `while`.

Im Pseudocode erkennst du die Schleifen an ihren Schlüsselwörtern wieder: `SOLANGE bedingung … ENDE SOLANGE` wird zu `while`, `WIEDERHOLE … SOLANGE bedingung` zu `do-while` und `FÜR i VON 1 BIS n` zu `for`.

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
