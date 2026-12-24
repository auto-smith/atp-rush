// Every number you may want to change is in this file.
// After a change, run:  node tools/release.js

const CONFIG = {
  // Set this to true only after the questions have been checked.
  // While it is false, the game shows a "Draft" tag and tools/release.js refuses to prepare it.
  questionsChecked: true,

  questionsPerLevel: 20,

  // seconds = time for the whole level. mix = how many easy, medium and hard questions (must add up to questionsPerLevel).
  levels: [
    { name: "Base Camp", topics: "Metabolism, ATP, NAD and FAD, regulation", seconds: 720, mix: { easy: 12, medium: 6, hard: 2 } },
    { name: "Fuel Station", topics: "Fuels, fed and fasting states, insulin and glucagon", seconds: 720, mix: { easy: 12, medium: 6, hard: 2 } },
    { name: "Glycolysis Rapids", topics: "Glycolysis, Krebs cycle, fate of NADH, Warburg effect", seconds: 720, mix: { easy: 9, medium: 8, hard: 3 } },
    { name: "The Powerhouse", topics: "Mitochondria, electron transport chain, uncouplers, toxins", seconds: 660, mix: { easy: 9, medium: 8, hard: 3 } },
    { name: "Glycogen Vault", topics: "Making and breaking glycogen, von Gierke disease", seconds: 660, mix: { easy: 7, medium: 8, hard: 5 } },
    { name: "Sugar Factory", topics: "Gluconeogenesis, high and low blood glucose", seconds: 660, mix: { easy: 7, medium: 8, hard: 5 } },
    { name: "Fat Burner", topics: "Fat storage, fatty acid types, the four oxidation pathways", seconds: 600, mix: { easy: 4, medium: 9, hard: 7 } },
    { name: "Ketone Canyon", topics: "Ketone bodies, fatty acid synthesis, cholesterol", seconds: 600, mix: { easy: 4, medium: 9, hard: 7 } },
    { name: "Final Boss: The Exam", topics: "Everything from levels 1 to 8", seconds: 600, mix: { easy: 0, medium: 8, hard: 12 }, boss: true }
  ],

  points: { easy: 100, medium: 150, hard: 200 },

  // Speed bonus: up to maxShare of the base points. Full bonus within fullUntil of the pace
  // (pace = level time / number of questions), then falling in a straight line to zero at the pace.
  speedBonus: { maxShare: 0.5, fullUntil: 1 / 3 },

  // Extra share of (base + speed) from this many correct answers in a row. Highest first.
  streakBonus: [
    { from: 10, share: 0.3 },
    { from: 6, share: 0.2 },
    { from: 3, share: 0.1 }
  ],

  hintExtraSeconds: 30,

  // The timer turns amber, then red, when this share of the time is left.
  timerAmber: 0.25,
  timerRed: 0.10,

  // Best rank first. correct = right answers needed. timeLeft = share of the time that must be left.
  // finished = the player must finish before the timer runs out. value = points towards the title.
  ranks: [
    { rank: "S", correct: 19, timeLeft: 0.30, noHints: true, finished: true, value: 4 },
    { rank: "A", correct: 17, finished: true, value: 3 },
    { rank: "B", correct: 15, value: 2 },
    { rank: "C", correct: 12, value: 1 }
  ],

  // Highest first.
  titles: [
    { from: 32, name: "ATP Legend" },
    { from: 24, name: "Ketone Commander" },
    { from: 16, name: "Electron Runner" },
    { from: 9, name: "Krebs Cyclist" },
    { from: 4, name: "Pyruvate Pusher" },
    { from: 0, name: "Glucose Rookie" }
  ],

  badges: { onFireStreak: 10, speedDemonTimeLeft: 0.5 },

  test: { counts: [10, 20, 40], secondsPerQuestion: 35, keepScores: 20 },

  // A question leaves the Repair Lab after this many correct answers in a row.
  repairCorrectInARow: 2,
  // "Practise this" on My Progress gives this many questions.
  topicPracticeCount: 10,
  // My Progress works out accuracy from this many of the latest answers in each topic.
  accuracyFromLast: 40
};

if (typeof module !== "undefined" && module.exports) module.exports = CONFIG;
