// Sound effects made in code. Off until the player turns them on in Settings.

const Sound = (() => {
  let ctx = null, on = false;
  const NOTES = {
    tap: [[520, 0, 0.05, "triangle", 0.12]],
    right: [[660, 0, 0.09, "triangle", 0.25], [990, 0.08, 0.16, "triangle", 0.25]],
    wrong: [[260, 0, 0.12, "sine", 0.28], [208, 0.11, 0.2, "sine", 0.28]],
    streak: [[660, 0, 0.08, "square", 0.09], [830, 0.07, 0.08, "square", 0.09], [990, 0.14, 0.08, "square", 0.09], [1320, 0.21, 0.2, "square", 0.09]],
    low: [[880, 0, 0.08, "square", 0.07], [880, 0.16, 0.08, "square", 0.07]],
    win: [[523, 0, 0.12, "triangle", 0.25], [659, 0.11, 0.12, "triangle", 0.25], [784, 0.22, 0.12, "triangle", 0.25], [1047, 0.33, 0.4, "triangle", 0.28]],
    end: [[392, 0, 0.14, "triangle", 0.22], [494, 0.14, 0.24, "triangle", 0.22]]
  };
  function play(name) {
    if (!on) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      ctx = ctx || new Ctx();
      if (ctx.state === "suspended") ctx.resume();
      NOTES[name].forEach(([hz, at, len, type, vol]) => {
        const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type; o.frequency.value = hz;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + len);
        o.connect(g).connect(ctx.destination);
        o.start(t); o.stop(t + len + 0.02);
      });
    } catch (e) { /* no sound on this phone */ }
  }
  return { play, set: v => { on = v; } };
})();
