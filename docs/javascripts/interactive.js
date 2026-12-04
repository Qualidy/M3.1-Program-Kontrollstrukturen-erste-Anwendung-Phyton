/* ============================================================
   Interaktive Bausteine für das Kurs-Wiki
   Einbindung in Markdown:  {{ widget("k1", "schluessel") }}
   Daten:                   interactive/k1.yaml
   Typen: quiz · predict · parsons · bughunt · sort · cloze · trace · lab
   ============================================================ */
(function () {
  "use strict";

  /* ── Helfer ─────────────────────────────────────────────── */

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Mini-Markdown: `code`, **fett**, Zeilenumbruch
  function fmt(s) {
    return esc(s == null ? "" : s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function btn(label, cls, onClick) {
    var b = el("button", "ix-btn" + (cls ? " " + cls : ""), label);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function lines(code) {
    return String(code).replace(/\r/g, "").replace(/\n+$/, "").split("\n");
  }

  /* ── C#-Syntaxhervorhebung (einfach, zeilenweise) ───────── */

  var KEYWORDS = ("abstract as base bool break byte case catch char checked class const continue decimal default " +
    "delegate do double else enum event explicit extern false finally fixed float for foreach goto if implicit in " +
    "int interface internal is lock long namespace new null object operator out override params private protected " +
    "public readonly ref return sbyte sealed short sizeof stackalloc static string struct switch this throw true try " +
    "typeof uint ulong unchecked unsafe ushort using virtual void volatile while var when").split(" ");
  var KW = {};
  KEYWORDS.forEach(function (k) { KW[k] = 1; });
  var TOKEN = /(\/\/.*$)|(\/\*.*?\*\/)|(\$?@?"(?:\\.|[^"\\])*"?)|('(?:\\.|[^'\\])')|(\b\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?[fFdDmMlLuU]?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;

  function hl(line, lang) {
    if (lang === "text") return esc(line);
    var out = "", last = 0, m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(line))) {
      out += esc(line.slice(last, m.index));
      var t = m[0], cls = "";
      if (m[1] || m[2]) cls = "c";
      else if (m[3] || m[4]) cls = "s";
      else if (m[5]) cls = "n";
      else if (m[6]) {
        var rest = line.slice(m.index + t.length);
        if (KW[t]) cls = "k";
        else if (/^\s*\(/.test(rest)) cls = "f";
        else if (/^[A-Z]/.test(t) && /^\s*[.<\[]/.test(rest)) cls = "t";
      }
      out += cls ? '<span class="hl-' + cls + '">' + esc(t) + "</span>" : esc(t);
      last = m.index + t.length;
    }
    return out + esc(line.slice(last));
  }

  function codeBlock(code, lang, opts) {
    opts = opts || {};
    var pre = el("div", "ix-code");
    lines(code).forEach(function (ln, i) {
      var row = el("div", "ix-line");
      row.dataset.line = i + 1;
      if (opts.numbers !== false) row.appendChild(el("span", "ix-ln", String(i + 1)));
      row.appendChild(el("span", "ix-src", hl(ln, lang) || "&nbsp;"));
      pre.appendChild(row);
    });
    return pre;
  }

  // Karte im Stil der Aufgaben-Karten: eingeklappt, Etikett + Titel in der Kopfzeile
  function frame(root, kind, data) {
    var old = root.querySelector("details");
    var wasOpen = old ? old.open : data.open === true;
    root.innerHTML = "";
    root.classList.add("ix--" + data.type);
    var card = el("details", "question ix-card");
    card.open = wasOpen;
    card.appendChild(el("summary", "", '<span class="task-level ix-level">' + kind + "</span> " + fmt(data.title || kind)));
    var body = el("div", "ix-body");
    if (data.prompt) body.appendChild(el("p", "ix-prompt", fmt(data.prompt)));
    card.appendChild(body);
    root.appendChild(card);
    return body;
  }

  function feedback(body) {
    var f = el("div", "ix-feedback");
    f.setAttribute("aria-live", "polite");
    body.appendChild(f);
    return {
      node: f,
      set: function (ok, html) {
        f.className = "ix-feedback " + (ok === true ? "is-ok" : ok === false ? "is-bad" : "is-info");
        f.innerHTML = html;
      },
      clear: function () { f.className = "ix-feedback"; f.innerHTML = ""; }
    };
  }

  /* ── Quiz ───────────────────────────────────────────────── */

  function quiz(root, data) {
    var body = frame(root, "Quiz", data);
    var qs = data.questions || [];
    var answered = 0, right = 0;
    var score = el("div", "ix-score");

    function updateScore() {
      score.innerHTML = answered < qs.length
        ? answered + " von " + qs.length + " beantwortet"
        : "<strong>" + right + " von " + qs.length + " richtig</strong>" +
          (right === qs.length ? " – stark!" : " – schau dir die Erklärungen noch einmal an.");
    }

    qs.forEach(function (q, qi) {
      var card = el("div", "ix-q");
      card.appendChild(el("p", "ix-q-text", '<span class="ix-q-num">' + (qi + 1) + ".</span> " + fmt(q.q)));
      if (q.code) card.appendChild(codeBlock(q.code, q.lang, { numbers: false }));
      var correct = Array.isArray(q.correct) ? q.correct : [q.correct];
      var multi = Array.isArray(q.correct);
      var opts = el("div", "ix-opts");
      var chosen = {};
      var locked = false;
      var buttons = (q.options || []).map(function (o, oi) {
        var b = el("button", "ix-opt", '<span class="ix-opt-key">' + "ABCDEFGH"[oi] + "</span><span>" + fmt(o) + "</span>");
        b.type = "button";
        b.addEventListener("click", function () {
          if (locked) return;
          if (multi) {
            chosen[oi] = !chosen[oi];
            b.classList.toggle("is-picked", !!chosen[oi]);
          } else {
            chosen = {}; chosen[oi] = true;
            resolve();
          }
        });
        opts.appendChild(b);
        return b;
      });
      card.appendChild(opts);
      if (multi) {
        card.appendChild(el("p", "ix-hint", "Mehrere Antworten möglich."));
        card.appendChild(btn("Prüfen", "", function () { if (!locked) resolve(); }));
      }
      var ex = el("div", "ix-explain");
      card.appendChild(ex);

      function resolve() {
        locked = true;
        var ok = true;
        buttons.forEach(function (b, oi) {
          var isC = correct.indexOf(oi) >= 0;
          if (isC) b.classList.add("is-correct");
          if (chosen[oi] && !isC) { b.classList.add("is-wrong"); ok = false; }
          if (!chosen[oi] && isC) ok = false;
          b.disabled = true;
        });
        answered++; if (ok) right++;
        ex.className = "ix-explain " + (ok ? "is-ok" : "is-bad");
        ex.innerHTML = "<strong>" + (ok ? "Richtig." : "Nicht ganz.") + "</strong> " + fmt(q.explain || "");
        updateScore();
      }
      body.appendChild(card);
    });

    var foot = el("div", "ix-foot");
    foot.appendChild(score);
    foot.appendChild(btn("Neu starten", "ix-btn--ghost", function () { quiz(root, data); }));
    body.appendChild(foot);
    updateScore();
  }

  /* ── Ausgabe vorhersagen ────────────────────────────────── */

  function norm(s) {
    return lines(String(s).replace(/[ \t]+$/gm, "")).join("\n").trim();
  }

  function predict(root, data) {
    var body = frame(root, "Ausgabe vorhersagen", data);
    body.appendChild(codeBlock(data.code, data.lang));
    if (data.input) body.appendChild(el("p", "ix-hint", "Eingabe des Benutzers: " + fmt(data.input)));
    var ta = el("textarea", "ix-input ix-input--console");
    ta.rows = Math.max(2, lines(data.answer).length);
    ta.placeholder = "Deine Vorhersage – genau so, wie es in der Konsole steht";
    ta.spellcheck = false;
    body.appendChild(ta);
    var row = el("div", "ix-actions");
    var fb;
    row.appendChild(btn("Prüfen", "", function () {
      if (!ta.value.trim()) { fb.set(null, "Erst tippen, dann prüfen."); return; }
      if (norm(ta.value) === norm(data.answer)) reveal(true);
      else fb.set(false, "Das stimmt noch nicht. Geh den Code Zeile für Zeile durch" + (data.hint ? " – Tipp: " + fmt(data.hint) : "."));
    }));
    row.appendChild(btn("Auflösen", "ix-btn--ghost", function () { reveal(null); }));
    body.appendChild(row);
    fb = feedback(body);

    function reveal(ok) {
      fb.set(ok === true ? true : null,
        (ok ? "<strong>Richtig.</strong> " : "<strong>Ausgabe:</strong>") +
        '<pre class="ix-console">' + esc(norm(data.answer)) + "</pre>" + fmt(data.explain || ""));
    }
  }

  /* ── Code-Puzzle (Parsons) ──────────────────────────────── */

  function parsons(root, data) {
    var body = frame(root, "Code-Puzzle", data);
    var correct = (data.lines || []).map(function (l) { return String(l).replace(/\s+$/, ""); });
    var order = shuffle(correct);
    var tries = 0;
    while (correct.length > 1 && order.join("\n") === correct.join("\n") && tries++ < 20) order = shuffle(correct);

    var list = el("ol", "ix-parsons");
    var dragged = null;
    var fb;

    function render() {
      list.innerHTML = "";
      order.forEach(function (text, i) {
        var li = el("li", "ix-pline");
        li.draggable = true;
        li.dataset.i = i;
        var ctr = el("span", "ix-pctrl");
        var up = btn("▲", "ix-mini", function () { move(i, i - 1); });
        var down = btn("▼", "ix-mini", function () { move(i, i + 1); });
        up.setAttribute("aria-label", "Zeile nach oben");
        down.setAttribute("aria-label", "Zeile nach unten");
        up.disabled = i === 0; down.disabled = i === order.length - 1;
        ctr.appendChild(up); ctr.appendChild(down);
        li.appendChild(ctr);
        li.appendChild(el("span", "ix-src", hl(text, data.lang) || "&nbsp;"));
        li.addEventListener("dragstart", function (e) {
          dragged = i; li.classList.add("is-drag");
          e.dataTransfer.effectAllowed = "move";
          try { e.dataTransfer.setData("text/plain", String(i)); } catch (err) { /* egal */ }
        });
        li.addEventListener("dragend", function () { dragged = null; li.classList.remove("is-drag"); });
        li.addEventListener("dragover", function (e) { e.preventDefault(); li.classList.add("is-over"); });
        li.addEventListener("dragleave", function () { li.classList.remove("is-over"); });
        li.addEventListener("drop", function (e) {
          e.preventDefault();
          if (dragged !== null && dragged !== i) move(dragged, i);
        });
        list.appendChild(li);
      });
    }

    function move(from, to) {
      if (to < 0 || to >= order.length) return;
      var item = order.splice(from, 1)[0];
      order.splice(to, 0, item);
      fb.clear();
      render();
    }

    body.appendChild(list);
    var row = el("div", "ix-actions");
    row.appendChild(btn("Prüfen", "", function () {
      var ok = 0;
      Array.prototype.forEach.call(list.children, function (li, i) {
        var good = order[i] === correct[i];
        li.classList.toggle("is-correct", good);
        li.classList.toggle("is-wrong", !good);
        if (good) ok++;
      });
      if (ok === correct.length) fb.set(true, "<strong>Richtig.</strong> " + fmt(data.explain || "Die Reihenfolge stimmt."));
      else fb.set(false, ok + " von " + correct.length + " Zeilen stehen an der richtigen Stelle.");
    }));
    row.appendChild(btn("Neu mischen", "ix-btn--ghost", function () { parsons(root, data); }));
    body.appendChild(row);
    body.appendChild(el("p", "ix-hint", "Zeilen ziehen oder mit den Pfeilen verschieben."));
    fb = feedback(body);
    render();
  }

  /* ── Fehlersuche ────────────────────────────────────────── */

  function bughunt(root, data) {
    var body = frame(root, "Fehlersuche", data);
    var bugs = data.bugs || [];
    var found = {}, misses = 0;
    var status = el("p", "ix-hint");
    var block = codeBlock(data.code, data.lang);
    block.classList.add("is-clickable");
    var listEl = el("ul", "ix-buglist");
    var fb;

    function bugAt(n) {
      for (var i = 0; i < bugs.length; i++) if (bugs[i].line === n) return bugs[i];
      return null;
    }
    function count() { return Object.keys(found).length; }
    function update() {
      status.innerHTML = "<strong>" + count() + " von " + bugs.length + "</strong> Fehlern gefunden" +
        (misses ? " · " + misses + " Fehlklick" + (misses > 1 ? "s" : "") : "") + ". Klicke auf die fehlerhaften Zeilen.";
      if (count() === bugs.length) fb.set(true, "<strong>Alle Fehler gefunden.</strong> " + fmt(data.explain || ""));
    }
    function mark(row, bug) {
      if (found[bug.line]) return;
      found[bug.line] = true;
      row.classList.add("is-bug");
      listEl.appendChild(el("li", "", "<strong>Zeile " + bug.line + ":</strong> " + fmt(bug.explain)));
    }

    Array.prototype.forEach.call(block.children, function (row) {
      row.tabIndex = 0;
      row.setAttribute("role", "button");
      function pick() {
        var n = Number(row.dataset.line), bug = bugAt(n);
        if (bug) { mark(row, bug); }
        else if (!row.classList.contains("is-miss")) {
          misses++;
          row.classList.add("is-miss");
          setTimeout(function () { row.classList.remove("is-miss"); }, 700);
        }
        update();
      }
      row.addEventListener("click", pick);
      row.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); }
      });
    });

    body.appendChild(status);
    body.appendChild(block);
    body.appendChild(listEl);
    var row = el("div", "ix-actions");
    row.appendChild(btn("Auflösen", "ix-btn--ghost", function () {
      Array.prototype.forEach.call(block.children, function (r) {
        var bug = bugAt(Number(r.dataset.line));
        if (bug) mark(r, bug);
      });
      update();
    }));
    row.appendChild(btn("Zurücksetzen", "ix-btn--ghost", function () { bughunt(root, data); }));
    body.appendChild(row);
    fb = feedback(body);
    update();
  }

  /* ── Zuordnung ──────────────────────────────────────────── */

  function sort(root, data) {
    var body = frame(root, "Zuordnung", data);
    var cats = data.categories || [];
    var items = shuffle(data.items || []);
    var picks = [];
    var rows = [];
    var fb;

    function catIndex(c) { return typeof c === "number" ? c : cats.indexOf(c); }

    var table = el("div", "ix-sort");
    items.forEach(function (it, i) {
      var row = el("div", "ix-sort-row");
      row.appendChild(el("div", "ix-sort-text", fmt(it.text)));
      var group = el("div", "ix-sort-cats");
      var bs = cats.map(function (c, ci) {
        var b = el("button", "ix-chip", fmt(c));
        b.type = "button";
        b.addEventListener("click", function () {
          picks[i] = ci;
          bs.forEach(function (x, xi) { x.classList.toggle("is-picked", xi === ci); });
          row.classList.remove("is-correct", "is-wrong");
          note.innerHTML = "";
        });
        group.appendChild(b);
        return b;
      });
      row.appendChild(group);
      var note = el("div", "ix-sort-note");
      row.appendChild(note);
      rows.push({ row: row, note: note });
      table.appendChild(row);
    });
    body.appendChild(table);

    var actions = el("div", "ix-actions");
    actions.appendChild(btn("Prüfen", "", function () {
      var ok = 0, open = 0;
      items.forEach(function (it, i) {
        if (picks[i] == null) { open++; return; }
        var good = picks[i] === catIndex(it.cat);
        rows[i].row.classList.toggle("is-correct", good);
        rows[i].row.classList.toggle("is-wrong", !good);
        rows[i].note.innerHTML = it.explain && (good || data.revealOnWrong !== false) ? fmt(it.explain) : "";
        if (good) ok++;
      });
      if (open) fb.set(null, ok + " richtig, " + open + " noch offen.");
      else if (ok === items.length) fb.set(true, "<strong>Alles richtig zugeordnet.</strong> " + fmt(data.explain || ""));
      else fb.set(false, ok + " von " + items.length + " richtig. Korrigiere die markierten Zeilen.");
    }));
    actions.appendChild(btn("Zurücksetzen", "ix-btn--ghost", function () { sort(root, data); }));
    body.appendChild(actions);
    fb = feedback(body);
  }

  /* ── Lückentext ─────────────────────────────────────────── */

  function cloze(root, data) {
    var body = frame(root, "Lückentext", data);
    var answers = [];
    var src = String(data.code).replace(/\[\[(.+?)\]\]/g, function (_, a) {
      answers.push(a.split("|").map(function (x) { return x.trim(); }));
      return String.fromCharCode(0xE000 + answers.length - 1);
    });
    var block = el("div", "ix-code ix-code--cloze");
    lines(src).forEach(function (ln, i) {
      var row = el("div", "ix-line");
      row.appendChild(el("span", "ix-ln", String(i + 1)));
      var html = hl(ln, data.lang).replace(/[\uE000-\uE0FF]/g, function (ch) {
        var n = ch.charCodeAt(0) - 0xE000;
        var w = Math.max(3, answers[n].reduce(function (m, a) { return Math.max(m, a.length); }, 0) + 1);
        return '<input class="ix-blank" data-n="' + n + '" style="width:' + w + 'ch" ' +
          'autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Lücke ' + (Number(n) + 1) + '">';
      });
      row.appendChild(el("span", "ix-src", html || "&nbsp;"));
      block.appendChild(row);
    });
    body.appendChild(block);
    var inputs = block.querySelectorAll(".ix-blank");
    var fb;

    function check() {
      var ok = 0;
      Array.prototype.forEach.call(inputs, function (inp) {
        var good = answers[inp.dataset.n].indexOf(inp.value.trim()) >= 0;
        inp.classList.toggle("is-correct", good);
        inp.classList.toggle("is-wrong", !good);
        if (good) ok++;
      });
      if (ok === inputs.length) fb.set(true, "<strong>Richtig.</strong> " + fmt(data.explain || ""));
      else fb.set(false, ok + " von " + inputs.length + " Lücken stimmen. Achte auf Groß-/Kleinschreibung.");
    }
    Array.prototype.forEach.call(inputs, function (inp) {
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
    });

    var row = el("div", "ix-actions");
    row.appendChild(btn("Prüfen", "", check));
    row.appendChild(btn("Auflösen", "ix-btn--ghost", function () {
      Array.prototype.forEach.call(inputs, function (inp) {
        inp.value = answers[inp.dataset.n][0];
        inp.classList.remove("is-wrong"); inp.classList.add("is-correct");
      });
      fb.set(null, fmt(data.explain || "Lösung eingetragen."));
    }));
    body.appendChild(row);
    fb = feedback(body);
  }

  /* ── Schritt-für-Schritt-Tracer ─────────────────────────── */

  function trace(root, data) {
    var body = frame(root, "Schritt für Schritt", data);
    var steps = data.steps || [];
    var pos = 0; // 0 = Startzustand, i = nach Schritt i
    var timer = null;

    var grid = el("div", "ix-trace");
    var left = el("div", "ix-trace-code");
    var block = codeBlock(data.code, data.lang);
    left.appendChild(block);
    var right = el("div", "ix-trace-side");
    var note = el("div", "ix-trace-note");
    var vars = el("div", "ix-trace-vars");
    var out = el("pre", "ix-console");
    right.appendChild(note);
    right.appendChild(vars);
    right.appendChild(el("div", "ix-label", "Konsole"));
    right.appendChild(out);
    grid.appendChild(left); grid.appendChild(right);
    body.appendChild(grid);

    var bar = el("div", "ix-actions ix-actions--trace");
    var bReset = btn("⏮ Start", "ix-btn--ghost", function () { stop(); go(0); });
    var bPrev = btn("◀ Zurück", "ix-btn--ghost", function () { stop(); go(pos - 1); });
    var bNext = btn("Weiter ▶", "", function () { stop(); go(pos + 1); });
    var bPlay = btn("Abspielen", "ix-btn--ghost", function () {
      if (timer) { stop(); return; }
      if (pos >= steps.length) go(0);
      bPlay.textContent = "Pause";
      timer = setInterval(function () {
        if (pos >= steps.length) stop(); else go(pos + 1);
      }, data.speed || 1400);
    });
    var counter = el("span", "ix-counter");
    [bReset, bPrev, bNext, bPlay, counter].forEach(function (n) { bar.appendChild(n); });
    body.appendChild(bar);

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      bPlay.textContent = "Abspielen";
    }

    function stateAt(n) {
      var st = { vars: {}, order: [], heap: {}, horder: [], out: "", changed: {}, hchanged: {} };
      for (var i = 0; i < n; i++) {
        var s = steps[i], last = i === n - 1;
        Object.keys(s.set || {}).forEach(function (k) {
          if (!(k in st.vars)) st.order.push(k);
          st.vars[k] = s.set[k];
          if (last) st.changed[k] = true;
        });
        (s.del || []).forEach(function (k) {
          delete st.vars[k];
          st.order = st.order.filter(function (x) { return x !== k; });
        });
        Object.keys(s.heap || {}).forEach(function (k) {
          if (!(k in st.heap)) st.horder.push(k);
          st.heap[k] = s.heap[k];
          if (last) st.hchanged[k] = true;
        });
        if (s.out != null) st.out += s.out;
      }
      return st;
    }

    function table(title, order, map, changed) {
      if (!order.length) return "";
      return '<div class="ix-label">' + title + '</div><table class="ix-vars">' +
        order.map(function (k) {
          return '<tr class="' + (changed[k] ? "is-changed" : "") + '"><th>' + esc(k) + "</th><td>" + esc(map[k]) + "</td></tr>";
        }).join("") + "</table>";
    }

    function go(n) {
      pos = Math.max(0, Math.min(steps.length, n));
      var st = stateAt(pos);
      var cur = pos ? steps[pos - 1] : null;
      Array.prototype.forEach.call(block.children, function (row) {
        row.classList.toggle("is-current", !!cur && Number(row.dataset.line) === cur.line);
      });
      var curRow = block.querySelector(".is-current");
      if (curRow && block.scrollHeight > block.clientHeight) {
        block.scrollTop = curRow.offsetTop - block.clientHeight / 2;
      }
      note.innerHTML = cur
        ? '<span class="ix-label">Zeile ' + cur.line + "</span>" + (cur.note ? fmt(cur.note) : "Diese Zeile wurde ausgeführt.")
        : '<span class="ix-label">Start</span>' + fmt(data.intro || "Klicke auf **Weiter**, um das Programm Zeile für Zeile auszuführen.");
      vars.innerHTML = (table("Variablen", st.order, st.vars, st.changed) || '<div class="ix-label">Variablen</div><p class="ix-empty">noch keine</p>') +
        table("Heap (Objekte)", st.horder, st.heap, st.hchanged);
      out.textContent = st.out;
      out.classList.toggle("is-empty", !st.out);
      counter.textContent = "Schritt " + pos + " / " + steps.length;
      bPrev.disabled = bReset.disabled = pos === 0;
      bNext.disabled = pos === steps.length;
    }

    root.tabIndex = 0;
    root.addEventListener("keydown", function (e) {
      if (e.target !== root) return;
      if (e.key === "ArrowRight") { e.preventDefault(); stop(); go(pos + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); stop(); go(pos - 1); }
    });
    go(0);
  }

  /* ── Labore ─────────────────────────────────────────────── */

  var INT_MIN = -2147483648, INT_MAX = 2147483647;

  function labParse(root, data) {
    data.title = data.title || "Parse-Labor: Was passiert mit dieser Eingabe?";
    var body = frame(root, "Labor", data);
    var ctl = el("div", "ix-form");
    ctl.innerHTML =
      '<label>Eingabe <code>s</code><input class="ix-input" type="text" value="42" spellcheck="false" autocomplete="off"></label>' +
      '<label class="ix-check"><input type="checkbox" data-r="null"> <code>s = null</code></label>' +
      '<label>Kultur<select class="ix-input"><option value="de">de-DE (deutsches Windows)</option><option value="inv">Invariant / en-US</option></select></label>';
    body.appendChild(ctl);
    var chips = el("div", "ix-chips");
    ["42", " 42 ", "3,5", "3.5", "1.000", "zwölf", "", "-7", "9999999999", "true", "1e3"].forEach(function (v) {
      chips.appendChild(btn(v === "" ? "(leer)" : '"' + esc(v) + '"', "ix-chip", function () {
        input.value = v; isNull.checked = false; run();
      }));
    });
    body.appendChild(chips);
    var res = el("div", "ix-result");
    body.appendChild(res);
    var input = ctl.querySelector('input[type="text"]');
    var isNull = ctl.querySelector('input[type="checkbox"]');
    var culture = ctl.querySelector("select");

    function ex(name) { return { err: name }; }

    function parseInt32(s) {
      if (s === null) return ex("ArgumentNullException");
      if (!/^\s*[+-]?\d+\s*$/.test(s)) return ex("FormatException");
      var n = Number(s.trim());
      if (n < INT_MIN || n > INT_MAX) return ex("OverflowException");
      return { val: String(n) };
    }
    function parseDouble(s, cul) {
      if (s === null) return ex("ArgumentNullException");
      var group = cul === "de" ? "." : ",", dec = cul === "de" ? "," : ".";
      var t = s.trim(), m = /^([+-]?)([^eE]*)((?:[eE][+-]?\d+)?)$/.exec(t);
      if (!m) return ex("FormatException");
      var parts = m[2].split(dec);
      if (parts.length > 2) return ex("FormatException");
      var ip = parts[0].split(group).join(""), fp = parts.length === 2 ? parts[1] : "";
      if (!/^\d*$/.test(ip) || !/^\d*$/.test(fp) || !(ip + fp).length) return ex("FormatException");
      var v = Number(m[1] + (ip || "0") + "." + (fp || "0") + m[3]);
      var str = String(v);
      if (cul === "de") str = str.replace(".", ",");
      return { val: str };
    }
    function parseBool(s) {
      if (s === null) return ex("ArgumentNullException");
      var t = s.trim().toLowerCase();
      if (t === "true") return { val: "True" };
      if (t === "false") return { val: "False" };
      return ex("FormatException");
    }
    function cell(r) {
      return r.err ? '<span class="ix-bad">💥 ' + r.err + "</span>" : '<span class="ix-good">' + esc(r.val) + "</span>";
    }
    function tryCell(r, zero) {
      return r.err ? '<span class="ix-warn">false</span> · Variable = ' + zero : '<span class="ix-good">true</span> · Variable = ' + esc(r.val);
    }

    function run() {
      var s = isNull.checked ? null : input.value;
      input.disabled = isNull.checked;
      var c = culture.value;
      var i = parseInt32(s), d = parseDouble(s, c), b = parseBool(s);
      var convInt = s === null ? { val: "0" } : i;
      var shown = s === null ? "null" : '"' + esc(s) + '"';
      var rows = [
        ["int.Parse(s)", cell(i)],
        ["int.TryParse(s, out int zahl)", tryCell(i, "0")],
        ["Convert.ToInt32(s)", cell(convInt)],
        ["double.Parse(s)", cell(d)],
        ["double.TryParse(s, out double wert)", tryCell(d, "0")],
        ["bool.Parse(s)", cell(b)]
      ];
      var hint = "";
      if (s !== null && !d.err && /[.,]/.test(s)) {
        hint = '<p class="ix-hint">Achtung Kultur: Auf einem deutschen System ist <code>,</code> das Dezimaltrennzeichen und <code>.</code> der Tausenderpunkt – bei <code>Invariant</code> ist es umgekehrt. Schalte die Kultur um und vergleiche.</p>';
      }
      res.innerHTML = '<p class="ix-hint">s = <code>' + shown + "</code></p>" +
        '<table class="ix-table"><tr><th>Aufruf</th><th>Ergebnis</th></tr>' +
        rows.map(function (r) { return "<tr><td><code>" + esc(r[0]) + "</code></td><td>" + r[1] + "</td></tr>"; }).join("") +
        "</table>" + hint;
    }
    input.addEventListener("input", run);
    isNull.addEventListener("change", run);
    culture.addEventListener("change", run);
    run();
  }

  var TYPES = [
    ["bool", "System.Boolean", "1 Byte", "true / false", "false", "bool istAktiv = true;", null],
    ["byte", "System.Byte", "1 Byte", "0 bis 255", "0", "byte alter = 42;", ["0", "255"]],
    ["short", "System.Int16", "2 Bytes", "−32.768 bis 32.767", "0", "short hoehe = 1200;", ["-32768", "32767"]],
    ["int", "System.Int32", "4 Bytes", "−2.147.483.648 bis 2.147.483.647", "0", "int anzahl = 42;", ["-2147483648", "2147483647"]],
    ["long", "System.Int64", "8 Bytes", "ca. ±9,2 Trillionen", "0", "long einwohner = 8_100_000_000L;", ["-9223372036854775808", "9223372036854775807"]],
    ["float", "System.Single", "4 Bytes", "ca. ±3,4 × 10³⁸ (6–9 Stellen genau)", "0", "float temperatur = 21.5f;", null],
    ["double", "System.Double", "8 Bytes", "ca. ±1,7 × 10³⁰⁸ (15–17 Stellen genau)", "0", "double pi = 3.14159;", null],
    ["decimal", "System.Decimal", "16 Bytes", "ca. ±7,9 × 10²⁸ (28–29 Stellen genau)", "0", "decimal preis = 19.99m;", null],
    ["char", "System.Char", "2 Bytes", "ein einzelnes Zeichen (UTF-16)", "'\\0'", "char note = 'A';", null],
    ["string", "System.String", "variabel (Referenztyp)", "beliebig langer Text", "null", 'string name = "Ada";', null]
  ];

  function labRange(root, data) {
    data.title = data.title || "Datentyp-Labor: Passt der Wert in den Typ?";
    var body = frame(root, "Labor", data);
    var ctl = el("div", "ix-form");
    ctl.innerHTML = '<label>Datentyp<select class="ix-input">' +
      TYPES.map(function (t, i) { return '<option value="' + i + '"' + (t[0] === "int" ? " selected" : "") + ">" + t[0] + "</option>"; }).join("") +
      '</select></label><label>Ganzzahl testen<input class="ix-input" type="text" value="300" inputmode="numeric" autocomplete="off"></label>';
    body.appendChild(ctl);
    var res = el("div", "ix-result");
    body.appendChild(res);
    var sel = ctl.querySelector("select"), inp = ctl.querySelector("input");

    function run() {
      var t = TYPES[sel.value];
      var html = '<table class="ix-table">' +
        "<tr><th>.NET-Typ</th><td><code>" + t[1] + "</code></td></tr>" +
        "<tr><th>Speicher</th><td>" + t[2] + "</td></tr>" +
        "<tr><th>Wertebereich</th><td>" + t[3] + "</td></tr>" +
        "<tr><th>Standardwert</th><td><code>" + esc(t[4]) + "</code></td></tr>" +
        "<tr><th>Beispiel</th><td><code>" + esc(t[5]) + "</code></td></tr></table>";
      inp.disabled = !t[6];
      var raw = inp.value.trim().replace(/[._\s]/g, "");
      if (t[6] && /^-?\d+$/.test(raw)) {
        var v = BigInt(raw), lo = BigInt(t[6][0]), hi = BigInt(t[6][1]);
        html += v >= lo && v <= hi
          ? '<p class="ix-feedback is-ok"><code>' + t[0] + " x = " + raw + ";</code> – passt.</p>"
          : '<p class="ix-feedback is-bad"><code>' + t[0] + " x = " + raw + ";</code> – passt nicht: Der Compiler meldet einen Fehler, weil der Wert außerhalb von " + t[3] + " liegt.</p>";
      } else if (t[6] && raw) {
        html += '<p class="ix-feedback is-info">Bitte eine ganze Zahl eingeben.</p>';
      } else if (!t[6]) {
        html += '<p class="ix-hint">Der Bereichstest funktioniert nur für die Ganzzahltypen.</p>';
      }
      res.innerHTML = html;
    }
    sel.addEventListener("change", run);
    inp.addEventListener("input", run);
    run();
  }

  /* Ausdrucks-Labor: wertet C#-Ausdrücke Schritt für Schritt aus */

  var BIN_PREC = { "||": 1, "&&": 2, "==": 3, "!=": 3, "<": 4, ">": 4, "<=": 4, ">=": 4, "+": 5, "-": 5, "*": 6, "/": 6, "%": 6 };

  function exprParse(src) {
    var re = /\s*(\d+\.\d+|\d+|true|false|\|\||&&|==|!=|<=|>=|[-+*\/%<>!()])/y, toks = [], m;
    re.lastIndex = 0;
    while (re.lastIndex < src.length) {
      if (/^\s*$/.test(src.slice(re.lastIndex))) break;
      var at = re.lastIndex;
      m = re.exec(src);
      if (!m) throw new Error('Unbekanntes Zeichen bei „' + src.slice(at).trim().slice(0, 8) + '“. Erlaubt sind Zahlen, true/false, Klammern und Operatoren.');
      toks.push(m[1]);
    }
    var p = 0;
    function lit(t) {
      if (t === "true" || t === "false") return { k: "lit", t: "bool", v: t === "true" };
      return { k: "lit", t: t.indexOf(".") >= 0 ? "double" : "int", v: Number(t) };
    }
    function primary() {
      var t = toks[p++];
      if (t === undefined) throw new Error("Der Ausdruck ist unvollständig.");
      if (t === "(") {
        var e = binary(1);
        if (toks[p++] !== ")") throw new Error("Es fehlt eine schließende Klammer.");
        return { k: "par", e: e };
      }
      if (t === "!" || t === "-" || t === "+") return { k: "un", op: t, e: primary() };
      if (/^(\d|true|false)/.test(t)) return lit(t);
      throw new Error("Unerwartetes „" + t + "“.");
    }
    function binary(min) {
      var left = primary();
      while (p < toks.length && BIN_PREC[toks[p]] >= min) {
        var op = toks[p++];
        left = { k: "bin", op: op, l: left, r: binary(BIN_PREC[op] + 1) };
      }
      return left;
    }
    var tree = binary(1);
    if (p < toks.length) throw new Error("Unerwartetes „" + toks[p] + "“.");
    return tree;
  }

  function litStr(n) {
    if (n.t === "bool") return n.v ? "true" : "false";
    if (n.t === "double") {
      if (!isFinite(n.v)) return isNaN(n.v) ? "NaN" : (n.v > 0 ? "∞" : "-∞");
      var s = String(Math.round(n.v * 1e10) / 1e10);
      return s.indexOf(".") < 0 && s.indexOf("e") < 0 ? s + ".0" : s;
    }
    return String(n.v);
  }
  function exprRender(n, mark) {
    var s;
    if (n.k === "lit") s = esc(litStr(n));
    else if (n.k === "par") s = "(" + exprRender(n.e, mark) + ")";
    else if (n.k === "un") s = esc(n.op) + exprRender(n.e, mark);
    else s = exprRender(n.l, mark) + " " + esc(n.op) + " " + exprRender(n.r, mark);
    return n === mark ? '<mark class="ix-mark">' + s + "</mark>" : s;
  }
  function isLit(n) { return n.k === "lit"; }
  function exprNext(n) {
    if (n.k === "lit") return null;
    if (n.k === "par") return isLit(n.e) ? n : exprNext(n.e);
    if (n.k === "un") return isLit(n.e) ? n : exprNext(n.e);
    if (!isLit(n.l)) return exprNext(n.l);
    if ((n.op === "&&" && n.l.t === "bool" && !n.l.v) || (n.op === "||" && n.l.t === "bool" && n.l.v)) return n;
    if (!isLit(n.r)) return exprNext(n.r);
    return n;
  }
  function num(n, op) {
    if (n.t === "bool") throw new Error("Typfehler: „" + op + "“ lässt sich nicht auf bool anwenden.");
    return n.v;
  }
  function exprReduce(n) {
    var note = "";
    if (n.k === "par") return { lit: n.e, note: "Klammer aufgelöst" };
    if (n.k === "un") {
      if (n.op === "!") {
        if (n.e.t !== "bool") throw new Error("Typfehler: „!“ braucht einen bool-Wert.");
        return { lit: { k: "lit", t: "bool", v: !n.e.v }, note: "logisches NICHT" };
      }
      return { lit: { k: "lit", t: n.e.t, v: n.op === "-" ? -num(n.e, "-") : num(n.e, "+") }, note: "Vorzeichen" };
    }
    var a = n.l, b = n.r, op = n.op;
    if (op === "&&" || op === "||") {
      if (a.t !== "bool") throw new Error("Typfehler: „" + op + "“ braucht bool-Werte.");
      if (op === "&&" && !a.v) return { lit: { k: "lit", t: "bool", v: false }, note: "Kurzschluss: links steht false – die rechte Seite wird gar nicht mehr ausgewertet" };
      if (op === "||" && a.v) return { lit: { k: "lit", t: "bool", v: true }, note: "Kurzschluss: links steht true – die rechte Seite wird gar nicht mehr ausgewertet" };
      if (b.t !== "bool") throw new Error("Typfehler: „" + op + "“ braucht bool-Werte.");
      return { lit: { k: "lit", t: "bool", v: b.v }, note: op === "&&" ? "logisches UND" : "logisches ODER" };
    }
    if (op === "==" || op === "!=") {
      if ((a.t === "bool") !== (b.t === "bool")) throw new Error("Typfehler: bool lässt sich nicht mit einer Zahl vergleichen.");
      return { lit: { k: "lit", t: "bool", v: op === "==" ? a.v === b.v : a.v !== b.v }, note: "Vergleich ergibt bool" };
    }
    var x = num(a, op), y = num(b, op);
    if (op === "<" || op === ">" || op === "<=" || op === ">=") {
      var r = op === "<" ? x < y : op === ">" ? x > y : op === "<=" ? x <= y : x >= y;
      return { lit: { k: "lit", t: "bool", v: r }, note: "Vergleich ergibt bool" };
    }
    var isInt = a.t === "int" && b.t === "int", v;
    if (op === "+") v = x + y;
    else if (op === "-") v = x - y;
    else if (op === "*") v = x * y;
    else if (op === "/") {
      if (isInt) {
        if (y === 0) throw new Error("DivideByZeroException: Ganzzahl-Division durch 0.");
        v = Math.trunc(x / y);
        if (x % y !== 0) note = "Ganzzahl-Division: Nachkommastellen werden abgeschnitten";
      } else v = x / y;
    } else {
      if (isInt && y === 0) throw new Error("DivideByZeroException: Modulo durch 0.");
      v = x % y; note = "Rest der Division";
    }
    if (!isInt && !note) note = a.t !== b.t ? "int und double gemischt → Ergebnis ist double" : "";
    return { lit: { k: "lit", t: isInt ? "int" : "double", v: v }, note: note };
  }
  function exprReplace(root, target, lit) {
    if (root === target) return lit;
    if (root.k === "par" || root.k === "un") root.e = exprReplace(root.e, target, lit);
    else if (root.k === "bin") { root.l = exprReplace(root.l, target, lit); root.r = exprReplace(root.r, target, lit); }
    return root;
  }

  function labExpr(root, data) {
    data.title = data.title || "Ausdrucks-Labor: In welcher Reihenfolge rechnet C#?";
    var body = frame(root, "Labor", data);
    var ctl = el("div", "ix-form");
    ctl.innerHTML = '<label class="ix-grow">Ausdruck<input class="ix-input ix-mono" type="text" value="2 + 3 * 4" spellcheck="false" autocomplete="off"></label>';
    body.appendChild(ctl);
    var input = ctl.querySelector("input");
    var chips = el("div", "ix-chips");
    ["2 + 3 * 4", "(2 + 3) * 4", "7 / 2", "7 / 2.0", "7 % 2", "10 - 4 - 3", "5 > 3 && 2 > 8", "false && 1 / 0 == 1", "!(3 < 5) || 4 == 4", "1 + 2 * 3 % 4 - 5 / 2"].forEach(function (v) {
      chips.appendChild(btn(esc(v), "ix-chip", function () { input.value = v; run(); }));
    });
    body.appendChild(chips);
    var res = el("div", "ix-result");
    body.appendChild(res);

    function run() {
      var src = input.value.trim();
      if (!src) { res.innerHTML = ""; return; }
      try {
        var tree = exprParse(src), rows = [], guard = 0;
        while (!isLit(tree) && guard++ < 100) {
          var target = exprNext(tree);
          var shown = exprRender(tree, target);
          var red = exprReduce(target);
          var before = exprRender(tree, null);
          tree = exprReplace(tree, target, red.lit);
          if (exprRender(tree, null) === before) continue; // z. B. Vorzeichen an einer Zahl: kein sichtbarer Schritt
          rows.push('<li><code class="ix-mono">' + shown + "</code>" + (red.note ? '<span class="ix-step-note">' + red.note + "</span>" : "") + "</li>");
        }
        res.innerHTML = '<ol class="ix-steps">' + rows.join("") + "</ol>" +
          '<p class="ix-feedback is-ok">Ergebnis: <code>' + esc(litStr(tree)) + "</code> · Typ <code>" + tree.t + "</code></p>";
      } catch (e) {
        res.innerHTML = '<p class="ix-feedback is-bad">' + esc(e.message) + "</p>";
      }
    }
    input.addEventListener("input", run);
    run();
  }

  function labLoop(root, data) {
    data.title = data.title || "Schleifen-Labor: Wie oft läuft die for-Schleife?";
    var body = frame(root, "Labor", data);
    var ctl = el("div", "ix-form");
    ctl.innerHTML =
      '<label>Startwert<input class="ix-input ix-num" type="number" data-k="start" value="0"></label>' +
      '<label>Bedingung<select class="ix-input" data-k="op"><option>&lt;</option><option>&lt;=</option><option>&gt;</option><option>&gt;=</option><option>!=</option></select></label>' +
      '<label>Grenze<input class="ix-input ix-num" type="number" data-k="end" value="5"></label>' +
      '<label>Schrittweite<input class="ix-input ix-num" type="number" data-k="step" value="1"></label>';
    body.appendChild(ctl);
    var res = el("div", "ix-result");
    body.appendChild(res);

    function val(k) { return ctl.querySelector('[data-k="' + k + '"]').value; }
    function run() {
      var start = parseInt(val("start"), 10), end = parseInt(val("end"), 10), step = parseInt(val("step"), 10), op = val("op");
      if (isNaN(start) || isNaN(end) || isNaN(step)) { res.innerHTML = '<p class="ix-feedback is-info">Bitte ganze Zahlen eingeben.</p>'; return; }
      var inc = step === 1 ? "i++" : step === -1 ? "i--" : step >= 0 ? "i += " + step : "i -= " + (-step);
      var code = "for (int i = " + start + "; i " + op + " " + end + "; " + inc + ")\n{\n    Console.WriteLine(i);\n}";
      var test = { "<": function (a, b) { return a < b; }, "<=": function (a, b) { return a <= b; }, ">": function (a, b) { return a > b; }, ">=": function (a, b) { return a >= b; }, "!=": function (a, b) { return a !== b; } }[op];
      var values = [], i = start, LIMIT = 1000;
      while (test(i, end) && values.length < LIMIT) { values.push(i); i += step; }
      var endless = values.length >= LIMIT;
      var shown = values.slice(0, 24).map(function (v) { return '<span class="ix-pill">' + v + "</span>"; }).join("") +
        (values.length > 24 ? '<span class="ix-pill ix-pill--more">… ' + (endless ? "∞" : "+" + (values.length - 24)) + "</span>" : "");
      res.innerHTML = "";
      res.appendChild(codeBlock(code, "csharp", { numbers: false }));
      res.appendChild(el("div", "ix-pills", shown || '<span class="ix-empty">Der Rumpf wird nie ausgeführt.</span>'));
      res.appendChild(el("p", "ix-feedback " + (endless ? "is-bad" : values.length ? "is-ok" : "is-info"),
        endless ? "<strong>Endlosschleife.</strong> Die Bedingung wird praktisch nie falsch – das Programm hängt. (Hier nach " + LIMIT + " Durchläufen abgebrochen.)"
          : values.length ? "<strong>" + values.length + " Durchläufe.</strong> Danach hat <code>i</code> den Wert <code>" + i + "</code> und die Bedingung <code>i " + esc(op) + " " + end + "</code> ist falsch."
            : "<strong>0 Durchläufe.</strong> Die Bedingung <code>" + start + " " + esc(op) + " " + end + "</code> ist schon beim ersten Prüfen falsch."));
    }
    ctl.addEventListener("input", run);
    run();
  }

  function lab(root, data) {
    var map = { parse: labParse, range: labRange, expr: labExpr, loop: labLoop };
    if (map[data.lab]) map[data.lab](root, data);
    else root.textContent = "Unbekanntes Labor: " + data.lab;
  }

  /* ── Start ──────────────────────────────────────────────── */

  var TYPES_MAP = { quiz: quiz, predict: predict, parsons: parsons, bughunt: bughunt, sort: sort, cloze: cloze, trace: trace, lab: lab };

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll(".ix[data-ix]"), function (root) {
      if (root.dataset.ready) return;
      root.dataset.ready = "1";
      try {
        var data = JSON.parse(root.dataset.ix);
        if (TYPES_MAP[data.type]) TYPES_MAP[data.type](root, data);
        else root.textContent = "Unbekannter Baustein: " + data.type;
      } catch (e) {
        root.textContent = "Baustein konnte nicht geladen werden: " + e.message;
      }
    });
  }

  if (window.document$ && window.document$.subscribe) window.document$.subscribe(init);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
