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

  /* ── Python-Syntaxhervorhebung (einfach, zeilenweise) ───── */

  var KEYWORDS = ("False None True and as assert async await break class continue def del elif else except finally " +
    "for from global if import in is lambda nonlocal not or pass raise return try while with yield").split(" ");
  var KW = {};
  KEYWORDS.forEach(function (k) { KW[k] = 1; });
  // 1 Kommentar · 2 Zeichenkette (auch f"…", r"…") · 3 Zahl · 4 Bezeichner
  var TOKEN = /(#.*$)|((?:\b[fFrRbBuU]{1,2})?(?:"(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?))|(\b\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;

  function hl(line, lang) {
    if (lang === "text") return esc(line);
    var out = "", last = 0, m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(line))) {
      out += esc(line.slice(last, m.index));
      var t = m[0], cls = "";
      if (m[1]) cls = "c";
      else if (m[2]) cls = "s";
      else if (m[3]) cls = "n";
      else if (m[4]) {
        var rest = line.slice(m.index + t.length);
        if (KW[t]) cls = "k";
        else if (/^\s*\(/.test(rest)) cls = "f";
        else if (/^[A-Z][A-Za-z]*(Error|Exception|Warning)$/.test(t)) cls = "t";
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

  // Python-Darstellung eines Strings (repr)
  function pyRepr(s) {
    var q = s.indexOf("'") >= 0 && s.indexOf('"') < 0 ? '"' : "'";
    return q + s.replace(/\\/g, "\\\\").replace(q === "'" ? /'/g : /"/g, "\\" + q) + q;
  }

  // Python-Darstellung einer Gleitkommazahl
  function pyFloat(v) {
    if (isNaN(v)) return "nan";
    if (!isFinite(v)) return v > 0 ? "inf" : "-inf";
    if (Object.is(v, -0)) return "-0.0";
    var s = String(v);
    return /[.e]/.test(s) ? s : s + ".0";
  }

  function labParse(root, data) {
    data.title = data.title || "Umwandlungs-Labor: Was macht Python aus dieser Eingabe?";
    var body = frame(root, "Labor", data);
    var ctl = el("div", "ix-form");
    ctl.innerHTML =
      '<label class="ix-grow">Eingabe <code>s</code> (das, was <code>input()</code> liefert)<input class="ix-input ix-mono" type="text" value="42" spellcheck="false" autocomplete="off"></label>';
    body.appendChild(ctl);
    var input = ctl.querySelector("input");
    var chips = el("div", "ix-chips");
    ["42", " 42 ", "3,5", "3.5", "1.000", "zwölf", "", "-7", "1e3", "False", "1_000"].forEach(function (v) {
      chips.appendChild(btn(v === "" ? "(leer)" : esc(pyRepr(v)), "ix-chip", function () { input.value = v; run(); }));
    });
    body.appendChild(chips);
    var res = el("div", "ix-result");
    body.appendChild(res);

    function toInt(s) {
      var t = s.trim();
      if (!/^[+-]?\d+(_\d+)*$/.test(t)) return { err: "ValueError: invalid literal for int() with base 10: " + pyRepr(s) };
      var n = Number(t.replace(/_/g, ""));
      if (!Number.isSafeInteger(n)) return { val: t.replace(/_/g, "").replace(/^\+/, "") };
      return { val: String(n) };
    }
    function toFloat(s) {
      var t = s.trim();
      var special = /^[+-]?(inf|infinity|nan)$/i.test(t);
      var D = "\\d+(?:_\\d+)*";
      var numeric = new RegExp("^[+-]?(?:" + D + "\\.?(?:" + D + ")?|\\." + D + ")(?:[eE][+-]?" + D + ")?$").test(t);
      if (!special && !numeric) return { err: "ValueError: could not convert string to float: " + pyRepr(s) };
      if (special) return { val: /nan/i.test(t) ? "nan" : (t.charAt(0) === "-" ? "-inf" : "inf") };
      return { val: pyFloat(Number(t.replace(/_/g, ""))) };
    }
    function cell(r) {
      return r.err ? '<span class="ix-bad">💥 ' + esc(r.err) + "</span>" : '<span class="ix-good">' + esc(r.val) + "</span>";
    }
    function good(v) { return '<span class="ix-good">' + esc(v) + "</span>"; }

    function run() {
      var s = input.value;
      var i = toInt(s), f = toFloat(s), fk = toFloat(s.replace(/,/g, "."));
      var rows = [
        ["int(s)", cell(i)],
        ["float(s)", cell(f)],
        ['float(s.replace(",", "."))', cell(fk)],
        ["s.strip()", good(pyRepr(s.trim()))],
        ["s.isdigit()", good(/^\d+$/.test(s) ? "True" : "False")],
        ["len(s)", good(String(Array.from(s).length))],
        ["bool(s)", good(s.length ? "True" : "False")]
      ];
      var hints = [];
      if (/^\s*[+-]?\d+,\d+\s*$/.test(s)) {
        hints.push("Python erwartet einen <strong>Dezimalpunkt</strong>. Ein Komma musst du vor dem Umwandeln ersetzen – siehe dritte Zeile.");
      }
      if (/^\s*[+-]?\d{1,3}(\.\d{3})+\s*$/.test(s)) {
        hints.push("Achtung: Den deutschen <strong>Tausenderpunkt</strong> liest Python als Dezimalpunkt – aus „eintausend“ wird so eine Eins.");
      }
      if (i.err && !f.err && /^\s*[+-]?\d*\.\d*\s*$/.test(s)) {
        hints.push("<code>int()</code> wandelt nur Text um, der wie eine <strong>ganze</strong> Zahl aussieht. Mit Nachkommastellen geht es über <code>float(s)</code>.");
      }
      if (s !== s.trim() && !i.err) {
        hints.push("Leerzeichen am Rand stören <code>int()</code> und <code>float()</code> nicht – <code>isdigit()</code> aber schon.");
      }
      if (/^\s*-\d+\s*$/.test(s)) {
        hints.push("<code>isdigit()</code> prüft nur auf Ziffern: Das Minuszeichen ist keine Ziffer, deshalb <code>False</code>.");
      }
      if (/^(false|0|nein)$/i.test(s.trim())) {
        hints.push("<code>bool(s)</code> prüft nur, ob der Text <strong>leer</strong> ist. Jeder nicht leere Text ergibt <code>True</code> – auch dieser.");
      }
      if (s === "") {
        hints.push("Die leere Eingabe (nur Enter gedrückt) ist der häufigste Grund für einen <code>ValueError</code>.");
      }
      res.innerHTML = '<p class="ix-hint">s = <code>' + esc(pyRepr(s)) + "</code></p>" +
        '<table class="ix-table"><tr><th>Aufruf</th><th>Ergebnis</th></tr>' +
        rows.map(function (r) { return "<tr><td><code>" + esc(r[0]) + "</code></td><td>" + r[1] + "</td></tr>"; }).join("") +
        "</table>" + hints.map(function (h) { return '<p class="ix-hint">' + h + "</p>"; }).join("");
    }
    input.addEventListener("input", run);
    run();
  }

  function pills(values, endless) {
    return values.slice(0, 24).map(function (v) { return '<span class="ix-pill">' + v + "</span>"; }).join("") +
      (values.length > 24 ? '<span class="ix-pill ix-pill--more">… ' + (endless ? "∞" : "+" + (values.length - 24)) + "</span>" : "");
  }

  function labRange(root, data) {
    data.title = data.title || "range-Labor: Welche Werte liefert range()?";
    var body = frame(root, "Labor", data);
    var ctl = el("div", "ix-form");
    ctl.innerHTML =
      '<label>Start<input class="ix-input ix-num" type="number" data-k="start" value="0"></label>' +
      '<label>Stopp<input class="ix-input ix-num" type="number" data-k="stop" value="5"></label>' +
      '<label>Schrittweite<input class="ix-input ix-num" type="number" data-k="step" value="1"></label>';
    body.appendChild(ctl);
    var res = el("div", "ix-result");
    body.appendChild(res);

    function val(k) { return parseInt(ctl.querySelector('[data-k="' + k + '"]').value, 10); }
    function run() {
      var start = val("start"), stop = val("stop"), step = val("step");
      if (isNaN(start) || isNaN(stop) || isNaN(step)) { res.innerHTML = '<p class="ix-feedback is-info">Bitte ganze Zahlen eingeben.</p>'; return; }
      var args = step !== 1 ? start + ", " + stop + ", " + step : start !== 0 ? start + ", " + stop : String(stop);
      var code = "for i in range(" + args + "):\n    print(i)";
      res.innerHTML = "";
      res.appendChild(codeBlock(code, "python", { numbers: false }));
      if (step === 0) {
        res.appendChild(el("p", "ix-feedback is-bad", "<strong>ValueError: range() arg 3 must not be zero</strong><br>Mit Schrittweite 0 käme die Schleife nie voran – Python lehnt das sofort ab."));
        return;
      }
      var values = [], i = start, LIMIT = 1000;
      while ((step > 0 ? i < stop : i > stop) && values.length < LIMIT) { values.push(i); i += step; }
      var total = Math.max(0, Math.ceil((stop - start) / step));
      res.appendChild(el("div", "ix-pills", pills(values, false) || '<span class="ix-empty">Der Schleifenrumpf wird nie ausgeführt.</span>'));
      res.appendChild(el("p", "ix-feedback " + (total ? "is-ok" : "is-info"),
        total ? "<strong>" + total + (total === 1 ? " Durchlauf." : " Durchläufe.") + "</strong> Der Stoppwert <code>" + stop + "</code> selbst gehört <strong>nicht</strong> mehr dazu."
          : "<strong>0 Durchläufe.</strong> Von <code>" + start + "</code> aus ist <code>" + stop + "</code> mit Schrittweite <code>" + step + "</code> nicht erreichbar – der Bereich ist leer. Das ist kein Fehler."));
      if (args !== start + ", " + stop + ", " + step) {
        res.appendChild(el("p", "ix-hint", "Ausführlich geschrieben: <code>range(" + start + ", " + stop + ", " + step + ")</code>. Start 0 und Schrittweite 1 darf man weglassen."));
      }
    }
    ctl.addEventListener("input", run);
    run();
  }

  /* Ausdrucks-Labor: wertet Python-Ausdrücke Schritt für Schritt aus */

  var CMP = { "==": 1, "!=": 1, "<": 1, ">": 1, "<=": 1, ">=": 1 };

  function exprParse(src) {
    var re = /\s*(\d+\.\d*|\.\d+|\d+|True\b|False\b|and\b|or\b|not\b|\*\*|\/\/|==|!=|<=|>=|[-+*\/%<>()])/y, toks = [], m;
    re.lastIndex = 0;
    while (re.lastIndex < src.length) {
      var rest = src.slice(re.lastIndex);
      if (/^\s*$/.test(rest)) break;
      m = re.exec(src);
      if (!m) {
        var bad = rest.trim();
        if (/^(true|false)\b/.test(bad)) throw new Error("Python schreibt Wahrheitswerte groß: True und False.");
        if (/^&&/.test(bad)) throw new Error("In Python heißt das logische UND and – nicht &&.");
        if (/^\|\|/.test(bad)) throw new Error("In Python heißt das logische ODER or – nicht ||.");
        if (/^!/.test(bad)) throw new Error("In Python heißt das logische NICHT not – das Ausrufezeichen gibt es nur in !=.");
        if (/^=/.test(bad)) throw new Error("Ein einzelnes = ist eine Zuweisung. Zum Vergleichen brauchst du ==.");
        if (/^,/.test(bad)) throw new Error("Python erwartet einen Dezimalpunkt, kein Komma: 3.5 statt 3,5.");
        throw new Error("Unbekanntes Zeichen bei „" + bad.slice(0, 8) + "“. Erlaubt sind Zahlen, True/False, Klammern und Operatoren.");
      }
      toks.push(m[1]);
    }
    var p = 0;
    function lit(t) {
      if (t === "True" || t === "False") return { k: "lit", t: "bool", v: t === "True" };
      return { k: "lit", t: t.indexOf(".") >= 0 ? "float" : "int", v: Number(t) };
    }
    function bin(op, l, r) { return { k: "bin", op: op, l: l, r: r }; }
    function orExpr() {
      var left = andExpr();
      while (toks[p] === "or") { p++; left = bin("or", left, andExpr()); }
      return left;
    }
    function andExpr() {
      var left = notExpr();
      while (toks[p] === "and") { p++; left = bin("and", left, notExpr()); }
      return left;
    }
    function notExpr() {
      if (toks[p] === "not") { p++; return { k: "un", op: "not", e: notExpr() }; }
      return comparison();
    }
    function comparison() {
      var left = arith();
      if (CMP[toks[p]]) {
        var op = toks[p++];
        left = bin(op, left, arith());
        if (CMP[toks[p]]) throw new Error("Verkettete Vergleiche wie 1 < 2 < 3 beherrscht Python – dieses Labor aber nicht. Schreibe sie mit and aus.");
      }
      return left;
    }
    function arith() {
      var left = term();
      while (toks[p] === "+" || toks[p] === "-") { var op = toks[p++]; left = bin(op, left, term()); }
      return left;
    }
    function term() {
      var left = factor();
      while (toks[p] === "*" || toks[p] === "/" || toks[p] === "//" || toks[p] === "%") { var op = toks[p++]; left = bin(op, left, factor()); }
      return left;
    }
    function factor() {
      if (toks[p] === "-" || toks[p] === "+") { var op = toks[p++]; return { k: "un", op: op, e: factor() }; }
      return power();
    }
    function power() {
      var base = atom();
      if (toks[p] === "**") { p++; return bin("**", base, factor()); }
      return base;
    }
    function atom() {
      var t = toks[p++];
      if (t === undefined) throw new Error("Der Ausdruck ist unvollständig.");
      if (t === "(") {
        var e = orExpr();
        if (toks[p++] !== ")") throw new Error("Es fehlt eine schließende Klammer.");
        return { k: "par", e: e };
      }
      if (/^(\d|\.\d|True|False)/.test(t)) return lit(t);
      throw new Error("Unerwartetes „" + t + "“.");
    }
    var tree = orExpr();
    if (p < toks.length) throw new Error("Unerwartetes „" + toks[p] + "“.");
    return tree;
  }

  function litStr(n) {
    if (n.t === "bool") return n.v ? "True" : "False";
    if (n.t === "float") return pyFloat(n.v);
    return String(n.v);
  }
  function exprRender(n, mark) {
    var s;
    if (n.k === "lit") s = esc(litStr(n));
    else if (n.k === "par") s = "(" + exprRender(n.e, mark) + ")";
    else if (n.k === "un") s = esc(n.op) + (n.op === "not" ? " " : "") + exprRender(n.e, mark);
    else s = exprRender(n.l, mark) + " " + esc(n.op) + " " + exprRender(n.r, mark);
    return n === mark ? '<mark class="ix-mark">' + s + "</mark>" : s;
  }
  function isLit(n) { return n.k === "lit"; }
  function truthy(n) { return n.t === "bool" ? n.v : n.v !== 0; }
  function exprNext(n) {
    if (n.k === "lit") return null;
    if (n.k === "par" || n.k === "un") return isLit(n.e) ? n : exprNext(n.e);
    if (!isLit(n.l)) return exprNext(n.l);
    if ((n.op === "and" && !truthy(n.l)) || (n.op === "or" && truthy(n.l))) return n;
    if (!isLit(n.r)) return exprNext(n.r);
    return n;
  }
  function numLit(t, v) {
    if (t === "int" && !Number.isSafeInteger(v)) throw new Error("Diese Zahl ist zu groß für das Labor. Python selbst rechnet mit beliebig großen ganzen Zahlen – probiere es in der REPL.");
    return { k: "lit", t: t, v: v };
  }
  function exprReduce(n) {
    if (n.k === "par") return { lit: n.e, note: "Klammer aufgelöst" };
    if (n.k === "un") {
      if (n.op === "not") return { lit: { k: "lit", t: "bool", v: !truthy(n.e) }, note: "not kehrt den Wahrheitswert um" };
      var u = Number(n.e.v);
      return { lit: numLit(n.e.t === "float" ? "float" : "int", n.op === "-" ? -u : u), note: "Vorzeichen" };
    }
    var a = n.l, b = n.r, op = n.op, bothBool = a.t === "bool" && b.t === "bool";
    if (op === "and") {
      if (!truthy(a)) return { lit: a, note: "Kurzschluss: links steht " + litStr(a) + " – die rechte Seite wird gar nicht mehr ausgewertet" };
      return { lit: b, note: bothBool ? "logisches UND" : "links ist wahr – and liefert den rechten Wert" };
    }
    if (op === "or") {
      if (truthy(a)) return { lit: a, note: "Kurzschluss: links steht " + litStr(a) + " – die rechte Seite wird gar nicht mehr ausgewertet" };
      return { lit: b, note: bothBool ? "logisches ODER" : "links ist falsch – or liefert den rechten Wert" };
    }
    var x = Number(a.v), y = Number(b.v);
    if (CMP[op]) {
      var r = op === "==" ? x === y : op === "!=" ? x !== y : op === "<" ? x < y : op === ">" ? x > y : op === "<=" ? x <= y : x >= y;
      return { lit: { k: "lit", t: "bool", v: r }, note: "Vergleich ergibt bool" };
    }
    var isFloat = a.t === "float" || b.t === "float", mixed = isFloat && a.t !== b.t, note = "", v, t = isFloat ? "float" : "int";
    if ((op === "/" || op === "//" || op === "%") && y === 0) throw new Error("ZeroDivisionError: division by zero – durch 0 kann auch Python nicht teilen.");
    if (op === "+") v = x + y;
    else if (op === "-") v = x - y;
    else if (op === "*") v = x * y;
    else if (op === "/") { v = x / y; t = "float"; note = isFloat ? "" : "/ liefert immer float – auch wenn die Division aufgeht"; }
    else if (op === "//") { v = Math.floor(x / y); note = "Ganzzahl-Division: Es wird nach unten abgerundet"; }
    else if (op === "%") { v = x - Math.floor(x / y) * y; note = "Rest der Division"; }
    else {
      if (x === 0 && y < 0) throw new Error("ZeroDivisionError: 0 lässt sich nicht mit einer negativen Zahl potenzieren.");
      if (x < 0 && Math.floor(y) !== y) throw new Error("Das Ergebnis wäre eine komplexe Zahl – das führt hier zu weit.");
      v = Math.pow(x, y);
      if (y < 0) { t = "float"; note = "negativer Exponent → Ergebnis ist float"; } else note = "Potenz";
    }
    if (t === "float" && !isFinite(v)) throw new Error("OverflowError: Das Ergebnis ist zu groß für eine Gleitkommazahl.");
    if (!note && mixed) note = "int und float gemischt → Ergebnis ist float";
    return { lit: numLit(t, v), note: note };
  }
  function exprReplace(root, target, lit) {
    if (root === target) return lit;
    if (root.k === "par" || root.k === "un") root.e = exprReplace(root.e, target, lit);
    else if (root.k === "bin") { root.l = exprReplace(root.l, target, lit); root.r = exprReplace(root.r, target, lit); }
    return root;
  }

  function labExpr(root, data) {
    data.title = data.title || "Ausdrucks-Labor: In welcher Reihenfolge rechnet Python?";
    var body = frame(root, "Labor", data);
    var ctl = el("div", "ix-form");
    ctl.innerHTML = '<label class="ix-grow">Ausdruck<input class="ix-input ix-mono" type="text" value="2 + 3 * 4" spellcheck="false" autocomplete="off"></label>';
    body.appendChild(ctl);
    var input = ctl.querySelector("input");
    var chips = el("div", "ix-chips");
    ["2 + 3 * 4", "(2 + 3) * 4", "7 / 2", "7 // 2", "7 % 2", "2 ** 10", "10 - 4 - 3", "-7 // 2", "0.1 + 0.2", "5 > 3 and 2 > 8", "False and 1 / 0 == 1", "not (3 < 5) or 4 == 4"].forEach(function (v) {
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
    data.title = data.title || "Schleifen-Labor: Wie oft läuft die while-Schleife?";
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
      var inc = step >= 0 ? "i += " + step : "i -= " + (-step);
      var code = "i = " + start + "\nwhile i " + op + " " + end + ":\n    print(i)\n    " + inc;
      var test = { "<": function (a, b) { return a < b; }, "<=": function (a, b) { return a <= b; }, ">": function (a, b) { return a > b; }, ">=": function (a, b) { return a >= b; }, "!=": function (a, b) { return a !== b; } }[op];
      var values = [], i = start, LIMIT = 1000;
      while (test(i, end) && values.length < LIMIT) { values.push(i); i += step; }
      var endless = values.length >= LIMIT;
      res.innerHTML = "";
      res.appendChild(codeBlock(code, "python", { numbers: false }));
      res.appendChild(el("div", "ix-pills", pills(values, endless) || '<span class="ix-empty">Der Schleifenrumpf wird nie ausgeführt.</span>'));
      res.appendChild(el("p", "ix-feedback " + (endless ? "is-bad" : values.length ? "is-ok" : "is-info"),
        endless ? "<strong>Endlosschleife.</strong> Die Bedingung wird praktisch nie falsch – das Programm hängt, bis du es mit Strg+C abbrichst. (Hier nach " + LIMIT + " Durchläufen gestoppt.)"
          : values.length ? "<strong>" + values.length + (values.length === 1 ? " Durchlauf." : " Durchläufe.") + "</strong> Danach hat <code>i</code> den Wert <code>" + i + "</code> und die Bedingung <code>i " + esc(op) + " " + end + "</code> ist falsch."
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
