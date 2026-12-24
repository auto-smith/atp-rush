// All the drawings, as SVG text. Nothing is loaded from outside.

const Art = (() => {
  const INK = "#23193f", YELLOW = "#ffd23f", SHADE = "#f2a900", WHITE = "#fff", RED = "#d62a4c";
  const svg = (box, inner, cls = "", label = "") => `<svg class="${cls}" viewBox="${box}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false">${inner}</svg>`;

  // ---------- The hero: a glucose ring with OH hands ----------

  const FACES = {
    happy: { eyes: "dot", mouth: '<path d="M46 72q14 15 28 0" fill="none"/>', arms: [[2, 84], [118, 84]] },
    think: { eyes: "up", mouth: '<path d="M52 75q8 4 15-2" fill="none"/>', arms: [[2, 90], [92, 92]] },
    panic: { eyes: "wide", mouth: `<ellipse cx="60" cy="78" rx="9" ry="8" fill="${INK}"/>`, arms: [[6, 30], [114, 30]], extra: '<path d="M22 40q-7 10 0 13q7-3 0-13z" fill="#7fd0ff" stroke-width="3"/><path d="M99 40q-7 10 0 13q7-3 0-13z" fill="#7fd0ff" stroke-width="3"/>' },
    cheer: { eyes: "smile", mouth: `<path d="M44 68h32q-2 19-16 19t-16-19z" fill="${INK}"/><path d="M52 83q8-7 16 0q-8 6-16 0z" fill="#ff7a66" stroke="none"/>`, arms: [[4, 22], [116, 22]] },
    oops: { eyes: "dot", mouth: '<path d="M48 79q6-7 12 0t12 0" fill="none"/>', arms: [[2, 88], [118, 88]], brows: true },
    sleep: { eyes: "shut", mouth: `<ellipse cx="60" cy="77" rx="5" ry="4" fill="${INK}"/>`, arms: [[4, 94], [116, 94]], extra: '<path d="M106 12h10l-10 11h10M121 -2h7l-7 8h7" fill="none" stroke-width="4"/>' }
  };
  function eyes(kind) {
    const both = f => f(43) + f(77);
    if (kind === "smile") return both(x => `<path d="M${x - 8} 60q8-12 16 0" fill="none"/>`);
    if (kind === "shut") return both(x => `<path d="M${x - 8} 56q8 9 16 0" fill="none"/>`);
    if (kind === "wide") return both(x => `<circle cx="${x}" cy="54" r="11" fill="${WHITE}"/><circle cx="${x}" cy="54" r="3.5" fill="${INK}" stroke="none"/>`);
    const up = kind === "up" ? -4 : 0;
    return both(x => `<circle cx="${x}" cy="55" r="8.5" fill="${INK}" stroke="none"/><circle cx="${x + 3}" cy="${52 + up}" r="3" fill="${WHITE}" stroke="none"/>`);
  }
  function glucose(mood = "happy", cls = "") {
    const f = FACES[mood];
    const hex = "M36 26H84L106 62L84 98H36L14 62Z";
    const hand = ([x, y], from) => `<path d="M${from} 70Q${(x + from) / 2} ${y > 60 ? 88 : 58} ${x} ${y}" fill="none" stroke-width="7"/><circle cx="${x}" cy="${y}" r="12" fill="${WHITE}"/><text x="${x}" y="${y + 4}" font-size="11.5" font-weight="800" text-anchor="middle" fill="${INK}" stroke="none">OH</text>`;
    return svg("-14 -6 148 138", `<g stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" font-family="system-ui,sans-serif">
<path d="M46 104v14M74 104v14" stroke-width="7"/><path d="M36 121h12M72 121h12" stroke-width="8"/>
${hand(f.arms[0], 16)}${hand(f.arms[1], 104)}
<path d="M36 26Q30 12 40 6Q38 16 48 14" fill="none" stroke-width="7"/>
<path d="${hex}" fill="${INK}" stroke-width="22"/><path d="${hex}" fill="${YELLOW}" stroke="${YELLOW}" stroke-width="12"/>
<path d="M36 101H84L106 65" fill="none" stroke="${SHADE}" stroke-width="7"/><path d="M27 48L37 32H52" fill="none" stroke="#fff3b8" stroke-width="6"/>
<circle cx="87" cy="25" r="11" fill="${RED}"/><text x="87" y="29.500" font-size="13" font-weight="800" text-anchor="middle" fill="${WHITE}" stroke="none">O</text>
<circle cx="30" cy="70" r="6" fill="#ff9d8a" stroke="none"/><circle cx="90" cy="70" r="6" fill="#ff9d8a" stroke="none"/>
${eyes(f.eyes)}${f.brows ? '<path d="M34 43l14-5M86 43l-14-5" fill="none"/>' : ""}${f.mouth}${f.extra || ""}</g>`, "glucose " + cls);
  }

  // ---------- Bubble lettering for the logo and the ranks ----------

  const GLYPH = {
    A: "M4 46L20 4L36 46M11 33H29", T: "M3 5H37M20 5V46", P: "M8 46V5H22A12.500 12.500 0 0 1 22 30H8", R: "M8 46V5H22A12 12 0 0 1 22 29H8M21 29L34 46",
    U: "M6 5V30A14 14 0 0 0 34 30V5", S: "M34 12C30 2 10 2 8 14C7 27 34 22 34 35C33 49 10 49 5 38", H: "M6 5V46M34 5V46M6 25H34",
    B: "M8 5V46H23A10.500 10.500 0 0 0 23 25H8M8 5H21A10 10 0 0 1 21 25", C: "M35 13C28 1 6 1 6 25.500S28 50 35 38"
  };
  function word(text, color, cls, label) {
    let x = 0;
    const parts = [...text].map((c, i) => { if (c === " ") { x += 20; return ""; } const g = `<path transform="translate(${x} ${i % 2 ? 3 : 0}) rotate(${i % 2 ? 3 : -3} 20 25)" d="${GLYPH[c]}"/>`; x += 47; return g; }).join("");
    return svg(`-13 -11 ${x + 19} 78`, `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(0 6)" stroke="${INK}" stroke-width="21">${parts}</g><g stroke="${INK}" stroke-width="21">${parts}</g><g stroke="${color}" stroke-width="11">${parts}</g></g>`, cls, label);
  }
  const RANK_COLOR = { S: YELLOW, A: "#35cdbf", B: "#7fd0ff", C: "#ff9d5c" };

  // ---------- The nine stops ----------

  const STOPS = [
    // Base Camp: a tent with an energy flag
    `<path d="M10 66L42 18L74 66Z" fill="#fff"/><path d="M42 18L74 66H52Z" fill="#ffd23f"/><path d="M34 66L42 40L50 66Z" fill="${INK}"/><path d="M42 18V6"/><path d="M42 6h16l-5 5 5 5H42" fill="${RED}"/><path d="M4 66H80"/>`,
    // Fuel Station: a pump
    `<rect x="18" y="14" width="34" height="54" rx="5" fill="#fff"/><rect x="25" y="21" width="20" height="14" rx="2" fill="#7fd0ff"/><path d="M52 34h7q5 0 5 5v14q0 6 5 6t5-6V32L64 22" fill="none"/><path d="M12 68h46"/><path d="M37 41l-7 10h9l-3 9" fill="none" stroke="${RED}"/>`,
    // Glycolysis Rapids: a boat on waves
    `<path d="M14 44h56q-4 18-16 18H30Q18 62 14 44z" fill="#ff9d5c"/><path d="M40 44V12"/><path d="M40 14q20 6 22 24H40z" fill="#fff"/><path d="M40 18q-12 6-14 20h14z" fill="#ffd23f"/><path d="M4 66q8-8 16 0t16 0 16 0 16 0 12-2" fill="none" stroke="#fff" stroke-width="6"/>`,
    // The Powerhouse: a mitochondrion
    `<ellipse cx="42" cy="42" rx="37" ry="25" fill="#ffd23f"/><ellipse cx="42" cy="42" rx="29" ry="17.500" fill="#fff"/><path d="M15 38q7 0 7 8 0 7 5 7t5-9-1-13q0-5 5-5t5 9 1 15q0 6 5 6t5-9-1-14q0-6 5-6t5 9q0 8 8 6" fill="none" stroke="${RED}" stroke-width="5"/>`,
    // Glycogen Vault: a safe door
    `<rect x="10" y="12" width="64" height="56" rx="8" fill="#fff"/><path d="M20 68v6M64 68v6"/><circle cx="42" cy="40" r="20" fill="#ffd23f"/><circle cx="42" cy="40" r="6" fill="${INK}"/><path d="M42 22v10M42 48v10M24 40h10M50 40h10"/><path d="M10 26H4M10 54H4"/>`,
    // Sugar Factory
    `<path d="M8 68V42l16-12v12l16-12v12l16-12v38z" fill="#fff"/><path d="M56 68V14h14v54z" fill="${RED}"/><path d="M4 68h74"/><rect x="16" y="50" width="9" height="9" fill="#7fd0ff"/><rect x="34" y="50" width="9" height="9" fill="#7fd0ff"/><path d="M63 8q-9-1-9 4-8-2-9 4" fill="none" stroke="#fff" stroke-width="6"/>`,
    // Fat Burner: a flame around a drop
    `<path d="M42 4q4 14 16 24t12 24q0 24-28 24T14 52q0-12 9-18 1 7 6 9Q28 20 42 4z" fill="#ffd23f"/><path d="M42 36q13 16 13 25 0 12-13 12T29 61q0-9 13-25z" fill="#fff"/><path d="M35 62q1 6 7 6" fill="none" stroke-width="3"/>`,
    // Ketone Canyon: cliffs with a bridge
    `<path d="M4 72V22h20l4 14-4 12 6 24z" fill="#ff9d5c"/><path d="M80 72V22H60l-4 14 4 12-6 24z" fill="#ff9d5c"/><path d="M4 36h23M57 36h23" stroke-width="3"/><path d="M24 24q18 14 36 0" fill="none"/><path d="M31 28v7M42 31v7M53 28v7" stroke-width="3"/><path d="M34 72q8-8 16 0" fill="none" stroke="#fff" stroke-width="6"/>`,
    // Final Boss: an exam paper with a crown
    `<path d="M18 26h48v50H18z" fill="#fff"/><path d="M20 26l-6-20 14 9L42 2l14 13 14-9-6 20z" fill="#ffd23f"/><circle cx="33" cy="44" r="4" fill="${INK}"/><circle cx="51" cy="44" r="4" fill="${INK}"/><path d="M26 37l10 3M58 37l-10 3"/><path d="M31 62q11-9 22 0" fill="none"/>`
  ];
  const stop = level => svg("0 0 84 80", `<g stroke="${INK}" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round">${STOPS[level - 1]}</g>`, "stop-art");
  const GROUND = ["#7fd0ff", "#ff9d5c", "#35cdbf", "#ff86a4", "#a9b8ff", "#ffc078", "#ff7a66", "#c9a8ff", "#33296b"];

  // The path through the body: one wavy band for each level, and a blood vessel joining the stops.
  function mapBack(row, count) {
    const W = 360, H = row * count + 40;
    let bands = "";
    for (let i = 0; i < count; i++) {
      const y = i * row;
      bands += `<path d="M0 ${i ? y : -40}${i ? `q45 -22 90 0t90 0 90 0 90 0` : "H360"}V${H + 40}H0Z" fill="${GROUND[i]}"/>`;
    }
    const x = i => (i % 2 ? 292 : 68), y = i => i * row + row / 2 + 4;
    let d = `M${x(0)} ${y(0)}`;
    for (let i = 1; i < count; i++) d += `C${x(i - 1)} ${y(i - 1) + row * 0.62} ${x(i)} ${y(i) - row * 0.62} ${x(i)} ${y(i)}`;
    let cells = "";
    for (let i = 0; i < count - 1; i++) for (const k of [0.36, 0.64]) {
      const cx = x(i) + (x(i + 1) - x(i)) * (k < 0.5 ? 0.27 : 0.73), cy = y(i) + row * k;
      cells += `<ellipse cx="${cx}" cy="${cy}" rx="7" ry="5" fill="#ff8fa0"/><ellipse cx="${cx}" cy="${cy}" rx="3" ry="2" fill="#b81f3e"/>`;
    }
    return `<svg class="map-back" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${bands}<g fill="none" stroke-linecap="round"><path d="${d}" stroke="${INK}" stroke-width="30"/><path d="${d}" stroke="${RED}" stroke-width="22"/></g>${cells}</svg>`;
  }

  // ---------- Small icons ----------

  const ICON = {
    back: '<path d="M15 5l-7 7 7 7"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M4 13l5 5L20 6"/>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', bolt: '<path d="M13 2L5 14h6l-1 8 9-13h-7z" fill="currentColor"/>',
    flame: '<path d="M13 2c-1 4 5 6 5.500 12 .3 5-2.500 8-6.500 8s-7-3-6.500-7.500C5.800 11 8 10 7.500 6.500 10 8 10.500 10 10.500 12 12.500 9 12.800 6 13 2z" fill="currentColor"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    gear: '<circle cx="12" cy="12" r="3.500"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.800 2.800M16.200 16.200L19 19M19 5l-2.800 2.800M7.800 16.200L5 19"/>',
    test: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 2h6v4H9zM8.500 13l2.500 2.500 4.500-5"/>', repair: '<path d="M14 6a5 5 0 0 1 7-1l-4 4 1 2 2 1 2-3a5 5 0 0 1-8 4l-7 8-3-3 8-7a5 5 0 0 1 2-5z" transform="translate(-1 1)"/>',
    chart: '<path d="M4 21V12M10 21V4M16 21V9M22 21H2"/>', half: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>', plus: '<path d="M12 5v14M5 12h14"/>', star: '<path d="M12 2l3 7 7 .6-5.400 4.700L18.300 22 12 17.800 5.700 22l1.700-7.700L2 9.600 9 9z" fill="currentColor"/>',
    up: '<path d="M12 20V4M5 11l7-7 7 7"/>', pause: '<path d="M8 5v14M16 5v14"/>'
  };
  const icon = (name, cls = "") => svg("0 0 24 24", `<g fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round">${ICON[name]}</g>`, "icon " + cls);

  const BADGE_ICON = { perfect: "check", speed: "clock", comeback: "up", fire: "flame", full: "star" };

  return {
    glucose, stop, mapBack, icon, GROUND,
    logo: () => word("ATP RUSH", YELLOW, "logo", "ATP Rush"),
    rank: r => word(r, RANK_COLOR[r], "rank-letter", "Rank " + r),
    badge: id => icon(BADGE_ICON[id])
  };
})();

if (typeof module !== "undefined" && module.exports) module.exports = Art;
