/* Section E: Alcohol Metabolism (310869 Alcohol metabolism-MED_cellbio_2026.pdf, 44 pp.) */
CVS.add({
  id: "E",
  short: "Alcohol",
  title: "Alcohol Metabolism",
  kind: "Lecture",
  blurb: "Standard drinks & first-pass metabolism, ADH/ALDH2 East Asian flushing variant, chronic MEOS/CYP2E1 induction & ROS, high NADH/NAD⁺ acute metabolic derangements, and methanol/isopropanol toxicity.",
  items: [
    { t: "c", id: "E-C1", title: "Standard Drinks, Absorption & First-Pass Elimination", src: "Alcohol slides p.7–13",
      html: CVS.fig("e-pathways", "Three hepatic ethanol oxidation routes: cytosolic, microsomal, and peroxisomal", "alc", 14) },
    { t: "q", id: "E1", src: "Alcohol slides p.7–13", core: false,
      q: "A glass contains 100 mL of wine with 12% ABV. How many alcohol units does it contain, and approximately how fast is BAC eliminated in a moderate drinker?",
      o: [
        "1.2 units; ~15 mg% per hour (~1 standard drink/hour)",
        "12 units; ~50 mg% per hour",
        "0.12 units; ~5 mg% per hour",
        "2.4 units; ~35 mg% per hour"
      ],
      a: 0,
      ex: "Units = ABV (%) × volume (mL) ÷ 1,000 = 12 × 100 ÷ 1,000 = 1.2 units (Thailand standard drink = 10 g pure alcohol; US = 14 g; 1 g alcohol = 7 kcal). Average BAC elimination is ~15 mg%/h (range 10–35 mg%/h, ~1 standard drink/h)." },

    { t: "c", id: "E-C2", title: "ADH/ALDH2 Pathway & East Asian Flushing Response", src: "Alcohol slides p.14–21",
      html: CVS.fig("e-aldh2", "Normal mitochondrial dehydrogenase vs East Asian flushing variant", "alc", 21) },
    { t: "q", id: "E2", src: "AC77 · AC81", core: true, keep: true,
      q: "A 30-year-old East Asian man experiences facial flushing after moderate alcohol intake. Which enzyme is likely to be deficient?",
      o: [
        "Alcohol dehydrogenase",
        "Aldehyde dehydrogenase",
        "Cytochrome P450 2E1",
        "Glucose 6-phosphate dehydrogenase",
        "Catalase"
      ],
      a: 1,
      ex: "Many East Asians carry the low-activity mitochondrial ALDH2*2 variant, blocking oxidation of toxic acetaldehyde → non-toxic acetate. Acetaldehyde accumulates → vasodilation (facial flushing), tachycardia, nausea, and elevated esophageal cancer risk. AC77 asked which enzyme variant causes facial flushing after drinking and keyed ALDH." },
    { t: "q", id: "E3", src: "AC80", core: true, keep: true,
      q: "Which substance is the cause of red flushing in the faces of some Asian people?",
      o: ["Acetaldehyde", "Ethanol", "Methanol", "Acetic acid", "Acetyl-CoA"],
      a: 0,
      ex: "Acetaldehyde (the toxic intermediate produced by ADH and cleared by mitochondrial ALDH2) causes transient cutaneous vasodilation (flushing), headache, and nausea." },

    { t: "c", id: "E-C3", title: "MEOS (CYP2E1) Induction in Chronic Alcoholism & ROS Injury", src: "Alcohol slides p.15, 18, 31, 39",
      html: CVS.fig("e-meos", "Major cytosolic pathway vs inducible microsomal CYP2E1 pathway generating ROS", "alc", 15) },
    { t: "q", id: "E4", src: "AC79 · AC81", core: true, keep: true,
      q: "What is the primary enzyme used to metabolize ethanol in patients with chronic alcoholism?",
      o: ["CYP2E1", "ADH", "ALDH", "Catalase", "G6PD"],
      a: 0,
      ex: "Chronic heavy alcohol intake induces the microsomal ethanol oxidizing system (MEOS / CYP2E1 in smooth ER) by 5–10 fold, shifting high-concentration ethanol oxidation to CYP2E1 (uses NADPH + O₂ and generates ROS + acetaminophen hepatotoxicity). AC79 asked how a patient with 4 years of heavy drinking eliminates most alcohol and keyed CYP2E1 in the microsome." },
    { t: "tf", id: "E5", src: "Alcohol slide p.18 & 37", core: false,
      q: "In the brain, roughly 60% of local ethanol oxidation is performed by catalase (and CYP2E1), because abundant ALDH in the blood-brain barrier limits direct entry of systemic acetaldehyde.",
      a: true,
      ex: "True. Alcohol slide p.37 notes that ~60% of brain ethanol is oxidized locally by catalase; ethanol also crosses the placenta freely." },

    { t: "c", id: "E-C4", title: "High NADH/NAD⁺ Ratio: Hypoglycemia, Fatty Liver, Lactic Acidosis & Ketoacidosis", src: "Alcohol slides p.17, 24–30",
      html: CVS.fig("e-fatty", "Elevated reducing equivalents boost glycerol-3-P and slow β-oxidation → hepatic TG buildup", "alc", 25) +
            CVS.fig("e-hypoglc", "Low blood glucose in drinking: high NADH diverts pyruvate and OAA away from GNG", "alc", 27) +
            CVS.fig("e-lactate", "Lactic acidosis competes with renal urate transport → gout flare", "alc", 28) +
            CVS.fig("e-keto", "TCA stall in heavy fasting drinking drives acetyl-CoA into β-hydroxybutyrate", "alc", 30) },
    { t: "q", id: "E6", src: "AC80", core: true, keep: true,
      q: "Patients with alcoholism typically have an elevated NADH:NAD+ ratio. Which metabolic pathway is inhibited as a result?",
      o: [
        "Glycolysis",
        "Gluconeogenesis",
        "Glycogenesis",
        "Fatty acid synthesis",
        "Pentose phosphate pathway"
      ],
      a: 1,
      ex: "Both ADH and ALDH generate NADH, sharply raising the NADH/NAD⁺ ratio. Excess NADH shifts pyruvate → lactate and OAA → malate, starving gluconeogenesis of substrates and causing fasting alcohol-induced hypoglycemia." },
    { t: "q", id: "E7", src: "Alcohol slides p.28–29", core: true,
      q: "How does acute alcohol intoxication precipitate hyperuricemia and a gout flare?",
      o: [
        "High NADH/NAD⁺ drives pyruvate → lactate; elevated blood lactate competes with urate at renal URAT1, decreasing uric acid excretion",
        "Ethanol directly inhibits xanthine oxidase to increase uric acid",
        "Acetaldehyde breaks down thymine into uric acid",
        "High NAD⁺ stimulates renal clearance of urate"
      ],
      a: 0,
      ex: "Lactic acidosis caused by elevated NADH/NAD⁺ raises plasma lactate, which exchanges with/competes against urate at the renal organic anion transporter URAT1, reducing urinary uric acid excretion." },

    { t: "c", id: "E-C5", title: "Methanol ('Wood Alcohol') & Isopropanol Toxicity", src: "Alcohol slides p.40",
      html: CVS.fig("e-methanol", "Parallel ADH/ALDH oxidation of toxic alcohols plus clinical antidotes", "alc", 40) },
    { t: "q", id: "E8", src: "AC81", core: true, keep: true,
      q: "What is the toxic substance that comes from the ingestion of methanol?",
      o: ["Formaldehyde", "Acetaldehyde", "Acetate", "Malonate", "Lactate"],
      a: 0,
      ex: "ADH oxidizes methanol ('wood alcohol') to toxic formaldehyde, which ALDH oxidizes to formic acid → severe metabolic acidosis, retinal/optic nerve damage, and blindness. Fomepizole (or ethanol) inhibits ADH to block toxic metabolite formation." }
  ]
});
