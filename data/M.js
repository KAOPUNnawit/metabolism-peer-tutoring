/* Section M: Mineral Metabolism (040969_Mineral Metabolism-Med_cellbio_2026_version.pdf, 75 pp.) */
CVS.add({
  id: "M",
  short: "Minerals",
  title: "Mineral Metabolism",
  kind: "Lecture",
  blurb: "Macro vs trace minerals & bioavailability, Ca²⁺/PO₄³⁻ homeostasis (albumin/pH, PTH, FGF23, CKD), Mg²⁺/Na⁺/K⁺ (hypertension, K⁺-pH shift), Fe (hepcidin, hemochromatosis), Cu (ATP7B, Wilson disease), and Zn/Se/I/F.",
  items: [
    { t: "c", id: "M-C1", title: "Macro vs Trace Minerals & Bioavailability", src: "Mineral slides p.3–12",
      html: "" },
    { t: "q", id: "M1", src: "Mineral slides p.9–11", core: false,
      q: "Which factor INCREASES the intestinal bioavailability of dietary non-heme iron and calcium?",
      o: [
        "Gastric HCl acidity (plus vitamin C for iron; lactose/vitamin D for calcium)",
        "Phytate in whole-grain wheat fiber",
        "Oxalate in spinach",
        "Polyphenols in tea and excess competing divalent cations (e.g., high Zn²⁺)"
      ],
      a: 0,
      ex: "Gastric acidity dissolves minerals into absorbable forms (reduced by antacids/old age). Phytate, oxalate, polyphenols, and competing 2+ cations (e.g., excess Zn²⁺ blocking Cu²⁺) all decrease absorption." },

    { t: "c", id: "M-C2", title: "Calcium & Phosphate Homeostasis (Albumin/pH, PTH, FGF23 & CKD)", src: "Mineral slides p.15–30",
      html: CVS.fig("m-caph", "Blood pH shifts albumin binding of Ca²⁺ and alters neuromuscular excitability", "min", 17) +
            CVS.fig("m-capth", "Parathyroid response to low Ca²⁺: renal Ca²⁺ retention, calcitriol, and PO₄³⁻ excretion", "min", 21) +
            CVS.fig("m-ckdp", "Renal failure impairs phosphate excretion and suppresses calcitriol via bone hormone", "min", 29) },
    { t: "q", id: "M2", src: "AC77 · AC80", core: true, keep: true,
      q: "Which of the following causes plays a significant role in high phosphate level in chronic renal failure patients?",
      o: [
        "Decreased intestinal absorption",
        "Increased renal excretion",
        "Increased consumption of food containing high phosphate",
        "Decreased bone resorption",
        "Increased activation of vitamin D"
      ],
      a: 2,
      flag: "Primary cause of hyperphosphatemia in CKD is *decreased* renal phosphate excretion (Mineral slide p.29). Because 'decreased renal excretion' was absent from the recalled choices, PS81 keyed C by elimination: when kidneys cannot excrete phosphate, high dietary phosphate intake directly drives serum phosphate higher.",
      ex: "In chronic renal failure, impaired renal phosphate excretion means dietary phosphate cannot be cleared (A, B, D, E all contradict CKD hyperphosphatemia) → high-phosphate food intake worsens hyperphosphatemia. AC77 asked which mineral a renal-failure patient cannot take in and keyed phosphate (Mineral slide p.12 names phosphorus and magnesium as minerals to restrict; p.48 adds potassium)." },
    { t: "q", id: "M3", src: "Mineral slides p.17, 23", core: true,
      q: "Why can acute hyperventilation (respiratory alkalosis) trigger carpopedal spasm and tetany even when total serum calcium is normal?",
      o: [
        "Lower blood H⁺ frees negative COO⁻ sites on albumin to bind more Ca²⁺, lowering free ionized Ca²⁺ and raising neuromuscular irritability",
        "Alkalosis causes bone to absorb excess H⁺ and release toxic Mg²⁺",
        "Alkalosis stimulates sudden PTH oversecretion",
        "Lower H⁺ directly blocks renal calcium reabsorption"
      ],
      a: 0,
      ex: "H⁺ and Ca²⁺ compete for negatively charged carboxyl groups on albumin. In alkalosis (↓ H⁺), more Ca²⁺ binds albumin → active ionized Ca²⁺ falls → neuromuscular irritability rises (tetany)." },

    { t: "c", id: "M-C3", title: "Magnesium, Sodium (Hypertension & RAAS) & Potassium (Acid–Base Shifts)", src: "Mineral slides p.32–48",
      html: CVS.fig("m-raas", "RAAS sodium/water retention vs high dietary Na⁺ causing hypertension", "min", 37) +
            CVS.fig("m-kph", "Blood pH shifts potassium across cell membranes (hyper- vs hypokalemia)", "min", 46) },
    { t: "q", id: "M4", src: "AC81", core: true, keep: true,
      q: "What is the mechanism of high sodium intake that leads to hypertension?",
      o: [
        "Extracellular fluid retention leading to increased cardiac output",
        "Increase renin secretion from juxtaglomerular cell",
        "Decreased plasma osmolarity shifting water into cells",
        "Direct inhibition of vascular smooth muscle tone"
      ],
      a: 0,
      flag: "AC81 only recalled choices A and B (ไม่มีข้อมูลตัวเลือกอื่น); distractors C–D were added for practice.",
      ex: "High Na⁺ (major ECF cation) expands extracellular/intravascular fluid volume by osmotic water retention → higher venous return and cardiac output → hypertension. High Na⁺ actually *suppresses* renin release." },
    { t: "tf", id: "M5", src: "Mineral slides p.34, 46", core: false,
      q: "Severe hypomagnesemia impairs PTH secretion (causing secondary hypocalcemia and hypokalemia), while metabolic acidosis causes K⁺ to shift from ICF into ECF (hyperkalemia).",
      a: true,
      ex: "True. 'Low Mg²⁺ drags Ca²⁺ and K⁺ down with it' (slide p.34); in acidosis, excess ECF H⁺ enters cells in exchange for K⁺ exiting into blood → hyperkalemia (slide p.46)." },

    { t: "c", id: "M-C4", title: "Iron Absorption, Recycling, Hepcidin & Hemochromatosis", src: "Mineral slides p.51–60",
      html: CVS.fig("m-fe", "Duodenal enterocyte iron uptake, intracellular storage, export, and plasma transport", "min", 54) +
            CVS.fig("m-hepcidin", "Hepatic peptide control of basolateral iron export in iron overload vs inflammation", "min", 55) },
    { t: "q", id: "M6", src: "AC81", core: true, keep: true,
      q: "Which of the following is the etiology of hereditary hemochromatosis?",
      o: [
        "Hepcidin deficiency leading to increased iron plasma intake",
        "Excess ferritin degradation in macrophages",
        "Overexpression of hepcidin blocking DMT1",
        "Deficiency of intestinal ferroportin"
      ],
      a: 0,
      flag: "AC81 only recalled choices A and B (ไม่มีข้อมูลตัวเลือกอื่น); distractors C–D were added for practice.",
      ex: "Hereditary hemochromatosis (85% HFE C282Y mutation) causes hepcidin deficiency → ferroportin is not degraded → uncontrolled intestinal iron absorption and macrophage iron release → iron overload (↑ ferritin, ↑ serum Fe, ↑ transferrin saturation)." },
    { t: "q", id: "M7", src: "AC80", core: false, keep: true,
      q: "What is the cause of abnormal plasma iron level in patients with hemochromatosis?",
      o: [
        "Deficiency in hepcidin",
        "Decreased functional activity of ferroportin",
        "Decreased iron storage in ferritin",
        "Decreased transferrin saturation",
        "Deficiency in intestinal iron absorption"
      ],
      a: 0,
      ex: "Same mechanism as AC81: hepcidin normally inhibits/degrades ferroportin; hepcidin deficiency leaves ferroportin constitutively active → excessive iron entry into plasma." },

    { t: "c", id: "M-C5", title: "Copper Metabolism, Ceruloplasmin & Wilson Disease (ATP7B)", src: "Mineral slides p.62–65",
      html: CVS.fig("m-atp7b", "Hepatocyte Golgi copper transporter: plasma loading and canalicular export", "min", 63) +
            CVS.fig("m-wilson", "Corneal copper ring and hepatic/brain copper overload", "min", 65) },
    { t: "q", id: "M8", src: "AC81", core: true, keep: true,
      q: "In Wilson disease, which of the following process of ATP7B is inhibited?",
      o: [
        "Retrograde transport from endosome to Golgi",
        "Anterograde transport from Golgi to cell membrane",
        "Absorption of dietary copper across gastric mucosa",
        "Binding of copper to plasma albumin in portal blood"
      ],
      a: 1,
      flag: "AC81 only recalled choices A and B (ไม่มีข้อมูลตัวเลือกอื่น); distractors C–D were added for practice.",
      ex: "In hepatocytes, ATP7B transfers copper into apoceruloplasmin in the Golgi and mediates anterograde vesicular transport of excess copper from the Golgi to the bile-canalicular plasma membrane for biliary excretion (the ONLY physiological route of Cu elimination). Mutated ATP7B → ↓ serum ceruloplasmin, ↑ hepatic/brain/corneal Cu (Kayser–Fleischer rings)." },

    { t: "c", id: "M-C6", title: "Zinc, Selenium, Iodine & Fluoride", src: "Mineral slides p.67–73",
      html: "" },
    { t: "q", id: "M9", src: "Mineral slides p.68–73", core: false,
      q: "Which trace mineral pairing with its key biochemical function or clinical disorder is CORRECT?",
      o: [
        "Selenium → glutathione peroxidase · Iodine → T3/T4 (cretinism/goiter) · Zinc → ADH & insulin storage",
        "Selenium → ceruloplasmin · Iodine → superoxide dismutase · Fluoride → heme synthesis",
        "Zinc → thyroid hormone backbone · Copper → glutathione peroxidase · Fluoride → visual pigment",
        "Iodine → collagen cross-linking · Selenium → carbonic anhydrase · Zinc → calcitriol synthesis"
      ],
      a: 0,
      ex: "Se is essential for glutathione peroxidase; I is part of T3/T4 (deficiency → cretinism in fetus, goiter); Zn is a cofactor for ADH, carbonic anhydrase, LDH, SOD, and insulin crystallization; F forms acid-resistant hydroxyfluorapatite (excess → dental fluorosis)." }
  ]
});
