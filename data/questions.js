/*
  ATP Rush question bank
  ----------------------
  After any change, run:   node tools/validate.js

  Every question has:
    id           "L3-014". Never change or reuse an id: saved progress points to it.
    level        1 to 8. (Level 9, the Final Boss, draws from all of them.)
    difficulty   "easy" | "medium" | "hard"
    type         "mcq" | "truefalse" | "wordbank" | "match" | "order" | "sort"
    prompt       the question, or the statement for true/false
    options      depends on the type, see below (true/false has none)
    answer       depends on the type, see below. Indexes count from 0.
    explanation  1-2 short sentences: why the answer is right (or why a false statement is false)
    source       { file, ref }
                   file "slides" -> ref is the slide (PDF page) number
                   file "mcq"    -> ref is the question number in the MCQ file
                   file "bank"   -> ref is the page number in the Question Bank file

  Shapes by type. The game must shuffle whatever is marked (shuffle) each time it is shown.

    mcq        options: four strings (shuffle)
               answer:  index of the correct option

    truefalse  answer:  true or false

    wordbank   prompt:  each blank is written ___
               options: the words to choose from (shuffle), including extra wrong ones
               answer:  one option index per blank, in order
               anyOrder (optional): groups of blanks that can be swapped,
                        e.g. [[1, 2]] means blanks 1 and 2 accept each other's words

    match      options: { left: [...], right: [...] } (shuffle the right side)
               answer:  answer[i] is the index in "right" that goes with left[i]

    order      options: the items (shuffle)
               answer:  option indexes from first to last

    sort       options: { groups: [two names], items: [...] } (shuffle the items)
               answer:  answer[i] is the group (0 or 1) that items[i] belongs to
*/

const QUESTIONS = [

  // ===== Level 1: Base Camp =====

  {
    id: "L1-001", level: 1, difficulty: "easy", type: "mcq",
    prompt: "What is metabolism?",
    options: ["Only the breakdown of food in the gut", "The storage of extra energy as body fat", "All the chemical reactions in the body", "The release of hormones into the blood"],
    answer: 2,
    explanation: "Metabolism is the sum of all biochemical reactions in the body, both building up and breaking down.",
    source: { file: "mcq", ref: "1" }
  },

  {
    id: "L1-002", level: 1, difficulty: "easy", type: "mcq",
    prompt: "Which process builds molecules for growth and repair?",
    options: ["Anabolism", "Catabolism", "Hydrolysis", "Glycolysis"],
    answer: 0,
    explanation: "Anabolism builds larger molecules for growth and repair, and it uses energy to do so.",
    source: { file: "slides", ref: "4" }
  },

  {
    id: "L1-003", level: 1, difficulty: "easy", type: "truefalse",
    prompt: "Catabolism breaks molecules down and releases energy.",
    answer: true,
    explanation: "Catabolism is the breaking-down half of metabolism. The energy it releases can be used to make ATP.",
    source: { file: "slides", ref: "4" }
  },

  {
    id: "L1-004", level: 1, difficulty: "easy", type: "wordbank",
    prompt: "ATP is built from the base ___, the sugar ___ and ___ phosphate groups.",
    options: ["glucose", "ribose", "guanine", "two", "three", "adenine"],
    answer: [5, 1, 4],
    explanation: "ATP = adenine + ribose (a 5-carbon sugar) + three phosphate groups.",
    source: { file: "slides", ref: "5" }
  },

  {
    id: "L1-005", level: 1, difficulty: "easy", type: "mcq",
    prompt: "What is the main job of ATP in the cell?",
    options: ["Long-term fat store", "Genetic material", "Digestive enzyme", "Energy currency"],
    answer: 3,
    explanation: "ATP is the cell's energy currency: it carries energy from the reactions that release it to the work that needs it.",
    source: { file: "slides", ref: "5" }
  },

  {
    id: "L1-006", level: 1, difficulty: "easy", type: "mcq",
    prompt: "ATP is hydrolyzed and releases energy. What is left?",
    options: ["NAD⁺ and an electron", "ADP and phosphate", "Glucose and oxygen", "Acetyl-CoA and water"],
    answer: 1,
    explanation: "ATP → ADP + Pi (inorganic phosphate) + energy.",
    source: { file: "slides", ref: "5" }
  },

  {
    id: "L1-007", level: 1, difficulty: "easy", type: "truefalse",
    prompt: "The bonds joining the last two phosphate groups of ATP are low-energy bonds.",
    answer: false,
    explanation: "They are high-energy bonds. The two terminal phosphoanhydride bonds release a lot of energy when they are broken by hydrolysis.",
    source: { file: "slides", ref: "5" }
  },

  {
    id: "L1-008", level: 1, difficulty: "easy", type: "mcq",
    prompt: "About how much energy is released when ATP becomes ADP?",
    options: ["0.73 kcal/mol", "30.5 kcal/mol", "7.3 kcal/mol", "73 kcal/mol"],
    answer: 2,
    explanation: "ATP hydrolysis releases about 7.3 kcal/mol, which is the same as 30.5 kJ/mol. Watch the units!",
    source: { file: "slides", ref: "5" }
  },

  {
    id: "L1-009", level: 1, difficulty: "easy", type: "mcq",
    prompt: "What do NAD and FAD carry?",
    options: ["Electrons", "Oxygen", "Glucose", "Amino acids"],
    answer: 0,
    explanation: "NAD and FAD pick up electrons in catabolic pathways and take them to the electron transport chain.",
    source: { file: "slides", ref: "5" }
  },

  {
    id: "L1-010", level: 1, difficulty: "easy", type: "mcq",
    prompt: "Which way of making ATP happens in plants but not in humans?",
    options: ["Oxidative phosphorylation", "Substrate-level phosphorylation", "Anaerobic glycolysis", "Photophosphorylation"],
    answer: 3,
    explanation: "Photophosphorylation uses light energy, so it happens in plants. Humans use the other two types of phosphorylation.",
    source: { file: "mcq", ref: "5" }
  },

  {
    id: "L1-011", level: 1, difficulty: "easy", type: "truefalse",
    prompt: "ATP is made once and then stored for life.",
    answer: false,
    explanation: "ATP is used and regenerated all the time. It is an energy currency, not a permanent store.",
    source: { file: "mcq", ref: "4" }
  },

  {
    id: "L1-012", level: 1, difficulty: "easy", type: "mcq",
    prompt: "Where in the cell does oxidative phosphorylation take place?",
    options: ["Cytoplasm", "Mitochondria", "Nucleus", "Golgi apparatus"],
    answer: 1,
    explanation: "Oxidative phosphorylation makes ATP in the mitochondria, using electrons carried by NADH and FADH₂.",
    source: { file: "slides", ref: "6" }
  },

  {
    id: "L1-013", level: 1, difficulty: "easy", type: "wordbank",
    prompt: "Fatty acids are broken down by ___ to give ___.",
    options: ["β-oxidation", "glycogenesis", "lactate", "deamination", "acetyl-CoA"],
    answer: [0, 4],
    explanation: "Fats are degraded by β-oxidation, which produces acetyl-CoA.",
    source: { file: "slides", ref: "7" }
  },

  {
    id: "L1-014", level: 1, difficulty: "easy", type: "mcq",
    prompt: "What must happen to amino acids before they can enter the Krebs cycle?",
    options: ["Phosphorylation", "Glycation", "Deamination", "Hydration"],
    answer: 2,
    explanation: "Deamination removes the amino group. The remaining carbon skeleton can become a Krebs cycle intermediate.",
    source: { file: "slides", ref: "7" }
  },

  {
    id: "L1-015", level: 1, difficulty: "easy", type: "mcq",
    prompt: "Which hormones coordinate energy metabolism across the whole body?",
    options: ["Insulin, glucagon, adrenaline", "Estrogen, oxytocin, prolactin", "Melatonin, gastrin, secretin", "Calcitonin, renin, relaxin"],
    answer: 0,
    explanation: "Insulin, glucagon and adrenaline adjust how all tissues store and use fuel.",
    source: { file: "mcq", ref: "8" }
  },

  {
    id: "L1-016", level: 1, difficulty: "easy", type: "truefalse",
    prompt: "Enzymes can control the speed of a pathway through feedback inhibition.",
    answer: true,
    explanation: "Enzymes control reaction rates through feedback inhibition and allosteric regulation.",
    source: { file: "mcq", ref: "7" }
  },

  {
    id: "L1-017", level: 1, difficulty: "easy", type: "mcq",
    prompt: "The energy charge of a cell compares ATP with which molecules?",
    options: ["NAD and FAD", "DNA and RNA", "Insulin and glucagon", "ADP and AMP"],
    answer: 3,
    explanation: "Energy charge is the balance of ATP to ADP and AMP. It tells the cell whether to break down fuel or build molecules.",
    source: { file: "slides", ref: "8" }
  },

  {
    id: "L1-018", level: 1, difficulty: "easy", type: "truefalse",
    prompt: "Metabolism provides building blocks for the body, as well as energy.",
    answer: true,
    explanation: "Metabolism supplies energy for functions such as movement and repair, and building blocks for growth and maintenance.",
    source: { file: "slides", ref: "4" }
  },

  {
    id: "L1-019", level: 1, difficulty: "medium", type: "sort",
    prompt: "Sort each feature: anabolism or catabolism?",
    options: {
      groups: ["Anabolism", "Catabolism"],
      items: ["Example: protein synthesis", "Example: glucose oxidation", "Uses energy", "Makes smaller molecules", "Releases energy", "Builds larger molecules"]
    },
    answer: [0, 1, 0, 1, 1, 0],
    explanation: "Anabolism uses energy to build. Catabolism breaks down and releases energy.",
    source: { file: "bank", ref: "1" }
  },

  {
    id: "L1-020", level: 1, difficulty: "medium", type: "match",
    prompt: "Match each nutrient to its route into central metabolism.",
    options: {
      left: ["Carbohydrates", "Fats", "Amino acids"],
      right: ["Glucose → pyruvate → acetyl-CoA", "β-Oxidation → acetyl-CoA", "Deamination → Krebs intermediates"]
    },
    answer: [0, 1, 2],
    explanation: "All three nutrient classes meet in shared pathways: carbohydrates and fats at acetyl-CoA, and amino acids as Krebs cycle intermediates.",
    source: { file: "mcq", ref: "10" }
  },

  {
    id: "L1-021", level: 1, difficulty: "medium", type: "match",
    prompt: "Match each regulator of metabolism to how it works.",
    options: {
      left: ["Enzymes", "Hormones", "Energy charge"],
      right: ["Feedback and allosteric control", "Whole-body coordination", "Balance of ATP to ADP and AMP"]
    },
    answer: [0, 1, 2],
    explanation: "Enzymes control reaction rates, hormones coordinate the whole body, and energy charge tells each cell how much ATP it has.",
    source: { file: "bank", ref: "3" }
  },

  {
    id: "L1-022", level: 1, difficulty: "medium", type: "match",
    prompt: "Match each way of making ATP to where it happens.",
    options: {
      left: ["Substrate-level phosphorylation", "Oxidative phosphorylation", "Photophosphorylation"],
      right: ["Glycolysis and the Krebs cycle", "Electron transport chain", "Plants, using light"]
    },
    answer: [0, 1, 2],
    explanation: "Substrate-level phosphorylation makes ATP directly in glycolysis and the Krebs cycle. Oxidative phosphorylation depends on the electron transport chain.",
    source: { file: "slides", ref: "6" }
  },

  {
    id: "L1-023", level: 1, difficulty: "medium", type: "order",
    prompt: "Follow the energy from fuel to work. Put the steps in order.",
    options: ["Glucose is oxidized", "Energy is used to make ATP", "ATP is hydrolyzed to ADP", "Energy powers protein synthesis"],
    answer: [0, 1, 2, 3],
    explanation: "Catabolism releases energy, ATP captures it, and hydrolysis of ATP then powers energy-using processes.",
    source: { file: "slides", ref: "6" }
  },

  {
    id: "L1-024", level: 1, difficulty: "medium", type: "mcq",
    prompt: "How are catabolism and anabolism linked?",
    options: ["Anabolism supplies energy for catabolism", "Catabolism supplies energy for anabolism", "Both release energy to make new ATP", "Neither process ever involves any ATP"],
    answer: 1,
    explanation: "Catabolism releases energy that is captured in ATP. Anabolism then uses that ATP to build molecules.",
    source: { file: "slides", ref: "6" }
  },

  {
    id: "L1-025", level: 1, difficulty: "medium", type: "mcq",
    prompt: "Glucose and fatty acids both break down to which shared molecule?",
    options: ["Glycerol", "Urea", "Acetyl-CoA", "Alanine"],
    answer: 2,
    explanation: "Glucose reaches acetyl-CoA through pyruvate, and fatty acids reach it through β-oxidation.",
    source: { file: "mcq", ref: "6" }
  },

  {
    id: "L1-026", level: 1, difficulty: "medium", type: "wordbank",
    prompt: "NADH and FADH₂ carry ___ to the electron transport chain in the ___, where energy is used to make ___.",
    options: ["mitochondria", "oxygen", "nucleus", "glucose", "ATP", "electrons"],
    answer: [5, 0, 4],
    explanation: "NAD and FAD act as electron carriers. Their electrons power ATP synthesis in the mitochondria.",
    source: { file: "bank", ref: "1" }
  },

  {
    id: "L1-027", level: 1, difficulty: "medium", type: "truefalse",
    prompt: "ATP is used only in catabolic reactions.",
    answer: false,
    explanation: "ATP also drives anabolic reactions. For example, protein synthesis uses ATP that was made by catabolism.",
    source: { file: "mcq", ref: "4" }
  },

  {
    id: "L1-028", level: 1, difficulty: "medium", type: "mcq",
    prompt: "The end product of a pathway builds up and slows an early enzyme. What is this called?",
    options: ["Feedback inhibition", "Oxidative phosphorylation", "Substrate-level phosphorylation", "Proton pumping"],
    answer: 0,
    explanation: "In feedback inhibition, the product of a pathway slows its own production.",
    source: { file: "mcq", ref: "7" }
  },

  {
    id: "L1-029", level: 1, difficulty: "hard", type: "mcq",
    prompt: "In a muscle cell, ATP falls while ADP and AMP rise. How should the cell respond?",
    options: ["Speed up anabolism", "Store more glycogen", "Stop glucose oxidation", "Speed up catabolism"],
    answer: 3,
    explanation: "A low energy charge signals that the cell needs ATP, so fuel breakdown (catabolism) is favored.",
    source: { file: "mcq", ref: "9" }
  },

  {
    id: "L1-030", level: 1, difficulty: "hard", type: "mcq",
    prompt: "A toxin stops NAD and FAD from picking up electrons. What fails first?",
    options: ["Starch digestion in the small intestine", "Electron supply to the transport chain", "Hormone release from the pancreas gland", "Triglyceride storage in adipose tissue"],
    answer: 1,
    explanation: "NAD and FAD carry electrons to the electron transport chain. Without them, oxidative phosphorylation has nothing to run on.",
    source: { file: "slides", ref: "5" }
  },

  {
    id: "L1-031", level: 1, difficulty: "hard", type: "mcq",
    prompt: "A cell has plenty of ATP and plenty of amino acids. Which process is favored?",
    options: ["Glycogen breakdown", "Fatty acid oxidation", "Protein synthesis", "Protein breakdown"],
    answer: 2,
    explanation: "A high energy charge favors anabolism, so the cell can spend ATP on building protein.",
    source: { file: "slides", ref: "8" }
  },

  {
    id: "L1-032", level: 1, difficulty: "hard", type: "sort",
    prompt: "Is the cell's energy charge high or low?",
    options: {
      groups: ["High energy charge", "Low energy charge"],
      items: ["Good time to build protein", "Anabolism is favored", "Fuel breakdown speeds up", "AMP is building up", "ATP is plentiful", "Catabolism is favored"]
    },
    answer: [0, 0, 1, 1, 0, 1],
    explanation: "Plenty of ATP means a high energy charge, which favors building. Rising ADP and AMP mean a low energy charge, which favors breakdown.",
    source: { file: "mcq", ref: "9" }
  },

  // ===== Level 2: Fuel Station =====

  {
    id: "L2-001", level: 2, difficulty: "easy", type: "mcq",
    prompt: "What is the body's main fuel in the fed state?",
    options: ["Glucose", "Ketone bodies", "Muscle protein", "Glycerol"],
    answer: 0,
    explanation: "After a meal, glucose is the main fuel, and the extra is stored. Muscle can also use some fatty acids.",
    source: { file: "slides", ref: "13" }
  },

  {
    id: "L2-002", level: 2, difficulty: "easy", type: "mcq",
    prompt: "Which range is normal for blood glucose?",
    options: ["20–50 mg/dL", "150–190 mg/dL", "200–250 mg/dL", "70–110 mg/dL"],
    answer: 3,
    explanation: "The course gives the normal range as about 70–110 mg/dL. Insulin and glucagon keep it there.",
    source: { file: "slides", ref: "15" }
  },

  {
    id: "L2-003", level: 2, difficulty: "easy", type: "mcq",
    prompt: "Which cells release insulin?",
    options: ["Pancreatic α-cells", "Pancreatic β-cells", "Liver cells", "Adipose cells"],
    answer: 1,
    explanation: "Insulin comes from the β-cells of the pancreas when blood glucose is high.",
    source: { file: "bank", ref: "2" }
  },

  {
    id: "L2-004", level: 2, difficulty: "easy", type: "truefalse",
    prompt: "Glucagon is released by the β-cells of the pancreas.",
    answer: false,
    explanation: "Glucagon comes from the α-cells of the pancreas. The β-cells release insulin.",
    source: { file: "slides", ref: "16" }
  },

  {
    id: "L2-005", level: 2, difficulty: "easy", type: "mcq",
    prompt: "Which hormone is released after a meal rich in carbohydrates?",
    options: ["Glucagon", "Adrenaline", "Insulin", "Cortisol"],
    answer: 2,
    explanation: "A carbohydrate-rich meal raises blood glucose, which triggers insulin release.",
    source: { file: "bank", ref: "2" }
  },

  {
    id: "L2-006", level: 2, difficulty: "easy", type: "wordbank",
    prompt: "Triglycerides are stored in ___ tissue. Glycogen is stored mainly in ___ and ___.",
    options: ["skin", "nerve", "adipose", "muscle", "liver"],
    answer: [2, 4, 3],
    anyOrder: [[1,2]],
    explanation: "Fat is stored as triglycerides in adipose tissue. Glycogen is stored mainly in the liver and muscle.",
    source: { file: "bank", ref: "2" }
  },

  {
    id: "L2-007", level: 2, difficulty: "easy", type: "mcq",
    prompt: "Proteins are made of which building blocks?",
    options: ["Amino acids", "Fatty acids", "Glucose units", "Glycerol units"],
    answer: 0,
    explanation: "Proteins are chains of amino acids.",
    source: { file: "bank", ref: "4" }
  },

  {
    id: "L2-008", level: 2, difficulty: "easy", type: "truefalse",
    prompt: "The body keeps a special store of protein for energy, just as it stores glycogen.",
    answer: false,
    explanation: "Protein has no energy store. Body proteins are functional molecules, such as enzymes and muscle, so using them for energy costs working tissue.",
    source: { file: "slides", ref: "10" }
  },

  {
    id: "L2-009", level: 2, difficulty: "easy", type: "mcq",
    prompt: "Protein can be used for energy only after which element is removed?",
    options: ["Oxygen", "Carbon", "Hydrogen", "Nitrogen"],
    answer: 3,
    explanation: "Nitrogen must be removed from amino acids before their carbon skeletons can be used for energy.",
    source: { file: "slides", ref: "10" }
  },

  {
    id: "L2-010", level: 2, difficulty: "easy", type: "mcq",
    prompt: "Insulin helps glucose enter muscle and fat through which transporter?",
    options: ["GLUT-1", "GLUT-4", "GLUT-2", "GLUT-3"],
    answer: 1,
    explanation: "GLUT-4 is the insulin-controlled glucose transporter in muscle and fat.",
    source: { file: "slides", ref: "15" }
  },

  {
    id: "L2-011", level: 2, difficulty: "easy", type: "truefalse",
    prompt: "Red blood cells depend on glucose because they have no mitochondria.",
    answer: true,
    explanation: "Without mitochondria, red blood cells cannot burn fat or ketones. Glycolysis is their only source of ATP.",
    source: { file: "mcq", ref: "11" }
  },

  {
    id: "L2-012", level: 2, difficulty: "easy", type: "wordbank",
    prompt: "Insulin is the hormone of the ___ state. Glucagon is the hormone of the ___ state.",
    options: ["fever", "sleeping", "fed", "fasting"],
    answer: [2, 3],
    explanation: "Insulin acts after meals to store fuel. Glucagon acts during fasting to release it.",
    source: { file: "slides", ref: "16" }
  },

  {
    id: "L2-013", level: 2, difficulty: "easy", type: "mcq",
    prompt: "What do muscles mainly burn at rest?",
    options: ["Protein", "Ketone bodies", "Fat", "Lactate"],
    answer: 2,
    explanation: "At rest, muscles mainly burn fat.",
    source: { file: "mcq", ref: "12" }
  },

  {
    id: "L2-014", level: 2, difficulty: "easy", type: "truefalse",
    prompt: "Insulin lowers blood glucose.",
    answer: true,
    explanation: "Insulin moves glucose into cells and promotes its storage, so blood glucose falls.",
    source: { file: "slides", ref: "11" }
  },

  {
    id: "L2-015", level: 2, difficulty: "easy", type: "mcq",
    prompt: "Insulin builds body protein. Which hormone does the opposite?",
    options: ["Cortisol", "Gastrin", "Melatonin", "Oxytocin"],
    answer: 0,
    explanation: "Insulin increases body protein, while cortisol decreases it.",
    source: { file: "slides", ref: "11" }
  },

  {
    id: "L2-016", level: 2, difficulty: "easy", type: "mcq",
    prompt: "What triggers glucagon release?",
    options: ["High blood glucose", "High body fat", "Low blood oxygen", "Low blood glucose"],
    answer: 3,
    explanation: "Low blood glucose, as in fasting, triggers the α-cells to release glucagon.",
    source: { file: "slides", ref: "16" }
  },

  {
    id: "L2-017", level: 2, difficulty: "easy", type: "mcq",
    prompt: "Glycogen stores are full. What is extra glucose turned into?",
    options: ["Protein", "Fat", "Urea", "DNA"],
    answer: 1,
    explanation: "Excess glucose that is not needed for glycogen can be converted into fat (lipid).",
    source: { file: "slides", ref: "10" }
  },

  {
    id: "L2-018", level: 2, difficulty: "easy", type: "truefalse",
    prompt: "Adrenaline mobilizes glucose quickly during stress or exercise.",
    answer: true,
    explanation: "Adrenaline (epinephrine) makes glucose available fast when the body suddenly needs energy.",
    source: { file: "bank", ref: "3" }
  },

  {
    id: "L2-019", level: 2, difficulty: "medium", type: "sort",
    prompt: "Whose job is it: insulin or glucagon?",
    options: {
      groups: ["Insulin", "Glucagon"],
      items: ["Promotes fat breakdown", "Promotes fat storage", "Breaks down liver glycogen", "Released when glucose is high", "Builds glycogen", "Released when glucose is low"]
    },
    answer: [1, 0, 1, 0, 0, 1],
    explanation: "Insulin stores fuel in the fed state. Glucagon releases fuel in the fasting state.",
    source: { file: "slides", ref: "16" }
  },

  {
    id: "L2-020", level: 2, difficulty: "medium", type: "match",
    prompt: "Match each fuel to how the body stores it.",
    options: {
      left: ["Glucose", "Lipid", "Protein"],
      right: ["Glycogen", "Triglycerides", "No energy store"]
    },
    answer: [0, 1, 2],
    explanation: "Glucose is stored as glycogen and lipid as triglycerides. Protein is functional and has no energy store.",
    source: { file: "slides", ref: "10" }
  },

  {
    id: "L2-021", level: 2, difficulty: "medium", type: "match",
    prompt: "Match each state to what mainly happens.",
    options: {
      left: ["Fed", "Fasting", "Starvation"],
      right: ["Dietary glucose is used and stored", "Glycogen and fat are broken down", "The brain relies on ketones"]
    },
    answer: [0, 1, 2],
    explanation: "As time without food increases, the body moves from dietary glucose, to stored glycogen and fat, to ketones for the brain.",
    source: { file: "slides", ref: "14" }
  },

  {
    id: "L2-022", level: 2, difficulty: "medium", type: "mcq",
    prompt: "Which fuels does the brain use during starvation?",
    options: ["Fatty acids and some protein", "Glycogen and a little lactate", "Ketones and a little glucose", "Amino acids and fatty acids"],
    answer: 2,
    explanation: "In starvation the brain runs mainly on ketone bodies, plus a little glucose from gluconeogenesis.",
    source: { file: "bank", ref: "3" }
  },

  {
    id: "L2-023", level: 2, difficulty: "medium", type: "order",
    prompt: "From a meal to starvation: order the sources of glucose for red blood cells.",
    options: ["Glucose from the diet", "Glucose from liver glycogen", "Glucose from gluconeogenesis only"],
    answer: [0, 1, 2],
    explanation: "Red blood cells always need glucose. It comes first from food, then from glycogen, and finally only from gluconeogenesis.",
    source: { file: "slides", ref: "14" }
  },

  {
    id: "L2-024", level: 2, difficulty: "medium", type: "mcq",
    prompt: "What is the \"protein-sparing effect\" of lipid?",
    options: ["Burning fat saves muscle protein", "Burning protein saves body fat", "Protein is stored as triglyceride", "Eating fat builds new protein"],
    answer: 0,
    explanation: "When fat is available as fuel, the body spares protein and muscle mass is preserved.",
    source: { file: "bank", ref: "4" }
  },

  {
    id: "L2-025", level: 2, difficulty: "medium", type: "mcq",
    prompt: "Which one is NOT an effect of insulin?",
    options: ["Moving glucose into muscle", "Increasing glycogen synthesis", "Increasing protein synthesis", "Making new glucose in the liver"],
    answer: 3,
    explanation: "Making new glucose (gluconeogenesis) is promoted by glucagon. Insulin promotes uptake and storage.",
    source: { file: "slides", ref: "15" }
  },

  {
    id: "L2-026", level: 2, difficulty: "medium", type: "truefalse",
    prompt: "In starvation, the liver itself runs mainly on lipid.",
    answer: true,
    explanation: "The liver burns lipid in fasting and starvation, and saves glucose for cells that need it, such as red blood cells.",
    source: { file: "slides", ref: "14" }
  },

  {
    id: "L2-027", level: 2, difficulty: "medium", type: "wordbank",
    prompt: "During fasting, the body uses its stores of ___ and ___. In prolonged fasting, blood levels of ___ also rise.",
    options: ["ketone bodies", "fat", "glycogen", "starch", "cellulose"],
    answer: [2, 1, 0],
    anyOrder: [[0,1]],
    explanation: "Fasting uses glycogen and lipid. When fasting is prolonged, ketone bodies become an extra fuel.",
    source: { file: "bank", ref: "3" }
  },

  {
    id: "L2-028", level: 2, difficulty: "medium", type: "mcq",
    prompt: "When does the body rely more on protein for energy?",
    options: ["Just after a meal", "During starvation", "On a short walk", "During a normal night"],
    answer: 1,
    explanation: "Protein is used in starvation, prolonged endurance exercise and critical illness. Normally it is spared.",
    source: { file: "slides", ref: "9" }
  },

  {
    id: "L2-029", level: 2, difficulty: "hard", type: "mcq",
    prompt: "A student skips breakfast and lunch. What is keeping their blood glucose up?",
    options: ["Insulin is building up muscle glycogen", "β-Cells are releasing extra glucagon", "Glucagon is breaking down liver glycogen", "Red blood cells are switching to ketones"],
    answer: 2,
    explanation: "Fasting lowers blood glucose, so α-cells release glucagon. It tells the liver to break down glycogen and release glucose.",
    source: { file: "mcq", ref: "17" }
  },

  {
    id: "L2-030", level: 2, difficulty: "hard", type: "mcq",
    prompt: "A patient's pancreatic β-cells are destroyed. What happens after a carbohydrate-rich meal?",
    options: ["Blood glucose stays too high", "Blood glucose drops too low", "Glycogen synthesis speeds up", "Fat storage speeds up"],
    answer: 0,
    explanation: "Without β-cells there is no insulin, so glucose uptake and storage fall and blood glucose stays high.",
    source: { file: "slides", ref: "15" }
  },

  {
    id: "L2-031", level: 2, difficulty: "hard", type: "mcq",
    prompt: "After days of fasting, the brain burns ketones but red blood cells cannot. Why?",
    options: ["They have no cytoplasm", "They have their own glycogen", "They have no glucose supply", "They have no mitochondria"],
    answer: 3,
    explanation: "Ketones are used in mitochondria, and red blood cells have none. They still need glucose, which comes from gluconeogenesis.",
    source: { file: "slides", ref: "14" }
  },

  {
    id: "L2-032", level: 2, difficulty: "hard", type: "sort",
    prompt: "Fed state or starvation?",
    options: {
      groups: ["Fed state", "Starvation"],
      items: ["Muscle protein is broken down", "The brain burns ketones", "Glycogen is being built", "New glucose is made for red blood cells", "Insulin is in control", "Extra glucose becomes fat"]
    },
    answer: [1, 1, 0, 1, 0, 0],
    explanation: "The fed state is about storage under insulin. Starvation relies on lipid, ketones and gluconeogenesis, with some protein breakdown.",
    source: { file: "slides", ref: "14" }
  },

  {
    id: "L2-033", level: 2, difficulty: "hard", type: "mcq",
    prompt: "A patient with severe burns eats normally but loses muscle. What best explains this?",
    options: ["Insulin turns muscle protein into glycogen", "Critical illness breaks down body protein", "Muscle is a protein store meant for energy", "Fat can no longer be stored in the body"],
    answer: 1,
    explanation: "Critical illness and trauma make the body break down protein. Muscle protein is used because there is no protein store.",
    source: { file: "slides", ref: "9" }
  },

  // ===== Level 3: Glycolysis Rapids =====

  {
    id: "L3-001", level: 3, difficulty: "easy", type: "mcq",
    prompt: "Where in the cell does glycolysis take place?",
    options: ["Mitochondrial matrix", "Nucleus", "Cytoplasm", "Inner membrane"],
    answer: 2,
    explanation: "Glycolysis happens in the cytoplasm of all cells, so it does not need mitochondria.",
    source: { file: "mcq", ref: "19" }
  },

  {
    id: "L3-002", level: 3, difficulty: "easy", type: "mcq",
    prompt: "How many pyruvate molecules does one glucose give?",
    options: ["Two", "One", "Three", "Six"],
    answer: 0,
    explanation: "One 6-carbon glucose is split into two 3-carbon pyruvate molecules.",
    source: { file: "slides", ref: "17" }
  },

  {
    id: "L3-003", level: 3, difficulty: "easy", type: "truefalse",
    prompt: "Glycolysis can only run when oxygen is present.",
    answer: false,
    explanation: "Glycolysis runs with or without oxygen. Without oxygen, pyruvate becomes lactate so that glycolysis can continue.",
    source: { file: "slides", ref: "18" }
  },

  {
    id: "L3-004", level: 3, difficulty: "easy", type: "mcq",
    prompt: "What is the net ATP gain from one glucose in anaerobic glycolysis?",
    options: ["4 ATP", "8 ATP", "12 ATP", "2 ATP"],
    answer: 3,
    explanation: "Four ATP are made but two are spent, so the net gain is 2 ATP. NADH is used up making lactate, so it adds nothing.",
    source: { file: "slides", ref: "18" }
  },

  {
    id: "L3-005", level: 3, difficulty: "easy", type: "truefalse",
    prompt: "The Krebs cycle takes place in the cytoplasm.",
    answer: false,
    explanation: "The Krebs cycle takes place in the mitochondrial matrix. Glycolysis is the pathway in the cytoplasm.",
    source: { file: "mcq", ref: "24" }
  },

  {
    id: "L3-006", level: 3, difficulty: "easy", type: "mcq",
    prompt: "Which molecule joins oxaloacetate to start the Krebs cycle?",
    options: ["Lactate", "Acetyl-CoA", "Glucose", "Glycerol"],
    answer: 1,
    explanation: "Citrate synthase joins acetyl-CoA to oxaloacetate to form citrate.",
    source: { file: "slides", ref: "20" }
  },

  {
    id: "L3-007", level: 3, difficulty: "easy", type: "mcq",
    prompt: "Cancer cells rely heavily on glycolysis even when oxygen is present. What is this called?",
    options: ["Protein-sparing effect", "Glycation", "Warburg effect", "Oxidative deamination"],
    answer: 2,
    explanation: "The Warburg effect is the heavy use of glycolysis by cancer cells even though oxygen is available.",
    source: { file: "mcq", ref: "58" }
  },

  {
    id: "L3-008", level: 3, difficulty: "easy", type: "wordbank",
    prompt: "Glucose has ___ carbons. Each pyruvate has ___ carbons.",
    options: ["two", "six", "five", "three"],
    answer: [1, 3],
    explanation: "Glycolysis splits one 6-carbon glucose into two 3-carbon pyruvates.",
    source: { file: "slides", ref: "17" }
  },

  {
    id: "L3-009", level: 3, difficulty: "easy", type: "mcq",
    prompt: "Which enzyme turns pyruvate into lactate?",
    options: ["Lactate dehydrogenase", "Pyruvate decarboxylase", "Alcohol dehydrogenase", "Citrate synthase"],
    answer: 0,
    explanation: "Lactate dehydrogenase (LDH) moves electrons from NADH to pyruvate, forming lactate and NAD⁺.",
    source: { file: "slides", ref: "22" }
  },

  {
    id: "L3-010", level: 3, difficulty: "easy", type: "truefalse",
    prompt: "The Krebs cycle releases carbon dioxide.",
    answer: true,
    explanation: "Each turn of the cycle releases two CO₂ molecules.",
    source: { file: "slides", ref: "19" }
  },

  {
    id: "L3-011", level: 3, difficulty: "easy", type: "mcq",
    prompt: "What are the two main purposes of glycolysis?",
    options: ["Fat storage and bile salts", "Ketones and urea production", "Oxygen transport and heat", "Fast ATP and intermediates"],
    answer: 3,
    explanation: "Glycolysis makes ATP quickly and provides intermediates for other pathways.",
    source: { file: "mcq", ref: "20" }
  },

  {
    id: "L3-012", level: 3, difficulty: "easy", type: "truefalse",
    prompt: "ATP is consumed in the first phase of glycolysis.",
    answer: true,
    explanation: "In the investment phase, 2 ATP are used to activate glucose.",
    source: { file: "bank", ref: "4" }
  },

  {
    id: "L3-013", level: 3, difficulty: "easy", type: "mcq",
    prompt: "Which cells turn pyruvate into ethanol when there is no oxygen?",
    options: ["Muscle cells", "Yeast cells", "Red blood cells", "Liver cells"],
    answer: 1,
    explanation: "Yeasts and some bacteria do alcoholic fermentation: pyruvate → acetaldehyde → ethanol. Human cells make lactate instead.",
    source: { file: "slides", ref: "22" }
  },

  {
    id: "L3-014", level: 3, difficulty: "easy", type: "truefalse",
    prompt: "The Krebs cycle also supplies intermediates for making amino acids and heme.",
    answer: true,
    explanation: "Besides energy, the Krebs cycle gives intermediates for making amino acids, heme and fatty acids.",
    source: { file: "slides", ref: "19" }
  },

  {
    id: "L3-015", level: 3, difficulty: "easy", type: "mcq",
    prompt: "What is the end product of glucose breakdown in red blood cells?",
    options: ["Acetyl-CoA", "Ethanol", "Lactate", "Citrate"],
    answer: 2,
    explanation: "Red blood cells have no mitochondria, so pyruvate is turned into lactate, with a gain of 2 ATP.",
    source: { file: "bank", ref: "1" }
  },

  {
    id: "L3-016", level: 3, difficulty: "medium", type: "order",
    prompt: "Oxygen is available. Put these stages in order, starting from glucose.",
    options: ["Investment phase", "Cleavage phase", "Payoff phase", "Pyruvate becomes acetyl-CoA"],
    answer: [0, 1, 2, 3],
    explanation: "Glycolysis goes investment, cleavage, payoff. With oxygen, the pyruvate then enters mitochondria and becomes acetyl-CoA.",
    source: { file: "mcq", ref: "21" }
  },

  {
    id: "L3-017", level: 3, difficulty: "medium", type: "order",
    prompt: "Put the Krebs cycle in order, starting from citrate.",
    options: ["Citrate", "Isocitrate", "α-Ketoglutarate", "Succinyl-CoA", "Succinate", "Fumarate", "Malate", "Oxaloacetate"],
    answer: [0, 1, 2, 3, 4, 5, 6, 7],
    explanation: "Remember it with \"Citrate Is Krebs' Starting Substrate For Making Oxaloacetate\".",
    source: { file: "mcq", ref: "26" }
  },

  {
    id: "L3-018", level: 3, difficulty: "medium", type: "match",
    prompt: "Match each phase of glycolysis to what happens in it.",
    options: {
      left: ["Investment", "Cleavage", "Payoff"],
      right: ["2 ATP are used", "6-carbon sugar splits in two", "4 ATP and 2 NADH are made"]
    },
    answer: [0, 1, 2],
    explanation: "Two ATP are invested, the sugar is split, and then four ATP and two NADH are made. The net gain is 2 ATP.",
    source: { file: "slides", ref: "18" }
  },

  {
    id: "L3-019", level: 3, difficulty: "medium", type: "mcq",
    prompt: "What does one turn of the Krebs cycle produce, besides CO₂?",
    options: ["3 NADH, 1 FADH₂, 1 GTP", "1 NADH, 3 FADH₂, 1 GTP", "2 NADH, 2 FADH₂, 2 GTP", "4 NADH, 2 FADH₂, 1 GTP"],
    answer: 0,
    explanation: "Each acetyl-CoA gives 3 NADH, 1 FADH₂, 1 GTP (equal to 1 ATP) and 2 CO₂.",
    source: { file: "mcq", ref: "27" }
  },

  {
    id: "L3-020", level: 3, difficulty: "medium", type: "match",
    prompt: "Match each situation to what pyruvate becomes.",
    options: {
      left: ["Oxygen and mitochondria present", "Muscle short of oxygen", "Yeast without oxygen"],
      right: ["Acetyl-CoA", "Lactate", "Ethanol"]
    },
    answer: [0, 1, 2],
    explanation: "With oxygen, pyruvate becomes acetyl-CoA. Without it, human cells make lactate and yeast makes ethanol.",
    source: { file: "slides", ref: "22" }
  },

  {
    id: "L3-021", level: 3, difficulty: "medium", type: "mcq",
    prompt: "How does making lactate keep glycolysis going?",
    options: ["It makes extra ATP", "It brings in oxygen", "It splits glucose", "It regenerates NAD⁺"],
    answer: 3,
    explanation: "Pyruvate accepts electrons from NADH. This forms lactate and gives back the NAD⁺ that glycolysis needs.",
    source: { file: "mcq", ref: "29" }
  },

  {
    id: "L3-022", level: 3, difficulty: "medium", type: "sort",
    prompt: "Aerobic or anaerobic glycolysis?",
    options: {
      groups: ["Aerobic", "Anaerobic"],
      items: ["NADH goes to the ETC", "Used by red blood cells", "8 ATP per glucose", "Ends in lactate", "Pyruvate becomes acetyl-CoA", "2 ATP per glucose"]
    },
    answer: [0, 1, 0, 1, 0, 1],
    explanation: "With oxygen, 2 NADH add 6 ATP to the net 2, using the course's 3 ATP per NADH. Many textbooks now use 2.5 ATP per NADH and 1.5 per FADH₂.",
    source: { file: "slides", ref: "18" }
  },

  {
    id: "L3-023", level: 3, difficulty: "medium", type: "mcq",
    prompt: "Using the course's values, how much ATP comes from one acetyl-CoA in the Krebs cycle?",
    options: ["8 ATP", "12 ATP", "24 ATP", "2 ATP"],
    answer: 1,
    explanation: "3 NADH (9) + 1 FADH₂ (2) + 1 GTP (1) = 12 ATP. Many textbooks now use 2.5 ATP per NADH and 1.5 per FADH₂.",
    source: { file: "slides", ref: "21" }
  },

  {
    id: "L3-024", level: 3, difficulty: "medium", type: "wordbank",
    prompt: "In the payoff phase, each 3-carbon molecule becomes 1 pyruvate and gives ___ ATP and ___ NADH.",
    options: ["1", "4", "3", "2"],
    answer: [3, 0],
    explanation: "Each 3-carbon molecule gives 1 pyruvate, 2 ATP and 1 NADH. Double this for one glucose: 2 pyruvate, 4 ATP and 2 NADH.",
    source: { file: "slides", ref: "18" }
  },

  {
    id: "L3-025", level: 3, difficulty: "medium", type: "match",
    prompt: "Match each Krebs cycle enzyme to its product.",
    options: {
      left: ["Citrate synthase", "Succinate dehydrogenase", "Fumarase", "Malate dehydrogenase"],
      right: ["Citrate", "Fumarate", "Malate", "Oxaloacetate"]
    },
    answer: [0, 1, 2, 3],
    explanation: "Dehydrogenases are usually named after the molecule they act on, so succinate dehydrogenase turns succinate into fumarate.",
    source: { file: "slides", ref: "20" }
  },

  {
    id: "L3-026", level: 3, difficulty: "medium", type: "mcq",
    prompt: "Which Krebs cycle step makes FADH₂?",
    options: ["Malate → oxaloacetate", "Fumarate → malate", "Succinate → fumarate", "Citrate → isocitrate"],
    answer: 2,
    explanation: "Succinate dehydrogenase passes electrons from succinate to FAD, making the only FADH₂ of the cycle.",
    source: { file: "slides", ref: "20" }
  },

  {
    id: "L3-027", level: 3, difficulty: "medium", type: "truefalse",
    prompt: "By the course's values, one glucose gives 24 ATP from the Krebs cycle alone.",
    answer: true,
    explanation: "One glucose gives two acetyl-CoA, and each gives about 12 ATP in the Krebs cycle: 2 × 12 = 24. Many textbooks now use 2.5 ATP per NADH and 1.5 per FADH₂.",
    source: { file: "slides", ref: "21" }
  },

  {
    id: "L3-028", level: 3, difficulty: "medium", type: "mcq",
    prompt: "What happens to NADH when oxygen is present?",
    options: ["The ETC oxidizes it to NAD⁺", "Lactate reduces it to NAD⁺", "It is built into acetyl-CoA", "It is stored in the cytoplasm"],
    answer: 0,
    explanation: "NADH gives its electrons to the electron transport chain (ETC) in mitochondria and becomes NAD⁺ again.",
    source: { file: "mcq", ref: "28" }
  },

  {
    id: "L3-029", level: 3, difficulty: "hard", type: "mcq",
    prompt: "A sprinter's leg muscle runs short of oxygen. What happens to pyruvate there?",
    options: ["It becomes ethanol and frees NAD⁺", "It becomes acetyl-CoA and makes CO₂", "It becomes glucose and uses up ATP", "It becomes lactate and frees NAD⁺"],
    answer: 3,
    explanation: "Without enough oxygen, lactate dehydrogenase turns pyruvate into lactate. This regenerates NAD⁺, so glycolysis can keep making ATP.",
    source: { file: "slides", ref: "22" }
  },

  {
    id: "L3-030", level: 3, difficulty: "hard", type: "mcq",
    prompt: "Lactate dehydrogenase is blocked in red blood cells. Why does glycolysis soon stop?",
    options: ["Pyruvate runs out", "NAD⁺ runs out", "Oxygen runs out", "NADH runs out"],
    answer: 1,
    explanation: "In red blood cells, making lactate is what recycles NADH to NAD⁺. With no NAD⁺, the payoff phase cannot run.",
    source: { file: "slides", ref: "22" }
  },

  {
    id: "L3-031", level: 3, difficulty: "hard", type: "mcq",
    prompt: "A tumor has a rich oxygen supply but still makes a lot of lactate. Why?",
    options: ["It can only burn ketone bodies", "It turns fatty acids into lactate", "It relies heavily on glycolysis", "It has no cytoplasm in its cells"],
    answer: 2,
    explanation: "This is the Warburg effect: cancer cells use glycolysis heavily even when oxygen is present.",
    source: { file: "slides", ref: "45" }
  },

  {
    id: "L3-032", level: 3, difficulty: "hard", type: "mcq",
    prompt: "By the course's values, glycolysis gives 8 ATP with oxygen but 2 without. Where do the extra 6 come from?",
    options: ["2 NADH used by the ETC", "3 FADH₂ used by the ETC", "6 GTP from the Krebs cycle", "6 ATP from the cleavage phase"],
    answer: 0,
    explanation: "With oxygen, 2 NADH go to the ETC and give 3 ATP each. Many textbooks now use 2.5 ATP per NADH and 1.5 per FADH₂.",
    source: { file: "slides", ref: "18" }
  },

  {
    id: "L3-033", level: 3, difficulty: "hard", type: "mcq",
    prompt: "Succinate dehydrogenase is blocked. What happens in the Krebs cycle?",
    options: ["Fumarate rises, succinate falls", "Malate rises, succinate falls", "Citrate falls, fumarate rises", "Succinate rises, fumarate falls"],
    answer: 3,
    explanation: "This enzyme turns succinate into fumarate. When it is blocked, the substrate builds up and the product runs low.",
    source: { file: "slides", ref: "20" }
  },

  {
    id: "L3-034", level: 3, difficulty: "hard", type: "wordbank",
    prompt: "One glucose gives two acetyl-CoA. In the Krebs cycle these make ___ NADH, ___ FADH₂ and ___ CO₂.",
    options: ["3", "8", "4", "2", "1", "6"],
    answer: [5, 3, 2],
    explanation: "One turn gives 3 NADH, 1 FADH₂ and 2 CO₂. Two acetyl-CoA mean two turns, so double everything.",
    source: { file: "slides", ref: "21" }
  },

  // ===== Level 4: The Powerhouse =====

  {
    id: "L4-001", level: 4, difficulty: "easy", type: "mcq",
    prompt: "Why are mitochondria called the powerhouses of the cell?",
    options: ["They store most of the glycogen", "They make most of the ATP", "They digest worn-out proteins", "They hold the cell nucleus"],
    answer: 1,
    explanation: "Mitochondria host the Krebs cycle and oxidative phosphorylation, which is the main source of ATP.",
    source: { file: "mcq", ref: "30" }
  },

  {
    id: "L4-002", level: 4, difficulty: "easy", type: "mcq",
    prompt: "What is the final electron acceptor of the electron transport chain?",
    options: ["Water", "NAD⁺", "Oxygen", "Carbon dioxide"],
    answer: 2,
    explanation: "Oxygen accepts the electrons at Complex IV and forms water.",
    source: { file: "slides", ref: "26" }
  },

  {
    id: "L4-003", level: 4, difficulty: "easy", type: "mcq",
    prompt: "What are cristae?",
    options: ["Folds of the inner membrane", "Pores in the outer membrane", "Enzymes floating in the matrix", "Rings of mitochondrial DNA"],
    answer: 0,
    explanation: "The inner membrane folds into cristae, which give more surface for the ETC and ATP synthase.",
    source: { file: "mcq", ref: "32" }
  },

  {
    id: "L4-004", level: 4, difficulty: "easy", type: "mcq",
    prompt: "What is another name for Complex V?",
    options: ["NADH dehydrogenase", "Cytochrome c oxidase", "Succinate dehydrogenase", "ATP synthase"],
    answer: 3,
    explanation: "Complex V is ATP synthase. It makes ATP from ADP and phosphate.",
    source: { file: "slides", ref: "26" }
  },

  {
    id: "L4-005", level: 4, difficulty: "easy", type: "truefalse",
    prompt: "The outer mitochondrial membrane lets small molecules pass through.",
    answer: true,
    explanation: "The outer membrane is permeable to small molecules. The inner membrane is the one that holds the proton gradient.",
    source: { file: "slides", ref: "23" }
  },

  {
    id: "L4-006", level: 4, difficulty: "easy", type: "mcq",
    prompt: "Which part of the mitochondrion holds the electron transport chain?",
    options: ["Outer membrane", "Inner membrane", "Matrix", "Intermembrane space"],
    answer: 1,
    explanation: "The ETC complexes and ATP synthase sit in the inner membrane.",
    source: { file: "slides", ref: "23" }
  },

  {
    id: "L4-007", level: 4, difficulty: "easy", type: "truefalse",
    prompt: "Complex II pumps protons into the intermembrane space.",
    answer: false,
    explanation: "Complex II passes on electrons from FADH₂ but does not pump protons. Complexes I, III and IV are the pumps.",
    source: { file: "slides", ref: "26" }
  },

  {
    id: "L4-008", level: 4, difficulty: "easy", type: "mcq",
    prompt: "What is formed when oxygen accepts electrons at Complex IV?",
    options: ["Carbon dioxide", "Lactate", "Water", "Glucose"],
    answer: 2,
    explanation: "Oxygen takes electrons and H⁺ to form water (H₂O).",
    source: { file: "mcq", ref: "36" }
  },

  {
    id: "L4-009", level: 4, difficulty: "easy", type: "wordbank",
    prompt: "The electron transport chain pumps protons from the ___ into the ___.",
    options: ["intermembrane space", "nucleus", "cytoplasm", "matrix"],
    answer: [3, 0],
    explanation: "Protons (H⁺) are pumped out of the matrix into the intermembrane space, which builds a gradient.",
    source: { file: "slides", ref: "27" }
  },

  {
    id: "L4-010", level: 4, difficulty: "easy", type: "mcq",
    prompt: "In this course, about how many ATP does one NADH give?",
    options: ["3", "2", "1", "8"],
    answer: 0,
    explanation: "The course uses 3 ATP per NADH and 2 per FADH₂. Many textbooks now use 2.5 ATP per NADH and 1.5 per FADH₂.",
    source: { file: "slides", ref: "28" }
  },

  {
    id: "L4-011", level: 4, difficulty: "easy", type: "mcq",
    prompt: "Which one is a mobile electron carrier?",
    options: ["Complex I", "Complex III", "ATP synthase", "Cytochrome c"],
    answer: 3,
    explanation: "Cytochrome c and coenzyme Q are mobile and carry electrons between the large complexes.",
    source: { file: "mcq", ref: "35" }
  },

  {
    id: "L4-012", level: 4, difficulty: "easy", type: "truefalse",
    prompt: "Oxidative phosphorylation is the main source of ATP in cells.",
    answer: true,
    explanation: "It is the final stage of aerobic respiration and makes most of the cell's ATP.",
    source: { file: "slides", ref: "24" }
  },

  {
    id: "L4-013", level: 4, difficulty: "easy", type: "mcq",
    prompt: "Where is the natural uncoupler thermogenin found?",
    options: ["Red blood cells", "Brown fat", "Bone", "Cartilage"],
    answer: 1,
    explanation: "Thermogenin in brown fat lets protons leak back across the inner membrane, so the energy becomes heat.",
    source: { file: "slides", ref: "28" }
  },

  {
    id: "L4-014", level: 4, difficulty: "easy", type: "mcq",
    prompt: "Which poison blocks Complex IV?",
    options: ["DNP", "Ethanol", "Cyanide", "Lactate"],
    answer: 2,
    explanation: "Cyanide and carbon monoxide block Complex IV. DNP is an uncoupler, which works differently.",
    source: { file: "mcq", ref: "41" }
  },

  {
    id: "L4-015", level: 4, difficulty: "easy", type: "truefalse",
    prompt: "Mitochondria have their own DNA, found in the matrix.",
    answer: true,
    explanation: "The matrix contains mitochondrial DNA, along with enzymes for the Krebs cycle and fatty acid oxidation.",
    source: { file: "slides", ref: "23" }
  },

  {
    id: "L4-016", level: 4, difficulty: "medium", type: "match",
    prompt: "Match each part of the mitochondrion to its role.",
    options: {
      left: ["Outer membrane", "Intermembrane space", "Inner membrane", "Matrix"],
      right: ["Lets small molecules through", "Collects pumped protons", "Holds the ETC and ATP synthase", "Holds Krebs cycle enzymes"]
    },
    answer: [0, 1, 2, 3],
    explanation: "Each compartment has its own job. The Krebs cycle is in the matrix and the ETC is in the inner membrane.",
    source: { file: "mcq", ref: "31" }
  },

  {
    id: "L4-017", level: 4, difficulty: "medium", type: "match",
    prompt: "Match each complex to its enzyme name.",
    options: {
      left: ["Complex I", "Complex II", "Complex III", "Complex IV"],
      right: ["NADH dehydrogenase", "Succinate dehydrogenase", "Cytochrome bc1", "Cytochrome c oxidase"]
    },
    answer: [0, 1, 2, 3],
    explanation: "Complex I takes electrons from NADH, and Complex II is the same succinate dehydrogenase found in the Krebs cycle.",
    source: { file: "slides", ref: "26" }
  },

  {
    id: "L4-018", level: 4, difficulty: "medium", type: "order",
    prompt: "Follow the electrons from NADH. Put the stops in order.",
    options: ["Complex I", "Coenzyme Q", "Complex III", "Cytochrome c", "Complex IV", "Oxygen"],
    answer: [0, 1, 2, 3, 4, 5],
    explanation: "Coenzyme Q links Complex I to III, and cytochrome c links III to IV. Oxygen is the last stop.",
    source: { file: "slides", ref: "26" }
  },

  {
    id: "L4-019", level: 4, difficulty: "medium", type: "sort",
    prompt: "Does it pump protons?",
    options: {
      groups: ["Pumps protons", "Does not pump"],
      items: ["Cytochrome c", "Coenzyme Q", "Complex I", "Complex II", "Complex IV", "Complex III"]
    },
    answer: [1, 1, 0, 1, 0, 0],
    explanation: "Complexes I, III and IV pump protons. Complex II and the two mobile carriers only pass electrons along.",
    source: { file: "mcq", ref: "34" }
  },

  {
    id: "L4-020", level: 4, difficulty: "medium", type: "mcq",
    prompt: "Why does FADH₂ give less ATP than NADH?",
    options: ["It enters later, at Complex II", "It never reaches the ETC", "It carries electrons to glucose", "It is used only in the cytoplasm"],
    answer: 0,
    explanation: "FADH₂ enters at Complex II and skips the proton pumping of Complex I. Fewer protons pumped means less ATP.",
    source: { file: "slides", ref: "28" }
  },

  {
    id: "L4-021", level: 4, difficulty: "medium", type: "mcq",
    prompt: "Which two parts make up the proton motive force?",
    options: ["Sodium and glucose gradients", "Oxygen and heat gradients", "ATP and lactate gradients", "pH and voltage gradients"],
    answer: 3,
    explanation: "More H⁺ outside gives a pH (chemical) gradient, and the extra positive charge gives a voltage (electrical) gradient.",
    source: { file: "mcq", ref: "38" }
  },

  {
    id: "L4-022", level: 4, difficulty: "medium", type: "order",
    prompt: "How does the mitochondrion make ATP? Put the steps in order.",
    options: ["NADH donates electrons", "Complexes pump protons out", "A proton gradient builds up", "Protons flow back via ATP synthase", "ADP becomes ATP"],
    answer: [0, 1, 2, 3, 4],
    explanation: "Electron flow powers proton pumping. The gradient then drives protons through ATP synthase to make ATP.",
    source: { file: "mcq", ref: "33" }
  },

  {
    id: "L4-023", level: 4, difficulty: "medium", type: "sort",
    prompt: "Uncoupler or Complex IV blocker?",
    options: {
      groups: ["Uncoupler", "Complex IV blocker"],
      items: ["Carbon monoxide", "Cyanide", "DNP", "Stops electrons reaching oxygen", "Lets protons leak back", "Thermogenin"]
    },
    answer: [1, 1, 0, 1, 0, 0],
    explanation: "Uncouplers waste the proton gradient as heat. Cyanide and CO stop electron flow at Complex IV.",
    source: { file: "slides", ref: "28" }
  },

  {
    id: "L4-024", level: 4, difficulty: "medium", type: "wordbank",
    prompt: "Coenzyme Q and cytochrome c are ___ carriers that move ___ between the complexes.",
    options: ["mobile", "oxygen", "fixed", "electrons", "glucose"],
    answer: [0, 3],
    explanation: "They move within or along the membrane and carry electrons from one complex to the next.",
    source: { file: "mcq", ref: "35" }
  },

  {
    id: "L4-025", level: 4, difficulty: "medium", type: "truefalse",
    prompt: "Proton pumping makes the matrix more positive than the intermembrane space.",
    answer: false,
    explanation: "Protons are pumped out of the matrix, so the intermembrane space becomes the positively charged side.",
    source: { file: "slides", ref: "27" }
  },

  {
    id: "L4-026", level: 4, difficulty: "medium", type: "mcq",
    prompt: "What happens to NADH and FADH₂ when there is no oxygen for the ETC?",
    options: ["They turn into glucose", "They build up", "They pump more protons", "They make extra ATP"],
    answer: 1,
    explanation: "Without oxygen the ETC backs up. NADH and FADH₂ cannot unload their electrons, so they accumulate.",
    source: { file: "slides", ref: "25" }
  },

  {
    id: "L4-027", level: 4, difficulty: "medium", type: "mcq",
    prompt: "What directly drives ATP synthase?",
    options: ["Electrons flowing into glucose", "Oxygen flowing out of the matrix", "Protons flowing into the matrix", "Glucose crossing the membrane"],
    answer: 2,
    explanation: "Protons flow back down their gradient through ATP synthase, and this energy joins ADP and phosphate.",
    source: { file: "mcq", ref: "37" }
  },

  {
    id: "L4-028", level: 4, difficulty: "medium", type: "match",
    prompt: "Match each process to its location.",
    options: {
      left: ["Glycolysis", "Krebs cycle", "Oxidative phosphorylation"],
      right: ["Cytoplasm", "Mitochondrial matrix", "Inner mitochondrial membrane"]
    },
    answer: [0, 1, 2],
    explanation: "Glycolysis is outside the mitochondria. The Krebs cycle is in the matrix, and oxidative phosphorylation is at the inner membrane.",
    source: { file: "slides", ref: "23" }
  },

  {
    id: "L4-029", level: 4, difficulty: "hard", type: "mcq",
    prompt: "Someone takes DNP to lose weight and gets a dangerously high temperature. Why?",
    options: ["Gradient energy is lost as heat", "Complex IV can no longer use oxygen", "ATP synthase makes too much ATP", "Glycolysis has stopped completely"],
    answer: 0,
    explanation: "DNP is an uncoupler. Protons leak back without making ATP, so the energy of the gradient is released as heat.",
    source: { file: "mcq", ref: "40" }
  },

  {
    id: "L4-030", level: 4, difficulty: "hard", type: "mcq",
    prompt: "In cyanide poisoning, why does extra glucose not restore normal ATP levels?",
    options: ["Glucose cannot enter the blood", "Pyruvate can no longer be made", "The outer membrane has dissolved", "Electrons cannot pass to oxygen"],
    answer: 3,
    explanation: "Cyanide blocks Complex IV, so the ETC stops however much fuel is supplied. Glycolysis alone makes too little ATP.",
    source: { file: "slides", ref: "28" }
  },

  {
    id: "L4-031", level: 4, difficulty: "hard", type: "mcq",
    prompt: "A drug lets protons leak through the inner membrane while electrons keep flowing. What falls?",
    options: ["Oxygen use", "ATP production", "Heat release", "NADH oxidation"],
    answer: 1,
    explanation: "The drug is an uncoupler. Electron flow and oxygen use continue, but the gradient no longer drives ATP synthase.",
    source: { file: "slides", ref: "28" }
  },

  {
    id: "L4-032", level: 4, difficulty: "hard", type: "mcq",
    prompt: "Complex I is blocked, but the rest of the chain works. Which carrier can still supply electrons?",
    options: ["NADH", "Lactate", "FADH₂", "ATP"],
    answer: 2,
    explanation: "FADH₂ gives its electrons to Complex II, so it does not need Complex I. NADH does.",
    source: { file: "slides", ref: "26" }
  },

  {
    id: "L4-033", level: 4, difficulty: "hard", type: "mcq",
    prompt: "Carbon monoxide blocks Complex IV. What follows?",
    options: ["The proton gradient is lost", "Water formation increases", "Complex V works faster", "More NADH is oxidized"],
    answer: 0,
    explanation: "Electron flow stops, so protons are no longer pumped. Without a gradient, ATP synthase cannot make ATP.",
    source: { file: "mcq", ref: "41" }
  },

  {
    id: "L4-034", level: 4, difficulty: "hard", type: "wordbank",
    prompt: "With the course's values, 2 NADH give ___ ATP and 2 FADH₂ give ___ ATP.",
    options: ["8", "12", "2", "6", "4"],
    answer: [3, 4],
    explanation: "NADH = 3 ATP and FADH₂ = 2 ATP in this course, so 2 × 3 = 6 and 2 × 2 = 4. Many textbooks now use 2.5 ATP per NADH and 1.5 per FADH₂.",
    source: { file: "slides", ref: "28" }
  },

  // ===== Level 5: Glycogen Vault =====

  {
    id: "L5-001", level: 5, difficulty: "easy", type: "mcq",
    prompt: "What is glycogenesis?",
    options: ["Breaking glycogen into glucose", "Making glucose from amino acids", "Breaking glucose into pyruvate", "Making glycogen from glucose"],
    answer: 3,
    explanation: "Glycogenesis converts glucose into glycogen, its storage form, after a meal.",
    source: { file: "mcq", ref: "42" }
  },

  {
    id: "L5-002", level: 5, difficulty: "easy", type: "mcq",
    prompt: "Where in the cell are glycogen synthesis and breakdown carried out?",
    options: ["Mitochondria", "Cytoplasm", "Nucleus", "Cell membrane"],
    answer: 1,
    explanation: "Both glycogenesis and glycogenolysis occur in the cytoplasm.",
    source: { file: "slides", ref: "31" }
  },

  {
    id: "L5-003", level: 5, difficulty: "easy", type: "truefalse",
    prompt: "Muscle releases glucose from its glycogen into the blood.",
    answer: false,
    explanation: "Muscle uses its glycogen locally for its own energy. Only liver glycogen supplies glucose to the blood.",
    source: { file: "slides", ref: "31" }
  },

  {
    id: "L5-004", level: 5, difficulty: "easy", type: "mcq",
    prompt: "Which hormone stimulates glycogenesis?",
    options: ["Glucagon", "Epinephrine", "Insulin", "Cortisol"],
    answer: 2,
    explanation: "Insulin, released after meals, stimulates glycogen building. Glucagon and epinephrine inhibit it.",
    source: { file: "mcq", ref: "44" }
  },

  {
    id: "L5-005", level: 5, difficulty: "easy", type: "mcq",
    prompt: "Which organ is called the \"glucose buffer\" of the body?",
    options: ["Liver", "Brain", "Heart", "Spleen"],
    answer: 0,
    explanation: "The liver stores glucose as glycogen after meals and releases it between meals, which keeps blood glucose steady.",
    source: { file: "slides", ref: "30" }
  },

  {
    id: "L5-006", level: 5, difficulty: "easy", type: "mcq",
    prompt: "Which enzyme is missing in von Gierke disease?",
    options: ["Glycogen synthase", "Branching enzyme", "Lactate dehydrogenase", "Glucose-6-phosphatase"],
    answer: 3,
    explanation: "Von Gierke disease is a glycogen storage disease caused by a deficiency of glucose-6-phosphatase.",
    source: { file: "mcq", ref: "50" }
  },

  {
    id: "L5-007", level: 5, difficulty: "easy", type: "truefalse",
    prompt: "Glycogenolysis increases during fasting, exercise and stress.",
    answer: true,
    explanation: "Glycogenolysis is glycogen breakdown. It supplies glucose when energy is needed.",
    source: { file: "mcq", ref: "45" }
  },

  {
    id: "L5-008", level: 5, difficulty: "easy", type: "mcq",
    prompt: "Where is most glycogen stored?",
    options: ["Brain and kidney", "Liver and muscle", "Skin and bone", "Lung and spleen"],
    answer: 1,
    explanation: "Glycogenesis occurs mainly in the liver and muscle.",
    source: { file: "slides", ref: "31" }
  },

  {
    id: "L5-009", level: 5, difficulty: "easy", type: "mcq",
    prompt: "Which enzyme adds α-1,4 bonds when glycogen is built?",
    options: ["Branching enzyme", "Glycogen phosphorylase", "Glycogen synthase", "Debranching enzyme"],
    answer: 2,
    explanation: "Glycogen synthase makes the straight chains with α-1,4 bonds. The branching enzyme makes the α-1,6 branch points.",
    source: { file: "slides", ref: "33" }
  },

  {
    id: "L5-010", level: 5, difficulty: "easy", type: "truefalse",
    prompt: "The debranching enzyme deals with the α-1,6 branch points of glycogen.",
    answer: true,
    explanation: "Glycogen phosphorylase cuts α-1,4 bonds, while the debranching enzyme removes the α-1,6 branches.",
    source: { file: "slides", ref: "33" }
  },

  {
    id: "L5-011", level: 5, difficulty: "easy", type: "wordbank",
    prompt: "Von Gierke disease is a glycogen ___ disease that causes severe ___.",
    options: ["hypoglycemia", "transport", "storage", "hyperglycemia"],
    answer: [2, 0],
    explanation: "Without glucose-6-phosphatase the liver cannot release free glucose, so blood glucose drops severely.",
    source: { file: "slides", ref: "35" }
  },

  {
    id: "L5-012", level: 5, difficulty: "easy", type: "mcq",
    prompt: "For about how long can liver glycogen maintain blood glucose in fasting?",
    options: ["Less than 18 hours", "About 3 days", "About 1 week", "About 1 month"],
    answer: 0,
    explanation: "The course says liver glycogen covers fasting of less than 18 hours. After that, gluconeogenesis becomes essential.",
    source: { file: "slides", ref: "34" }
  },

  {
    id: "L5-013", level: 5, difficulty: "medium", type: "order",
    prompt: "Build glycogen! Put the molecules in order.",
    options: ["Glucose", "Glucose-6-phosphate", "Glucose-1-phosphate", "UDP-glucose", "Glycogen"],
    answer: [0, 1, 2, 3, 4],
    explanation: "Glucose is phosphorylated, rearranged to glucose-1-phosphate, activated as UDP-glucose and then added to glycogen.",
    source: { file: "slides", ref: "32" }
  },

  {
    id: "L5-014", level: 5, difficulty: "medium", type: "match",
    prompt: "Match each glycogen enzyme to its job.",
    options: {
      left: ["Glycogen synthase", "Branching enzyme", "Glycogen phosphorylase", "Debranching enzyme"],
      right: ["Forms α-1,4 bonds", "Forms α-1,6 bonds", "Breaks α-1,4 bonds", "Removes α-1,6 branches"]
    },
    answer: [0, 1, 2, 3],
    explanation: "Two enzymes build (synthase and branching) and two break down (phosphorylase and debranching).",
    source: { file: "slides", ref: "33" }
  },

  {
    id: "L5-015", level: 5, difficulty: "medium", type: "sort",
    prompt: "Liver glycogen or muscle glycogen?",
    options: {
      groups: ["Liver glycogen", "Muscle glycogen"],
      items: ["Released as free glucose", "Can end as lactic acid", "Fuels muscle contraction", "Keeps blood glucose steady", "Used between meals", "Used only by its own cells"]
    },
    answer: [0, 1, 1, 0, 0, 1],
    explanation: "Liver glycogen serves the whole body through the blood. Muscle glycogen serves only the muscle.",
    source: { file: "mcq", ref: "46" }
  },

  {
    id: "L5-016", level: 5, difficulty: "medium", type: "sort",
    prompt: "Does it build glycogen or break it down?",
    options: {
      groups: ["Builds glycogen", "Breaks glycogen down"],
      items: ["Fasting", "Epinephrine", "Fed state", "High blood glucose", "Insulin", "Glucagon"]
    },
    answer: [1, 1, 0, 0, 0, 1],
    explanation: "Insulin after a meal favors glycogenesis. Glucagon in fasting and epinephrine in stress favor glycogenolysis.",
    source: { file: "mcq", ref: "47" }
  },

  {
    id: "L5-017", level: 5, difficulty: "medium", type: "mcq",
    prompt: "Why can muscle not release free glucose into the blood?",
    options: ["It lacks glycogen phosphorylase", "It lacks glucose-1-phosphate", "It lacks its own glycogen store", "It lacks glucose-6-phosphatase"],
    answer: 3,
    explanation: "Glucose-6-phosphatase turns glucose-6-phosphate into free glucose. It is found in the liver and kidney, not in muscle.",
    source: { file: "slides", ref: "43" }
  },

  {
    id: "L5-018", level: 5, difficulty: "medium", type: "mcq",
    prompt: "Which liver enzyme turns glucose into glucose-6-phosphate, the first step of glycogenesis?",
    options: ["Glycogen synthase", "Glucokinase", "Phosphoglucomutase", "Branching enzyme"],
    answer: 1,
    explanation: "Glucokinase does this step in the liver. Hexokinase does it in muscle.",
    source: { file: "slides", ref: "32" }
  },

  {
    id: "L5-019", level: 5, difficulty: "medium", type: "truefalse",
    prompt: "Epinephrine stimulates glycogenesis during stress.",
    answer: false,
    explanation: "Epinephrine inhibits glycogenesis and stimulates glycogenolysis, so that glucose is available quickly.",
    source: { file: "slides", ref: "31" }
  },

  {
    id: "L5-020", level: 5, difficulty: "medium", type: "wordbank",
    prompt: "Glycogen phosphorylase uses ___ to cut α-1,4 bonds, releasing ___.",
    options: ["phosphate", "glucose-1-phosphate", "water", "UDP-glucose", "lactate"],
    answer: [0, 1],
    explanation: "It adds inorganic phosphate across the bond, so glucose leaves as glucose-1-phosphate, not as free glucose.",
    source: { file: "mcq", ref: "49" }
  },

  {
    id: "L5-021", level: 5, difficulty: "medium", type: "mcq",
    prompt: "Which molecule gives its glucose directly to glycogen synthase?",
    options: ["Glucose-6-phosphate", "Free glucose", "UDP-glucose", "Glucose-1-phosphate"],
    answer: 2,
    explanation: "UDP-glucose is the activated form of glucose. Glycogen synthase adds its glucose to the growing chain.",
    source: { file: "slides", ref: "32" }
  },

  {
    id: "L5-022", level: 5, difficulty: "medium", type: "match",
    prompt: "Match each step of glycogenesis to its enzyme.",
    options: {
      left: ["Glucose → glucose-6-P (muscle)", "Glucose-6-P → glucose-1-P", "Glucose-1-P → UDP-glucose", "UDP-glucose → α-1,4 chain"],
      right: ["Hexokinase", "Phosphoglucomutase", "UDP-glucose pyrophosphorylase", "Glycogen synthase"]
    },
    answer: [0, 1, 2, 3],
    explanation: "After these four steps, the branching enzyme adds α-1,6 branch points to finish the glycogen.",
    source: { file: "slides", ref: "32" }
  },

  {
    id: "L5-023", level: 5, difficulty: "medium", type: "order",
    prompt: "You skip a meal. Put these events in order.",
    options: ["Blood glucose falls", "The pancreas releases glucagon", "Liver glycogen is broken down", "Glucose enters the blood"],
    answer: [0, 1, 2, 3],
    explanation: "Falling glucose triggers glucagon, which makes the liver break down glycogen and release glucose.",
    source: { file: "slides", ref: "31" }
  },

  {
    id: "L5-024", level: 5, difficulty: "medium", type: "truefalse",
    prompt: "In the liver, all the products of glycogen breakdown can be turned into free glucose.",
    answer: true,
    explanation: "Breakdown gives mostly glucose-1-phosphate and a little free glucose. The liver can convert all of it into glucose.",
    source: { file: "slides", ref: "33" }
  },

  {
    id: "L5-025", level: 5, difficulty: "medium", type: "mcq",
    prompt: "Besides glycolysis, which pathway can also use glucose inside cells?",
    options: ["HMP shunt", "β-Oxidation", "Ketolysis", "Lipolysis"],
    answer: 0,
    explanation: "Glucose can also enter the HMP shunt (pentose phosphate pathway) or the uronic acid pathway.",
    source: { file: "slides", ref: "29" }
  },

  {
    id: "L5-026", level: 5, difficulty: "hard", type: "mcq",
    prompt: "In von Gierke disease, why does breaking down glycogen not raise blood glucose?",
    options: ["Glycogen cannot be made in the liver at all", "Phosphorylase cannot cut the α-1,4 bonds", "Insulin cannot be released into the blood", "Glucose-6-phosphate stays trapped in cells"],
    answer: 3,
    explanation: "Glucose-6-phosphatase is missing, so the liver cannot turn glucose-6-phosphate into free glucose that can leave the cell.",
    source: { file: "slides", ref: "35" }
  },

  {
    id: "L5-027", level: 5, difficulty: "hard", type: "mcq",
    prompt: "In von Gierke disease, gluconeogenesis also fails to raise blood glucose. Why?",
    options: ["It needs a high level of insulin to run", "It ends with the same missing enzyme", "It can start only from liver glycogen", "It takes place only in muscle cells"],
    answer: 1,
    explanation: "Both glycogenolysis and gluconeogenesis finish with glucose-6-phosphatase in the liver, so both routes are blocked.",
    source: { file: "slides", ref: "43" }
  },

  {
    id: "L5-028", level: 5, difficulty: "hard", type: "mcq",
    prompt: "The branching enzyme is missing. What would new glycogen look like?",
    options: ["Short chains with no α-1,4 bonds", "Normal chains with extra branches", "Long chains with no α-1,6 branches", "Chains of lactate instead of glucose"],
    answer: 2,
    explanation: "Glycogen synthase can still make α-1,4 chains, but without the branching enzyme there are no α-1,6 branch points.",
    source: { file: "mcq", ref: "48" }
  },

  {
    id: "L5-029", level: 5, difficulty: "hard", type: "mcq",
    prompt: "The debranching enzyme is missing. What happens to glycogen during fasting?",
    options: ["Breakdown stops near branch points", "Breakdown cannot start at the ends", "Glycogen synthesis cannot start", "All of it turns into lactate"],
    answer: 0,
    explanation: "Phosphorylase can still cut the outer α-1,4 bonds, but it cannot get past the α-1,6 branch points.",
    source: { file: "slides", ref: "32" }
  },

  {
    id: "L5-030", level: 5, difficulty: "hard", type: "mcq",
    prompt: "One hour after a large meal, which liver enzyme should be most active?",
    options: ["Glycogen phosphorylase", "Debranching enzyme", "Glucose-6-phosphatase", "Glycogen synthase"],
    answer: 3,
    explanation: "After a meal insulin is high, so the liver builds glycogen. The other three enzymes help to release glucose.",
    source: { file: "slides", ref: "31" }
  },

  {
    id: "L5-031", level: 5, difficulty: "hard", type: "mcq",
    prompt: "A drug acts just like epinephrine. What happens to glycogen?",
    options: ["Synthesis rises, breakdown falls", "Breakdown rises, synthesis falls", "Synthesis and breakdown both rise", "Synthesis and breakdown both stop"],
    answer: 1,
    explanation: "Epinephrine stimulates glycogenolysis and inhibits glycogenesis.",
    source: { file: "mcq", ref: "47" }
  },

  {
    id: "L5-032", level: 5, difficulty: "hard", type: "mcq",
    prompt: "A patient with low blood glucose is given glucagon, but their liver glycogen is empty. What do you expect?",
    options: ["A fast, large rise in glucose", "Muscle glycogen fills the gap", "Only a small rise in glucose", "A sudden rise in stored fat"],
    answer: 2,
    explanation: "Glucagon raises glucose quickly by breaking down liver glycogen. If there is none, only slower gluconeogenesis can help.",
    source: { file: "slides", ref: "31" }
  },

  {
    id: "L5-033", level: 5, difficulty: "hard", type: "sort",
    prompt: "Insulin is injected. Does each one go up or down?",
    options: {
      groups: ["Goes up", "Goes down"],
      items: ["Glycogen breakdown", "Gluconeogenesis", "Glucose uptake by muscle", "Glycogen synthesis", "Blood glucose", "Fat storage"]
    },
    answer: [1, 1, 0, 0, 1, 0],
    explanation: "Insulin promotes uptake and storage of fuel. It inhibits glycogenolysis and gluconeogenesis, so blood glucose falls.",
    source: { file: "slides", ref: "15" }
  },

  // ===== Level 6: Sugar Factory =====

  {
    id: "L6-001", level: 6, difficulty: "easy", type: "mcq",
    prompt: "What is gluconeogenesis?",
    options: ["Making glucose from non-carbohydrates", "Making glycogen from extra glucose", "Breaking glucose down into pyruvate", "Making fatty acids from extra glucose"],
    answer: 0,
    explanation: "Gluconeogenesis makes new glucose from non-carbohydrate sources such as lactate, amino acids and glycerol.",
    source: { file: "mcq", ref: "51" }
  },

  {
    id: "L6-002", level: 6, difficulty: "easy", type: "mcq",
    prompt: "Which organ carries out most gluconeogenesis?",
    options: ["Skeletal muscle", "Brain", "Adipose tissue", "Liver"],
    answer: 3,
    explanation: "About 90% occurs in the liver. The kidney does some, especially in prolonged fasting.",
    source: { file: "slides", ref: "40" }
  },

  {
    id: "L6-003", level: 6, difficulty: "easy", type: "truefalse",
    prompt: "Gluconeogenesis releases energy for the cell.",
    answer: false,
    explanation: "Gluconeogenesis consumes energy: 4 ATP, 2 GTP and 2 NADH for each glucose made.",
    source: { file: "slides", ref: "44" }
  },

  {
    id: "L6-004", level: 6, difficulty: "easy", type: "mcq",
    prompt: "What does \"AGEs\" stand for in diabetes?",
    options: ["Acute glucose excess symptoms", "Advanced glycation end-products", "Arterial glycogen enzymes", "Active glucagon effects"],
    answer: 1,
    explanation: "AGEs form when excess glucose attaches to proteins, for example in blood vessel walls.",
    source: { file: "slides", ref: "46" }
  },

  {
    id: "L6-005", level: 6, difficulty: "easy", type: "mcq",
    prompt: "Which one is an early warning sign of hypoglycemia?",
    options: ["Seizures", "Coma", "Sweating", "Proteinuria"],
    answer: 2,
    explanation: "Early signs come from adrenaline: sweating, trembling, hunger, anxiety and palpitations.",
    source: { file: "mcq", ref: "61" }
  },

  {
    id: "L6-006", level: 6, difficulty: "easy", type: "truefalse",
    prompt: "Even-chain fatty acids can be converted directly into glucose.",
    answer: false,
    explanation: "Even-chain fatty acids break down to acetyl-CoA, and humans cannot turn acetyl-CoA into glucose.",
    source: { file: "mcq", ref: "54" }
  },

  {
    id: "L6-007", level: 6, difficulty: "easy", type: "mcq",
    prompt: "Which amino acid is an especially important source for gluconeogenesis?",
    options: ["Alanine", "Leucine", "Lysine", "Tryptophan"],
    answer: 0,
    explanation: "Alanine from muscle protein breakdown is the amino acid the course highlights for gluconeogenesis.",
    source: { file: "slides", ref: "42" }
  },

  {
    id: "L6-008", level: 6, difficulty: "easy", type: "truefalse",
    prompt: "Skipping a meal after taking diabetes medication can cause hypoglycemia.",
    answer: true,
    explanation: "The medication lowers blood glucose, and without food there is nothing to balance it.",
    source: { file: "slides", ref: "49" }
  },

  {
    id: "L6-009", level: 6, difficulty: "easy", type: "mcq",
    prompt: "What is an insulin-secreting tumor called?",
    options: ["Lipoma", "Glioma", "Melanoma", "Insulinoma"],
    answer: 3,
    explanation: "An insulinoma releases too much insulin and is a rare cause of hypoglycemia.",
    source: { file: "slides", ref: "49" }
  },

  {
    id: "L6-010", level: 6, difficulty: "easy", type: "wordbank",
    prompt: "In starvation, gluconeogenesis keeps blood glucose available, especially for the ___ and ___.",
    options: ["skin", "red blood cells", "brain", "adipose tissue"],
    answer: [2, 1],
    anyOrder: [[0,1]],
    explanation: "The brain and red blood cells depend on glucose, so gluconeogenesis protects their supply.",
    source: { file: "slides", ref: "41" }
  },

  {
    id: "L6-011", level: 6, difficulty: "easy", type: "mcq",
    prompt: "During fasting, what supplies most of the energy for gluconeogenesis?",
    options: ["Glycogen synthesis", "Fatty acid oxidation", "Protein synthesis", "Fatty acid synthesis"],
    answer: 1,
    explanation: "Oxidizing fatty acids supplies the ATP that gluconeogenesis needs.",
    source: { file: "slides", ref: "44" }
  },

  {
    id: "L6-012", level: 6, difficulty: "easy", type: "truefalse",
    prompt: "Excess glucose can attach to proteins in blood vessel walls.",
    answer: true,
    explanation: "This is called glycation. It forms AGEs, which make vessels stiff and inflamed.",
    source: { file: "slides", ref: "46" }
  },

  {
    id: "L6-013", level: 6, difficulty: "easy", type: "mcq",
    prompt: "In which parts of the cell does gluconeogenesis occur?",
    options: ["Nucleus and Golgi apparatus", "Lysosomes and peroxisomes", "Cytoplasm and mitochondria", "Nucleus and mitochondria"],
    answer: 2,
    explanation: "Gluconeogenesis starts in the mitochondria and continues in the cytoplasm.",
    source: { file: "slides", ref: "40" }
  },

  {
    id: "L6-014", level: 6, difficulty: "medium", type: "match",
    prompt: "Match each gluconeogenesis source to where it comes from.",
    options: {
      left: ["Lactate", "Alanine", "Glycerol", "Propionate"],
      right: ["Anaerobic glycolysis", "Muscle protein breakdown", "Fat breakdown", "Odd-chain fatty acids"]
    },
    answer: [0, 1, 2, 3],
    explanation: "These are the four non-carbohydrate sources of new glucose. Propionate is only a minor one in humans.",
    source: { file: "slides", ref: "42" }
  },

  {
    id: "L6-015", level: 6, difficulty: "medium", type: "match",
    prompt: "Match each gluconeogenesis enzyme to its reaction.",
    options: {
      left: ["Pyruvate carboxylase", "PEP carboxykinase", "Fructose-1,6-bisphosphatase", "Glucose-6-phosphatase"],
      right: ["Pyruvate → oxaloacetate", "Oxaloacetate → PEP", "Fructose-1,6-BP → fructose-6-P", "Glucose-6-P → glucose"]
    },
    answer: [0, 1, 2, 3],
    explanation: "These four enzymes bypass the three irreversible steps of glycolysis.",
    source: { file: "slides", ref: "43" }
  },

  {
    id: "L6-016", level: 6, difficulty: "medium", type: "order",
    prompt: "Make new glucose! Put the molecules in order, starting from pyruvate.",
    options: ["Pyruvate", "Oxaloacetate", "Phosphoenolpyruvate (PEP)", "Fructose-1,6-bisphosphate", "Fructose-6-phosphate", "Glucose-6-phosphate", "Glucose"],
    answer: [0, 1, 2, 3, 4, 5, 6],
    explanation: "Pyruvate first becomes oxaloacetate, then PEP. The last step frees glucose from glucose-6-phosphate.",
    source: { file: "slides", ref: "43" }
  },

  {
    id: "L6-017", level: 6, difficulty: "medium", type: "sort",
    prompt: "Hypoglycemia: early (adrenergic) or later (neuroglycopenic) sign?",
    options: {
      groups: ["Early, from adrenaline", "Later, from low brain glucose"],
      items: ["Palpitations", "Confusion", "Difficulty speaking", "Seizures", "Trembling", "Sweating"]
    },
    answer: [0, 1, 1, 1, 0, 0],
    explanation: "Adrenaline causes the early warning signs. Later signs appear because the brain is short of glucose.",
    source: { file: "slides", ref: "48" }
  },

  {
    id: "L6-018", level: 6, difficulty: "medium", type: "match",
    prompt: "Match each problem of long-term hyperglycemia to its name.",
    options: {
      left: ["Nerve damage", "Kidney damage", "Protein in the urine"],
      right: ["Neuropathy", "Nephropathy", "Proteinuria"]
    },
    answer: [0, 1, 2],
    explanation: "Neuro- means nerve and nephro- means kidney. Protein leaks into urine when the kidney filter is damaged.",
    source: { file: "mcq", ref: "60" }
  },

  {
    id: "L6-019", level: 6, difficulty: "medium", type: "mcq",
    prompt: "What does it cost to make one glucose by gluconeogenesis?",
    options: ["4 ATP, 2 GTP, 2 NADH", "2 ATP, 4 GTP, 2 NADH", "4 ATP, 2 GTP, 2 FADH₂", "2 ATP, 2 GTP, 4 NADH"],
    answer: 0,
    explanation: "Making one glucose needs 4 ATP, 2 GTP and 2 NADH. Glycolysis gains only 2 ATP, so the two pathways are not equal opposites.",
    source: { file: "mcq", ref: "57" }
  },

  {
    id: "L6-020", level: 6, difficulty: "medium", type: "mcq",
    prompt: "Which hormones stimulate gluconeogenesis?",
    options: ["Insulin and cortisol", "Insulin and glucagon", "Insulin alone", "Glucagon and cortisol"],
    answer: 3,
    explanation: "Glucagon (fasting) and cortisol (stress, fasting) stimulate it. Insulin inhibits it.",
    source: { file: "mcq", ref: "56" }
  },

  {
    id: "L6-021", level: 6, difficulty: "medium", type: "sort",
    prompt: "Can the body turn it into new glucose?",
    options: {
      groups: ["Yes", "No"],
      items: ["Glycerol", "Cholesterol", "Palmitic acid", "Acetyl-CoA", "Lactate", "Alanine"]
    },
    answer: [0, 1, 1, 1, 0, 0],
    explanation: "Lactate, glycerol and alanine feed gluconeogenesis. Palmitic acid is even-chain, so it gives acetyl-CoA, which cannot become glucose.",
    source: { file: "mcq", ref: "53" }
  },

  {
    id: "L6-022", level: 6, difficulty: "medium", type: "order",
    prompt: "How does high blood glucose damage vessels? Put the steps in order.",
    options: ["Blood glucose stays high", "Glucose attaches to proteins", "AGEs form in the vessel wall", "Vessels become stiff and inflamed", "Arteries narrow, circulation is poor"],
    answer: [0, 1, 2, 3, 4],
    explanation: "Glycation forms AGEs, which stiffen and inflame the vessels. Narrow arteries then reduce blood flow.",
    source: { file: "slides", ref: "46" }
  },

  {
    id: "L6-023", level: 6, difficulty: "medium", type: "truefalse",
    prompt: "Gluconeogenesis uses exactly the same enzymes as glycolysis, working backward.",
    answer: false,
    explanation: "Three steps of glycolysis are irreversible. Gluconeogenesis gets around them with four different enzymes.",
    source: { file: "mcq", ref: "55" }
  },

  {
    id: "L6-024", level: 6, difficulty: "medium", type: "wordbank",
    prompt: "Chronic hyperglycemia raises the risk of ___, which can cause heart attack and ___.",
    options: ["atherosclerosis", "stroke", "insulinoma", "hypoglycemia"],
    answer: [0, 1],
    explanation: "Damaged, narrowed arteries lead to atherosclerosis, which raises the risk of heart attack and stroke.",
    source: { file: "slides", ref: "46" }
  },

  {
    id: "L6-025", level: 6, difficulty: "medium", type: "mcq",
    prompt: "Which condition increases gluconeogenesis?",
    options: ["A large, sugary meal", "A low-carbohydrate diet", "An injection of insulin", "A rise in blood glucose"],
    answer: 1,
    explanation: "Fasting, starvation, low-carbohydrate diets and intense exercise all increase the need for new glucose.",
    source: { file: "mcq", ref: "52" }
  },

  {
    id: "L6-026", level: 6, difficulty: "medium", type: "mcq",
    prompt: "What causes the sweating and trembling of early hypoglycemia?",
    options: ["Insulin release", "Ketone build-up", "Adrenaline release", "Protein loss in urine"],
    answer: 2,
    explanation: "Falling glucose triggers adrenaline release, which causes these neurogenic (adrenergic) signs.",
    source: { file: "slides", ref: "48" }
  },

  {
    id: "L6-027", level: 6, difficulty: "hard", type: "match",
    prompt: "Match each glycolysis enzyme to what bypasses it in gluconeogenesis.",
    options: {
      left: ["Hexokinase", "Phosphofructokinase", "Pyruvate kinase"],
      right: ["Glucose-6-phosphatase", "Fructose-1,6-bisphosphatase", "Pyruvate carboxylase + PEP carboxykinase"]
    },
    answer: [0, 1, 2],
    explanation: "Each irreversible step of glycolysis has its own bypass. The pyruvate kinase step needs two enzymes.",
    source: { file: "slides", ref: "43" }
  },

  {
    id: "L6-028", level: 6, difficulty: "hard", type: "mcq",
    prompt: "After injecting insulin, a patient runs 10 km without eating. They become confused and cannot speak clearly. Why?",
    options: ["The brain is short of glucose", "Blood glucose is far too high", "AGEs have blocked the brain vessels", "Too much glycogen is in the brain"],
    answer: 0,
    explanation: "Insulin plus exercise without food causes hypoglycemia. Confusion and difficulty speaking are neuroglycopenic signs.",
    source: { file: "mcq", ref: "63" }
  },

  {
    id: "L6-029", level: 6, difficulty: "hard", type: "mcq",
    prompt: "Fructose-1,6-bisphosphatase is missing. Which can still raise blood glucose?",
    options: ["Lactate", "Alanine", "Glycerol", "Liver glycogen"],
    answer: 3,
    explanation: "Lactate, alanine and glycerol all need this enzyme to become glucose. Liver glycogen does not pass through that step.",
    source: { file: "slides", ref: "43" }
  },

  {
    id: "L6-030", level: 6, difficulty: "hard", type: "mcq",
    prompt: "Acetyl-CoA cannot become glucose. So how does burning fat still help gluconeogenesis?",
    options: ["It supplies glycogen and lactate", "It supplies ATP and glycerol", "It supplies insulin and alanine", "It supplies fructose and biotin"],
    answer: 1,
    explanation: "Fat breakdown releases glycerol, which can become glucose, and fatty acid oxidation supplies the energy.",
    source: { file: "slides", ref: "44" }
  },

  {
    id: "L6-031", level: 6, difficulty: "hard", type: "mcq",
    prompt: "After years of high blood glucose, a patient has protein in the urine. Which organ is damaged?",
    options: ["Liver", "Pancreas", "Kidney", "Bladder"],
    answer: 2,
    explanation: "Hyperglycemia can damage the kidney (nephropathy), which then lets protein leak into the urine (proteinuria).",
    source: { file: "slides", ref: "47" }
  },

  {
    id: "L6-032", level: 6, difficulty: "hard", type: "mcq",
    prompt: "Why can liver failure cause hypoglycemia during fasting?",
    options: ["Glycogen release and gluconeogenesis fail", "Muscle glycogen fills the blood with glucose", "The kidneys turn blood glucose into protein", "The pancreas can no longer release insulin"],
    answer: 0,
    explanation: "In fasting, the liver supplies glucose from glycogen and by gluconeogenesis. If it fails, both supplies are lost.",
    source: { file: "slides", ref: "49" }
  },

  {
    id: "L6-033", level: 6, difficulty: "hard", type: "mcq",
    prompt: "How can the liver use the lactate that red blood cells release?",
    options: ["It stores it as triglyceride", "It turns it into glucagon", "It converts it into urea", "It rebuilds it into glucose"],
    answer: 3,
    explanation: "Lactate from anaerobic glycolysis is a substrate for gluconeogenesis, so the liver can turn it back into glucose.",
    source: { file: "slides", ref: "42" }
  },

  {
    id: "L6-034", level: 6, difficulty: "hard", type: "mcq",
    prompt: "A patient has an insulinoma. What would you expect in fasting?",
    options: ["High glucose, high gluconeogenesis", "Low glucose, low gluconeogenesis", "High glucose, low glycogen synthesis", "Low glucose, high gluconeogenesis"],
    answer: 1,
    explanation: "The tumor keeps releasing insulin. Insulin inhibits gluconeogenesis and lowers blood glucose.",
    source: { file: "slides", ref: "49" }
  },

  // ===== Level 7: Fat Burner =====

  {
    id: "L7-001", level: 7, difficulty: "easy", type: "mcq",
    prompt: "What is the body's largest energy reserve?",
    options: ["Glycogen", "Protein", "Fat", "Ketone bodies"],
    answer: 2,
    explanation: "Fat is the major energy reserve and holds much more energy than glycogen.",
    source: { file: "mcq", ref: "64" }
  },

  {
    id: "L7-002", level: 7, difficulty: "easy", type: "mcq",
    prompt: "In what form is most body fat stored?",
    options: ["Triglycerides in adipose tissue", "Phospholipids in the liver", "Free fatty acids in the blood", "Cholesterol in skeletal muscle"],
    answer: 0,
    explanation: "Fat is stored mainly as triglycerides in adipose tissue.",
    source: { file: "mcq", ref: "65" }
  },

  {
    id: "L7-003", level: 7, difficulty: "easy", type: "mcq",
    prompt: "Where does most β-oxidation take place?",
    options: ["Endoplasmic reticulum", "Nucleus", "Golgi apparatus", "Mitochondria"],
    answer: 3,
    explanation: "Mitochondria are the main site of β-oxidation. Peroxisomes handle only the very long chains.",
    source: { file: "mcq", ref: "72" }
  },

  {
    id: "L7-004", level: 7, difficulty: "easy", type: "mcq",
    prompt: "What is a triglyceride made of?",
    options: ["Three glycerols, one fatty acid", "One glycerol, three fatty acids", "One glucose, three phosphates", "One cholesterol, three amino acids"],
    answer: 1,
    explanation: "A triglyceride has a glycerol backbone with three fatty acid chains attached.",
    source: { file: "mcq", ref: "67" }
  },

  {
    id: "L7-005", level: 7, difficulty: "easy", type: "truefalse",
    prompt: "Saturated fatty acids have no double bonds.",
    answer: true,
    explanation: "Saturated means no double bonds. Palmitic acid is an example.",
    source: { file: "slides", ref: "54" }
  },

  {
    id: "L7-006", level: 7, difficulty: "easy", type: "wordbank",
    prompt: "In blood, free fatty acids are bound to ___, and esterified fatty acids travel in ___.",
    options: ["hemoglobin", "glycogen", "albumin", "lipoproteins"],
    answer: [2, 3],
    explanation: "Fatty acids do not dissolve well in blood, so they need carriers: albumin or lipoproteins.",
    source: { file: "slides", ref: "57" }
  },

  {
    id: "L7-007", level: 7, difficulty: "easy", type: "truefalse",
    prompt: "Essential fatty acids must come from the diet.",
    answer: true,
    explanation: "The body cannot make them. Examples are linoleic acid and α-linolenic acid.",
    source: { file: "mcq", ref: "70" }
  },

  {
    id: "L7-008", level: 7, difficulty: "easy", type: "truefalse",
    prompt: "Carbohydrates yield more ATP per gram than fatty acids.",
    answer: false,
    explanation: "It is the other way round. Fatty acids yield more ATP per gram than carbohydrates or protein.",
    source: { file: "slides", ref: "56" }
  },

  {
    id: "L7-009", level: 7, difficulty: "medium", type: "match",
    prompt: "Match each fatty acid class to its length.",
    options: {
      left: ["Short-chain", "Medium-chain", "Long-chain", "Very-long-chain"],
      right: ["Fewer than 6 carbons", "6–12 carbons", "13–21 carbons", "More than 22 carbons"]
    },
    answer: [0, 1, 2, 3],
    explanation: "These are the ranges used in the course. Other books may draw the lines slightly differently.",
    source: { file: "mcq", ref: "68" }
  },

  {
    id: "L7-010", level: 7, difficulty: "medium", type: "match",
    prompt: "Match each fatty acid to where it is found.",
    options: {
      left: ["Butyric acid", "Oleic acid", "Medium-chain fatty acids", "Very-long-chain fatty acids"],
      right: ["Butter", "Olive oil", "Coconut oil", "Myelin sheath"]
    },
    answer: [0, 1, 2, 3],
    explanation: "Butyric acid is short-chain, oleic acid is monounsaturated, and very long chains are found in the myelin sheath of nerves.",
    source: { file: "slides", ref: "53" }
  },

  {
    id: "L7-011", level: 7, difficulty: "medium", type: "match",
    prompt: "Match each oxidation pathway to what it does.",
    options: {
      left: ["Mitochondrial β-oxidation", "α-Oxidation", "ω-Oxidation", "Peroxisomal β-oxidation"],
      right: ["Removes 2-carbon units", "Removes one carbon at a time", "Makes dicarboxylic acids", "Shortens very long chains"]
    },
    answer: [0, 1, 2, 3],
    explanation: "Four pathways handle different fatty acids. Mitochondrial β-oxidation is the main one.",
    source: { file: "mcq", ref: "75" }
  },

  {
    id: "L7-012", level: 7, difficulty: "medium", type: "sort",
    prompt: "Peroxisome or endoplasmic reticulum (ER)?",
    options: {
      groups: ["Peroxisome", "ER"],
      items: ["Oxidizing the terminal methyl end", "α-Oxidation", "Phytanic acid breakdown", "Making dicarboxylic acids", "ω-Oxidation", "Shortening very long chains"]
    },
    answer: [1, 0, 0, 1, 1, 0],
    explanation: "Peroxisomes handle branched and very long chains. The ER carries out ω-oxidation.",
    source: { file: "mcq", ref: "77" }
  },

  {
    id: "L7-013", level: 7, difficulty: "medium", type: "sort",
    prompt: "Does it stimulate or inhibit lipolysis?",
    options: {
      groups: ["Stimulates", "Inhibits"],
      items: ["Insulin", "Epinephrine", "Cortisol", "Glucagon", "Fed state"]
    },
    answer: [1, 0, 0, 0, 1],
    explanation: "Fasting and exercise hormones release fat from stores. Insulin in the fed state keeps it stored.",
    source: { file: "slides", ref: "51" }
  },

  {
    id: "L7-014", level: 7, difficulty: "medium", type: "mcq",
    prompt: "What is the role of carnitine?",
    options: ["Moves ketone bodies into red blood cells", "Moves free fatty acids through the blood", "Moves acyl groups into mitochondria", "Moves cholesterol from tissues to the liver"],
    answer: 2,
    explanation: "Long-chain acyl groups cannot cross into mitochondria on their own. The carnitine shuttle carries them in for β-oxidation.",
    source: { file: "mcq", ref: "73" }
  },

  {
    id: "L7-015", level: 7, difficulty: "medium", type: "mcq",
    prompt: "What does β-oxidation produce?",
    options: ["Acetyl-CoA, NADH and FADH₂", "Glucose, ATP and oxygen", "Lactate, GTP and urea", "Malonyl-CoA and NADPH"],
    answer: 0,
    explanation: "Acetyl-CoA goes to the Krebs cycle or ketone bodies. NADH and FADH₂ drive oxidative phosphorylation.",
    source: { file: "mcq", ref: "74" }
  },

  {
    id: "L7-016", level: 7, difficulty: "medium", type: "wordbank",
    prompt: "A monounsaturated fatty acid has ___ double bond. A polyunsaturated fatty acid has ___ double bonds.",
    options: ["zero", "one", "two or more"],
    answer: [1, 2],
    explanation: "Mono- means one and poly- means many. Oleic acid is monounsaturated and linoleic acid is polyunsaturated.",
    source: { file: "mcq", ref: "69" }
  },

  {
    id: "L7-017", level: 7, difficulty: "medium", type: "sort",
    prompt: "Essential or non-essential fatty acid?",
    options: {
      groups: ["Essential", "Non-essential"],
      items: ["Oleic acid", "Palmitic acid", "α-Linolenic acid", "Linoleic acid"]
    },
    answer: [1, 1, 0, 0],
    explanation: "The body cannot make linoleic and α-linolenic acids. It can make palmitic and oleic acids.",
    source: { file: "slides", ref: "55" }
  },

  {
    id: "L7-018", level: 7, difficulty: "medium", type: "mcq",
    prompt: "What does lipolysis release from triglycerides?",
    options: ["Glucose and amino acids", "Ketone bodies and lactate", "Cholesterol, phospholipids and bile salts", "Free fatty acids and glycerol"],
    answer: 3,
    explanation: "Lipolysis breaks triglycerides in adipose tissue into free fatty acids and glycerol.",
    source: { file: "mcq", ref: "66" }
  },

  {
    id: "L7-019", level: 7, difficulty: "medium", type: "mcq",
    prompt: "Fatty acids are used to make eicosanoids. Which one is an eicosanoid?",
    options: ["Cholecystokinin", "Prostaglandin", "Hemoglobin", "Glucagon"],
    answer: 1,
    explanation: "Eicosanoids are signaling molecules: prostaglandins, leukotrienes and thromboxanes.",
    source: { file: "slides", ref: "56" }
  },

  {
    id: "L7-020", level: 7, difficulty: "medium", type: "truefalse",
    prompt: "ω-Oxidation is normally the main pathway for burning fatty acids.",
    answer: false,
    explanation: "ω-Oxidation is normally a minor pathway. It increases when β-oxidation is defective.",
    source: { file: "slides", ref: "63" }
  },

  {
    id: "L7-021", level: 7, difficulty: "medium", type: "order",
    prompt: "From fat store to fuel: put the steps in order.",
    options: ["Lipolysis frees fatty acids", "Albumin carries them in blood", "They become acyl-CoA in the cytoplasm", "Carnitine shuttle brings them in", "β-Oxidation makes acetyl-CoA"],
    answer: [0, 1, 2, 3, 4],
    explanation: "Fat leaves adipose tissue, travels on albumin, is activated to acyl-CoA, enters the mitochondria and is then oxidized.",
    source: { file: "slides", ref: "60" }
  },

  {
    id: "L7-022", level: 7, difficulty: "medium", type: "mcq",
    prompt: "What can happen to acetyl-CoA from fatty acid oxidation?",
    options: ["Glucose or glycogen synthesis", "Alanine or urea synthesis", "Krebs cycle or ketone bodies", "Lactate or ethanol synthesis"],
    answer: 2,
    explanation: "It enters the Krebs cycle for energy or is used to make ketone bodies. It cannot be turned into glucose.",
    source: { file: "slides", ref: "61" }
  },

  {
    id: "L7-023", level: 7, difficulty: "medium", type: "wordbank",
    prompt: "Palmitic acid has 16 carbons, so it is a ___-chain fatty acid. It has no double bonds, so it is ___.",
    options: ["medium", "long", "short", "polyunsaturated", "saturated"],
    answer: [1, 4],
    explanation: "Long-chain means 13–21 carbons in this course, and no double bonds means saturated.",
    source: { file: "slides", ref: "53" }
  },

  {
    id: "L7-024", level: 7, difficulty: "hard", type: "mcq",
    prompt: "An adult has retinitis pigmentosa, nerve problems and high phytanic acid. Which pathway is defective?",
    options: ["α-Oxidation", "ω-Oxidation", "Mitochondrial β-oxidation", "Ketogenesis"],
    answer: 0,
    explanation: "This is Refsum disease. Without α-oxidation, branched phytanic acid builds up.",
    source: { file: "mcq", ref: "76" }
  },

  {
    id: "L7-025", level: 7, difficulty: "hard", type: "mcq",
    prompt: "A baby has developmental problems, nerve damage and high very-long-chain fatty acids. Which disease fits?",
    options: ["Refsum disease", "MCAD deficiency", "Diabetic ketoacidosis", "Zellweger syndrome"],
    answer: 3,
    explanation: "In Zellweger syndrome, peroxisomal β-oxidation fails, so very-long-chain fatty acids accumulate.",
    source: { file: "mcq", ref: "79" }
  },

  {
    id: "L7-026", level: 7, difficulty: "hard", type: "mcq",
    prompt: "Why can phytanic acid not go straight into β-oxidation?",
    options: ["Its chain is far too short", "Its branches get in the way", "It has too many double bonds", "It cannot enter peroxisomes"],
    answer: 1,
    explanation: "Phytanic acid is a branched-chain fatty acid. α-Oxidation must deal with the branch first.",
    source: { file: "slides", ref: "62" }
  },

  {
    id: "L7-027", level: 7, difficulty: "hard", type: "mcq",
    prompt: "A child with MCAD deficiency has dicarboxylic acids in the urine. Which pathway has become more active?",
    options: ["α-Oxidation", "Lipogenesis", "ω-Oxidation", "Glycogenesis"],
    answer: 2,
    explanation: "When β-oxidation of medium chains is impaired, more ω-oxidation occurs, and it makes dicarboxylic acids.",
    source: { file: "slides", ref: "63" }
  },

  {
    id: "L7-028", level: 7, difficulty: "hard", type: "mcq",
    prompt: "A patient has a severe carnitine deficiency. Which fuel can their muscles not burn properly?",
    options: ["Long-chain fatty acids", "Glucose from the blood", "Ketone bodies from the liver", "Glycogen stored in muscle"],
    answer: 0,
    explanation: "Without carnitine, long-chain acyl groups cannot enter the mitochondria for β-oxidation. The other fuels do not need it.",
    source: { file: "slides", ref: "60" }
  },

  {
    id: "L7-029", level: 7, difficulty: "hard", type: "mcq",
    prompt: "Palmitic acid has 16 carbons. How many acetyl-CoA does complete β-oxidation give?",
    options: ["16", "7", "4", "8"],
    answer: 3,
    explanation: "Each acetyl-CoA has 2 carbons, so 16 ÷ 2 = 8. It takes only 7 rounds, because the last round gives two acetyl-CoA.",
    source: { file: "slides", ref: "59" }
  },

  {
    id: "L7-030", level: 7, difficulty: "hard", type: "mcq",
    prompt: "Overnight, insulin falls and glucagon rises. What happens in adipose tissue?",
    options: ["Triglycerides are built up and stored", "Fatty acids and glycerol are released", "Glycogen is released into the blood", "Glucose is turned into cholesterol"],
    answer: 1,
    explanation: "Glucagon stimulates lipolysis, and low insulin removes the brake, so stored fat is released as fatty acids and glycerol.",
    source: { file: "slides", ref: "51" }
  },

  {
    id: "L7-031", level: 7, difficulty: "hard", type: "mcq",
    prompt: "Where is a 26-carbon fatty acid oxidized?",
    options: ["Mitochondria, then peroxisomes", "Cytoplasm, then the nucleus", "Peroxisomes, then mitochondria", "ER, then the Golgi apparatus"],
    answer: 2,
    explanation: "It is a very-long-chain fatty acid. Peroxisomes shorten it first, and mitochondria finish the job.",
    source: { file: "mcq", ref: "78" }
  },

  {
    id: "L7-032", level: 7, difficulty: "hard", type: "sort",
    prompt: "Refsum disease or Zellweger syndrome?",
    options: {
      groups: ["Refsum", "Zellweger"],
      items: ["Only α-oxidation is defective", "Peroxisomal β-oxidation is defective", "Very-long-chain fatty acids build up", "Very-long-chain fatty acids stay normal", "Developmental abnormalities", "Helped by a diet low in phytanic acid"]
    },
    answer: [0, 1, 1, 0, 1, 0],
    explanation: "Refsum is a problem with branched chains. Zellweger is a problem with very long chains.",
    source: { file: "slides", ref: "64" }
  },

  {
    id: "L7-033", level: 7, difficulty: "hard", type: "match",
    prompt: "Match each defect to its result.",
    options: {
      left: ["No carnitine shuttle", "MCAD deficiency", "No α-oxidation", "No peroxisomal β-oxidation"],
      right: ["Long-chain acyl-CoA stays in the cytoplasm", "More ω-oxidation", "Phytanic acid builds up", "Very-long-chain fatty acids build up"]
    },
    answer: [0, 1, 2, 3],
    explanation: "When one pathway is blocked, its substrate builds up or another pathway takes over.",
    source: { file: "slides", ref: "63" }
  },

  {
    id: "L7-034", level: 7, difficulty: "hard", type: "mcq",
    prompt: "A drug blocks lipolysis. Which gluconeogenesis source becomes scarce?",
    options: ["Glycerol", "Lactate", "Alanine", "Pyruvate"],
    answer: 0,
    explanation: "Glycerol comes from triglyceride breakdown. Lactate and alanine come from glycolysis and muscle protein.",
    source: { file: "slides", ref: "51" }
  },

  // ===== Level 8: Ketone Canyon =====

  {
    id: "L8-001", level: 8, difficulty: "easy", type: "mcq",
    prompt: "Which organ makes ketone bodies?",
    options: ["Muscle", "Brain", "Heart", "Liver"],
    answer: 3,
    explanation: "Ketone bodies are made in liver mitochondria and used by other tissues.",
    source: { file: "slides", ref: "66" }
  },

  {
    id: "L8-002", level: 8, difficulty: "easy", type: "mcq",
    prompt: "Which of these is a ketone body?",
    options: ["Oxaloacetate", "Acetoacetate", "Mevalonate", "Malonyl-CoA"],
    answer: 1,
    explanation: "The three ketone bodies are acetoacetate, β-hydroxybutyrate and acetone.",
    source: { file: "mcq", ref: "80" }
  },

  {
    id: "L8-003", level: 8, difficulty: "easy", type: "mcq",
    prompt: "Where in the cell are fatty acids made?",
    options: ["Mitochondrial matrix", "Nucleus", "Cytoplasm", "Peroxisome"],
    answer: 2,
    explanation: "Fatty acid synthesis occurs in the cytoplasm, mainly in the liver. β-Oxidation is in the mitochondria.",
    source: { file: "mcq", ref: "87" }
  },

  {
    id: "L8-004", level: 8, difficulty: "easy", type: "truefalse",
    prompt: "The liver can use the ketone bodies it makes as its own fuel.",
    answer: false,
    explanation: "The liver lacks the enzyme thiophorase, so it exports ketone bodies for other tissues to use.",
    source: { file: "slides", ref: "69" }
  },

  {
    id: "L8-005", level: 8, difficulty: "easy", type: "mcq",
    prompt: "Which vitamin does acetyl-CoA carboxylase need?",
    options: ["Biotin", "Vitamin C", "Vitamin D", "Folic acid"],
    answer: 0,
    explanation: "Biotin (vitamin B7) is the cofactor of acetyl-CoA carboxylase.",
    source: { file: "slides", ref: "75" }
  },

  {
    id: "L8-006", level: 8, difficulty: "easy", type: "mcq",
    prompt: "Which enzyme do statins inhibit?",
    options: ["HMG-CoA synthase", "Acetyl-CoA carboxylase", "Thiophorase", "HMG-CoA reductase"],
    answer: 3,
    explanation: "Statins are competitive inhibitors of HMG-CoA reductase, the key enzyme of cholesterol synthesis.",
    source: { file: "mcq", ref: "91" }
  },

  {
    id: "L8-007", level: 8, difficulty: "easy", type: "truefalse",
    prompt: "HDL carries cholesterol from the tissues back to the liver.",
    answer: true,
    explanation: "This is called reverse cholesterol transport. VLDL and LDL carry cholesterol toward the tissues.",
    source: { file: "mcq", ref: "94" }
  },

  {
    id: "L8-008", level: 8, difficulty: "easy", type: "mcq",
    prompt: "What is the main starting material for cholesterol synthesis?",
    options: ["Glycerol", "Acetyl-CoA", "Alanine", "Lactate"],
    answer: 1,
    explanation: "Cholesterol is built from acetyl-CoA, using NADPH and ATP.",
    source: { file: "slides", ref: "77" }
  },

  {
    id: "L8-009", level: 8, difficulty: "easy", type: "wordbank",
    prompt: "Making ketone bodies is called ___. Using them for energy is called ___.",
    options: ["lipolysis", "ketolysis", "lipogenesis", "ketogenesis"],
    answer: [3, 1],
    explanation: "-genesis means making and -lysis means breaking down.",
    source: { file: "slides", ref: "67" }
  },

  {
    id: "L8-010", level: 8, difficulty: "medium", type: "match",
    prompt: "Match each pathway to its rate-limiting enzyme.",
    options: {
      left: ["Ketone body synthesis", "Fatty acid synthesis", "Cholesterol synthesis"],
      right: ["HMG-CoA synthase", "Acetyl-CoA carboxylase", "HMG-CoA reductase"]
    },
    answer: [0, 1, 2],
    explanation: "Synthase makes HMG-CoA for ketone bodies. Reductase turns HMG-CoA into mevalonate for cholesterol.",
    source: { file: "mcq", ref: "82" }
  },

  {
    id: "L8-011", level: 8, difficulty: "medium", type: "order",
    prompt: "Make ketone bodies! Put the molecules in order.",
    options: ["Acetyl-CoA", "Acetoacetyl-CoA", "HMG-CoA", "Acetoacetate", "β-Hydroxybutyrate"],
    answer: [0, 1, 2, 3, 4],
    explanation: "Acetoacetate is the first ketone body formed. It can then become β-hydroxybutyrate or acetone.",
    source: { file: "slides", ref: "70" }
  },

  {
    id: "L8-012", level: 8, difficulty: "medium", type: "sort",
    prompt: "β-Oxidation or fatty acid synthesis?",
    options: {
      groups: ["β-Oxidation", "Fatty acid synthesis"],
      items: ["Needs NADPH", "Makes NADH and FADH₂", "Uses the citrate shuttle", "In the mitochondria", "Uses the carnitine shuttle", "In the cytoplasm"]
    },
    answer: [1, 0, 1, 0, 0, 1],
    explanation: "The two pathways have different locations, shuttles and electron carriers.",
    source: { file: "slides", ref: "73" }
  },

  {
    id: "L8-013", level: 8, difficulty: "medium", type: "sort",
    prompt: "Does it activate or inhibit acetyl-CoA carboxylase?",
    options: {
      groups: ["Activates", "Inhibits"],
      items: ["Insulin", "Palmitoyl-CoA", "Glucagon", "Citrate"]
    },
    answer: [0, 1, 1, 0],
    explanation: "Insulin and citrate signal plenty of fuel. Palmitoyl-CoA is the product, so it slows its own production.",
    source: { file: "mcq", ref: "89" }
  },

  {
    id: "L8-014", level: 8, difficulty: "medium", type: "match",
    prompt: "Match each cholesterol-linked product to its role or type.",
    options: {
      left: ["Cholesterol in membranes", "Bile salts", "Cortisol", "Vitamin D"],
      right: ["Controls fluidity and stability", "Help digest and absorb fat", "Steroid hormone", "Made in skin with UV light"]
    },
    answer: [0, 1, 2, 3],
    explanation: "Cholesterol is needed for membranes, bile acids, steroid hormones and vitamin D.",
    source: { file: "mcq", ref: "93" }
  },

  {
    id: "L8-015", level: 8, difficulty: "medium", type: "mcq",
    prompt: "What is a major source of NADPH for fatty acid synthesis?",
    options: ["Electron transport chain", "β-Oxidation", "Pentose phosphate pathway", "Ketolysis"],
    answer: 2,
    explanation: "NADPH comes from the pentose phosphate pathway and from malic enzyme.",
    source: { file: "slides", ref: "74" }
  },

  {
    id: "L8-016", level: 8, difficulty: "medium", type: "mcq",
    prompt: "When is fatty acid synthesis most active?",
    options: ["Fed state, high insulin", "Fasting, high glucagon", "Exercise, high epinephrine", "Starvation, high cortisol"],
    answer: 0,
    explanation: "Lipogenesis is favored in the fed state, when glucose is abundant and insulin is high.",
    source: { file: "mcq", ref: "86" }
  },

  {
    id: "L8-017", level: 8, difficulty: "medium", type: "truefalse",
    prompt: "Insulin increases ketogenesis by speeding up lipolysis.",
    answer: false,
    explanation: "Insulin suppresses lipolysis, so fewer fatty acids reach the liver and ketogenesis falls. Glucagon and epinephrine do the opposite.",
    source: { file: "mcq", ref: "85" }
  },

  {
    id: "L8-018", level: 8, difficulty: "medium", type: "mcq",
    prompt: "Which missing enzyme stops the liver from using ketone bodies?",
    options: ["Thiolase", "HMG-CoA lyase", "HMG-CoA synthase", "Thiophorase"],
    answer: 3,
    explanation: "Thiophorase activates acetoacetate to acetoacetyl-CoA. It is present in extrahepatic tissues but not in the liver.",
    source: { file: "mcq", ref: "84" }
  },

  {
    id: "L8-019", level: 8, difficulty: "medium", type: "sort",
    prompt: "Does it activate or inhibit HMG-CoA reductase?",
    options: {
      groups: ["Activates", "Inhibits"],
      items: ["Statins", "Glucagon", "High cell cholesterol", "Low cell cholesterol", "Insulin"]
    },
    answer: [1, 1, 1, 0, 0],
    explanation: "The cell makes cholesterol when it is fed and low on cholesterol. Statins block the enzyme directly.",
    source: { file: "mcq", ref: "92" }
  },

  {
    id: "L8-020", level: 8, difficulty: "medium", type: "truefalse",
    prompt: "The brain can switch to using ketones after about 3 days of fasting.",
    answer: true,
    explanation: "Using ketones reduces the brain's need for glucose, which spares protein.",
    source: { file: "slides", ref: "68" }
  },

  {
    id: "L8-021", level: 8, difficulty: "medium", type: "wordbank",
    prompt: "In the rate-limiting step of fatty acid synthesis, ___ is converted to ___.",
    options: ["acetyl-CoA", "HMG-CoA", "mevalonate", "malonyl-CoA"],
    answer: [0, 3],
    explanation: "Acetyl-CoA carboxylase does this step and needs biotin.",
    source: { file: "mcq", ref: "88" }
  },

  {
    id: "L8-022", level: 8, difficulty: "medium", type: "mcq",
    prompt: "Where in the cell is cholesterol made?",
    options: ["Mitochondria and nucleus", "Cytoplasm and smooth ER", "Peroxisomes and Golgi", "Lysosomes and rough ER"],
    answer: 1,
    explanation: "Cholesterol synthesis occurs in the cytoplasm and smooth endoplasmic reticulum, mostly in the liver.",
    source: { file: "mcq", ref: "90" }
  },

  {
    id: "L8-023", level: 8, difficulty: "medium", type: "mcq",
    prompt: "What does the protein SREBP do?",
    options: ["Carries cholesterol in the blood", "Moves fatty acids into mitochondria", "Senses cholesterol, controls genes", "Breaks ketone bodies into acetyl-CoA"],
    answer: 2,
    explanation: "SREBP senses the cell's cholesterol level and controls transcription of genes for cholesterol synthesis.",
    source: { file: "slides", ref: "79" }
  },

  {
    id: "L8-024", level: 8, difficulty: "medium", type: "mcq",
    prompt: "Which one does NOT promote ketogenesis?",
    options: ["A high-carbohydrate meal", "Prolonged fasting", "Uncontrolled diabetes", "A low-carbohydrate diet"],
    answer: 0,
    explanation: "A high-carbohydrate meal raises insulin, which suppresses ketogenesis. The other three all promote it.",
    source: { file: "mcq", ref: "81" }
  },

  {
    id: "L8-025", level: 8, difficulty: "hard", type: "mcq",
    prompt: "A patient with type 1 diabetes stops insulin. Their blood is acidic and full of ketones. What is this?",
    options: ["Familial hypercholesterolemia", "Von Gierke disease", "An insulin overdose", "Diabetic ketoacidosis"],
    answer: 3,
    explanation: "Without insulin, lipolysis and ketogenesis run unchecked. The excess ketone bodies make the blood acidic (DKA).",
    source: { file: "slides", ref: "65" }
  },

  {
    id: "L8-026", level: 8, difficulty: "hard", type: "mcq",
    prompt: "A man of 32 has a heart attack. He and his father both have very high LDL. What is most likely defective?",
    options: ["Thiophorase", "LDL receptor", "Glucose-6-phosphatase", "Carnitine shuttle"],
    answer: 1,
    explanation: "This is familial hypercholesterolemia. A genetic LDL receptor defect causes very high LDL and premature heart disease.",
    source: { file: "mcq", ref: "95" }
  },

  {
    id: "L8-027", level: 8, difficulty: "hard", type: "mcq",
    prompt: "A patient starts taking a statin. Which molecule is made more slowly as a direct result?",
    options: ["HMG-CoA", "Malonyl-CoA", "Mevalonate", "Acetoacetate"],
    answer: 2,
    explanation: "Statins inhibit HMG-CoA reductase, the enzyme that turns HMG-CoA into mevalonate.",
    source: { file: "mcq", ref: "91" }
  },

  {
    id: "L8-028", level: 8, difficulty: "hard", type: "mcq",
    prompt: "A liver cell already has plenty of cholesterol. How does it respond?",
    options: ["HMG-CoA reductase slows down", "HMG-CoA reductase speeds up", "More mevalonate is produced", "It changes cholesterol to glucose"],
    answer: 0,
    explanation: "High intracellular cholesterol inhibits HMG-CoA reductase, so the cell makes less.",
    source: { file: "mcq", ref: "92" }
  },

  {
    id: "L8-029", level: 8, difficulty: "hard", type: "mcq",
    prompt: "Muscle cells lose their thiophorase. What can they no longer do well?",
    options: ["Make lactate", "Oxidize fatty acids", "Break down glycogen", "Use ketone bodies"],
    answer: 3,
    explanation: "Thiophorase is needed for ketolysis. Without it, muscle would be like the liver, unable to use ketone bodies.",
    source: { file: "slides", ref: "69" }
  },

  {
    id: "L8-030", level: 8, difficulty: "hard", type: "mcq",
    prompt: "In a long fast, how do ketone bodies help to save muscle?",
    options: ["Ketones are built into new muscle protein", "Less amino acid is needed to make glucose", "Ketones bring insulin back to fed levels", "Ketones are turned into glucose by muscle"],
    answer: 1,
    explanation: "When the brain burns ketones it needs less glucose, so less muscle protein is broken down for gluconeogenesis.",
    source: { file: "mcq", ref: "83" }
  },

  {
    id: "L8-031", level: 8, difficulty: "hard", type: "mcq",
    prompt: "A patient has a severe biotin deficiency. Which reaction slows down?",
    options: ["HMG-CoA → mevalonate", "HMG-CoA → acetoacetate", "Acetyl-CoA → malonyl-CoA", "Acetoacetate → acetone"],
    answer: 2,
    explanation: "Acetyl-CoA carboxylase needs biotin, so the first step of fatty acid synthesis slows down.",
    source: { file: "slides", ref: "75" }
  },

  {
    id: "L8-032", level: 8, difficulty: "hard", type: "mcq",
    prompt: "Palmitoyl-CoA builds up in a liver cell. What happens to fatty acid synthesis?",
    options: ["It slows, as ACC is inhibited", "It speeds up, as ACC is activated", "It moves into the mitochondria", "It switches to making glucose"],
    answer: 0,
    explanation: "Palmitoyl-CoA inhibits acetyl-CoA carboxylase (ACC). This is feedback inhibition by the end product.",
    source: { file: "slides", ref: "75" }
  },

  {
    id: "L8-033", level: 8, difficulty: "hard", type: "match",
    prompt: "Match each finding to the most likely condition.",
    options: {
      left: ["Inherited, very high LDL", "No insulin, excess ketones", "Excess cholesterol in bile"],
      right: ["Familial hypercholesterolemia", "Diabetic ketoacidosis", "Gallstones"]
    },
    answer: [0, 1, 2],
    explanation: "An LDL receptor defect raises LDL, a lack of insulin drives ketone production, and excess cholesterol in bile can form stones.",
    source: { file: "slides", ref: "80" }
  },

  {
    id: "L8-034", level: 8, difficulty: "hard", type: "order",
    prompt: "How does extra glucose become fat? Put the steps in order.",
    options: ["Glucose becomes pyruvate", "Pyruvate becomes acetyl-CoA", "Citrate shuttle exports acetyl units", "Acetyl-CoA becomes malonyl-CoA", "The fatty acid chain grows"],
    answer: [0, 1, 2, 3, 4],
    explanation: "Acetyl-CoA forms in the mitochondria, leaves as citrate and becomes malonyl-CoA in the cytoplasm for fatty acid synthesis.",
    source: { file: "slides", ref: "74" }
  },

  {
    id: "L8-035", level: 8, difficulty: "hard", type: "sort",
    prompt: "HMG-CoA has two possible fates. Which pathway does each clue belong to?",
    options: {
      groups: ["Ketone bodies", "Cholesterol"],
      items: ["Favored by insulin", "Favored by glucagon", "HMG-CoA reductase", "Liver mitochondria", "Smooth ER", "HMG-CoA lyase"]
    },
    answer: [1, 0, 1, 0, 1, 0],
    explanation: "In liver mitochondria, HMG-CoA lyase makes acetoacetate. In the cytoplasm and smooth ER, HMG-CoA reductase makes mevalonate.",
    source: { file: "slides", ref: "70" }
  },
];

// Lets Node (the validator and the tests) read this same file.
if (typeof module !== "undefined" && module.exports) module.exports = QUESTIONS;
