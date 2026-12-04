# Kapitel 6 – Operatoren

{{ fortschritt(6) }}

<div class="lernziele" markdown>
<h3>Was du in diesem Kapitel lernst</h3>

- Mit **arithmetischen Operatoren** rechnen – inklusive Ganzzahldivision und Modulo
- Werte mit **Zuweisungsoperatoren** verändern und `++` / `--` richtig einsetzen
- Mit **Vergleichsoperatoren** und **logischen Operatoren** Bedingungen formulieren
- **Operator-Prioritäten** in der Übersicht kennen und Ausdrücke sicher lesen
- Die wichtigsten Rechenhelfer der **`Math`-Klasse** verwenden
</div>

---

## So gehst du vor

1. Lies die Abschnitte und klappe die interaktiven Bausteine auf, um das Gelesene direkt auszuprobieren. Die grauen **Exkurs**-Boxen sind Zusatzwissen – spannend, aber für die Übungen nicht nötig.
2. Bearbeite die **Kurzübungen** der Reihe nach – von Grundlagen bis Experte.
3. Im **Praxis-Teil** arbeitest du mehrere Stunden an einer zusammenhängenden Aufgabe – Etappe für Etappe. Zum Schluss folgt das **Kapitel-Quiz**.

!!! plenum "Gemeinsamer Einstieg"
    Was ergibt `7 / 2`? Und was ergibt `2 + 3 * 4`?
    Schreibt eure Antworten **in den Chat**, bevor es jemand ausprobiert – wir lösen im Call gemeinsam auf.

---

## 6.1 Rechnen: arithmetische Operatoren

Seit Kapitel 4 können deine Programme Werte speichern, seit Kapitel 5 sicher einlesen. Jetzt sollen sie etwas damit **tun**: Preise addieren, Zeiten umrechnen, Durchschnitte bilden. Dafür gibt es Operatoren.

Ein **Operator** ist ein Zeichen, das Werte zu einem neuen Wert verknüpft. Die Werte, auf die er wirkt, heißen **Operanden**, das Ganze ist ein **Ausdruck**: In `3 + 4` ist `+` der Operator, `3` und `4` sind die Operanden, und der Ausdruck hat den Wert `7`.

| Operator | Bedeutung | Beispiel | Ergebnis |
|---|---|---|---|
| `+` | Addition | `7 + 2` | `9` |
| `-` | Subtraktion | `7 - 2` | `5` |
| `*` | Multiplikation | `7 * 2` | `14` |
| `/` | Division | `7 / 2` | `3` (!) |
| `%` | Modulo: Rest der Division | `7 % 2` | `1` |

Plus, Minus und Mal verhalten sich wie auf dem Taschenrechner. Bei `/` und `%` wartet dagegen die erste Überraschung.

### Ganzzahldivision

Teilst du zwei **ganze Zahlen**, ist auch das Ergebnis eine ganze Zahl. Die Nachkommastellen werden **abgeschnitten**, nicht gerundet – so wie du in der Grundschule gerechnet hast: „7 geteilt durch 2 ist 3, Rest 1".

```csharp
Console.WriteLine(7 / 2);            // 3    – int / int ergibt int
Console.WriteLine(7 / 2.0);          // 3,5  – ein Operand ist double, also wird mit Komma gerechnet
Console.WriteLine(-7 / 2);           // -3   – auch bei negativen Zahlen wird abgeschnitten (Richtung 0)

int summe = 7;
int anzahl = 2;
double falsch = summe / anzahl;             // 3   – erst wird ganzzahlig gerechnet, dann gespeichert
double richtig = (double)summe / anzahl;    // 3,5 – der Cast macht aus summe einen double
```

Der Typ der Variable **links** vom `=` spielt für die Rechnung keine Rolle. Entscheidend sind allein die Operanden: Erst wenn mindestens einer von ihnen ein Kommatyp ist, rechnet C# mit Nachkommastellen. Den Cast `(double)` kennst du aus Kapitel 5.

!!! warning "Der häufigste Rechenfehler in C#"
    `double schnitt = summe / anzahl;` liefert bei zwei `int`-Variablen eine ganze Zahl – das Programm läuft, rechnet aber falsch. Abhilfe: `(double)summe / anzahl`. Achte auf die Position: `(double)(summe / anzahl)` wäre zu spät, weil dann schon ganzzahlig geteilt wurde.

### Modulo – der Rest

`%` liefert den **Rest** einer Ganzzahldivision. Das klingt nach einem Exoten, ist aber einer der nützlichsten Operatoren überhaupt:

```csharp
Console.WriteLine(14 % 2);     // 0  → Rest 0 heißt: 14 ist durch 2 teilbar, also gerade
Console.WriteLine(15 % 2);     // 1  → ungerade
Console.WriteLine(135 / 60);   // 2  → 135 Minuten sind 2 volle Stunden ...
Console.WriteLine(135 % 60);   // 15 → ... und 15 Minuten Rest
Console.WriteLine(1234 % 10);  // 4  → die letzte Ziffer einer Zahl
Console.WriteLine(-7 % 2);     // -1 → der Rest behält das Vorzeichen der linken Zahl
```

Merke dir das Paar: **`/` sagt, wie oft etwas ganz hineinpasst – `%` sagt, was übrig bleibt.** Damit zerlegst du Sekunden in Stunden und Minuten, Cent-Beträge in Münzen oder prüfst, ob eine Zahl teilbar ist.

### `+` mit Text

Ist einer der Operanden ein `string`, **verkettet** `+` statt zu rechnen. Ausgewertet wird von links nach rechts – das führt zu einer beliebten Falle:

```csharp
Console.WriteLine("1" + 2 + 3);            // 123 – "1" + 2 ist "12", dann "12" + 3
Console.WriteLine(1 + 2 + "3");            // 33  – erst 1 + 2 = 3, dann 3 + "3"
Console.WriteLine("Summe: " + 2 + 3);      // Summe: 23
Console.WriteLine("Summe: " + (2 + 3));    // Summe: 5 – Klammern erzwingen das Rechnen
```

Sobald links ein Text steht, wird alles Weitere angehängt. Soll in einer Ausgabe gerechnet werden, setze die Rechnung in **Klammern**.

{{ widget("k6", "arithmetik") }}

---

## 6.2 Zuweisen und zählen

Ein Punktestand steigt, ein Lagerbestand sinkt, ein Zähler läuft hoch: Sehr oft soll eine Variable ihren **eigenen Wert verändern**. Aus Kapitel 4 kennst du dafür `punkte = punkte + 10;` – erst rechts rechnen, dann links speichern.

### Zusammengesetzte Zuweisung

Weil dieses Muster ständig vorkommt, gibt es **Kurzformen**. Sie tun exakt dasselbe, sind aber schneller geschrieben und leichter zu lesen:

| Kurzform | Bedeutet | `x` vorher 10 → nachher |
|---|---|---|
| `x += 3` | `x = x + 3` | `13` |
| `x -= 3` | `x = x - 3` | `7` |
| `x *= 3` | `x = x * 3` | `30` |
| `x /= 3` | `x = x / 3` | `3` |
| `x %= 3` | `x = x % 3` | `1` |

Lies `x += 3` als „erhöhe x um 3". Auch hier gilt die Ganzzahldivision: `x /= 3` macht aus 10 eine 3. Bei Texten hängt `+=` an: Nach `text += "!"` ist der Text um ein Ausrufezeichen länger.

### Um eins erhöhen: `++` und `--`

Am häufigsten zählt man in Einerschritten. Dafür gibt es die kürzeste Form: `zaehler++;` erhöht um 1 (**Inkrement**), `zaehler--;` verringert um 1 (**Dekrement**). In Kapitel 8 begegnet dir `i++` in fast jeder Schleife.

```csharp
int besucher = 0;
besucher++;                      // 1
besucher++;                      // 2
besucher += 10;                  // 12
besucher--;                      // 11
Console.WriteLine(besucher);     // 11
```

`++` darf vor oder hinter der Variable stehen. Als **eigene Anweisung** macht das keinen Unterschied. Wichtig wird die Position erst, wenn du den Ausdruck im selben Atemzug weiterverwendest – schreibe `zaehler++;` deshalb am besten immer in eine eigene Zeile.

??? info "Exkurs: Präfix und Postfix im Detail"
    Steht `++` **hinter** der Variable (Postfix), liefert der Ausdruck den **alten** Wert und erhöht danach. Steht es **davor** (Präfix), wird erst erhöht und dann der **neue** Wert geliefert:

    ```csharp
    int a = 5;
    int b = a++;    // b = 5, danach ist a = 6
    int c = ++a;    // a wird 7, dann c = 7
    Console.WriteLine(a + " " + b + " " + c);   // 7 5 7
    ```

    Solche Zeilen sind beliebte Prüfungs- und Quizfragen. In echtem Code gelten sie als schwer lesbar – wer `b = a; a++;` schreibt, wird von allen verstanden.

{{ widget("k6", "zuweisung") }}

---

## 6.3 Vergleichen und verknüpfen

Bisher haben deine Programme gerechnet. Bald sollen sie **entscheiden**: Ist die Person volljährig? Reicht das Guthaben? Liegt die Eingabe im erlaubten Bereich? Jede dieser Fragen hat nur zwei mögliche Antworten – ja oder nein, also einen `bool`.

### Vergleichsoperatoren

Ein Vergleich stellt eine Ja/Nein-Frage, das Ergebnis ist immer `true` oder `false`:

| Operator | Frage | Beispiel | Ergebnis |
|---|---|---|---|
| `==` | gleich? | `5 == 5` | `true` |
| `!=` | ungleich? | `5 != 5` | `false` |
| `<` / `>` | kleiner? / größer? | `3 < 5` | `true` |
| `<=` / `>=` | kleiner oder gleich? / größer oder gleich? | `5 >= 6` | `false` |

```csharp
int alter = 17;
bool volljaehrig = alter >= 18;
Console.WriteLine(volljaehrig);              // False
Console.WriteLine("Hallo" == "hallo");       // False – bei Texten zählt Groß-/Kleinschreibung
```

Das Ergebnis eines Vergleichs lässt sich in einer `bool`-Variable speichern, ausgeben oder – ab Kapitel 7 – als Bedingung verwenden. Die Konsole schreibt Wahrheitswerte groß: `True` und `False`.

!!! warning "`=` ist nicht `==`"
    Ein Gleichheitszeichen **weist zu**, zwei **vergleichen**. `alter = 18` ändert die Variable, `alter == 18` stellt nur eine Frage. Die Verwechslung gehört zu den häufigsten Tippfehlern – lies `==` deshalb bewusst als „ist gleich?".

### Logische Operatoren

Oft hängt eine Entscheidung von **mehreren** Fragen ab: „volljährig **und** mit Ticket", „Wochenende **oder** Feiertag". Dafür verknüpfst du Wahrheitswerte:

| `a` | `b` | `a && b` (UND) | <code>a &#124;&#124; b</code> (ODER) | `!a` (NICHT) |
|---|---|---|---|---|
| `true` | `true` | `true` | `true` | `false` |
| `true` | `false` | `false` | `true` | `false` |
| `false` | `true` | `false` | `true` | `true` |
| `false` | `false` | `false` | `false` | `true` |

`&&` ist streng: nur wahr, wenn **beide** Seiten wahr sind. `||` ist großzügig: wahr, sobald **mindestens eine** Seite wahr ist – auch wenn beide stimmen. `!` dreht einen Wahrheitswert um.

```csharp
int alter = 20;
bool hatTicket = false;
bool istWochenende = true;

Console.WriteLine(alter >= 18 && hatTicket);       // False – das Ticket fehlt
Console.WriteLine(hatTicket || istWochenende);     // True  – eine Seite genügt
Console.WriteLine(!hatTicket);                     // True  – "hat kein Ticket"
Console.WriteLine(alter >= 13 && alter <= 19);     // False – Bereichsprüfung "13 bis 19"
```

Die letzte Zeile zeigt ein wichtiges Muster: Die mathematische Schreibweise `13 <= alter <= 19` gibt es in C# nicht. Ein Bereich besteht immer aus **zwei Vergleichen**, verbunden mit `&&`.

### Kurzschlussauswertung

C# wertet `&&` und `||` von links nach rechts aus und **hört auf, sobald das Ergebnis feststeht**: Bei `false && …` kann nur noch `false` herauskommen, bei `true || …` nur noch `true`. Die rechte Seite wird dann gar nicht mehr angeschaut.

```csharp
int zahl = 10;
int nenner = 0;
bool ok = nenner != 0 && zahl / nenner > 2;
Console.WriteLine(ok);     // False – die Division wurde übersprungen, kein Absturz
```

!!! info "Kurzschluss als Schutz"
    Steht die **Schutzbedingung zuerst**, kann der gefährliche Teil dahinter nicht mehr schaden. Umgekehrt – `zahl / nenner > 2 && nenner != 0` – würde zuerst geteilt, und das Programm stürzte mit einer `DivideByZeroException` ab.

??? info "Exkurs: `&` und `|` – die Geschwister ohne Kurzschluss"
    Neben `&&` und `||` gibt es die einfachen Zeichen `&` und `|`. Auf `bool`-Werten liefern sie dieselben Ergebnisse, werten aber **immer beide Seiten** aus. `nenner != 0 & zahl / nenner > 2` stürzt bei `nenner` gleich 0 also ab.

    Ihre eigentliche Aufgabe haben `&` und `|` bei ganzen Zahlen: Dort verknüpfen sie die einzelnen **Bits**, etwa in der Netzwerktechnik bei Subnetzmasken. Für Bedingungen nimmst du immer die doppelten Zeichen.

??? info "Exkurs: Bedingungen umformen nach De Morgan"
    Eine verneinte Verknüpfung lässt sich auflösen, indem man beide Teile verneint und den Operator tauscht:

    - `!(a && b)` ist dasselbe wie `!a || !b`
    - `!(a || b)` ist dasselbe wie `!a && !b`

    Beispiel: „nicht (volljährig und mit Ticket)" bedeutet „minderjährig **oder** ohne Ticket". Die Regel hilft, schwer lesbare Bedingungen mit vorangestelltem `!` verständlicher zu schreiben.

{{ widget("k6", "logik") }}

---

## 6.4 Operator-Prioritäten

Was ergibt `2 + 3 * 4`? Aus der Schule weißt du: 14, nicht 20 – Punkt vor Strich. In C# stehen aber oft Rechnung, Vergleich und Logik in **einem** Ausdruck, etwa `preis * menge > 100 && istKunde`. Die **Priorität** legt fest, was zuerst ausgewertet wird. Von **hoch** (zuerst) nach **niedrig** (zuletzt):

| Rang | Operatoren | Gruppe |
|---|---|---|
| 1 | `( )` · `x++` · `x--` | Klammern, Postfix |
| 2 | `!` · `-x` · `++x` · `--x` | Unär (ein Operand) |
| 3 | `*` · `/` · `%` | Punktrechnung |
| 4 | `+` · `-` | Strichrechnung |
| 5 | `<` · `>` · `<=` · `>=` | Vergleich |
| 6 | `==` · `!=` | Gleichheit |
| 7 | `&&` | Logisches UND |
| 8 | <code>&#124;&#124;</code> | Logisches ODER |
| 9 | `=` · `+=` · `-=` … | Zuweisung |

Die Tabelle musst du nicht auswendig lernen. Zwei Merksätze decken fast alles ab: **„Rechnen vor Vergleichen vor Logik"** und **„UND vor ODER"**. Die Zuweisung kommt ganz zum Schluss – deshalb wird die rechte Seite immer komplett ausgerechnet, bevor gespeichert wird.

```csharp
int preis = 30;
int menge = 4;
bool istKunde = false;

bool rabatt = preis * menge > 100 && istKunde || menge >= 10;
//            ^^^^^^^^^^^^^ 1. rechnen:    120
//            ^^^^^^^^^^^^^^^^^^^ 2. vergleichen: 120 > 100 ist true, 4 >= 10 ist false
//            3. UND: true && false ist false
//            4. ODER: false || false ist false
Console.WriteLine(rabatt);     // False
```

Bei **gleichem Rang** geht es von links nach rechts: `10 - 4 - 3` ergibt `3`, nicht `9`. Und wenn du unsicher bist: **Setze Klammern.** Sie kosten nichts, ändern nichts an der Geschwindigkeit und zeigen jedem Leser, was du gemeint hast.

Im Labor siehst du Schritt für Schritt, wie C# rechnet. **Erst vorhersagen, dann eintippen:**

1. `7 / 2 * 2` – warum kommt nicht `7` heraus?
2. `true || false && false` – setze Klammern so, dass `false` herauskommt.
3. `false && 1 / 0 == 1` – warum gibt es keinen Fehler? Und bei `true && 1 / 0 == 1`? (In Visual Studio lehnt der Compiler eine Division durch die feste Zahl `0` schon beim Build ab; mit einer Variable als Nenner verhält sich C# wie hier im Labor.)

{{ lab("expr", "Ausdrucks-Labor: Reihenfolge der Auswertung") }}

---

## 6.5 Rechenhelfer: die `Math`-Klasse

Mit den fünf Rechenoperatoren kommst du weit – aber wie rundest du auf zwei Nachkommastellen, ziehst eine Wurzel oder findest die größere von zwei Zahlen? Für solche Standardaufgaben bringt .NET die Klasse **`Math`** mit. Du rufst sie wie `Console` über den Klassennamen auf:

| Aufruf | Bedeutung | Ergebnis |
|---|---|---|
| `Math.Round(2.567, 2)` | auf 2 Nachkommastellen runden | `2,57` |
| `Math.Round(7.4)` | auf eine ganze Zahl runden | `7` |
| `Math.Floor(7.9)` / `Math.Ceiling(7.1)` | immer abrunden / immer aufrunden | `7` / `8` |
| `Math.Pow(2, 10)` | Potenz: 2 hoch 10 | `1024` |
| `Math.Sqrt(16)` | Quadratwurzel | `4` |
| `Math.Max(3, 7)` / `Math.Min(3, 7)` | die größere / die kleinere Zahl | `7` / `3` |
| `Math.Abs(-5)` | Betrag: Abstand zu 0, ohne Vorzeichen | `5` |

```csharp
double netto = 17.8143;
Console.WriteLine(Math.Round(netto, 2));        // 17,81

int a = 12;
int b = 30;
Console.WriteLine(Math.Max(a, b));              // 30
Console.WriteLine(Math.Abs(a - b));             // 18 – der Abstand, egal in welcher Reihenfolge

int flaeche = (int)Math.Pow(5, 2);              // Pow liefert double – für int brauchst du den Cast
Console.WriteLine(flaeche);                     // 25
```

Zwei Dinge fallen auf. Erstens gibt es in C# **keinen** Potenz-Operator: `5 ^ 2` rechnet etwas völlig anderes, für Potenzen brauchst du `Math.Pow`. Zweitens liefern `Pow`, `Sqrt`, `Floor` und `Ceiling` immer einen `double` – auch wenn das Ergebnis glatt ist.

`Math.Round` rundet genau auf der Mitte (`,5`) zur **geraden** Nachbarzahl: `Math.Round(2.5)` ergibt `2`, `Math.Round(3.5)` ergibt `4`. Dasselbe Verhalten kennst du von `Convert.ToInt32` aus Kapitel 5. Beachte auch den Unterschied zwischen **Wert** und **Anzeige**: `Math.Round(2.5, 2)` bleibt `2,5` – es werden keine Nullen angehängt.

---

## 6.6 Ausdrücke lesen und schreiben

Operatoren selbst sind schnell gelernt. Schwierig wird es, wenn mehrere zusammenkommen und du **fremden Code lesen** musst. Geh dann immer in derselben Reihenfolge vor:

1. **Klammern** von innen nach außen auflösen.
2. **Rechnen:** erst Punkt-, dann Strichrechnung – und bei jeder Division fragen: zwei ganze Zahlen?
3. **Vergleichen:** Aus Zahlen werden Wahrheitswerte.
4. **Logik:** erst `!`, dann `&&`, dann `||` – und an den Kurzschluss denken.
5. **Zuweisen:** Erst jetzt wird gespeichert.

Beim **Schreiben** gilt das Umgekehrte: Mach es deinen Lesern leicht. Lange Ausdrücke darfst du in Zwischenschritte zerlegen – eine zusätzliche Variable mit sprechendem Namen erklärt oft mehr als ein Kommentar:

```csharp
// schwer zu lesen
bool einlass = alter >= 18 && hatTicket || istMitarbeiter && !istGesperrt;

// dasselbe in Schritten
bool istZahlenderGast = alter >= 18 && hatTicket;
bool istAktiverMitarbeiter = istMitarbeiter && !istGesperrt;
bool einlassKlar = istZahlenderGast || istAktiverMitarbeiter;
```

Beide Fassungen liefern dasselbe Ergebnis. Die zweite kann man aber vorlesen – und im Debugger siehst du jeden Zwischenwert einzeln.

!!! live "Live-Coding"
    Bei geteiltem Bildschirm bauen wir einen **Zeit-Umrechner**:

    1. Sekunden mit `Convert.ToInt32(Console.ReadLine())` einlesen.
    2. Mit `/` und `%` in Stunden, Minuten und Sekunden zerlegen.
    3. Absichtlich `double anteil = sekunden / 86400;` schreiben – im Chat sammeln, warum immer `0` herauskommt.
    4. Den Tagesanteil mit `Math.Round` auf zwei Nachkommastellen runden.

---

## Kurzübungen

{{ task(file="tasks/k6_01.yaml") }}

{{ task(file="tasks/k6_02.yaml") }}

{{ task(file="tasks/k6_03.yaml") }}

---

## Praxis-Teil

{{ praxis("k6") }}

---

## Kapitel-Quiz

{{ widget("k6", "abschlussquiz") }}
