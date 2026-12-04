# Kapitel 7 – Verzweigungen

{{ fortschritt(7) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Mit **`if`**, **`else`** und **`else if`** Entscheidungen programmieren
- Bedingungen **kombinieren** oder **verschachteln** und typische Fehler vermeiden
- Mit **`switch`** zwischen festen Werten unterscheiden
- Entscheiden, wann `if`, wann `switch` und wann der **ternäre Operator** passt
- Aus den Pfaden einer Verzweigung **Testfälle** ableiten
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

## 7.1 `if` und `else`

Alle Programme der letzten Tage hatten etwas gemeinsam: Jede Zeile wurde genau einmal ausgeführt, von oben nach unten. Ein Geldautomat, der **immer** Geld ausgibt – egal, ob die PIN stimmt –, wäre aber unbrauchbar. Programme müssen auf Situationen **reagieren** können.

Genau das leistet eine **Verzweigung**: Abhängig von einer Bedingung nimmt das Programm den einen oder den anderen Weg. Die Bedingungen dafür kannst du seit Kapitel 6 formulieren – jetzt hängen wir Konsequenzen daran.

```mermaid
flowchart TD
    A([Alter einlesen]) --> B{"alter >= 18 ?"}
    B -- ja --> C[Ausgabe: volljährig]
    B -- nein --> D[Ausgabe: minderjährig]
    C --> E([weiter im Programm])
    D --> E
```

Das Muster kennst du aus dem Pseudocode in Kapitel 2. In C# sieht es fast genauso aus:

=== "Pseudocode"

    ```text
    WENN alter >= 18 DANN
        AUSGABE "Du bist volljährig."
    SONST
        AUSGABE "Du bist minderjährig."
    ENDE WENN
    ```

=== "C#"

    ```csharp
    if (alter >= 18)
    {
        Console.WriteLine("Du bist volljährig.");
    }
    else
    {
        Console.WriteLine("Du bist minderjährig.");
    }
    ```

Die **Bedingung** steht in runden Klammern, der **Block** in geschweiften. Ist die Bedingung wahr, läuft der `if`-Block, sonst der `else`-Block – es wird also immer **genau einer** der beiden ausgeführt. Danach geht das Programm hinter der letzten Klammer normal weiter.

Als Bedingung eignet sich alles aus Kapitel 6, was einen Wahrheitswert liefert: ein Vergleich, eine Verknüpfung mit `&&` oder `||`, eine `bool`-Variable.

!!! warning "Nur `bool` ist erlaubt"
    C# akzeptiert **keine Zahlen** als Bedingung. `if (anzahl)` ist ein Compilerfehler – schreibe, was du meinst: `if (anzahl > 0)`. Eine `bool`-Variable darfst du dagegen direkt verwenden: `if (hatTicket)` statt `if (hatTicket == true)`.

### `if` ohne `else`

Der `else`-Teil ist freiwillig. Soll nur **zusätzlich** etwas passieren, lässt du ihn weg – trifft die Bedingung nicht zu, wird der Block einfach übersprungen:

```csharp
int bestellwert = 120;
int versand = 5;

if (bestellwert >= 100)
{
    versand = 0;
    Console.WriteLine("Gratisversand!");
}

Console.WriteLine("Versand: " + versand + " Euro");   // Versand: 0 Euro
```

### Variablen und Blöcke

Eine Variable, die du **in** einem Block deklarierst, gilt nur bis zu dessen schließender Klammer – brauchst du sie danach noch, deklariere sie **vor** dem `if`. Im Beispiel oben steht `versand` deshalb vor der Verzweigung: Sie bekommt einen Startwert, und der Block ändert ihn nur bei Bedarf.

---

## 7.2 Mehrere Fälle: `else if`

Die Welt besteht selten aus nur zwei Möglichkeiten. Eine Wetter-App soll je nach Temperatur einen anderen Hinweis zeigen: Frost, kühl oder mild. Dafür hängst du weitere Bedingungen mit **`else if`** an:

```csharp
int temperatur = 8;
string hinweis;

if (temperatur < 0)
{
    hinweis = "Frost – Glättegefahr";
}
else if (temperatur < 15)
{
    hinweis = "kühl – Jacke mitnehmen";
}
else
{
    hinweis = "mild";
}

Console.WriteLine(hinweis);   // kühl – Jacke mitnehmen
```

C# prüft die Bedingungen **von oben nach unten** und führt den **ersten** Block aus, dessen Bedingung zutrifft. Alle weiteren werden übersprungen – auch wenn ihre Bedingung ebenfalls wahr wäre. Das abschließende `else` fängt alles auf, was vorher nicht gepasst hat.

Deshalb genügt in der zweiten Bedingung `temperatur < 15`. Dass es mindestens 0 Grad sind, steht schon fest – sonst wäre das Programm gar nicht bis hierher gekommen. Geh den Notenrechner mit 73 Punkten Schritt für Schritt durch:

{{ widget("k7", "notenrechner") }}

### Die Reihenfolge entscheidet

Weil die erste passende Bedingung gewinnt, kann eine falsche Reihenfolge ganze Zweige unerreichbar machen:

```csharp
int punkte = 95;

if (punkte >= 60)
{
    Console.WriteLine("befriedigend");     // wird ausgegeben – 95 >= 60 stimmt ja
}
else if (punkte >= 90)
{
    Console.WriteLine("sehr gut");         // wird nie erreicht
}
```

!!! warning "Vom Speziellen zum Allgemeinen"
    Sortiere die Bedingungen so, dass der **engste Fall zuerst** kommt: bei „größer als" mit dem größten Grenzwert beginnen, bei „kleiner als" mit dem kleinsten. Der Compiler warnt hier nicht – den Fehler findest du nur durch Testen.

---

## 7.3 Bedingungen kombinieren – und typische Fehler

Am Einlass eines Konzerts gelten zwei Regeln: mindestens 18 Jahre **und** ein Ticket. Hängt eine Entscheidung von mehreren Dingen ab, hast du zwei Möglichkeiten.

### Kombinieren oder verschachteln?

Du kannst die Bedingungen mit `&&` oder `||` zu **einer** zusammenfassen – oder zwei `if` ineinander **verschachteln**:

=== "Kombiniert"

    ```csharp
    if (alter >= 18 && hatTicket)
    {
        Console.WriteLine("Einlass");
    }
    else
    {
        Console.WriteLine("Kein Einlass");
    }
    ```

=== "Verschachtelt"

    ```csharp
    if (alter >= 18)
    {
        if (hatTicket)
        {
            Console.WriteLine("Einlass");
        }
        else
        {
            Console.WriteLine("Bitte erst ein Ticket kaufen.");
        }
    }
    else
    {
        Console.WriteLine("Einlass erst ab 18.");
    }
    ```

Die kombinierte Fassung ist kürzer, kann aber nur **eine** Absage formulieren. Die verschachtelte weiß, **woran** es gescheitert ist, und gibt eine passende Meldung aus. Faustregel: kombinieren, wenn dich nur das Gesamtergebnis interessiert – verschachteln, wenn jeder Fall eine eigene Reaktion braucht. Mehr als zwei bis drei Ebenen werden allerdings schnell unlesbar.

### Vier Fehler, die jeder einmal macht

Die folgenden Fehler sind tückisch, weil das Programm meist **trotzdem startet** – es tut nur nicht, was du wolltest.

**1. Semikolon nach der Bedingung.** Das `if` endet am Semikolon. Der Block dahinter gehört nicht mehr dazu und läuft **immer**:

```csharp
if (alter >= 18);                          // nur eine Warnung – kein Fehler!
{
    Console.WriteLine("Einlass");          // wird auch bei alter = 12 ausgegeben
}
```

**2. `=` statt `==`.** Bei einer `bool`-Variable wird **zugewiesen** statt verglichen – die Bedingung hat dann immer den zugewiesenen Wert. Bei Zahlen schützt dich der Compiler: `if (alter = 18)` ist ein Fehler, weil eine Zahl keine Bedingung sein darf.

```csharp
if (hatTicket = false)                     // setzt hatTicket auf false – der Block läuft nie
{
    Console.WriteLine("Kein Ticket");
}
```

**3. Fehlende geschweifte Klammern.** Ohne Klammern gehört nur die **erste** Anweisung zum `if`. Die Einrückung ist dem Compiler egal:

```csharp
if (alter < 18)
    Console.WriteLine("Zu jung.");
    Console.WriteLine("Bitte geh nach Hause.");   // läuft immer – trotz Einrückung
```

**4. Überlappende Bereiche in falscher Reihenfolge.** Das ist der Fall aus Abschnitt 7.2: Der allgemeine Fall steht vor dem speziellen und fängt ihn ab.

Die beste Vorbeugung: Setze **immer** geschweifte Klammern, auch bei nur einer Anweisung – und nimm die Warnungen des Compilers ernst.

{{ widget("k7", "typische_fehler") }}

---

## 7.4 Die `switch`-Anweisung

Ein Menü mit fünf Punkten, sieben Wochentage, vier Rechenzeichen: Manchmal vergleichst du **eine** Variable mit einer Reihe **fester Werte**. Als `else if`-Kette müsstest du `auswahl == 1`, `auswahl == 2`, `auswahl == 3` … immer wieder ausschreiben. `switch` sagt dasselbe kürzer – wie eine Telefonanlage: „Drücken Sie die 1 für …".

```csharp
switch (auswahl)
{
    case 1:                                   // "Falls auswahl 1 ist ..."
        Console.WriteLine("Neues Spiel");
        break;                                // beendet den Fall
    case 2:
    case 3:                                   // zwei Werte, ein Block
        Console.WriteLine("Spiel laden");
        break;
    default:                                  // kein case passt – wie else
        Console.WriteLine("Ungültige Auswahl");
        break;
}
```

Hinter `switch` steht in Klammern der Wert, der geprüft wird. Jede **`case`-Marke** nennt einen möglichen Wert, gefolgt von einem Doppelpunkt. Passt ein Wert, laufen die Anweisungen bis zum **`break`** – danach geht es hinter der schließenden Klammer des `switch` weiter. **`default`** fängt alle übrigen Werte auf; er ist freiwillig, aber fast immer sinnvoll.

!!! warning "Kein stilles Durchfallen"
    Enthält ein `case` Anweisungen, **muss** er mit `break` enden – sonst meldet der Compiler einen Fehler. Nur leere `case`-Marken dürfen direkt aufeinander folgen, so wie oben `case 2:` und `case 3:`.

### `switch` mit Text

`switch` funktioniert unter anderem mit `int`, `char` und `string`. Bei Text stehen die Werte in Anführungszeichen (`case "DE":`), und wie bei `==` zählt die Groß-/Kleinschreibung. Mehrere Marken für denselben Block lösen das elegant:

```csharp
string antwort = "J";

switch (antwort)
{
    case "j":
    case "J":
        Console.WriteLine("Weiter geht's.");     // wird ausgegeben
        break;
    case "n":
    case "N":
        Console.WriteLine("Abbruch.");
        break;
    default:
        Console.WriteLine("Bitte j oder n eingeben.");
        break;
}
```

Zwei Dinge sind bei `switch` anders als bei `if`: Hinter `case` darf nur ein **fester Wert** stehen, keine Variable und keine Rechnung. Und alle `case`-Blöcke teilen sich **einen** gemeinsamen Gültigkeitsbereich – ein Variablenname darf im ganzen `switch` nur einmal deklariert werden.

??? info "Exkurs: Warum braucht C# das `break`?"
    In älteren Sprachen wie C „fällt" das Programm ohne `break` einfach in den nächsten `case` hinein. Das war eine berüchtigte Fehlerquelle – ein vergessenes `break`, und zwei Fälle liefen hintereinander. C# verbietet dieses stille Durchfallen deshalb.

    Wer es ausnahmsweise wirklich will, muss es ausdrücklich hinschreiben: `goto case 3;` springt gezielt in einen anderen Fall. Das sieht man selten – es zeigt aber, dass C# hier Absicht verlangt statt Zufall.

{{ widget("k7", "switch_ausgabe") }}

---

## 7.5 `if`, `switch` oder ternärer Operator?

Jedes `switch` lässt sich als `else if`-Kette schreiben – umgekehrt nicht. Welches Werkzeug passt, hängt von der Art der Entscheidung ab:

| Situation | Besser geeignet | Beispiel |
|---|---|---|
| **Eine** Variable, mehrere **feste Werte** | `switch` | Menüpunkt 1, 2, 3 · Land `"DE"`, `"AT"` |
| **Bereiche** | `if` / `else if` | `punkte >= 90`, `alter < 18` |
| **Kombinationen** mehrerer Bedingungen | `if` | `alter >= 18 && hatTicket` |
| **Verschiedene Variablen** in den Fällen | `if` / `else if` | erst Gewicht prüfen, dann Land |
| Nur **zwei** Möglichkeiten | `if` / `else` | gerade oder ungerade |

Im Zweifel nimmst du `if` – damit geht alles. `switch` lohnt sich ab etwa drei festen Werten, weil die Fälle dann wie eine Liste untereinanderstehen.

### Der ternäre Operator `?:`

Oft soll eine Verzweigung nur **einen von zwei Werten** auswählen. Dafür sind fünf Zeilen `if`/`else` viel Aufwand. Der **ternäre Operator** schreibt dasselbe in einer Zeile: *Bedingung* `?` *Wert wenn wahr* `:` *Wert wenn falsch*.

```csharp
int alter = 20;

string text = alter >= 18 ? "volljährig" : "minderjährig";
Console.WriteLine(text);                                        // volljährig

int tage = 1;
Console.WriteLine(tage + (tage == 1 ? " Tag" : " Tage"));       // 1 Tag
```

Lies das Fragezeichen als „dann" und den Doppelpunkt als „sonst". Der Operator **liefert einen Wert** – er ersetzt kein `if`, das Anweisungen ausführt. Verwende ihn nur für kurze, eindeutige Fälle; sobald du beim Lesen stockst, ist `if`/`else` die bessere Wahl.

??? info "Exkurs: Verschachtelte ternäre Operatoren – bitte nicht"
    Technisch darf im „sonst"-Teil wieder ein ternärer Operator stehen:

    ```csharp
    string stufe = punkte >= 90 ? "sehr gut" : punkte >= 75 ? "gut" : punkte >= 60 ? "befriedigend" : "nicht bestanden";
    ```

    Das kompiliert und rechnet richtig – aber kaum jemand kann es auf Anhieb lesen oder im Debugger Schritt für Schritt verfolgen. Für mehr als zwei Möglichkeiten ist eine `else if`-Kette immer die bessere Wahl.

??? info "Exkurs: Der `switch`-Ausdruck und Muster"
    Neuere C#-Versionen kennen eine Kurzform, die – wie der ternäre Operator – direkt einen **Wert liefert**:

    ```csharp
    string text = note switch
    {
        1 => "sehr gut",
        2 => "gut",
        3 => "befriedigend",
        _ => "unbekannt"        // _ entspricht default
    };
    ```

    Außerdem dürfen `case`-Marken inzwischen **Muster** enthalten, etwa `case >= 90:` für einen Bereich. Beides wirst du in fremdem Code sehen. In diesem Modul und in Prüfungsaufgaben bleiben wir bei der klassischen Form.

---

## 7.6 Verzweigungen testen

Ein Programm ohne Verzweigung hat genau einen Weg – ein Testlauf zeigt, ob er funktioniert. Jede Verzweigung schafft zusätzliche **Pfade**: Der Wetter-Hinweis aus Abschnitt 7.2 hat drei, der Notenrechner vier. Ein einzelner Testlauf prüft davon nur einen.

So leitest du Testfälle systematisch ab:

1. **Jeder Pfad einmal:** ein Testfall pro `if`-, `else if`-, `else`- und `case`-Block.
2. **Grenzwerte:** der Grenzwert selbst sowie der Wert direkt **darunter** und **darüber** – dort versteckt sich `>` statt `>=`.
3. **Ungültige Eingaben:** Text statt Zahl, negative Werte, leere Eingabe.

Beispiel für `if (alter >= 18)`:

| Nr. | Eingabe | Warum dieser Fall? | Erwartete Ausgabe | Tatsächlich |
|---|---|---|---|---|
| 1 | `30` | Normalfall „true" | volljährig | |
| 2 | `17` | direkt unter der Grenze | minderjährig | |
| 3 | `18` | genau die Grenze | volljährig | |
| 4 | `19` | direkt über der Grenze | volljährig | |
| 5 | `abc` | ungültige Eingabe | Fehlermeldung, kein Absturz | |

Trage die **erwartete Ausgabe** ein, **bevor** du das Programm startest. Diese Tabellenform brauchst du in den Praxis-Teilen immer wieder.

Warum sind die Grenzwerte so wichtig? Hätte sich jemand vertippt und `alter > 18` geschrieben, liefen die Testfälle 1, 2, 4 und 5 fehlerfrei durch. Nur Testfall 3 – genau die 18 – deckt den Fehler auf. Die meisten Fehler in Verzweigungen sitzen an solchen Kanten.

{{ widget("k7", "testfaelle") }}

!!! live "Live-Coding"
    Bei geteiltem Bildschirm bauen wir einen **Mini-Taschenrechner**:

    1. Zwei ganze Zahlen und ein Rechenzeichen einlesen, mit `switch` auswerten.
    2. `default` ergänzen und im `case "/"` die Division durch 0 mit `if` abfangen.
    3. Ein `break` löschen – die Fehlermeldung gemeinsam lesen. Testfälle sammeln wir im Chat.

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
