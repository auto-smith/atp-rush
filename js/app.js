// The screens and the flow between them.

(() => {
  const $ = s => document.querySelector(s);
  const app = $("#app");
  const byId = new Map(QUESTIONS.map(q => [q.id, q]));
  const LEVELS = CONFIG.levels, TOPICS = LEVELS.map((l, i) => i + 1).filter(l => !LEVELS[l - 1].boss);
  const canSave = Store.works();
  let P = Store.load();      // progress
  let A = null;              // the level, test or practice being played
  let S = null;              // the question on screen
  let last = null;           // the result just shown
  let here = { s: "map" };   // the current screen
  let leaving = false;       // the player confirmed leaving a level

  // ---------- Small helpers ----------

  const now = () => Date.now();
  const any = list => list[Math.floor(Math.random() * list.length)];
  const num = n => Math.round(n).toLocaleString("en-US");
  const clock = ms => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const many = (n, one, more = one + "s") => `${n} ${n === 1 ? one : more}`;
  const day = t => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const save = () => { if (canSave) Store.save(P); };
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const buzz = pattern => { if (P.settings.vibration) try { navigator.vibrate && navigator.vibrate(pattern); } catch (e) { /* not on this phone */ } };
  const ground = level => `--g:${Art.GROUND[level - 1]}${LEVELS[level - 1].boss ? ";--on:#fff" : ""}`; // --on: text straight on the background
  const button = (label, act, cls = "main", more = "") => `<button type="button" class="btn ${cls}" data-a="${act}" ${more}>${label}</button>`;
  const head = (title, more = "") => `<header class="head"><button type="button" class="round" data-a="back" aria-label="Back">${Art.icon("back")}</button><h1>${title}</h1>${more}</header>`;
  const passMark = CONFIG.ranks[CONFIG.ranks.length - 1].correct;
  const repairIds = () => Object.keys(P.repair).filter(id => byId.has(id));

  function show(html, cls = "", style = "") {
    app.className = "screen " + cls;
    app.setAttribute("style", style);
    app.innerHTML = html;
    app.scrollTop = 0;
  }
  let toastTimer;
  function toast(text) {
    const t = $("#toast");
    t.textContent = text; t.classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 2600);
  }

  // A dialog that returns the chosen value. Back closes it with null, unless it must be answered.
  let dialog = null;
  function ask({ title, body = "", buttons, art = "", must = false, ready }) {
    if (dialog) closeDialog(null);
    return new Promise(done => {
      const box = $("#dialog"), from = document.activeElement;
      box.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="dialog-title">${art}<h2 id="dialog-title" tabindex="-1">${title}</h2>${body}<div class="stack">${buttons.map(b => `<button type="button" class="btn ${b.cls || "main"}" data-d="${b.value}">${b.label}</button>`).join("")}</div></div>`;
      box.hidden = false; app.inert = true;
      dialog = { must, done, from };
      $("#dialog-title").focus({ preventScroll: true });
      if (ready) ready(box);
    });
  }
  function closeDialog(value) {
    if (!dialog) return;
    const d = dialog; dialog = null;
    $("#dialog").hidden = true; $("#dialog").innerHTML = ""; app.inert = false;
    if (d.from && d.from.isConnected) d.from.focus({ preventScroll: true });
    d.done(value);
  }

  // ---------- Moving between screens. The phone's back button works because each screen is a history step. ----------

  const SCREENS = { welcome, map, intro, quiz: drawQuiz, results, testSetup, testResults, repair, progress, settings };
  function step(s, more, replace) {
    here = { s, ...more };
    try { history[replace ? "replaceState" : "pushState"](here, ""); } catch (e) { /* still playable without history */ }
  }
  function go(s, more = {}, replace = false) { step(s, more, replace); SCREENS[s](); }
  const back = () => history.back();

  addEventListener("popstate", e => {
    const to = e.state && SCREENS[e.state.s] ? e.state : { s: "map" };
    if (dialog && !leaving) {
      history.pushState(here, "");
      if (!dialog.must) closeDialog(null);
      return;
    }
    if (here.s === "quiz" && A && A.kind !== "practice" && !leaving) {
      history.pushState(here, "");
      askQuit();
      return;
    }
    if (here.s === "quiz") endAttempt();
    leaving = false;
    here = to;
    if ((to.s === "quiz" && !A) || (to.s === "results" && !(last && last.level)) || (to.s === "testResults" && !(last && !last.level)) || to.s === "welcome" || (to.s === "intro" && !Rules.isUnlocked(P.best, to.level, CONFIG))) return go("map", {}, true);
    SCREENS[to.s]();
  });

  async function askQuit() {
    const yes = await ask({
      title: A.kind === "test" ? "Leave this test?" : "Leave this level?", art: Art.glucose("oops"),
      body: `<p>${A.timed ? "The timer is still running. " : ""}If you leave, this attempt ends and its score is not kept.</p>`,
      buttons: [{ label: "Keep playing", value: "stay" }, { label: "Leave", value: "leave", cls: "plain" }]
    });
    if (yes !== "leave" || !A) return;
    leaving = true;
    back();
  }

  function endAttempt() { A = null; S = null; Store.clearAttempt(); }

  // ---------- Welcome ----------

  function welcome() {
    show(`<div class="welcome">${Art.logo()}<div class="hero">${Art.glucose("cheer", "bob")}</div>
<div class="card"><h1>You are a glucose molecule. Off you go!</h1>
<ul class="how-to"><li>${Art.icon("test")}<span>Answer ${CONFIG.questionsPerLevel} questions before the timer ends.</span></li><li>${Art.icon("bolt")}<span>Earn ATP. Fast answers and streaks earn more.</span></li><li>${Art.icon("lock")}<span>Get ${passMark} right to open the next level.</span></li></ul>
<label for="nick">Nickname (optional)</label><input id="nick" maxlength="20" autocomplete="off" autocapitalize="words" placeholder="What should we call you?">
${canSave ? "" : '<p class="warn">This browser is not saving data, so your progress will be lost when you close the game.</p>'}</div>
<div class="foot">${button("Start Level 1", "begin")}${button("I have a backup code", "restore", "link")}</div></div>`, "welcome-screen", ground(1));
  }

  // ---------- Map ----------

  function map() {
    const pts = Rules.titlePoints(P.best, CONFIG), title = Rules.titleFor(pts, CONFIG), max = LEVELS.length * CONFIG.ranks[0].value;
    const ROW = 132, open = LEVELS.map((_, i) => Rules.isUnlocked(P.best, i + 1, CONFIG));
    const at = Math.max(1, open.findIndex((o, i) => o && !Rules.passed(P.best, i + 1)) + 1 || LEVELS.length);
    const fix = repairIds().length;
    show(`<header class="map-head"><div class="row">${Art.logo()}<button type="button" class="round" data-a="settings" aria-label="Settings">${Art.icon("gear")}</button></div>
<div class="title-bar"><div><b>${title}</b><span>${P.name ? esc(P.name) : "Your title"}</span></div><div class="meter" role="img" aria-label="${pts} of ${max} title points"><i style="width:${pts / max * 100}%"></i></div><span>${pts} / ${max}</span></div>
${CONFIG.questionsChecked ? "" : '<p class="draft">Draft: questions not checked yet</p>'}${canSave ? "" : '<p class="draft">Progress will not be saved in this browser</p>'}</header>
<div class="map" style="height:${ROW * LEVELS.length}px">${Art.mapBack(ROW, LEVELS.length)}
${LEVELS.map((l, i) => {
      const n = i + 1, b = P.best[n] || {}, side = i % 2 ? "r" : "l";
      return `<button type="button" class="stop ${side}${open[i] ? "" : " locked"}${n === at ? " now" : ""}${l.boss ? " boss" : ""}" style="top:${i * ROW}px;height:${ROW}px" data-a="level" data-v="${n}"${n === at ? ' id="now"' : ""}>
<span class="plate" style="${ground(n)}">${Art.stop(n)}${open[i] ? "" : `<i class="pad">${Art.icon("lock")}</i>`}${n === at ? Art.glucose("happy", "bob") : ""}</span>
<span class="tag"><small>${l.boss ? "Final level" : "Level " + n}</small><b>${l.boss ? "Final Boss" : l.name}</b>${b.rank ? `<em>Rank ${b.rank} · ${num(b.score)} ATP</em>` : open[i] ? `<em>${b.tries ? "Try again" : "Ready to play"}</em>` : '<em>Locked</em>'}</span></button>`;
    }).join("")}</div>
<nav class="dock" aria-label="More">${[["testSetup", "test", "Test Yourself"], ["repair", "repair", "Repair Lab"], ["progress", "chart", "My Progress"]].map(([a, i, t]) => `<button type="button" data-a="${a}">${Art.icon(i)}<span>${t}</span>${a === "repair" && fix ? `<i class="count" aria-label="${many(fix, "question")} to repair">${fix}</i>` : ""}</button>`).join("")}</nav>`, "map-screen");
    const stop = $("#now");
    if (stop) app.scrollTop = Math.max(0, stop.offsetTop + stop.parentNode.offsetTop - app.clientHeight / 2 + ROW / 2);
    applyUpdate();
  }

  // ---------- Level intro ----------

  function intro() {
    const n = here.level, l = LEVELS[n - 1], b = P.best[n], s = CONFIG.ranks[0];
    const need = r => `${r.correct} right${r.timeLeft ? `, ${Math.round(r.timeLeft * 100)}% of the time left, no hints` : r.finished ? ", before time runs out" : r === CONFIG.ranks[CONFIG.ranks.length - 1] ? " (pass)" : ""}`;
    show(`${head(l.boss ? "Final level" : "Level " + n)}
<div class="scroll"><div class="intro-art">${Art.stop(n)}${Art.glucose("happy")}</div>
<div class="card"><h2>${l.name}</h2><p>${l.topics}</p>
<div class="facts"><div><b>${CONFIG.questionsPerLevel}</b><span>questions</span></div><div><b>${clock(l.seconds * 1000)}</b><span>minutes</span></div><div><b>${b ? num(b.score) : "–"}</b><span>your best ATP</span></div></div>
${b ? `<p class="beat"><b>To beat:</b> ${b.rank ? `rank ${b.rank}, ${num(b.score)} ATP${b.time ? `, ${clock(b.time)}` : ""}` : `${num(b.score)} ATP. No pass yet, so any rank is a new best.`}</p>` : ""}
<dl class="ranks">${CONFIG.ranks.map(r => `<div><dt>${r.rank}</dt><dd>${need(r)}</dd></div>`).join("")}</dl></div></div>
<div class="foot">${button(b ? "Play again" : "Start", "start")}</div>`, "plain", ground(n));
  }

  // ---------- Starting ----------

  function newAttempt(kind, list, more) {
    A = {
      v: 1, kind, ids: list.map(q => q.id), orders: list.map(q => Rules.displayOrder(q)), i: 0, answers: [],
      score: 0, streak: 0, bestStreak: 0, hints: { fifty: false, extra: false }, hidden: [],
      timed: false, total: 0, used: 0, since: null, qStart: 0, pauseUsed: false, covered: false, phase: "asking", lastSeen: now(), ...more
    };
  }
  function startLevel(level, replace = true) {
    newAttempt("level", Rules.pickLevel(QUESTIONS, level, CONFIG, P.seen), { level, timed: true, total: LEVELS[level - 1].seconds * 1000 });
    step("quiz", {}, replace);
    askNow();
  }
  function startTest(topics, count, timed) {
    const list = Rules.pickTest(QUESTIONS, topics, count, P.seen);
    newAttempt("test", list, { topics, timed, total: timed ? list.length * CONFIG.test.secondsPerQuestion * 1000 : 0 });
    step("quiz", {}, true);
    askNow();
  }
  // mode "repair" keeps going until every question is fixed. mode "topic" asks each question once.
  function startPractice(list, mode, title) {
    if (!list.length) return toast("Nothing to practise here right now.");
    newAttempt("practice", list, { mode, title, right: 0, start: list.length });
    step("quiz", {}, false);
    askNow();
  }

  // Asks question number A.i: starts the clock and draws it.
  function askNow() {
    const q = byId.get(A.ids[A.i]);
    A.phase = "asking"; A.hidden = []; A.qStart = A.used;
    P.seen[q.id] = (P.seen[q.id] || 0) + 1;
    save();
    S = Question.create(q, A.orders[A.i]);
    if (A.timed) Rules.startClock(A, now());
    keep();
    drawQuiz();
  }
  function keep() { if (A && A.kind !== "practice") { A.lastSeen = now(); Store.saveAttempt(A); } }

  // ---------- The question screen ----------

  const level = () => A.level || S.q.level;

  function drawQuiz() {
    if (!A || !S) return go("map", {}, true);
    const n = A.ids.length, practice = A.kind === "practice", repairing = practice && A.mode === "repair";
    const count = repairing ? `${many(n - A.i, "question")} to go` : `${A.i + 1}/${n}`;
    const done = repairing ? Math.min(1, 1 - (n - A.i) / Math.max(A.start * CONFIG.repairCorrectInARow, n)) : A.i / n;
    show(`<header class="top"><button type="button" class="round" data-a="quit" aria-label="Leave">${Art.icon("close")}</button>
${A.timed ? `<div class="timer" id="timer" role="timer"><span>${Art.icon("clock")}<b id="time"></b></span><i><u id="time-bar"></u></i></div>` : `<div class="timer still"><span>${practice ? esc(A.title) : "No timer"}</span></div>`}
${A.kind === "level" ? `<div class="score" id="score"><span class="sr">Score: </span>${Art.icon("bolt")}<b>${num(A.score)}</b></div>` : '<div class="score none"></div>'}</header>
<div class="bar"><div><span>${count}</span><i class="steps-bar"><u style="width:${done * 100}%"></u></i></div>
${A.kind === "level" ? `<span class="streak${A.streak >= 3 ? " hot" : ""}">${Art.icon("flame")}<b>${A.streak}</b><span class="sr"> in a row</span></span>` : ""}<span id="face" data-m="think">${Art.glucose("think")}</span></div>
<main class="q" id="q"></main><div class="act" id="act"></div>`, "quiz", ground(level()));
    if (A.covered) return cover();
    drawAsk();
  }

  function drawAsk() {
    const q = S.q, d = q.difficulty;
    $("#q").innerHTML = `<div class="ask"><p class="kind">${A.kind === "level" ? { easy: "Easy", medium: "Medium", hard: "Hard" }[d] + " · " + CONFIG.points[d] + " ATP" : LEVELS[q.level - 1].name}</p><h1 id="prompt" class="${q.prompt.length > 80 ? "long" : ""}">${Question.prompt(S)}</h1></div><div id="body" class="${Question.instant(q) ? "mid" : ""}">${Question.body(S)}</div>`;
    drawAct();
    tick();
  }
  function drawAct() {
    const q = S.q, ready = Question.ready(S);
    let html = "";
    if (A.kind === "test") html = button(A.i + 1 === A.ids.length ? "Finish test" : ready ? "Next" : "Skip", "testNext", ready || A.i + 1 === A.ids.length ? "main" : "plain");
    else {
      if (A.kind === "level") html += `<div class="hints">${q.type === "mcq" ? button(`${Art.icon("half")} 50:50`, "fifty", "hint", A.hints.fifty ? 'disabled aria-label="50:50 hint, used"' : 'aria-label="50:50 hint: remove two wrong answers"') : ""}${button(`${Art.icon("clock")} +${CONFIG.hintExtraSeconds}s`, "extra", "hint", A.hints.extra ? 'disabled aria-label="Extra time hint, used"' : `aria-label="Hint: ${CONFIG.hintExtraSeconds} more seconds"`)}${Question.instant(q) ? "" : button("Check", "check", "main", ready ? "" : "disabled")}</div>`;
      else if (!Question.instant(q)) html += button("Check", "check", "main", ready ? "" : "disabled");
    }
    $("#act").innerHTML = html;
  }
  function redraw(focus) {
    $("#prompt").innerHTML = Question.prompt(S);
    $("#body").innerHTML = Question.body(S);
    drawAct();
    const f = focus && $(focus);
    if (f && !f.disabled) f.focus({ preventScroll: true });
  }

  function cover() {
    $("#q").innerHTML = `<div class="cover">${Art.glucose("sleep")}<h1>Paused</h1><p>You left the game, so the timer stopped. This works once per ${A.kind === "test" ? "test" : "level"}. Next time, it keeps running.</p></div>`;
    $("#act").innerHTML = button("Continue", "continue");
    tick();
  }

  // ---------- The clock ----------

  let warned = false, beat = 0;
  function face(m) { const f = $("#face"); if (f && f.dataset.m !== m) { f.dataset.m = m; f.innerHTML = Art.glucose(m); } }
  function tick() {
    if (!A || here.s !== "quiz" || !A.timed) return;
    const t = now(), left = Rules.leftMs(A, t), share = left / A.total;
    const el = $("#timer");
    if (!el) return;
    $("#time").textContent = clock(left);
    $("#time-bar").style.transform = `scaleX(${Math.min(1, share)})`;
    const red = share <= CONFIG.timerRed, amber = share <= CONFIG.timerAmber;
    el.className = "timer" + (red ? " red" : amber ? " amber" : "") + (A.since === null ? " held" : "");
    if (A.phase === "asking") {
      if (!A.covered) face(red ? "panic" : "think");
      if (red && !warned) { warned = true; Sound.play("low"); }
      if (!red) warned = false;
      if (left <= 0) return timeUp();
      if (t - beat > 5000 && document.visibilityState === "visible") { beat = t; keep(); }
    }
  }
  setInterval(tick, 200);

  function timeUp() {
    if (dialog) closeDialog(null);
    Rules.stopClock(A, now());
    A.used = Math.min(A.used, A.total);
    Sound.play("end"); buzz([60, 60, 60]);
    finish(false);
  }

  document.addEventListener("visibilitychange", () => {
    if (!A || A.kind === "practice" || here.s !== "quiz") return;
    if (document.visibilityState === "hidden") { Rules.leave(A, now()); keep(); if (A.covered) drawQuiz(); }
    else tick();
  });
  addEventListener("pagehide", () => { if (A && A.kind !== "practice" && here.s === "quiz") { Rules.leave(A, now()); keep(); } });

  // ---------- Answering ----------

  function record(id, ok) {
    const l = byId.get(id).level;
    P.recent[l] = ((P.recent[l] || "") + (ok ? "1" : "0")).slice(-CONFIG.accuracyFromLast);
    if (!ok) P.repair[id] = 0;
  }

  function submit() {
    const t = now();
    if (A.phase !== "asking" || A.covered) return;
    if (A.timed && Rules.leftMs(A, t) <= 0) return timeUp();
    const q = S.q, ok = Rules.isCorrect(q, S.r), practice = A.kind === "practice";
    if (A.timed) Rules.stopClock(A, t);
    A.phase = "explaining";
    let note = "";
    if (practice) {
      const inLab = q.id in P.repair;
      record(q.id, ok);
      if (ok && inLab) {
        P.repair[q.id]++;
        if (P.repair[q.id] >= CONFIG.repairCorrectInARow) { delete P.repair[q.id]; note = "Fixed! It has left the Repair Lab."; }
        else note = `${many(CONFIG.repairCorrectInARow - P.repair[q.id], "more right answer")} to fix it.`;
      } else if (!ok) note = "It stays in the Repair Lab.";
      if (ok) A.right++;
      if (A.mode === "repair" && q.id in P.repair) { A.ids.push(q.id); A.orders.push(Rules.displayOrder(q)); }
      A.answers.push({ r: S.r, ok });
    } else {
      record(q.id, ok);
      const got = Rules.scoreAnswer({ correct: ok, difficulty: q.difficulty, seconds: (A.used - A.qStart) / 1000, pace: LEVELS[A.level - 1].seconds / A.ids.length, streakBefore: A.streak }, CONFIG);
      A.score += got.points; A.streak = got.streak; A.bestStreak = Math.max(A.bestStreak, got.streak);
      A.answers.push({ r: S.r, ok });
      note = ok ? [`${got.base} base`, got.speed && `${got.speed} speed`, got.bonus && `${got.bonus} streak`].filter(Boolean).join(" + ") : "";
      S.points = got.points;
    }
    save(); keep();
    explain(ok, note);
  }

  function explain(ok, note) {
    const q = S.q, lastOne = A.i + 1 >= A.ids.length, big = ok && A.kind === "level" && LINES.streak[A.streak];
    Sound.play(big ? "streak" : ok ? "right" : "wrong"); buzz(ok ? 25 : [40, 50, 40]);
    if (q.type === "wordbank") $("#prompt").innerHTML = Question.markedPrompt(S);
    $("#body").innerHTML = Question.marked(S);
    app.classList.add("told");
    face(ok ? "cheer" : "oops");
    if (A.kind === "level") {
      $("#score b").textContent = num(A.score);
      if (S.points) $("#score").insertAdjacentHTML("beforeend", `<em>+${S.points}</em>`);
      const st = $(".streak"); st.classList.toggle("hot", A.streak >= 3); st.querySelector("b").textContent = A.streak;
    }
    $("#act").innerHTML = `<div class="tell ${ok ? "ok" : "no"}" role="status"><h2>${Question.mark(ok)}<span>${ok ? "Right! " : "Not quite. "}</span>${big || any(ok ? LINES.right : LINES.wrong)}</h2>
${!ok && Question.instant(q) ? `<p class="sr">The answer is: ${Question.answerText(q)}</p>` : ""}<p>${esc(q.explanation)}</p>
<p class="src"><span>${esc(Question.sourceText(q.source))} · ${q.id}</span>${note ? `<span>${note}</span>` : ""}</p>${button(lastOne ? "See results" : "Next", "next")}</div>`;
    tick();
    const right = $("#body .right"), box = $("#q");
    if (right) box.scrollTop = Math.max(0, right.offsetTop + right.offsetHeight - box.clientHeight + 12);
    const miss = $("#body .nope"); // sorting: bring the first mistake into view
    if (miss) { const row = miss.closest(".row"), down = row.getBoundingClientRect().bottom - box.getBoundingClientRect().bottom + 8; if (down > 0) box.scrollTop += down; }
    $("#act .btn").focus({ preventScroll: true });
  }

  function next() {
    if (!A || A.phase !== "explaining") return;
    A.i++;
    if (A.i >= A.ids.length) return finish(true);
    askNow();
  }

  // In a test, answers are stored without a word about right or wrong.
  function testNext() {
    const t = now();
    if (A.phase !== "asking" || A.covered) return;
    if (A.timed && Rules.leftMs(A, t) <= 0) return timeUp();
    A.answers.push({ r: Question.ready(S) || Array.isArray(S.r) ? S.r : null, ok: Rules.isCorrect(S.q, S.r) });
    if (A.timed) Rules.stopClock(A, t);
    A.i++;
    if (A.i >= A.ids.length) return finish(true);
    askNow();
  }

  function useHint(kind) {
    if (A.kind !== "level" || A.phase !== "asking" || A.covered || A.hints[kind]) return;
    if (kind === "fifty") {
      if (S.q.type !== "mcq") return;
      A.hidden = S.hidden = Rules.shuffle([0, 1, 2, 3].filter(k => k !== S.q.answer)).slice(0, 2);
    } else A.total += CONFIG.hintExtraSeconds * 1000;
    A.hints[kind] = true;
    keep(); redraw(); tick();
    toast(kind === "fifty" ? "Two wrong answers are gone. Best rank is now A." : `${CONFIG.hintExtraSeconds} seconds added. Best rank is now A.`);
  }

  // ---------- Finishing ----------

  function finish(finished) {
    const a = A;
    if (a.kind === "practice") {
      const left = repairIds().length;
      endAttempt();
      back();
      toast(a.mode === "repair" ? any(LINES.practice) : `${a.right} of ${a.ids.length} right. ${left ? many(left, "question") + " in the Repair Lab." : any(LINES.practice)}`);
      Sound.play("win");
      return;
    }
    const items = a.ids.map((id, i) => ({ q: byId.get(id), r: a.answers[i] ? a.answers[i].r : null, ok: !!(a.answers[i] && a.answers[i].ok), reached: i < a.answers.length || i === a.i }));
    items.forEach(x => { if (!x.ok) P.repair[x.q.id] = 0; });
    const correct = items.filter(x => x.ok).length;
    if (a.kind === "test") {
      items.forEach((x, i) => { if (i < a.answers.length || i === a.i) record(x.q.id, x.ok); });
      P.tests = P.tests.concat({ at: now(), correct, count: items.length, topics: a.topics, timed: a.timed }).slice(-CONFIG.test.keepScores);
      last = { items, correct, count: items.length, finished, timed: a.timed, timeUsed: a.used };
      save(); endAttempt();
      go("testResults", {}, true);
      Sound.play("end");
      return;
    }
    if (!finished && a.i < a.ids.length && !a.answers[a.i]) record(a.ids[a.i], false);
    const timeTotal = LEVELS[a.level - 1].seconds * 1000;
    const r = { level: a.level, count: items.length, correct, score: a.score, timeUsed: a.used, timeLeft: Math.max(0, a.total - a.used), timeTotal, hintsUsed: a.hints.fifty || a.hints.extra, finished, bestStreak: a.bestStreak, items };
    r.rank = Rules.rankFor(r, CONFIG);
    r.before = P.best[a.level] || null;
    const title = Rules.titleFor(Rules.titlePoints(P.best, CONFIG), CONFIG), after = { ...P.best, [a.level]: Rules.mergeBest(P.best[a.level], r, CONFIG) };
    r.badges = Rules.badgesFor(r, a.level, P.best, after, CONFIG).filter(b => !P.badges.includes(b));
    r.opened = LEVELS.map((_, i) => i + 1).find(n => Rules.isUnlocked(after, n, CONFIG) && !Rules.isUnlocked(P.best, n, CONFIG)) || null;
    P.best = after; P.badges = P.badges.concat(r.badges);
    const newTitle = Rules.titleFor(Rules.titlePoints(P.best, CONFIG), CONFIG);
    r.newTitle = newTitle !== title ? newTitle : null;
    last = r;
    save(); endAttempt();
    go("results", {}, true);
    Sound.play(r.rank ? "win" : "end"); buzz(r.rank ? [40, 40, 40, 40, 90] : 60);
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {}); } catch (e) { /* optional */ }
    if (a.level === 1 && !P.tipShown) { P.tipShown = true; save(); if (!installed()) setTimeout(() => { if (here.s === "results" && !dialog) installTip(); }, calm() ? 300 : 2200); }
  }

  // ---------- Results ----------

  const BADGES = {
    perfect: ["Perfect 20", "All 20 right in one level"], speed: ["Speed Demon", "Rank S with half the time left"],
    comeback: ["Comeback", "Pass a level after failing it"], fire: ["On Fire", "10 right in a row"], full: ["Full Course", "Pass all 9 levels"]
  };
  const missedList = items => {
    const seen = items.filter(x => !x.ok && x.reached), rest = items.filter(x => !x.ok && !x.reached);
    return `${seen.length ? `<h2>Missed questions</h2>${seen.map(x => Question.review(x.q, x.r, false)).join("")}` : ""}${rest.length ? `<h2>Not reached in time</h2>${rest.map(x => Question.review(x.q, null, false)).join("")}` : ""}`;
  };

  function results() {
    const r = last, b = r.before, L = LEVELS[r.level - 1];
    const compare = [];
    if (!b) compare.push("First result on this level. This is the one to beat!");
    else {
      const d = r.score - b.score;
      compare.push(d > 0 ? `+${num(d)} ATP on your best` : d === 0 ? "Same ATP as your best" : `${num(-d)} ATP below your best`);
      if (r.rank && b.time) { const s = Math.round((b.time - r.timeUsed) / 1000); compare.push(s > 0 ? `${many(s, "second")} faster` : s < 0 ? `${many(-s, "second")} slower` : "same time"); }
      else if (r.rank && !b.rank) compare.push("your first pass here");
    }
    const missed = r.items.filter(x => !x.ok).length, nextLevel = r.level < LEVELS.length && Rules.isUnlocked(P.best, r.level + 1, CONFIG) ? r.level + 1 : null;
    show(`${head(L.boss ? "Final Boss" : `Level ${r.level}: ${L.name}`)}
<div class="scroll"><section class="reveal ${r.rank ? "won" : ""}">${r.rank ? confetti() : ""}<div class="reveal-art">${Art.glucose(r.rank ? "cheer" : "oops")}${r.rank ? `<div class="medal">${Art.rank(r.rank)}</div>` : ""}</div>
<h1>${r.rank ? "Rank " + r.rank : "Not yet"}</h1><p>${r.finished ? "" : LINES.timeUp + " "}${LINES.rank[r.rank || (r.correct >= passMark - 3 ? "near" : "none")]}</p></section>
<div class="card"><div class="facts four"><div><b id="total">${num(r.score)}</b><span>ATP</span></div><div><b>${r.correct}/${r.count}</b><span>right (${Math.round(r.correct / r.count * 100)}%)</span></div><div><b>${clock(r.timeUsed)}</b><span>time used</span></div><div><b>${r.bestStreak}</b><span>best streak</span></div></div>
<p class="beat">${compare.join(", ")}</p></div>
${r.opened ? `<p class="news">${Art.icon("lock")}<span><b>${LEVELS[r.opened - 1].name}</b> is now open</span></p>` : ""}${r.newTitle ? `<p class="news">${Art.icon("star")}<span>New title: <b>${r.newTitle}</b></span></p>` : ""}
${r.badges.map(x => `<p class="news">${Art.badge(x)}<span>New badge: <b>${BADGES[x][0]}</b><small>${BADGES[x][1]}</small></span></p>`).join("")}
${missedList(r.items)}</div>
<div class="foot">${nextLevel ? button("Next level", "level", "main", `data-v="${nextLevel}"`) : ""}<div class="pairs">${button(nextLevel ? "Retry" : "Try again", "retry", nextLevel ? "plain" : "main")}${missed ? button("Practise mistakes", "mistakes", "plain") : ""}</div></div>`, "plain results", ground(r.level));
    if (!calm() && !r.shown) countUp($("#total"), r.score);
    r.shown = true;
  }
  const confetti = () => `<div class="confetti" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${["#ffd23f", "#fff", "#d62a4c", "#7fd0ff", "#35cdbf"][i % 5]};animation-delay:${(i * 83) % 900}ms"></i>`).join("")}</div>`;
  function countUp(el, to) {
    const t0 = performance.now();
    (function step(t) { const k = Math.min(1, (t - t0) / 900); if (!el.isConnected) return; el.textContent = num(to * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); })(t0);
  }

  // ---------- Test Yourself ----------

  let setup = { topics: TOPICS.slice(), count: CONFIG.test.counts[0], timed: true };
  function testSetup() {
    const pool = QUESTIONS.filter(q => setup.topics.includes(q.level)).length;
    if (setup.count > pool && pool) setup.count = CONFIG.test.counts.filter(c => c <= pool).pop() || CONFIG.test.counts[0];
    const all = setup.topics.length === TOPICS.length, short = pool > 0 && CONFIG.test.counts.some(c => c > pool);
    show(`${head("Test Yourself")}<div class="scroll"><p class="lead">Like a real exam: no hints, and no right or wrong until the end. Your level ranks do not change.</p>
<fieldset class="card"><legend>Topics</legend><button type="button" class="pickme${all ? " on" : ""}" data-a="topicAll" aria-pressed="${all}"><i>${all ? Art.icon("check") : ""}</i><span>All topics</span></button>
${TOPICS.map(n => { const on = setup.topics.includes(n); return `<button type="button" class="pickme${on ? " on" : ""}" data-a="topic" data-v="${n}" aria-pressed="${on}"><i>${on ? Art.icon("check") : ""}</i><span>${LEVELS[n - 1].name}<small>${LEVELS[n - 1].topics}</small></span></button>`; }).join("")}</fieldset>
<fieldset class="card"><legend>Questions</legend><div class="seg">${CONFIG.test.counts.map(c => `<button type="button" data-a="count" data-v="${c}" aria-pressed="${setup.count === c}" class="${setup.count === c ? "on" : ""}" ${c > pool ? "disabled" : ""}>${c}</button>`).join("")}</div>${short ? `<p class="small">These topics have ${pool} questions. Add a topic for a longer test.</p>` : ""}</fieldset>
<fieldset class="card"><legend>Timer</legend><div class="seg"><button type="button" data-a="timed" data-v="1" aria-pressed="${setup.timed}" class="${setup.timed ? "on" : ""}">On</button><button type="button" data-a="timed" data-v="" aria-pressed="${!setup.timed}" class="${setup.timed ? "" : "on"}">Off</button></div>${setup.timed ? `<p class="small">${clock(setup.count * CONFIG.test.secondsPerQuestion * 1000)} for the whole test.</p>` : ""}</fieldset></div>
<div class="foot">${button(setup.topics.length ? "Start test" : "Pick a topic", "startTest", "main", setup.topics.length ? "" : "disabled")}</div>`, "plain", "--g:#a9b8ff");
  }
  function changeSetup(f) { const y = $(".scroll").scrollTop, a = document.activeElement.dataset; f(); testSetup(); $(".scroll").scrollTop = y; const e = a.a && $(`[data-a="${a.a}"]${a.v !== undefined ? `[data-v="${a.v}"]` : ""}`); if (e) e.focus({ preventScroll: true }); }

  function testResults() {
    const r = last, pct = Math.round(r.correct / r.count * 100);
    const topics = TOPICS.map(n => { const x = r.items.filter(i => i.q.level === n); return { n, all: x.length, ok: x.filter(i => i.ok).length }; }).filter(t => t.all);
    show(`${head("Test result")}<div class="scroll"><section class="reveal"><div class="reveal-art">${Art.glucose(pct >= 60 ? "cheer" : "think")}</div><h1>${pct}%</h1><p>${r.correct} of ${r.count} right${r.timed ? `, in ${clock(r.timeUsed)}` : ""}.${r.finished ? "" : " " + LINES.timeUp}</p></section>
<div class="card"><h2>By topic</h2>${topics.map(t => meter(LEVELS[t.n - 1].name, t.ok, t.all)).join("")}</div>
<h2>Every question</h2>${r.items.map(x => Question.review(x.q, x.r, x.ok)).join("")}</div>
<div class="foot"><div class="pairs">${button("New test", "newTest", r.correct < r.count ? "plain" : "main")}${r.correct < r.count ? button("Practise mistakes", "mistakes", "main") : ""}</div></div>`, "plain results", "--g:#a9b8ff");
  }
  const meter = (name, ok, all, more = "") => `<div class="topic"><div><span>${name}</span><b>${Math.round(ok / all * 100)}%</b></div><i class="track"><u style="width:${ok / all * 100}%"></u></i><small>${ok} of ${all} right</small>${more}</div>`;

  // ---------- Repair Lab ----------

  function repair() {
    const ids = repairIds();
    const groups = TOPICS.map(n => ({ n, ids: ids.filter(id => byId.get(id).level === n) })).filter(g => g.ids.length);
    show(`${head("Repair Lab")}<div class="scroll"><section class="reveal"><div class="reveal-art">${Art.glucose(ids.length ? "think" : "cheer")}</div><h1>${ids.length ? many(ids.length, "question") + " to repair" : "Nothing to repair"}</h1>
<p>${ids.length ? `No timer and no points. Get a question right ${CONFIG.repairCorrectInARow === 2 ? "twice" : CONFIG.repairCorrectInARow + " times"} in a row and it leaves the lab.` : "Questions you miss come here, so you can practise them without a timer."}</p></section>
${groups.length ? `<div class="card">${groups.map(g => `<div class="line"><span>${LEVELS[g.n - 1].name}<small>${many(g.ids.length, "question")}</small></span>${button("Repair", "repairTopic", "small-btn", `data-v="${g.n}" aria-label="Repair ${LEVELS[g.n - 1].name}"`)}</div>`).join("")}</div>` : ""}</div>
<div class="foot">${ids.length ? button("Repair all", "repairAll") : button("Back to the map", "home")}</div>`, "plain", "--g:#ffc078");
  }

  // ---------- My Progress ----------

  function progress() {
    const stats = TOPICS.map(n => { const s = P.recent[n] || ""; return { n, all: s.length, ok: s.split("1").length - 1 }; });
    const done = stats.filter(t => t.all).sort((a, b) => b.ok / b.all - a.ok / a.all || b.all - a.all), todo = stats.filter(t => !t.all);
    const pts = Rules.titlePoints(P.best, CONFIG), up = CONFIG.titles.slice().sort((a, b) => a.from - b.from).find(t => t.from > pts);
    show(`${head("My Progress")}<div class="scroll"><section class="reveal"><div class="reveal-art">${Art.glucose("happy")}</div><h1>${Rules.titleFor(pts, CONFIG)}</h1><p>${up ? `${many(up.from - pts, "more point")} to become ${up.name}. Better ranks give more points.` : "You reached the top title!"}</p></section>
<div class="card"><h2>Topics, strongest first</h2>${done.length ? done.map((t, i) => meter(LEVELS[t.n - 1].name, t.ok, t.all, i === done.length - 1 ? button("Practise this", "practise", "small-btn", `data-v="${t.n}" aria-label="Practise ${LEVELS[t.n - 1].name}"`) : "")).join("") + `<p class="small">From your latest ${CONFIG.accuracyFromLast} answers in each topic.</p>` : "<p>Play a level and your accuracy will show here.</p>"}${done.length && todo.length ? `<p class="small">Not tried yet: ${todo.map(t => LEVELS[t.n - 1].name).join(", ")}.</p>` : ""}</div>
<div class="card"><h2>Levels</h2><table><thead><tr><th scope="col">Level</th><th scope="col">Rank</th><th scope="col">ATP</th><th scope="col">Time</th></tr></thead><tbody>${LEVELS.map((l, i) => { const b = P.best[i + 1] || {}; return `<tr><th scope="row">${l.boss ? "Final Boss" : l.name}</th><td><b>${b.rank || (b.tries ? "Not yet" : "–")}</b></td><td>${b.tries ? num(b.score) : "–"}</td><td>${b.time ? clock(b.time) : "–"}</td></tr>`; }).join("")}</tbody></table></div>
<div class="card"><h2>Badges</h2>${Object.keys(BADGES).map(b => { const has = P.badges.includes(b); return `<div class="badge ${has ? "has" : ""}"><i>${has ? Art.badge(b) : Art.icon("lock")}</i><span><b>${BADGES[b][0]}</b><small>${BADGES[b][1]}${has ? "" : " (not earned yet)"}</small></span></div>`; }).join("")}</div>
<div class="card"><h2>Test Yourself scores</h2>${P.tests.length ? P.tests.slice().reverse().map(t => `<div class="line"><span>${day(t.at)}<small>${t.topics.length === TOPICS.length ? "All topics" : t.topics.map(n => LEVELS[n - 1].name).join(", ")}${t.timed ? "" : ", no timer"}</small></span><b>${Math.round(t.correct / t.count * 100)}%<small>${t.correct}/${t.count}</small></b></div>`).join("") : "<p>No tests yet. Try one from the map.</p>"}</div></div>`, "plain", "--g:#35cdbf");
  }

  // ---------- Settings ----------

  function settings() {
    const sw = (key, name, text) => `<button type="button" class="switch" role="switch" aria-checked="${P.settings[key]}" data-a="toggle" data-v="${key}"><span>${name}<small>${text}</small></span><i><u></u></i><em>${P.settings[key] ? "On" : "Off"}</em></button>`;
    show(`${head("Settings")}<div class="scroll"><div class="card">${sw("sound", "Sound", "Little effects for answers and ranks")}${sw("vibration", "Vibration", "Not every phone supports it")}</div>
<div class="card"><label for="nick">Nickname</label><input id="nick" maxlength="20" autocomplete="off" autocapitalize="words" value="${esc(P.name)}" placeholder="Optional"></div>
<div class="card"><h2>Your progress</h2><p>It is saved only on this phone. Copy a backup code to keep it safe or move it to another phone.</p><div class="stack">${button("Back up progress", "backup", "plain")}${button("Restore progress", "restore", "plain")}${button("Reset progress", "reset", "danger")}</div></div>
${installed() ? "" : `<div class="card"><h2>Play offline</h2><p>Add the game to your home screen, and it works without internet.</p>${button("How to install", "install", "plain")}</div>`}
<p class="small center">Version ${esc(self.VERSION || "dev")} · ${QUESTIONS.length} questions</p></div>`, "plain", "--g:#7fd0ff");
  }

  async function copy(text, field) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* try the older way */ }
    try { field.focus(); field.select(); field.setSelectionRange(0, text.length); return document.execCommand("copy"); } catch (e) { return false; }
  }
  function backup() {
    const code = Store.encode(P);
    ask({
      title: "Your backup code", body: `<p>Send it to yourself, for example in a message or a note.</p><textarea id="code" rows="4" readonly aria-label="Backup code">${code}</textarea>`,
      buttons: [{ label: "Copy code", value: "copy" }, { label: "Close", value: "", cls: "plain" }]
    }); // copying happens in the click handler below
  }
  async function restore(from = here.s) {
    let text = "", wrong = false;
    for (;;) {
      const v = await ask({
        title: "Restore progress", body: `<label for="code">Paste your backup code</label><textarea id="code" rows="4" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ATP1.">${esc(text)}</textarea>${wrong ? '<p class="warn" role="alert">This code is not complete or not from this game. Copy the whole code and try again. Nothing has changed.</p>' : ""}`,
        buttons: [{ label: "Check code", value: "check" }, { label: "Cancel", value: "", cls: "plain" }], ready: box => box.querySelector("textarea").addEventListener("input", e => { text = e.target.value; })
      });
      if (v !== "check") return;
      const p = Store.decode(text);
      if (!p) { wrong = true; continue; }
      const about = x => `${Rules.titleFor(Rules.titlePoints(x.best, CONFIG), CONFIG)}, ${many(LEVELS.filter((_, i) => Rules.passed(x.best, i + 1)).length, "level")} passed`;
      const yes = await ask({
        title: "Replace your progress?", body: `<p><b>In the code:</b> ${p.name ? esc(p.name) + ", " : ""}${about(p)}.</p><p><b>On this phone now:</b> ${about(P)}. This will be replaced.</p>`,
        buttons: [{ label: "Yes, replace it", value: "yes" }, { label: "Keep what I have", value: "", cls: "plain" }]
      });
      if (yes !== "yes") return;
      P = p; P.welcomed = true; Sound.set(P.settings.sound); save();
      toast(canSave ? "Progress restored." : "Restored for now, but this browser is not saving data.");
      return from === "welcome" ? go("map", {}, true) : SCREENS[here.s]();
    }
  }
  async function reset() {
    const yes = await ask({ title: "Delete all progress?", art: Art.glucose("oops"), body: "<p>This deletes your ranks, scores, badges and Repair Lab from this phone. It cannot be undone. You can make a backup code first.</p>", buttons: [{ label: "Keep my progress", value: "" }, { label: "Delete everything", value: "yes", cls: "danger" }] });
    if (yes !== "yes") return;
    Store.reset(); P = Store.fresh(); Sound.set(false); last = null;
    toast("Progress deleted.");
    go("welcome", {}, true);
  }

  // ---------- Installing, offline and updates ----------

  let installEvent = null;
  const installed = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvent = e; });
  async function installTip() {
    const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform || "") && navigator.maxTouchPoints > 1);
    const ios = `<h3>iPhone</h3><ol><li>Open this page in Safari and tap the Share button.</li><li>Tap “Add to Home Screen”, then “Add”.</li></ol><p class="small">On iPhone the new app starts empty. Copy your backup code first (Settings), then restore it in the app.</p>`;
    const android = `<h3>Android</h3><ol><li>In Chrome, tap the menu (three dots).</li><li>Tap “Add to home screen” or “Install app”.</li></ol>`;
    const v = await ask({ title: "Keep the game on your phone", body: `<p>Add it to your home screen to play full screen, even without internet.</p>${apple ? ios + android : android + ios}`, buttons: [...(installEvent ? [{ label: "Install now", value: "install" }] : []), { label: "Got it", value: "", cls: installEvent ? "plain" : "main" }] });
    if (v === "install" && installEvent) { installEvent.prompt(); installEvent = null; }
  }

  // A new version downloads in the background and is switched on only on the map, never during a level.
  let waiting = null, reloading = false;
  function applyUpdate() { if (waiting && here.s === "map" && !A && !dialog && !Store.loadAttempt()) waiting.postMessage("use-new-version"); }
  function offline() {
    if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return;
    const had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (had && !reloading) { reloading = true; location.reload(); } });
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(reg => {
      const watch = w => w && w.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) { waiting = w; applyUpdate(); } });
      if (reg.waiting && navigator.serviceWorker.controller) { waiting = reg.waiting; applyUpdate(); }
      watch(reg.installing);
      reg.addEventListener("updatefound", () => watch(reg.installing));
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
    }).catch(() => { /* the game still works online */ });
  }

  // ---------- Taps ----------

  const ACTIONS = {
    back, quit: () => A && A.kind !== "practice" ? askQuit() : back(),
    home: () => go("map", {}, true),
    begin() { P.name = $("#nick").value.trim(); P.welcomed = true; save(); go("map", {}, true); startLevel(1, false); },
    level(v) {
      const n = +v;
      if (Rules.isUnlocked(P.best, n, CONFIG)) return go("intro", { level: n }, here.s === "results");
      toast(LEVELS[n - 1].boss ? "Pass levels 1 to 8 to meet the Final Boss." : `Pass Level ${n - 1} first. You need ${passMark} right.`);
    },
    start: () => startLevel(here.level), retry: () => startLevel(last.level),
    mistakes: () => startPractice(Rules.shuffle(last.items.filter(x => !x.ok && x.q.id in P.repair).map(x => x.q)), "repair", "Your mistakes"),
    testSetup: () => go("testSetup"), newTest: () => go("testSetup", {}, true), repair: () => go("repair"), progress: () => go("progress"), settings: () => go("settings"),
    topicAll: () => changeSetup(() => { setup.topics = setup.topics.length === TOPICS.length ? [] : TOPICS.slice(); }),
    topic: v => changeSetup(() => { setup.topics = setup.topics.includes(+v) ? setup.topics.filter(n => n !== +v) : setup.topics.concat(+v).sort(); }),
    count: v => changeSetup(() => { setup.count = +v; }), timed: v => changeSetup(() => { setup.timed = !!v; }),
    startTest: () => startTest(setup.topics, setup.count, setup.timed),
    repairAll: () => startPractice(Rules.shuffle(repairIds().map(id => byId.get(id))), "repair", "Repair Lab"),
    repairTopic: v => startPractice(Rules.shuffle(repairIds().map(id => byId.get(id)).filter(q => q.level === +v)), "repair", LEVELS[v - 1].name),
    practise(v) {
      const pool = QUESTIONS.filter(q => q.level === +v), missed = pool.filter(q => q.id in P.repair).slice(0, CONFIG.topicPracticeCount);
      const rest = Rules.pick(pool.filter(q => !missed.includes(q)), CONFIG.topicPracticeCount - missed.length, P.seen);
      startPractice(Rules.shuffle(missed.concat(rest)), "topic", LEVELS[v - 1].name);
    },
    fifty: () => useHint("fifty"), extra: () => useHint("extra"), check: () => { if (Question.ready(S)) submit(); }, next, testNext,
    continue() { Rules.comeBack(A, now()); keep(); drawAsk(); },
    toggle(v, el) { P.settings[v] = !P.settings[v]; save(); Sound.set(P.settings.sound); el.setAttribute("aria-checked", P.settings[v]); el.querySelector("em").textContent = P.settings[v] ? "On" : "Off"; if (v === "sound") Sound.play("right"); if (v === "vibration") buzz(40); },
    backup, restore: () => restore(), reset, install: installTip
  };

  document.addEventListener("click", e => {
    const d = e.target.closest("[data-d]");
    if (d) {
      if (d.dataset.d === "copy") { const f = $("#code"); copy(f.value, f).then(ok => { d.textContent = ok ? "Copied" : "Select the code and copy it"; }); return; }
      return closeDialog(d.dataset.d);
    }
    const q = e.target.closest("[data-q]");
    if (q && !q.disabled) {
      if (!A || A.phase !== "asking" || A.covered) return;
      const { q: what, v } = q.dataset;
      if (!Question.act(S, what, v)) return;
      if (A.kind !== "test" && Question.instant(S.q)) return submit();
      Sound.play("tap");
      return redraw(`[data-q="${what}"][data-v="${v}"]`);
    }
    const a = e.target.closest("[data-a]");
    if (a && !a.disabled && ACTIONS[a.dataset.a]) ACTIONS[a.dataset.a](a.dataset.v, a);
  });
  document.addEventListener("change", e => { if (e.target.id === "nick" && here.s === "settings") { P.name = e.target.value.trim(); save(); } });
  document.addEventListener("keydown", e => {
    if (!dialog) return;
    if (e.key === "Escape" && !dialog.must) closeDialog(null);
  });
  // Another tab of the game saved something: use the newest progress.
  addEventListener("storage", e => { if (e.key === Store.KEY && !A) { P = Store.load(); if (here.s === "map") map(); } });

  // ---------- Opening the game ----------

  // Returns the saved attempt if it can still be played.
  function savedAttempt() {
    const a = Store.loadAttempt();
    try {
      if (!a || a.v !== 1 || !["level", "test"].includes(a.kind) || !a.ids.every(id => byId.has(id)) || a.i >= a.ids.length || !Array.isArray(a.answers) || a.answers.length > a.ids.length) throw 0;
      if (a.kind === "level" && !(LEVELS[a.level - 1] && Rules.isUnlocked(P.best, a.level, CONFIG))) throw 0;
      a.ids.forEach((id, i) => { const fresh = Rules.displayOrder(byId.get(id)); if (!a.orders[i] || a.orders[i].slice().sort((x, y) => x - y).join() !== fresh.slice().sort((x, y) => x - y).join()) a.orders[i] = fresh; });
      return a;
    } catch (e) { if (a) Store.clearAttempt(); return null; }
  }
  async function offerResume(a) {
    A = a;
    Rules.reopen(A);
    if (A.phase === "asking") S = Question.create(byId.get(A.ids[A.i]), A.orders[A.i], null, A.hidden || []);
    Store.saveAttempt(A);
    const out = () => A && A.timed && Rules.leftMs(A, now()) <= 0;
    const over = () => { A.used = Math.min(Rules.usedMs(A, now()), A.total); A.since = null; closeDialog("over"); step("quiz", {}, false); finish(false); };
    if (out()) return over();
    const where = A.kind === "test" ? "your test" : LEVELS[A.level - 1].name, at = Math.min(A.phase === "explaining" ? A.i + 2 : A.i + 1, A.ids.length);
    const running = A.since !== null;
    const watch = setInterval(() => { const t = $("#left"); if (t && A) t.textContent = clock(Rules.leftMs(A, now())); if (out()) { clearInterval(watch); over(); } }, 200);
    const v = await ask({
      title: "Carry on?", art: Art.glucose("sleep"), must: true,
      body: `<p>You were on question ${at} of ${A.ids.length} in <b>${where}</b>.</p>${A.timed ? `<p class="big"><b id="left">${clock(Rules.leftMs(A, now()))}</b> left</p><p class="small">${running ? "You already used your one pause, so the timer kept running." : A.pauseUsed ? "The timer waited for you. That was your one pause." : "The timer is waiting for you."}</p>` : ""}`,
      buttons: [{ label: "Continue", value: "go" }, { label: "End this attempt", value: "end", cls: "plain" }]
    });
    clearInterval(watch);
    if (v === "over") return;
    if (v === "end") { endAttempt(); return map(); }
    if (A.phase === "explaining") { step("quiz", {}, false); return next(); }
    Rules.comeBack(A, now()); keep();
    go("quiz");
  }

  Sound.set(P.settings.sound);
  history.replaceState({ s: P.welcomed ? "map" : "welcome" }, "");
  offline();
  if (!P.welcomed) { here = { s: "welcome" }; welcome(); }
  else {
    const a = savedAttempt();
    if (a) A = a; // so that the map does not switch versions now
    map();
    if (a) offerResume(a);
  }
})();
