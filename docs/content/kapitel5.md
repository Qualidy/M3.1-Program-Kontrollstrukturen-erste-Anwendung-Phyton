# Kapitel 5 – Konvertierungen und Null-Werte

{{ fortschritt(5) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- **Implizite** und **explizite** Konvertierungen unterscheiden und Informationsverlust erkennen
- Text in Zahlen umwandeln und zurück – mit `Parse`, `TryParse`, `Convert` und `ToString`
- Erklären, warum **Komma und Punkt** bei Ein- und Ausgabe von der Kultur abhängen
- Benutzereingaben **absturzsicher** verarbeiten
- Erklären, was `null` bedeutet, und mit **Nullable-Typen**, `??` und `?.` sicher damit umgehen
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Bearbeite die **Kurzübungen** der Reihe nach – von Grundlagen bis Experte.
3. Im **Praxis-Teil** arbeitest du mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Ein Programm fragt: „Wie alt bist du?" Jemand tippt `zwölf`, jemand anderes drückt nur ++enter++.
    Schreibt in den Chat: **Was soll das Programm in diesen Fällen tun?**

---

## 5.1 Implizit und explizit konvertieren

In Kapitel 4 hast du gelernt: Jede Variable hat einen festen Typ, und der ändert sich nie. Trotzdem müssen Werte ständig den Typ wechseln – die Stückzahl (`int`) wird mit einem Preis (`decimal`) verrechnet, ein Messwert (`double`) soll als ganze Zahl angezeigt werden. Der Typ der **Variable** bleibt, aber vom **Wert** entsteht eine Kopie in einem anderen Typ. Das nennt man **Konvertierung**.

### Implizit: Wenn nichts verloren gehen kann

Schüttest du ein kleines Glas in einen großen Eimer, geht nichts daneben. Genauso ist es, wenn der Zieltyp jeden Wert des Ausgangstyps aufnehmen kann: C# wandelt dann **automatisch** um, ohne dass du etwas schreiben musst. Das heißt **implizite Konvertierung**.

```mermaid
flowchart LR
    A([int]) --> B([long])
    B --> C([double])
    A --> D([decimal])
```

```csharp
int anzahl = 42;
long gross = anzahl;          // implizit: int passt immer in long
double komma = anzahl;        // implizit: 42 wird zu 42.0
Console.WriteLine(komma);     // 42
```

Die Pfeile gelten nur in **eine** Richtung. Den Weg zurück – vom Eimer ins Glas – geht C# nicht von selbst.

### Explizit: Der Cast

Passt der Wert möglicherweise nicht in den Zieltyp, verweigert der Compiler die Umwandlung. Du musst sie mit einem **Cast** ausdrücklich verlangen: dem Zieltyp in runden Klammern vor dem Wert. Damit sagst du dem Compiler: „Ich weiß, dass dabei etwas verloren gehen kann – mach es trotzdem."

```csharp
double preis = 3.99;
int falsch = preis;           // Fehler CS0266: geht nicht implizit
int euro = (int)preis;        // explizit (Cast): 3

Console.WriteLine((int)7.9);      // 7   – Nachkommastellen fallen weg
Console.WriteLine((int)-2.7);     // -2  – auch bei negativen Zahlen: Richtung 0
Console.WriteLine((int)0.99);     // 0
```

Zwischen `double` und `decimal` wandelt C# **nie** automatisch um – hier brauchst du in beide Richtungen einen Cast, etwa `(decimal)liter * literpreis`. Ein Cast gilt nur für den Wert direkt dahinter; soll eine ganze Rechnung umgewandelt werden, klammerst du sie: `(int)(a + b)`.

!!! warning "Ein Cast schneidet ab – er rundet nicht"
    `(int)3.99` ergibt `3`, nicht `4`. Und passt ein Wert gar nicht in den Zieltyp (z. B. 3 Milliarden in ein `int`), entsteht **ohne Fehlermeldung** ein falsches Ergebnis (Überlauf). Die Verantwortung liegt bei dir.

??? info "Exkurs: Was beim Überlauf passiert – und wie man ihn sichtbar macht"
    Ein `long` mit dem Wert 3 Milliarden passt nicht in ein `int`, dessen Grenze bei rund 2,1 Milliarden liegt. Der Cast kopiert einfach die unteren 32 Bit – heraus kommt eine völlig andere Zahl:

    ```csharp
    long einwohner = 3000000000;
    int zuKlein = (int)einwohner;
    Console.WriteLine(zuKlein);       // -1294967296
    ```

    Wer lieber einen Absturz als ein falsches Ergebnis möchte, schreibt `checked((int)einwohner)`. Dann löst der Überlauf eine `OverflowException` aus. In Programmen, die mit Geld oder Messwerten rechnen, ist ein lauter Fehler fast immer besser als ein stiller.

{{ widget("k5", "casts") }}

---

## 5.2 Text in Zahlen umwandeln: `Parse`

`Console.ReadLine()` liefert **immer Text** – auch bei der Eingabe `42` bekommst du den String `"42"`: die Zeichen `4` und `2`, keine Zahl. Rechnen lässt sich damit nicht. Ein Cast hilft hier nicht weiter (`(int)"42"` ist ein Compilerfehler), denn Text und Zahl sind grundverschieden gespeichert. Der Text muss **gelesen und gedeutet** werden – englisch *to parse*.

### Von Text zu Zahl

Jeder Zahlentyp bringt dafür eine Methode `Parse` mit:

```csharp
int alter = int.Parse("42");             // 42
double groesse = double.Parse("1,82");   // 1.82 (auf deutschem System)
int mitLeerzeichen = int.Parse(" 7 ");   // 7 – Leerzeichen am Rand stören nicht

int kaputt = int.Parse("zwölf");         // 💥 FormatException – das Programm bricht ab
```

Kann der Text nicht als Zahl gelesen werden, wirft `Parse` eine **Ausnahme** (*Exception*): `FormatException` bei ungültigem oder leerem Text (für `int.Parse` ist schon `"17,0"` ungültig), `OverflowException` bei zu großen Zahlen, `ArgumentNullException` bei `null`. Eine Ausnahme, um die sich niemand kümmert, beendet das Programm – das ist der „Absturz", den du in Kapitel 2 schon gesehen hast.

### Von Zahl zu Text

Der Rückweg ist ungefährlich, denn jede Zahl lässt sich als Text schreiben. Dafür hat jeder Wert die Methode `ToString()`. Oft brauchst du sie gar nicht selbst aufzurufen: Beim Verketten mit `+` und in der String-Interpolation erledigt C# das automatisch.

```csharp
int punkte = 42;
string text = punkte.ToString();              // "42"
Console.WriteLine("Punkte: " + punkte);       // Punkte: 42  – automatisch umgewandelt
Console.WriteLine($"Punkte: {punkte}");       // Punkte: 42

double anteil = 0.5;
Console.WriteLine(anteil.ToString());         // 0,5  – deutsches System: Komma
```

### Komma oder Punkt? Die Kultur entscheidet

Die letzte Zeile zeigt eine Falle. Im **Quellcode** schreibst du `0.5` – immer mit Punkt, egal wo auf der Welt. Bei **Ein- und Ausgabe** richtet sich .NET dagegen nach der Spracheinstellung des Betriebssystems, der **Kultur**. In Deutschland (`de-DE`) ist das **Komma** das Dezimaltrennzeichen und der Punkt trennt die Tausender – in den USA ist es genau umgekehrt.

| Eingabetext | `double.Parse` auf deutschem System | Warum |
|---|---|---|
| `"3,5"` | 3,5 | Komma = Dezimaltrennzeichen |
| `"3.5"` | **35** | der Punkt gilt als Tausenderpunkt und wird überlesen |
| `"1.000"` | 1000 | Tausenderpunkt |
| `"1,000"` | 1 | eins Komma null null null |

!!! warning "Kultur: Die 35 ist kein Absturz"
    `double.Parse("3.5")` ergibt auf einem deutschen Windows **35** – ohne Fehlermeldung. Das Programm rechnet einfach mit einer zehnmal zu großen Zahl weiter. Solche Fehler findest du nur, wenn du Eingaben mit Punkt **und** mit Komma testest.

Teste im Labor nacheinander `3.5`, `3,5`, `1.000` und eine leere Eingabe – jeweils in beiden Kulturen. Setze dann den Haken bei `s = null`.

??? info "Exkurs: Die Kultur selbst festlegen"
    Manchmal soll ein Programm überall gleich arbeiten – etwa beim Lesen einer Datei, in der Zahlen immer mit Punkt stehen. Dann gibst du die Kultur ausdrücklich an. Die „neutrale" Kultur heißt `InvariantCulture` und verhält sich wie die englische Schreibweise:

    ```csharp
    using System.Globalization;

    double wert = double.Parse("3.5", CultureInfo.InvariantCulture);   // 3.5 – überall
    Console.WriteLine(wert.ToString(CultureInfo.InvariantCulture));    // 3.5 – mit Punkt
    ```

    Faustregel aus der Praxis: Was ein **Mensch** tippt oder liest, folgt seiner Kultur. Was **Programme** untereinander austauschen (Dateien, Schnittstellen), nutzt `InvariantCulture`.

{{ lab("parse", "Parse-Labor: Was passiert mit dieser Eingabe?") }}

---

## 5.3 Sicher umwandeln: `TryParse`

Ein Programm, das bei einem Tippfehler abstürzt, ist unbrauchbar. Menschen vertippen sich, drücken zu früh ++enter++ oder schreiben „zwölf" statt „12" – das ist der Normalfall, kein Ausnahmefall. Ein gutes Programm rechnet damit.

`TryParse` **versucht** die Umwandlung und meldet per `bool`, ob es geklappt hat – ganz ohne Ausnahme. Die Methode liefert also gleich **zwei** Ergebnisse: die Antwort „hat es geklappt?" als Rückgabewert und die Zahl selbst über einen zweiten Weg.

### Schritt für Schritt

```csharp
bool hatGeklappt = int.TryParse("42", out int zahl);
Console.WriteLine(hatGeklappt);    // True
Console.WriteLine(zahl);           // 42

bool nochmal = int.TryParse("zwölf", out int andereZahl);
Console.WriteLine(nochmal);        // False
Console.WriteLine(andereZahl);     // 0
```

Das Schlüsselwort `out` bedeutet: „In diese Variable schreibt die Methode ihr Ergebnis hinein." Mit `out int zahl` wird die Variable an Ort und Stelle deklariert – du musst sie nicht vorher anlegen. Bei Misserfolg steht dort `0`. `Parse` und `TryParse` gibt es für jeden Zahlentyp, z. B. `double.TryParse` und `decimal.Parse`.

Die `0` allein sagt dir allerdings nicht, ob jemand wirklich `0` eingetippt hat oder Unsinn. Entscheidend ist deshalb immer der `bool`-Wert.

### Das Muster für Benutzereingaben

Mit dem `bool` muss das Programm zwei Wege gehen können: weiterrechnen oder eine Meldung ausgeben. Dafür braucht es eine Verzweigung. Das `if` lernst du in **Kapitel 7** genau kennen – lies es hier als „wenn … sonst …":

```csharp
Console.Write("Wie alt bist du? ");
string? eingabe = Console.ReadLine();

if (int.TryParse(eingabe, out int alter))
{
    Console.WriteLine("Nächstes Jahr bist du " + (alter + 1) + ".");
}
else
{
    Console.WriteLine("Das war keine gültige ganze Zahl.");
}
```

Lies den Kopf als Satz: „**Wenn** sich die Eingabe in ein `int` umwandeln lässt, **dann** …". Im ersten Block steht alles, was die Zahl braucht – nur dort ist sicher, dass `alter` einen sinnvollen Wert hat. Im `else`-Block steht die Reaktion auf die Fehleingabe.

**Merke:** `Parse` für Texte, die *sicher* eine Zahl enthalten. `TryParse` für alles, was ein Mensch eingetippt hat.

{{ widget("k5", "tryparse_ablauf") }}

!!! live "Live-Coding"
    Gemeinsam im Call, der Dozent teilt den Bildschirm:

    1. Alter mit `int.Parse(Console.ReadLine())` einlesen, starten und `zwölf` eingeben – den Absturz gemeinsam ansehen.
    2. Auf `int.TryParse` umbauen und beide Fälle testen.
    3. Körpergröße mit `double.TryParse` einlesen: einmal `1,82`, einmal `1.82` – Ergebnisse im Chat vergleichen.

---

## 5.4 `Convert` und alle Wege im Vergleich

Neben Cast und `Parse` gibt es einen dritten Weg, der dir in fremdem Code und in Prüfungsaufgaben ständig begegnet: die Klasse `Convert`. Sie ist das Schweizer Taschenmesser unter den Umwandlungen und kommt mit fast allen Grundtypen zurecht.

```csharp
int a = Convert.ToInt32("42");        // Text → int: 42
double b = Convert.ToDouble("2,5");   // Text → double: 2.5 (deutsches System)
int c = Convert.ToInt32(2.9);         // Kommazahl → int: 3  – gerundet!
string d = Convert.ToString(42);      // Zahl → Text: "42"
```

Der Name `ToInt32` verwirrt zunächst: `Int32` ist der .NET-Name für `int` (eine ganze Zahl mit 32 Bit). Entsprechend heißt es `ToDouble`, `ToDecimal` und `ToString`.

Zwei Besonderheiten unterscheiden `Convert` von den anderen Wegen. Erstens **rundet** es Kommazahlen, statt abzuschneiden: `Convert.ToInt32(2.9)` ergibt `3`, der Cast `(int)2.9` nur `2`. Zweitens liefert es bei `null` einfach `0`, wo `Parse` abstürzt. Bei ungültigem Text wie `"abc"` wirft aber auch `Convert` eine `FormatException` – für Benutzereingaben bleibt `TryParse` die erste Wahl.

| | Cast `(int)x` | `int.Parse(s)` | `int.TryParse(s, out …)` | `Convert.ToInt32(x)` |
|---|---|---|---|---|
| Ausgangstyp | Zahlentypen | nur `string` | nur `string` | fast alles |
| `2.9` → `int` | `2` (abgeschnitten) | – | – | `3` (gerundet) |
| Ungültiger Text | Compilerfehler | 💥 Ausnahme | `false` | 💥 Ausnahme |
| `null` | – | 💥 Ausnahme | `false` | `0` |
| Typischer Einsatz | zwischen Zahlentypen | Text aus sicherer Quelle | **Benutzereingaben** | beliebige Grundtypen |

Beim Runden gibt es eine Überraschung: Liegt der Wert **genau** in der Mitte, rundet `Convert` zur **geraden** Zahl. `Convert.ToInt32(2.5)` ergibt `2`, `Convert.ToInt32(3.5)` ergibt `4`. Dieses Verfahren heißt *Banker's Rounding*.

??? info "Exkurs: Warum rundet .NET zur geraden Zahl?"
    In der Schule lernt man: Bei ,5 wird aufgerundet. Macht man das mit tausenden Beträgen, werden die Summen systematisch zu groß – denn die Mitte wandert immer in dieselbe Richtung.

    Rundet man stattdessen zur geraden Zahl, geht es etwa gleich oft nach oben wie nach unten: 0,5 → 0, 1,5 → 2, 2,5 → 2, 3,5 → 4. Die Fehler heben sich im Mittel auf. Banken und Statistiker nutzen das Verfahren seit Langem, daher der Name. Für alle Werte, die nicht genau auf ,5 enden, ändert sich nichts.

---

## 5.5 `null` und Nullable-Typen

In einem Kundenformular bleibt das Feld „Zweiter Vorname" leer. Ein Schüler hat noch keine Note. Wie speichert man „hier gibt es keinen Wert"? Eine `0` als Note wäre gelogen, ein leerer Text beim Vornamen mehrdeutig. Für genau diesen Fall gibt es `null`.

### Was `null` bedeutet

Aus Kapitel 4 weißt du: Eine Variable eines **Referenztyps** enthält einen Verweis auf ein Objekt. `null` bedeutet: Sie zeigt auf **gar nichts**. Das ist nicht dasselbe wie der leere Text `""` – ein leerer Text ist ein Briefumschlag ohne Inhalt, `null` ist gar kein Briefumschlag.

Gefährlich wird es, wenn du mit „nichts" etwas tun willst. Wer auf `null` zugreift (z. B. mit `name.Length`, der Anzahl der Zeichen eines Textes), löst eine **`NullReferenceException`** aus – einen der häufigsten Laufzeitfehler überhaupt:

```csharp
string? leer = "";
Console.WriteLine(leer.Length);      // 0 – ein leerer Text hat null Zeichen

string? nichts = null;
Console.WriteLine(nichts.Length);    // 💥 NullReferenceException
```

### `string` und `string?`

Damit solche Abstürze seltener werden, unterscheidet C# zwei Schreibweisen: `string` heißt „hier steht immer ein Text", `string?` heißt „hier kann auch `null` stehen". Das Fragezeichen ändert nichts am Verhalten des Programms. Es ist ein Versprechen an den Compiler – und der warnt dich, wenn du es zu brechen drohst.

!!! info "Die grüne Wellenlinie bei `Console.ReadLine()`"
    `ReadLine()` gibt `string?` zurück, denn ohne weitere Eingabe liefert es `null`. `string eingabe = Console.ReadLine();` erzeugt deshalb die **Warnung CS8600** (kein Fehler). Sauber: `string eingabe = Console.ReadLine() ?? "";`

### Nullable-Werttypen: `int?`

Werttypen wie `int` oder `bool` enthalten immer einen Wert – ein `int` kann nicht „leer" sein. Hängst du ein Fragezeichen an, wird daraus ein **Nullable-Typ**, der zusätzlich `null` aufnehmen kann:

```csharp
int? note = null;                    // noch keine Note vergeben
Console.WriteLine(note.HasValue);    // False

note = 2;
Console.WriteLine(note.HasValue);    // True
Console.WriteLine(note.Value);       // 2 – bei null gäbe es hier eine Ausnahme
```

`HasValue` beantwortet die Frage „steht überhaupt etwas drin?", `Value` liefert den Inhalt. Die Reihenfolge ist wichtig: erst fragen, dann zugreifen.

### Sicher zugreifen mit `??` und `?.`

Zwei Operatoren nehmen dir die ständige Nachfragerei ab:

```csharp
string? spitzname = null;
string anzeige = spitzname ?? "Unbekannt";    // ?? = „falls null, nimm den Ersatzwert"
Console.WriteLine(anzeige);                   // Unbekannt

Console.WriteLine(spitzname?.Length ?? 0);    // ?. = „nur zugreifen, wenn nicht null" → 0

int? bonus = null;
int punkte = 10 + (bonus ?? 0);               // 10 – ohne Angabe zählt der Bonus als 0
```

`a ?? b` liest du als „a – oder b, falls a `null` ist". `a?.Length` liest du als „die Länge von a – oder `null`, falls es a gar nicht gibt". Beide zusammen ergeben in der mittleren Zeile: „die Länge des Spitznamens, und falls es keinen gibt, 0". Die Klammern in der letzten Zeile sind nötig, weil `+` sonst vor `??` gerechnet würde.

??? info "Exkurs: Der Milliarden-Dollar-Fehler"
    Die Idee, dass ein Verweis auch auf „nichts" zeigen darf, stammt aus dem Jahr 1965. Der britische Informatiker Tony Hoare baute sie in eine Programmiersprache ein – weil es so einfach umzusetzen war. Jahrzehnte später nannte er das seinen „Milliarden-Dollar-Fehler": Unzählige Abstürze und Sicherheitslücken gehen auf vergessene `null`-Prüfungen zurück.

    Moderne Sprachen versuchen, den Schaden zu begrenzen. In C# ist das die Unterscheidung zwischen `string` und `string?` samt der Warnungen des Compilers: Fehler, die früher erst beim Kunden auffielen, zeigt heute schon die grüne Wellenlinie im Editor.

{{ widget("k5", "nullable_predict") }}

---

## 5.6 Welcher Weg wann?

Vier Wege, ein Ziel – in der Praxis entscheidet die **Herkunft des Wertes**, welchen du nimmst. Stell dir zwei Fragen: *Ist es Text oder schon eine Zahl?* Und: *Kann der Wert ungültig sein?*

| Situation | Mittel der Wahl | Beispiel |
|---|---|---|
| Zahl in einen „größeren" Zahlentyp | nichts tun (implizit) | `double d = anzahl;` |
| Zahl in einen „kleineren" Zahlentyp | Cast | `int euro = (int)preis;` |
| Kommazahl **runden** statt abschneiden | `Convert` | `Convert.ToInt32(2.9)` |
| Text, den ein **Mensch** eingetippt hat | `TryParse` | `int.TryParse(eingabe, out int zahl)` |
| Text, der garantiert eine Zahl ist | `Parse` | `int.Parse("42")` |
| Zahl in Text | `ToString()` oder Verkettung | `"Summe: " + summe` |
| Wert kann fehlen | Nullable-Typ und `??` | `bonus ?? 0` |

Die drei häufigsten Fehler aus diesem Kapitel passieren **ohne** Fehlermeldung – genau das macht sie gefährlich:

- **Abschneiden statt runden:** `(int)2.99` ist `2`. Wer runden will, nimmt `Convert`.
- **Punkt statt Komma:** `double.Parse("3.5")` ist auf einem deutschen System `35`.
- **Die `0` nach `TryParse`:** Sie bedeutet nicht „der Benutzer hat 0 getippt". Prüfe immer den `bool`-Wert.

---

## Kurzübungen

{{ task(file="tasks/k5_01.yaml") }}

{{ task(file="tasks/k5_02.yaml") }}

{{ task(file="tasks/k5_03.yaml") }}

---

## Praxis-Teil

{{ praxis("k5") }}

---

## Kapitel-Quiz

{{ widget("k5", "abschlussquiz") }}
