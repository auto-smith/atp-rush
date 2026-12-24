// Draws the six question types, handles taps on them, and shows them marked.
// state = { q, order, r, hidden, cur }: r is the answer so far, order is the shuffled order,
// hidden is what 50:50 removed, cur is the pair the player is working on.

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const Question = (() => {
  const LETTERS = "ABCDEFGH";
  const markIcon = ok => `<span class="mk ${ok ? "ok" : "no"}">${Art.icon(ok ? "check" : "close")}<span class="sr">${ok ? "Right" : "Wrong"}</span></span>`;
  const mark = markIcon;
  const sourceText = s => ({ slides: "Slide ", mcq: "MCQ file, question ", bank: "Question Bank, page " }[s.file] + s.ref);
  const HOW = { wordbank: "Tap words to fill the blanks.", match: "Tap one on the left, then its partner.", order: "Tap them in order, first to last." };

  function create(q, order, r = null, hidden = []) {
    if (r === null && Array.isArray(q.answer)) r = q.type === "order" ? [] : q.answer.map(() => null);
    return { q, order, r, hidden, cur: 0 };
  }
  const ready = s => Rules.isComplete(s.q, s.r);
  const instant = q => q.type === "mcq" || q.type === "truefalse"; // answered with one tap

  // ---------- While answering ----------

  function prompt(s) {
    if (s.q.type !== "wordbank") return esc(s.q.prompt);
    let i = -1;
    const next = s.r.indexOf(null);
    return s.q.prompt.split("___").map(esc).reduce((a, b) => {
      i++;
      const w = s.r[i];
      return `${a}<button type="button" class="blank${w === null ? "" : " full"}${i === next ? " next" : ""}" data-q="blank" data-v="${i}" aria-label="Blank ${i + 1}: ${w === null ? "empty" : esc(s.q.options[w]) + ". Tap to remove"}">${w === null ? "&nbsp;" : esc(s.q.options[w])}</button>${b}`;
    });
  }

  function body(s) {
    const { q, order, r } = s, o = q.options;
    if (q.type === "mcq") return `<div class="opts">${order.map((k, i) => `<button type="button" class="opt${r === k ? " sel" : ""}${s.hidden.includes(k) ? " gone" : ""}" ${s.hidden.includes(k) ? "disabled" : ""} data-q="pick" data-v="${k}" aria-pressed="${r === k}"><b>${LETTERS[i]}</b><span>${esc(o[k])}</span></button>`).join("")}</div>`;
    if (q.type === "truefalse") return `<div class="opts tf">${[true, false].map(v => `<button type="button" class="opt${r === v ? " sel" : ""}" data-q="tf" data-v="${v}" aria-pressed="${r === v}"><b>${Art.icon(v ? "check" : "close")}</b><span>${v ? "True" : "False"}</span></button>`).join("")}</div>`;
    const how = `<p class="how">${HOW[q.type]}</p>`;
    if (q.type === "wordbank") return how + `<div class="words">${order.map(k => `<button type="button" class="chip" data-q="word" data-v="${k}" ${r.includes(k) ? "disabled" : ""}>${esc(o[k])}</button>`).join("")}</div>`;
    if (q.type === "order") {
      const two = order.length > 5 && o.every(t => t.length < 19);
      return how + `<div class="steps${two ? " two" : ""}">${order.map(k => { const n = r.indexOf(k); return `<button type="button" class="opt${n >= 0 ? " sel" : ""}" data-q="step" data-v="${k}" aria-label="${esc(o[k])}${n >= 0 ? ", number " + (n + 1) + ". Tap to remove" : ""}"><b>${n >= 0 ? n + 1 : ""}</b><span>${esc(o[k])}</span></button>`; }).join("")}</div>`;
    }
    if (q.type === "match") {
      const left = o.left.map((t, i) => `<button type="button" class="pair${r[i] !== null ? " sel" : ""}${s.cur === i ? " cur" : ""}" data-q="left" data-v="${i}" aria-pressed="${s.cur === i}"><b>${i + 1}</b><span>${esc(t)}</span></button>`);
      const right = order.map(k => { const i = r.indexOf(k); return `<button type="button" class="pair${i >= 0 ? " sel" : ""}" data-q="right" data-v="${k}" aria-label="${esc(o.right[k])}${i >= 0 ? ", joined to number " + (i + 1) : ""}"><b>${i >= 0 ? i + 1 : ""}</b><span>${esc(o.right[k])}</span></button>`; });
      return how + `<div class="match">${left.map((l, i) => l + right[i]).join("")}</div>`;
    }
    const left = r.filter(v => v === null).length;
    return `<p class="how" aria-live="polite">${left ? `Tap the right group for each one. ${left} left.` : "All done. Tap Check, or change any of them."}</p>
<div class="sort">${order.map(i => `<div class="row" role="group" aria-label="${esc(o.items[i])}"><span>${esc(o.items[i])}</span>${o.groups.map((g, k) => `<button type="button" class="pick${r[i] === k ? " sel" : ""}" data-q="group" data-v="${i}-${k}" aria-pressed="${r[i] === k}">${esc(g)}</button>`).join("")}</div>`).join("")}</div>`;
  }

  // Changes the answer after a tap. Returns true when something changed.
  function act(s, what, value) {
    const v = +value, r = s.r;
    if (what === "pick") { if (s.hidden.includes(v)) return false; s.r = v; }
    else if (what === "tf") s.r = value === "true";
    else if (what === "word") { const i = r.indexOf(null); if (i < 0 || r.includes(v)) return false; r[i] = v; }
    else if (what === "blank") { if (r[v] === null) return false; r[v] = null; }
    else if (what === "step") { const i = r.indexOf(v); if (i >= 0) r.splice(i, 1); else r.push(v); }
    else if (what === "left") { r[v] = null; s.cur = v; }
    else if (what === "right") {
      const at = r.indexOf(v);
      if (at >= 0) { r[at] = null; s.cur = at; return true; }
      if (s.cur < 0 || r[s.cur] !== null) s.cur = r.indexOf(null);
      if (s.cur < 0) return false;
      r[s.cur] = v; s.cur = r.indexOf(null);
    }
    else if (what === "group") { const [i, k] = value.split("-").map(Number); if (r[i] === k) return false; r[i] = k; }
    else return false;
    return true;
  }

  // ---------- After answering ----------

  const names = (q, r) => q.type === "truefalse" ? (r ? "True" : "False") : q.options[r];
  const answerText = q => esc(names(q, q.answer));

  // A question nobody answered shows the right answer without marks.
  const untouched = r => !r || !r.length || r.every(v => v === null);

  function filled(q, r) {
    const parts = Rules.markParts(q, r), plain = untouched(r);
    let i = -1;
    return q.prompt.split("___").map(esc).reduce((a, b) => {
      i++;
      const mine = r ? r[i] : null, right = q.options[q.answer[i]];
      if (plain) return `${a}<span class="fill"><strong>${esc(right)}</strong></span>${b}`;
      return a + (parts[i] ? `<span class="fill ok">${esc(q.options[mine])}${mark(true)}</span>` : `<span class="fill no">${mine === null || mine === undefined ? "" : `<s>${esc(q.options[mine])}</s> `}${mark(false)}<strong>${esc(right)}</strong></span>`) + b;
    });
  }

  // Matching, ordering and sorting as a list: the right answer for every part, and what the player chose instead.
  function parts(q, r) {
    const mark = ok => untouched(r) ? "" : markIcon(ok);
    const ok = Rules.markParts(q, r), o = q.options, has = i => r && r[i] !== null && r[i] !== undefined;
    if (q.type === "match") return `<ul class="parts">${o.left.map((t, i) => `<li>${mark(ok[i])}<span><b>${esc(t)}</b> → ${esc(o.right[q.answer[i]])}${!ok[i] && has(i) ? `<small>You chose: ${esc(o.right[r[i]])}</small>` : ""}</span></li>`).join("")}</ul>`;
    if (q.type === "order") return `<ol class="parts">${q.answer.map((k, i) => { const at = r ? r.indexOf(k) : -1; return `<li>${mark(ok[i])}<span><b>${i + 1}.</b> ${esc(o[k])}${!ok[i] && at >= 0 ? `<small>You put it at number ${at + 1}</small>` : ""}</span></li>`; }).join("")}</ol>`;
    return `<ul class="parts">${o.items.map((t, i) => `<li>${mark(ok[i])}<span><b>${esc(t)}</b> → ${esc(o.groups[q.answer[i]])}${!ok[i] && has(i) ? `<small>You chose: ${esc(o.groups[r[i]])}</small>` : ""}</span></li>`).join("")}</ul>`;
  }

  // A sorting question after Check: every item stays in its row, and the player's own choice stays visible.
  function sortedRows({ q, order, r }) {
    const o = q.options, ok = Rules.markParts(q, r), n = ok.filter(Boolean).length;
    return `<p class="how">${n} of ${ok.length} right.${n < ok.length ? ` ${mark(false)} was your choice.` : ""}</p>
<div class="sort">${order.map(i => `<div class="row"><span>${esc(o.items[i])}</span>${o.groups.map((g, k) => {
      const right = q.answer[i] === k, mine = r[i] === k;
      return `<div class="pick ${right ? "yes" : mine ? "nope" : "off"}">${right || mine ? Art.icon(right ? "check" : "close") : ""}<span>${esc(g)}</span>${right || mine ? `<span class="sr"> ${mine ? "(your choice, " + (right ? "right" : "wrong") + ")" : "(right group)"}</span>` : ""}</div>`;
    }).join("")}</div>`).join("")}</div>`;
  }

  // The question just answered, with right and wrong shown in place.
  function marked(s) {
    const { q, order, r } = s;
    if (q.type === "wordbank") return "";
    if (q.type === "sort") return sortedRows(s);
    if (!instant(q)) return `<p class="how">${q.type === "order" ? "The right order:" : "The right pairs:"}</p>${parts(q, r)}`;
    const list = q.type === "mcq" ? order : [true, false];
    return `<div class="opts${q.type === "truefalse" ? " tf" : ""}">${list.map((k, i) => {
      const right = k === q.answer, mine = k === r;
      return `<div class="opt ${right ? "right" : mine ? "wrong" : "dim"}"><b>${right ? Art.icon("check") : mine ? Art.icon("close") : q.type === "mcq" ? LETTERS[i] : ""}</b><span>${esc(names(q, k))}${right ? '<span class="sr"> (correct answer)</span>' : mine ? '<span class="sr"> (your answer)</span>' : ""}</span></div>`;
    }).join("")}</div>`;
  }
  const markedPrompt = s => s.q.type === "wordbank" ? filled(s.q, s.r) : esc(s.q.prompt);

  // A card for the results lists: the question, the player's answer, the right answer and why.
  function review(q, r, ok) {
    const none = !Rules.isComplete(q, r);
    let inner;
    if (instant(q)) inner = `<p class="ans">${mark(ok)}<span>${none ? "Not answered" : "You: " + esc(names(q, r))}</span></p>${ok ? "" : `<p class="ans">${mark(true)}<span><b>Correct: ${answerText(q)}</b></span></p>`}`;
    else inner = (none ? `<p class="ans">${mark(false)}<span>${untouched(r) ? "Not answered. The right answer:" : "Not finished"}</span></p>` : "") + (q.type === "wordbank" ? "" : parts(q, r));
    return `<article class="review ${ok ? "ok" : "no"}"><h3>${q.type === "wordbank" ? filled(q, r) : esc(q.prompt)}</h3>${inner}<p>${esc(q.explanation)}</p><p class="src">${esc(sourceText(q.source))} · ${q.id}</p></article>`;
  }

  return { create, ready, instant, prompt, body, act, marked, markedPrompt, review, sourceText, answerText, mark };
})();
