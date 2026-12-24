// Scoring, ranks, picking questions and the level clock. No page code in here, so it can be tested alone.

const Rules = (() => {
  // ---------- Picking and shuffling ----------

  function shuffle(list, random = Math.random) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Takes n questions, those shown least often first. With spread, topics take turns so none is left out.
  function pick(pool, n, seen = {}, random = Math.random, spread = false) {
    const times = q => seen[q.id] || 0;
    const sorted = shuffle(pool, random).sort((a, b) => times(a) - times(b));
    if (!spread) return sorted.slice(0, n);
    const groups = new Map();
    sorted.forEach(q => groups.set(q.level, (groups.get(q.level) || []).concat(q)));
    const queues = shuffle([...groups.values()], random);
    const out = [];
    while (out.length < n && queues.some(g => g.length)) {
      for (const g of queues) if (g.length && out.length < n) out.push(g.shift());
    }
    return out;
  }

  // The questions for one attempt, easy to hard.
  function pickLevel(questions, level, config, seen, random = Math.random) {
    const info = config.levels[level - 1];
    const pool = questions.filter(q => info.boss || q.level === level);
    return ["easy", "medium", "hard"].flatMap(d =>
      shuffle(pick(pool.filter(q => q.difficulty === d), info.mix[d], seen, random, info.boss), random));
  }

  function pickTest(questions, topics, count, seen, random = Math.random) {
    return shuffle(pick(questions.filter(q => topics.includes(q.level)), count, seen, random, true), random);
  }

  // The order things are shown in. Orders and sorting items must not come out already solved.
  function displayOrder(q, random = Math.random) {
    const n = q.type === "truefalse" ? 0
      : q.type === "match" ? q.options.right.length
      : q.type === "sort" ? q.options.items.length
      : q.options.length;
    const start = Array.from({ length: n }, (_, i) => i);
    let out = shuffle(start, random);
    if (q.type === "order") {
      for (let i = 0; i < 20 && out.every((v, k) => v === q.answer[k]); i++) out = shuffle(start, random);
    }
    return out;
  }

  // ---------- Marking ----------

  // Which parts of the answer are right. One entry for multiple choice and true/false.
  function markParts(q, response) {
    if (response === null || response === undefined) return Array.isArray(q.answer) ? q.answer.map(() => false) : [false];
    if (!Array.isArray(q.answer)) return [response === q.answer];
    const parts = q.answer.map((a, i) => response[i] === a);
    if (q.type === "wordbank" && q.anyOrder) {
      q.anyOrder.forEach(group => {
        const left = group.map(i => q.answer[i]);
        group.forEach(i => {
          const k = left.indexOf(response[i]);
          parts[i] = k !== -1;
          if (k !== -1) left.splice(k, 1);
        });
      });
    }
    return parts;
  }

  const isCorrect = (q, response) => markParts(q, response).every(Boolean);

  function isComplete(q, response) {
    if (response === null || response === undefined) return false;
    if (!Array.isArray(q.answer)) return true;
    return q.answer.every((_, i) => response[i] !== null && response[i] !== undefined);
  }

  // ---------- Points ----------

  function speedShare(seconds, pace, config) {
    const { maxShare, fullUntil } = config.speedBonus;
    const full = pace * fullUntil;
    if (seconds <= full) return maxShare;
    if (seconds >= pace) return 0;
    return maxShare * (pace - seconds) / (pace - full);
  }

  function streakShare(streak, config) {
    const step = config.streakBonus.slice().sort((a, b) => b.from - a.from).find(s => streak >= s.from);
    return step ? step.share : 0;
  }

  // streakBefore = correct answers in a row before this one.
  function scoreAnswer({ correct, difficulty, seconds, pace, streakBefore }, config) {
    if (!correct) return { points: 0, base: 0, speed: 0, bonus: 0, streak: 0 };
    const streak = streakBefore + 1;
    const base = config.points[difficulty];
    const speed = Math.round(base * speedShare(seconds, pace, config));
    const bonus = Math.round((base + speed) * streakShare(streak, config));
    return { points: base + speed + bonus, base, speed, bonus, streak };
  }

  // ---------- Ranks, titles, unlocking ----------

  // timeLeft and timeTotal in the same unit. Returns "S", "A", "B", "C" or null (not yet).
  function rankFor({ correct, timeLeft, timeTotal, hintsUsed, finished }, config) {
    const hit = config.ranks.find(r =>
      correct >= r.correct &&
      (!r.finished || finished) &&
      (!r.noHints || !hintsUsed) &&
      (!r.timeLeft || timeLeft + 1e-6 >= timeTotal * r.timeLeft));
    return hit ? hit.rank : null;
  }

  const rankValue = (rank, config) => (config.ranks.find(r => r.rank === rank) || { value: 0 }).value;

  const titlePoints = (best, config) => config.levels.reduce((sum, _, i) => sum + rankValue((best[i + 1] || {}).rank, config), 0);

  const titleFor = (points, config) => config.titles.slice().sort((a, b) => b.from - a.from).find(t => points >= t.from).name;

  const passed = (best, level) => !!(best[level] && best[level].rank);

  function isUnlocked(best, level, config) {
    if (level === 1) return true;
    if (config.levels[level - 1].boss) return config.levels.every((l, i) => l.boss || passed(best, i + 1));
    return passed(best, level - 1);
  }

  // Keeps the best rank, score and time separately. Only a pass can set the best time, so rushing never helps.
  function mergeBest(old = {}, result, config) {
    const now = { rank: old.rank || null, score: old.score || 0, time: old.time || null, tries: (old.tries || 0) + 1, failed: !!old.failed || !result.rank };
    if (rankValue(result.rank, config) > rankValue(now.rank, config)) now.rank = result.rank;
    if (result.score > now.score) now.score = result.score;
    if (result.rank && (now.time === null || result.timeUsed < now.time)) now.time = result.timeUsed;
    return now;
  }

  // Badges this result earns. best = the saved bests before this result, after = with it.
  function badgesFor(result, level, best, after, config) {
    const out = [];
    if (result.correct === result.count) out.push("perfect");
    if (result.rank === "S" && result.timeLeft >= result.timeTotal * config.badges.speedDemonTimeLeft) out.push("speed");
    if (result.rank && best[level] && best[level].failed && !best[level].rank) out.push("comeback");
    if (result.bestStreak >= config.badges.onFireStreak) out.push("fire");
    if (config.levels.every((_, i) => passed(after, i + 1))) out.push("full");
    return out;
  }

  // ---------- Level clock ----------
  // An attempt holds: total (ms), used (ms), since (time it last started, or null when paused),
  // pauseUsed, covered (waiting for "Continue"), phase ("asking" or "explaining"), lastSeen.
  // Time comes from timestamps, so a sleeping phone cannot slow it down.

  const usedMs = (a, now) => a.used + (a.since === null ? 0 : Math.max(0, now - a.since));
  const leftMs = (a, now) => Math.max(0, a.total - usedMs(a, now));
  function startClock(a, now) { if (a.since === null) a.since = now; }
  function stopClock(a, now) { a.used = usedMs(a, now); a.since = null; }

  // The player leaves the app. The first time pauses the clock; after that it keeps running.
  function leave(a, now) {
    if (!a.timed || a.phase !== "asking" || a.covered || a.pauseUsed) return;
    stopClock(a, now);
    a.pauseUsed = true;
    a.covered = true;
  }

  function comeBack(a, now) {
    a.covered = false;
    if (a.timed && a.phase === "asking") startClock(a, now);
  }

  // The page was closed and opened again. lastSeen covers phones that close a page without warning.
  function reopen(a) {
    if (!a.timed || a.phase !== "asking" || a.covered || a.pauseUsed) return;
    leave(a, Math.max(a.since || 0, a.lastSeen || 0));
  }

  return { shuffle, pick, pickLevel, pickTest, displayOrder, markParts, isCorrect, isComplete, speedShare, streakShare, scoreAnswer, rankFor, rankValue, titlePoints, titleFor, passed, isUnlocked, mergeBest, badgesFor, usedMs, leftMs, startClock, stopClock, leave, comeBack, reopen };
})();

if (typeof module !== "undefined" && module.exports) module.exports = Rules;
