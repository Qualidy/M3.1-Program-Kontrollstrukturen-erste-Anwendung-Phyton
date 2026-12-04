# Kapitel 9 – Methoden

{{ fortschritt(9) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Programme in überschaubare **Anweisungsfolgen** gliedern und Logik in **Methoden** kapseln
- Methoden mit **Parametern** und **Rückgabewerten** schreiben und aufrufen
- Erklären, was bei der **Übergabe** von Werten passiert und wo Variablen einer Methode gültig sind
- Erklären, was eine **Signatur** ist, und **Überladung** im Überblick einordnen
- Eine kleine Anwendung nach dem Muster **Eingabe → Verarbeitung → Ausgabe** aufbauen, **dokumentieren** und **testen**
</div>

---

## So gehst du vor

1. Lies die Abschnitte 9.1 bis 9.6 und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Bearbeite die **Kurzübungen**.
3. Im **Praxis-Teil** arbeitest du mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe.
4. Schließe die Woche mit dem **Wochenrückblick-Quiz** ab.

!!! plenum "Gemeinsamer Einstieg"
    Im Praxis-Teil gestern stand der Block „fragen, prüfen, wiederholen" dreimal fast identisch im Programm.
    Schreib in den Chat: **Was passiert, wenn darin ein Fehler steckt – oder die Fehlermeldung anders lauten soll?**

---

## 9.1 Warum Methoden – und wie sie aufgebaut sind

Bisher stand dein gesamter Code in `Main`. Bei zwanzig Zeilen ist das in Ordnung, bei zweihundert findet niemand mehr etwas wieder. Dazu kommt das Problem aus dem Einstieg: Kopierter Code enthält kopierte Fehler – und jede Änderung muss an jeder Kopie einzeln erfolgen.

Eine **Methode** ist ein benannter Block von Anweisungen. Du schreibst ihn **einmal** und rufst ihn über seinen Namen **beliebig oft** auf.

=== "Vorher: alles in Main"

    ```csharp
    int flaecheBad = 2 * 3;
    Console.WriteLine("Bad: " + flaecheBad + " m²");
    int flaecheKueche = 3 * 4;
    Console.WriteLine("Küche: " + flaecheKueche + " m²");
    int flaecheFlur = 1 * 5;
    Console.WriteLine("Flur: " + flaecheFlur + " m²");
    ```

=== "Nachher: mit Methode"

    ```csharp
    static void Main(string[] args)
    {
        ZeigeFlaeche("Bad", 2, 3);          // Bad: 6 m²
        ZeigeFlaeche("Küche", 3, 4);        // Küche: 12 m²
        ZeigeFlaeche("Flur", 1, 5);         // Flur: 5 m²
    }

    static void ZeigeFlaeche(string raum, int laenge, int breite)
    {
        int flaeche = laenge * breite;
        Console.WriteLine(raum + ": " + flaeche + " m²");
    }
    ```

Soll die Ausgabe künftig „qm" statt „m²" lauten, änderst du in der zweiten Fassung **eine** Zeile. Methoden bringen damit drei Vorteile: **keine Wiederholungen**, ein `Main`, das sich liest wie ein **Inhaltsverzeichnis**, und Bausteine, die sich **einzeln testen** lassen.

Du benutzt Methoden schon seit Montag: `Console.WriteLine(...)`, `int.Parse(...)` und `Main` selbst. Neu ist nur, dass du jetzt eigene schreibst.

### Der Aufbau einer Methode

```csharp
internal class Program
{
    static void Main(string[] args)
    {
        int ergebnis = Addiere(3, 4);       // Aufruf
        Console.WriteLine(ergebnis);        // 7
    }

    // Methodenkopf: Modifizierer, Rückgabetyp, Name, Parameterliste
    static int Addiere(int a, int b)
    {
        int summe = a + b;                  // Rumpf
        return summe;                       // Ergebnis zurückgeben
    }
}
```

Die erste Zeile einer Methode heißt **Methodenkopf**. Er besteht aus vier Teilen:

| Teil | Im Beispiel | Bedeutung |
|---|---|---|
| **Modifizierer** | `static` | Die Methode lässt sich direkt aus `Main` aufrufen. Die Details folgen im OOP-Modul – bis dahin schreiben wir es immer dazu. |
| **Rückgabetyp** | `int` | Datentyp des Ergebnisses. Liefert die Methode nichts zurück, steht dort `void`. |
| **Name** | `Addiere` | PascalCase, beginnt mit einem Verb – `BerechneSumme`, `ZeigeMenue`, `IstGueltig`. |
| **Parameterliste** | `(int a, int b)` | Welche Werte die Methode erwartet. Leere Klammern `()`, wenn sie nichts braucht. |

Methoden stehen **in der Klasse neben `Main`** – nie in `Main` hinein. Ihre Reihenfolge ist egal, und jede Methode darf selbst weitere Methoden aufrufen.

!!! info "DRY – Don't Repeat Yourself"
    Wenn du Code **kopierst und leicht anpasst**, fehlt fast immer eine Methode. Was sich zwischen den Kopien unterscheidet, wird zum **Parameter**.

{{ widget("k9", "methodenkopf_cloze") }}

---

## 9.2 Aufruf, Parameter und Rückgabewert

Eine Methode zu schreiben bewirkt noch nichts – sie läuft erst, wenn sie **aufgerufen** wird. Was passiert bei `int ergebnis = Addiere(3, 4);` genau?

1. Das Programm **springt** aus `Main` in die Methode `Addiere`.
2. Die Parameter erhalten die übergebenen Werte: `a` wird 3, `b` wird 4.
3. Der Rumpf läuft von oben nach unten.
4. `return summe;` beendet die Methode und schickt den Wert 7 **zurück an die Aufrufstelle**.
5. Dort steht jetzt sinngemäß `int ergebnis = 7;` – `Main` läuft weiter.

### Parameter und Argumente

Die **Parameter** `a` und `b` sind die Platzhalter in der Definition. Die **Argumente** `3` und `4` sind die konkreten Werte beim Aufruf. Anzahl, Reihenfolge und Typen müssen zusammenpassen – sonst meldet der Compiler einen Fehler:

```csharp
Addiere(3, 4);          // passt: zwei int-Werte
Addiere(3);             // Fehler: ein Argument fehlt
Addiere("3", 4);        // Fehler: string passt nicht zum Parameter int
```

Als Argument darf alles stehen, was den passenden Typ liefert: ein Literal, eine Variable, eine Rechnung oder sogar ein weiterer Methodenaufruf – `Addiere(preis, 2 * menge)`.

### `return` und `void`

=== "Mit Rückgabewert"

    ```csharp
    static int Verdopple(int zahl)
    {
        return zahl * 2;
    }

    // Aufruf: Das Ergebnis wird weiterverwendet
    int doppelt = Verdopple(21);            // 42
    Console.WriteLine(Verdopple(5));        // 10 – direkt ausgeben geht auch
    ```

=== "Ohne Rückgabewert (void)"

    ```csharp
    static void ZeigeTrennlinie()
    {
        Console.WriteLine("--------------------");
    }

    // Aufruf: steht als eigene Anweisung
    ZeigeTrennlinie();
    ```

- `return` **beendet** die Methode sofort. Eine Methode mit Rückgabetyp muss auf jedem Weg mit `return wert;` enden.
- Eine Methode mit Rückgabewert **liefert** nur – sie gibt nichts aus. Wer das Ergebnis nicht speichert oder weiterverwendet, verliert es.
- Eine `void`-Methode **tut** etwas (zum Beispiel ausgeben), liefert aber nichts. `int x = ZeigeTrennlinie();` ist deshalb ein Fehler.

Enthält die Methode eine Verzweigung, braucht **jeder** Weg ein `return`:

```csharp
static string Bewerte(int punkte)
{
    if (punkte >= 50)
    {
        return "bestanden";     // Methode endet hier
    }
    return "nicht bestanden";   // wird nur erreicht, wenn die Bedingung falsch war
}
```

{{ widget("k9", "aufruf_trace") }}

---

## 9.3 Wertübergabe und lokale Variablen

Eine Methode soll den Punktestand verdoppeln. Sie rechnet richtig – und trotzdem steht danach der alte Wert da. Dieser Effekt überrascht fast jeden, der mit Methoden anfängt.

### Argumente werden kopiert

```csharp
static void Main(string[] args)
{
    int punkte = 10;
    VerdoppleFalsch(punkte);
    Console.WriteLine(punkte);          // 10 – unverändert!
}

static void VerdoppleFalsch(int zahl)
{
    zahl = zahl * 2;                    // ändert nur die Kopie
}
```

Argumente werden **kopiert**: Der Parameter `zahl` ist eine eigene Variable, die beim Aufruf den Wert 10 bekommt. Ändert die Methode ihren Parameter, bleibt die Variable des Aufrufers unverändert. Ein Ergebnis kommt nur über `return` zurück – richtig wäre also `punkte = Verdopple(punkte);` mit der Methode aus 9.2.

### Arrays als Parameter

Bei Referenztypen aus Kapitel 4 wird ebenfalls kopiert – aber nur der **Verweis**. Kopie und Original zeigen auf dasselbe Array, und Änderungen an den Elementen sind auch außerhalb sichtbar:

```csharp
static void Main(string[] args)
{
    int[] werte = { 1, 2, 3 };
    SetzeErstenAufNull(werte);
    Console.WriteLine(werte[0]);        // 0 – das Array wurde verändert
}

static void SetzeErstenAufNull(int[] zahlen)
{
    zahlen[0] = 0;                      // der kopierte Verweis zeigt auf dasselbe Array
}
```

### Lokale Variablen

Parameter und Variablen einer Methode sind **lokal**: Sie existieren nur, solange die Methode läuft, und sind außerhalb unbekannt. Das ist die Block-Regel aus Kapitel 7 – der Rumpf einer Methode ist ein Block.

| Frage | Antwort |
|---|---|
| Kennt `Main` die Variable `summe` aus `Addiere`? | Nein – der Compiler meldet, dass der Name nicht vorhanden ist. |
| Dürfen zwei Methoden je eine Variable `summe` haben? | Ja – es sind zwei völlig verschiedene Variablen. |
| Wie kommt ein Wert **hinein** in eine Methode? | Als Argument über einen Parameter. |
| Wie kommt ein Wert **heraus**? | Über `return`. |

Diese Abschottung ist gewollt: Eine Methode kann nicht versehentlich Variablen einer anderen verändern. Du musst beim Schreiben nur die Methode selbst im Kopf haben, nicht das ganze Programm.

??? info "Exkurs: `ref` und `out` – wenn die Methode doch das Original ändern soll"
    `out` kennst du von `int.TryParse(text, out zahl)`: Die Methode liefert ihr Ergebnis nicht nur per `return`, sondern schreibt zusätzlich in eine Variable des Aufrufers. Mit `ref` übergibst du eine Variable so, dass die Methode sie lesen **und** ändern kann:

    ```csharp
    static void Verdopple(ref int zahl)
    {
        zahl = zahl * 2;
    }

    // Aufruf: auch hier muss ref stehen
    int punkte = 10;
    Verdopple(ref punkte);          // punkte ist jetzt 20
    ```

    Für eigene Methoden ist `return` fast immer die klarere Lösung. `ref` und `out` begegnen dir vor allem in fertigen Bibliotheksmethoden.

---

## 9.4 Signatur und Überladung

Du hast `Addiere` für zwei ganze Zahlen geschrieben. Jetzt brauchst du dasselbe für drei Zahlen und für Kommazahlen. Müssen die Methoden `AddiereDrei` und `AddiereKommazahlen` heißen? Nein – sie dürfen alle `Addiere` heißen.

Die **Signatur** einer Methode besteht aus ihrem **Namen** und den **Typen ihrer Parameter in ihrer Reihenfolge**. Rückgabetyp und Parameternamen gehören **nicht** dazu.

Mehrere Methoden dürfen **denselben Namen** tragen, solange sich ihre Signaturen unterscheiden. Das heißt **Überladung** (*Overloading*); der Compiler wählt anhand der Argumente die passende Variante.

```csharp
static int Addiere(int a, int b)                { return a + b; }
static int Addiere(int a, int b, int c)         { return a + b + c; }   // andere Anzahl
static double Addiere(double a, double b)       { return a + b; }       // andere Typen

// Aufrufe:
Addiere(1, 2);         // erste Variante
Addiere(1, 2, 3);      // zweite Variante
Addiere(1.5, 2.5);     // dritte Variante
```

Du nutzt Überladung längst: `Console.WriteLine` gibt es für `string`, `int`, `double`, `bool` und viele weitere Typen. Deshalb musstest du nie eine Zahl von Hand in Text umwandeln, bevor du sie ausgegeben hast.

Was neben `static int Addiere(int a, int b)` erlaubt ist:

| Zweite Methode | Erlaubt? | Begründung |
|---|---|---|
| `static int Addiere(int a, int b, int c)` | ja | andere **Anzahl** von Parametern |
| `static double Addiere(double a, double b)` | ja | andere **Typen** |
| `static double Addiere(int a, int b)` | **nein** | nur der Rückgabetyp unterscheidet sich |
| `static int Addiere(int x, int y)` | **nein** | nur die Parameternamen unterscheiden sich |

!!! warning "Nur der Rückgabetyp reicht nicht"
    Zwei Methoden, die sich **nur im Rückgabetyp** oder **nur in den Parameternamen** unterscheiden, haben dieselbe Signatur – der Compiler meldet einen Fehler. Er könnte beim Aufruf `Addiere(1, 2)` nicht entscheiden, welche gemeint ist.

Überlade nur Methoden, die **dasselbe tun** – nur mit anderen Eingaben. Tun zwei Methoden Verschiedenes, verdienen sie verschiedene Namen.

??? info "Exkurs: Optionale Parameter"
    Manchmal unterscheiden sich zwei Überladungen nur darin, dass eine einen Wert vorgibt. Dafür gibt es eine Abkürzung – ein Parameter mit **Standardwert**:

    ```csharp
    static void Begruesse(string name, string gruss = "Hallo")
    {
        Console.WriteLine(gruss + ", " + name + "!");
    }

    Begruesse("Mia");                   // Hallo, Mia!
    Begruesse("Mia", "Guten Morgen");   // Guten Morgen, Mia!
    ```

    Optionale Parameter stehen immer **am Ende** der Parameterliste.

{{ widget("k9", "ueberladung_sort") }}

---

## 9.5 Ein Programm mit Methoden strukturieren

Wie zerlegt man ein Programm sinnvoll in Methoden? Die beste Vorlage kennst du seit Kapitel 2: das **EVA-Prinzip**. Ein gut gegliedertes Programm zeigt es direkt im Code: `Main` enthält nur die Abfolge der Schritte, die Details stecken in **Eingabe-**, **Verarbeitungs-** und **Ausgabe-Methoden**.

| Art | Aufgabe | Typische Namen | Nutzt `Console`? |
|---|---|---|---|
| **Eingabe** | fragt, prüft, liefert einen gültigen Wert | `LiesGanzzahl`, `LiesPreis` | ja |
| **Verarbeitung** | rechnet oder entscheidet, liefert ein Ergebnis | `BerechneFlaeche`, `IstVolljaehrig` | **nein** |
| **Ausgabe** | zeigt Ergebnisse an | `ZeigeErgebnis`, `ZeigeMenue` | ja |

Verarbeitungs-Methoden kommen ohne `Console` aus – so kannst du sie mit festen Werten testen (Abschnitt 9.6) und später in einem Programm mit Fenstern statt Konsole wiederverwenden.

```csharp
static void Main(string[] args)
{
    int laenge = LiesGanzzahl("Länge in m: ");          // Eingabe
    int breite = LiesGanzzahl("Breite in m: ");
    int flaeche = BerechneFlaeche(laenge, breite);      // Verarbeitung
    Console.WriteLine("Fläche: " + flaeche + " m²");    // Ausgabe
}

static int BerechneFlaeche(int laenge, int breite)
{
    return laenge * breite;
}

// Fragt so lange, bis eine gültige ganze Zahl eingegeben wurde
static int LiesGanzzahl(string frage)
{
    int zahl;
    bool gueltig;
    do
    {
        Console.Write(frage);
        gueltig = int.TryParse(Console.ReadLine(), out zahl);
        if (!gueltig)
        {
            Console.WriteLine("Bitte eine ganze Zahl eingeben.");
        }
    } while (!gueltig);
    return zahl;
}
```

`LiesGanzzahl` ist das Muster aus Kapitel 8 – ab jetzt schreibst du es **einmal** und verwendest es in jedem Programm. Der Parameter `frage` macht die Methode flexibel: Derselbe Code fragt einmal nach der Länge und einmal nach der Breite.

Beim Entwickeln gehst du am besten **von oben nach unten** vor: Schreibe zuerst `Main` so, als gäbe es die Methoden schon. Lege dann jede Methode mit einem vorläufigen Rumpf an (zum Beispiel `return 0;`), damit das Programm baut, und fülle die Rümpfe einen nach dem anderen.

!!! live "Live-Coding"
    1. Ausgangspunkt: Brutto-Berechnung für drei Artikel – dreimal kopierter Code in `Main`.
    2. Methode `BerechneBrutto(double netto)` herausziehen und dreimal aufrufen.
    3. Zweiten Parameter `steuersatz` ergänzen – was meldet der Compiler an den Aufrufstellen?
    4. Mit ++f11++ im Debugger in die Methode hineinspringen und die lokalen Variablen beobachten.

---

## 9.6 Dokumentieren und testen

Ein Programm ist nicht fertig, wenn es läuft – sondern wenn jemand anderes es **verstehen** kann und du **belegen** kannst, dass es richtig rechnet. Genau das wird auch in der Abschlussprüfung von dir erwartet.

### Dokumentieren

Gute Namen sind die halbe Dokumentation: `BerechneFlaeche(laenge, breite)` braucht kaum eine Erklärung. Dazu kommen zwei Arten von Kommentaren:

```csharp
// Programm:  Flächenrechner
// Zweck:     Berechnet die Fläche eines rechteckigen Raums in m²
// Autor:     Mia Beispiel, 04.12.2026

// Liefert die Fläche eines Rechtecks. Erwartet Länge und Breite in ganzen Metern.
static int BerechneFlaeche(int laenge, int breite)
{
    return laenge * breite;
}
```

- Ein **Kopfkommentar** am Anfang der Datei: Was tut das Programm, von wem und von wann ist es?
- **Ein Satz über jeder Methode**: Was liefert oder tut sie, was erwartet sie? Nicht *wie* – das steht im Code.

### Testen

Weil Verarbeitungs-Methoden nur Werte entgegennehmen und zurückgeben, kannst du sie ohne Tipparbeit prüfen: Du rufst sie mit **festen Werten** auf, deren Ergebnis du von Hand ausgerechnet hast.

```csharp
Console.WriteLine(BerechneFlaeche(3, 4));   // erwartet: 12 – Normalfall
Console.WriteLine(BerechneFlaeche(1, 1));   // erwartet: 1  – kleinster sinnvoller Wert
Console.WriteLine(BerechneFlaeche(0, 5));   // erwartet: 0  – Grenzfall
```

Die Testfälle leitest du wie in Kapitel 7 ab: **Normalfall**, **Grenzwerte**, **Fehleingaben**. Eingabe-Methoden wie `LiesGanzzahl` testest du von Hand – mit `abc`, einer leeren Eingabe und einer gültigen Zahl. Alles zusammen trägst du in ein **Testprotokoll** ein: Eingabe, erwartetes Ergebnis, tatsächliches Ergebnis, in Ordnung ja/nein.

Die häufigsten Compilerfehler rund um Methoden sind schnell behoben, wenn man sie einmal gesehen hat: ein fehlendes oder leeres `return` in einer Methode mit Rückgabetyp, ein Ergebnis im falschen Typ gespeichert, zu viele oder zu wenige Argumente.

??? info "Exkurs: Kurzschreibweise mit `=>`"
    Besteht eine Methode aus einer einzigen Rückgabe, lässt sie sich in einer Zeile schreiben:

    ```csharp
    static int BerechneFlaeche(int laenge, int breite) => laenge * breite;
    ```

    Das ist dieselbe Methode wie oben – ohne geschweifte Klammern und ohne `return`. Du wirst diese Form in fremdem Code oft sehen; für den Anfang ist die ausführliche Schreibweise besser lesbar.

{{ widget("k9", "methoden_bughunt") }}

---

## Kurzübungen

{{ task(file="tasks/k9_01.yaml") }}

{{ task(file="tasks/k9_02.yaml") }}

{{ task(file="tasks/k9_03.yaml") }}

---

## Praxis-Teil

{{ praxis("k9") }}

---

## Kapitel-Quiz

Der Wochenrückblick: Fragen aus der ganzen Woche.

{{ widget("k9", "abschlussquiz") }}
