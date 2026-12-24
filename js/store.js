// Saves progress on this phone, and turns it into a backup code. No page code in here.

const Store = (() => {
  const KEY = "atp-rush-progress", ATTEMPT = "atp-rush-attempt", SPOILED = "atp-rush-unreadable";
  const PREFIX = "ATP1";
  const ID = /^L[1-8]-\d{3}$/;
  const BADGES = ["perfect", "speed", "comeback", "fire", "full"];

  const fresh = () => ({
    v: 1, name: "", welcomed: false, tipShown: false,
    settings: { sound: false, vibration: true },
    best: {},      // level -> { rank, score, time (ms), tries, failed }
    badges: [],
    seen: {},      // question id -> times shown
    repair: {},    // question id -> correct answers in a row so far
    recent: {},    // topic (1-8) -> latest answers, "1" right and "0" wrong
    tests: []      // { at, correct, count, topics, timed }
  });

  // Accepts only what the game itself could have saved, so a damaged or edited code cannot break it.
  function clean(x) {
    const p = fresh();
    const isObj = o => o && typeof o === "object" && !Array.isArray(o);
    const whole = (n, max) => Number.isFinite(n) && n >= 0 && n <= max ? Math.floor(n) : null;
    if (!isObj(x) || x.v !== 1) return null;
    if (typeof x.name === "string") p.name = x.name.slice(0, 20);
    p.welcomed = x.welcomed === true;
    p.tipShown = x.tipShown === true;
    if (isObj(x.settings)) { p.settings.sound = x.settings.sound === true; p.settings.vibration = x.settings.vibration !== false; }
    if (isObj(x.best)) for (let l = 1; l <= 9; l++) {
      const b = x.best[l];
      if (!isObj(b)) continue;
      p.best[l] = {
        rank: ["S", "A", "B", "C"].includes(b.rank) ? b.rank : null,
        score: whole(b.score, 1e6) || 0, time: whole(b.time, 1e8), tries: whole(b.tries, 1e6) || 1, failed: b.failed === true
      };
    }
    if (Array.isArray(x.badges)) p.badges = BADGES.filter(b => x.badges.includes(b));
    if (isObj(x.seen)) for (const id in x.seen) if (ID.test(id) && whole(x.seen[id], 1e6)) p.seen[id] = whole(x.seen[id], 1e6);
    if (isObj(x.repair)) for (const id in x.repair) if (ID.test(id) && whole(x.repair[id], 99) !== null) p.repair[id] = whole(x.repair[id], 99);
    if (isObj(x.recent)) for (let l = 1; l <= 8; l++) if (typeof x.recent[l] === "string" && /^[01]{1,500}$/.test(x.recent[l])) p.recent[l] = x.recent[l];
    if (Array.isArray(x.tests)) p.tests = x.tests.filter(t => isObj(t) && whole(t.at, 1e14) && whole(t.count, 1000) && whole(t.correct, t.count) !== null)
      .slice(-100).map(t => ({ at: whole(t.at, 1e14), correct: whole(t.correct, t.count), count: whole(t.count, 1000), topics: (Array.isArray(t.topics) ? t.topics : []).filter(n => Number.isInteger(n) && n >= 1 && n <= 8).slice(0, 8), timed: t.timed === true }));
    return p;
  }

  // ---------- Phone storage. Every access may fail, for example in some private windows. ----------

  const box = () => { try { return globalThis.localStorage || null; } catch (e) { return null; } };
  function read(key) { try { return box().getItem(key); } catch (e) { return null; } }
  function write(key, text) { try { box().setItem(key, text); return true; } catch (e) { return false; } }
  function drop(key) { try { box().removeItem(key); } catch (e) { /* nothing to remove */ } }
  function works() {
    const k = "atp-rush-check";
    if (!write(k, "1")) return false;
    const ok = read(k) === "1";
    drop(k);
    return ok;
  }
  const parse = text => { try { return JSON.parse(text); } catch (e) { return null; } };

  function load() {
    const text = read(KEY);
    if (text === null) return fresh();
    const p = clean(parse(text));
    if (p) return p;
    write(SPOILED, text); // keep what we could not read instead of overwriting it
    return fresh();
  }
  const save = p => write(KEY, JSON.stringify(p));
  const loadAttempt = () => parse(read(ATTEMPT));
  const saveAttempt = a => write(ATTEMPT, JSON.stringify(a));
  const clearAttempt = () => drop(ATTEMPT);
  const reset = () => { drop(KEY); drop(ATTEMPT); drop(SPOILED); };

  // ---------- Backup code: ATP1.<data>.<check> ----------

  // Spots a missing or changed character (CRC-32).
  function check(text) {
    let c = ~0;
    for (let i = 0; i < text.length; i++) { c ^= text.charCodeAt(i); for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xEDB88320 : c >>> 1; }
    return ((~c) >>> 0).toString(36);
  }

  // Shown counts are packed as one character per question, to keep the code short.
  function packSeen(seen) {
    const out = {};
    for (const id in seen) {
      const l = id[1], n = +id.slice(3);
      const row = out[l] || (out[l] = []);
      row[n] = Math.min(35, seen[id]).toString(36);
    }
    for (const l in out) out[l] = Array.from(out[l], c => c || "0").join("");
    return out;
  }
  function unpackSeen(packed) {
    const out = {};
    if (packed && typeof packed === "object") for (const l in packed) {
      if (typeof packed[l] === "string") [...packed[l]].forEach((c, n) => { const v = parseInt(c, 36); if (v > 0) out[`L${l}-${String(n).padStart(3, "0")}`] = v; });
    }
    return out;
  }

  function encode(p) {
    const bytes = new TextEncoder().encode(JSON.stringify({ ...p, seen: packSeen(p.seen) }));
    let s = "";
    bytes.forEach(b => { s += String.fromCharCode(b); });
    const data = btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return `${PREFIX}.${data}.${check(data)}`;
  }

  // Returns the progress in the code, or null if the code is damaged or not ours.
  function decode(code) {
    const m = /^ATP1\.([A-Za-z0-9_-]+)\.([a-z0-9]+)$/.exec(String(code).replace(/\s+/g, ""));
    if (!m || check(m[1]) !== m[2]) return null;
    try {
      const s = atob(m[1].replace(/-/g, "+").replace(/_/g, "/"));
      const x = JSON.parse(new TextDecoder().decode(Uint8Array.from(s, c => c.charCodeAt(0))));
      x.seen = unpackSeen(x.seen);
      return clean(x);
    } catch (e) { return null; }
  }

  return { fresh, clean, works, load, save, loadAttempt, saveAttempt, clearAttempt, reset, encode, decode, KEY, ATTEMPT };
})();

if (typeof module !== "undefined" && module.exports) module.exports = Store;
