/* Section C: Carbohydrate Metabolism (280869_Carbohydrate Metabolism_2025 (SP) (1).pdf, 70 pp.) */
CVS.add({
  id: "C",
  short: "Carbs",
  title: "Carbohydrate Metabolism",
  kind: "Lecture",
  blurb: "Monosaccharides, epimers, GAGs & HbA1c, glycolysis & PFK-1 regulation, PDH & TCA cycle, gluconeogenesis, glycogen metabolism, PPP/NADPH, fructose, galactosemia, and GLUTs.",
  items: [
    { t: "c", id: "C-C1", title: "Carbohydrate Classification, Epimers, GAGs & HbA1c", src: "Carb slides p.2–26",
      html: CVS.fig("c-epimer", "C-2 epimer (mannose) and C-4 epimer (galactose) of D-glucose", "carb", 6) +
            CVS.fig("c-hba1c", "Non-enzymatic glycation of albumin vs hemoglobin over RBC lifespan", "carb", 22) },
    { t: "q", id: "C1", src: "AC80", core: true, keep: true,
      q: "Which of the following best explains the relationship between glucose and galactose?",
      o: ["Epimer", "Sugar derivatives", "Anomer", "Enantiomer", "Isoschizomer"],
      a: 0,
      ex: "D-Glucose and D-galactose differ only in the stereochemical configuration at a single asymmetric carbon (C-4), making them C-4 epimers (mannose is the C-2 epimer)." },
    { t: "q", id: "C2", src: "AC80", core: false, keep: true,
      q: "Which of the following is considered a heteropolysaccharide compound?",
      o: ["Cerebroside", "Digoxin", "Hyaluronate", "Glycogen", "Amylopectin"],
      a: 2,
      ex: "Hyaluronate is a glycosaminoglycan (GAG) made of repeating disaccharide units (glucuronate + N-acetylglucosamine) → heteropolysaccharide. Glycogen and amylopectin are homopolysaccharides; cerebroside (glycolipid) and digoxin (cardiac glycoside) are glycoconjugates." },
    { t: "q", id: "C3", src: "AC81", core: true, keep: true,
      q: "A patient with type II diabetes mellitus comes in for evaluation. The physician wants to detect glucose level 2–3 months prior. What should be tested?",
      o: ["Serum glucose", "Serum albumin", "Glycated albumin", "Hemoglobin A1c", "Fasting blood glucose"],
      a: 3,
      ex: "Glucose non-enzymatically glycates the β-chain of hemoglobin inside RBCs. Because RBC lifespan is ~120 days (half-life ~60 days), HbA1c reflects average blood glucose over the past 2–3 months (glycated albumin reflects ~2–3 weeks)." },
    { t: "q", id: "C4", src: "AC80", core: false, keep: true,
      q: "What does the hemoglobin A1c level indicate regarding blood sugar over the past week?",
      o: [
        "Average blood sugar level over the past 1 week",
        "Average blood sugar level over the past 2-3 months",
        "Average blood sugar level over the past 5-6 months",
        "Insulin levels",
        "Fasting blood sugar level"
      ],
      a: 1,
      flag: "The AC80 recalled stem wrote 'over the past week' by mistake, while the intended question asked what HbA1c reflects (average blood sugar over the past 2–3 months, choice B).",
      ex: "HbA1c reflects average glycemia over the preceding 2–3 months due to the ~120-day erythrocyte lifespan." },
    { t: "q", id: "C17", src: "AC82 draft", core: false, keep: true,
      q: "glycosidic bond พบในไหน <span class=\"muted\">(Which of the following molecules contains glycosidic bonds?)</span>",
      o: ["Hyaluronic acid", "Phosphatidylserine", "Insulin", "tRNA"],
      a: 0,
      ex: "Hyaluronic acid (hyaluronate) is a glycosaminoglycan (carbohydrate heteropolysaccharide) whose alternating sugar units are joined by O-glycosidic bonds. Phosphatidylserine is a phospholipid (ester bonds), insulin is a peptide (peptide bonds), and tRNA is a polynucleotide (phosphodiester backbone)." },

    { t: "c", id: "C-C2", title: "Glycolysis Pathway & Reciprocal Regulation", src: "Carb slides p.30–34, 47",
      html: CVS.fig("c-glycreg", "Three irreversible control points of glycolysis", "carb", 34) +
            CVS.fig("c-gngreg", "Reciprocal allosteric and hormonal control of glycolysis vs gluconeogenesis", "carb", 47) },
    { t: "q", id: "C5", src: "AC81", core: true, keep: true,
      q: "Which of the following enzymes are regulated by insulin and glucagon respectively?",
      o: [
        "Phosphoenolpyruvate carboxykinase, Pyruvate kinase",
        "Phosphofructokinase-1, Fructose 1,6-bisphosphatase",
        "Hexokinase, Glucose 6-phosphatase",
        "Glucokinase, Pyruvate carboxylase",
        "Fructose 2,6-bisphosphatase, Phosphofructokinase-2"
      ],
      a: 1,
      ex: "Insulin drives glycolysis (activating PFK-1 via ↑ F-2,6-BP) while glucagon drives gluconeogenesis (activating FBPase-1 via ↓ F-2,6-BP). Choice A is reversed (PEPCK is gluconeogenesis, PK is glycolysis); choice E is also reversed." },
    { t: "tf", id: "C6", src: "Carb slide p.34 & 62", core: false,
      q: "Hepatic glucokinase has a higher Km (~15 mM via GLUT2) than muscle hexokinase, is NOT feedback-inhibited by glucose 6-phosphate, and is induced by insulin.",
      a: true,
      ex: "True. Glucokinase acts as a high-capacity glucose sensor in liver/pancreatic β-cells after meals and is induced by insulin, whereas extrahepatic hexokinase has low Km and is feedback-inhibited by G6P." },

    { t: "c", id: "C-C3", title: "PDH Complex, TCA Cycle & Complete ATP Yield", src: "Carb slides p.35–41",
      html: CVS.fig("c-tca", "Mitochondrial link reaction and the 8 steps of the Krebs cycle", "carb", 37) +
            CVS.fig("c-atpyield", "Classical total yield of 36–38 ATP per glucose (3 ATP/NADH, 2 ATP/FADH₂)", "carb", 40) },
    { t: "q", id: "C7", src: "Carb slide p.35 & 37", core: true,
      q: "Which five coenzymes are required by the pyruvate dehydrogenase complex (as well as α-ketoglutarate dehydrogenase and branched-chain α-keto acid dehydrogenase)?",
      o: [
        "TPP (B1), FAD (B2), NAD⁺ (B3), lipoic acid, and CoA (B5)",
        "PLP (B6), biotin (B7), THF (B9), cobalamin (B12), and FAD",
        "TPP (B1), biotin (B7), NADPH, lipoic acid, and vitamin C",
        "NAD⁺ (B3), FMN (B2), heme, BH₄, and CoA (B5)"
      ],
      a: 0,
      ex: "All three α-keto acid dehydrogenase complexes require the same 5 coenzymes: TPP (B1), lipoate, CoA (B5), FAD (B2), and NAD⁺ (B3) — mnemonic: Tender Loving Care For Nobody." },

    { t: "c", id: "C-C4", title: "Gluconeogenesis & Cori Cycle", src: "Carb slides p.42–48",
      html: CVS.fig("c-cori", "Muscle–liver lactate recycling pathway (costs 6 ATP equivalents)", "carb", 48) },
    { t: "q", id: "C8", src: "AC81", core: true, keep: true,
      q: "Scientists are conducting an experiment on gluconeogenesis. When biotin is removed, which substance is decreased?",
      o: ["Succinate", "Phosphoenolpyruvate", "Malate", "Oxaloacetate", "Pyruvate"],
      a: 3,
      ex: "Biotin (B7) is the essential coenzyme for pyruvate carboxylase, which catalyzes Pyruvate + CO₂ + ATP → Oxaloacetate in the first bypass step of gluconeogenesis. Removing biotin directly decreases oxaloacetate formation (and secondarily downstream malate/PEP)." },
    { t: "tf", id: "C9", src: "Carb slide p.46", core: false,
      q: "Skeletal muscle cannot export free glucose into blood via gluconeogenesis because it lacks glucose-6-phosphatase, and acetyl-CoA from even-chain fatty acids cannot yield net glucose.",
      a: true,
      ex: "True. Gluconeogenesis occurs in liver (~90%) and renal cortex (~10%), not muscle (no G6Pase). Even-chain fatty acids yield only acetyl-CoA (2C lost as 2 CO₂ in TCA), whereas odd-chain fatty acids yield propionyl-CoA → succinyl-CoA (glucogenic)." },

    { t: "c", id: "C-C5", title: "Glycogen Metabolism & Hormonal Switching", src: "Carb slides p.49–55",
      html: CVS.fig("c-glycogen", "Glycogenolysis: phosphorylase (→ G1P) plus debranching enzyme", "carb", 52) +
            CVS.fig("c-glycreg2", "Reciprocal phosphorylation: P activates glycogen phosphorylase but inactivates glycogen synthase", "carb", 54) },
    { t: "q", id: "C10", src: "AC76 · AC77 · AC80", core: true, keep: true,
      q: "In the process of glycogen breakdown in the liver, 30 glucose-1-phosphate molecules and 10 glucose molecules are produced. How many ATP molecules are generated through anaerobic glycolysis?",
      o: ["80", "110", "560", "1410", "1440"],
      a: 1,
      ex: "Each G1P isomerizes to G6P without spending the hexokinase ATP → yields 3 net ATP in anaerobic glycolysis (30 × 3 = 90 ATP). Each free glucose (from α-1,6 debranching) spends 1 ATP at hexokinase → yields 2 net ATP (10 × 2 = 20 ATP). Total = 90 + 20 = 110 ATP. AC76/AC77 asked the muscle version (40 G1P + 4 glucose, all anaerobic): 40 × 3 + 4 × 2 = 128 ATP." },
    { t: "q", id: "C18", src: "AC82 draft", core: true, keep: true,
      q: "ตัดตรงกิ่ง glycogen (ลึกสุด)<br>มี defect ที่ glycogen debranching enzyme ถามพันธะที่ตัด <span class=\"muted\">(A defect in glycogen debranching enzyme impairs cleavage of which glycosidic bond at glycogen branch points?)</span>",
      o: ["α-1,6", "α-1,4", "α-1,2", "β-1,4", "β-1,6"],
      a: 0,
      ex: "Glycogen phosphorylase cleaves linear α-1,4 linkages (yielding G1P), while the α-1,6-glucosidase activity of glycogen debranching enzyme cleaves the final α-1,6 branch-point linkage to release free glucose." },

    { t: "c", id: "C-C6", title: "Pentose Phosphate Pathway, NADPH & Respiratory Burst", src: "Carb slides p.56–58",
      html: CVS.fig("c-ppp", "Oxidative and non-oxidative branches of the pentose phosphate pathway", "carb", 56) +
            CVS.fig("c-nadph", "Four cellular fates of PPP reducing equivalents", "carb", 57) +
            CVS.fig("c-g6pd", "Oxidative PPP enzyme deficiency leading to oxidative RBC hemolysis", "carb", 58) },
    { t: "q", id: "C11", src: "AC81", core: true, keep: true,
      q: "A patient has a history of recurrent respiratory tract infection since infancy. Lab investigations show the impairment of phagocytic respiratory burst. Which enzyme is most likely defected?",
      o: [
        "Myeloperoxidase",
        "NADPH oxidase",
        "Glucose 6-phosphate dehydrogenase",
        "Glucose 6-phosphatase",
        "Superoxide dismutase"
      ],
      a: 1,
      ex: "Phagocytic respiratory burst begins when NADPH oxidase converts O₂ + NADPH → superoxide (O₂•⁻) + NADP⁺ (Carb slide p.57). Defect in NADPH oxidase impairs the respiratory burst (chronic granulomatous disease)." },
    { t: "q", id: "C12", src: "AC78 · Carb slide p.58", core: false,
      q: "Why does G6PD deficiency cause acute hemolytic anemia after fava beans, primaquine, or sulfonamides?",
      o: [
        "RBCs rely solely on PPP for NADPH needed by glutathione reductase to detoxify H₂O₂",
        "RBCs cannot perform anaerobic glycolysis without G6PD",
        "G6PD is required to convert heme into bilirubin in RBCs",
        "G6PD directly neutralizes superoxide inside mitochondria of RBCs"
      ],
      a: 0,
      ex: "Mature RBCs lack mitochondria and rely entirely on G6PD (rate-limiting enzyme of PPP) to produce NADPH, which glutathione reductase uses to regenerate GSH and detoxify H₂O₂. AC78 asked the same idea after primaquine-induced hemolysis ('why are red blood cells most vulnerable to G6PD deficiency?'): they can generate NADPH only via the pentose phosphate pathway (no key was highlighted in that recall)." },

    { t: "c", id: "C-C7", title: "Fructose & Galactose Metabolism and Galactosemia", src: "Carb slides p.59–61",
      html: CVS.fig("c-fructgal", "Fructose (bypassing PFK-1 via F1P) and galactose entry into glycolysis", "carb", 60) +
            CVS.fig("c-galacto", "Classical vs non-classical galactose defects and polyol cataract formation", "carb", 61) },
    { t: "q", id: "C13", src: "AC77 · AC78 · AC79 · AC81", core: true, keep: true,
      q: "An infant patient was admitted to the hospital, presented with diarrhea after breastfeeding. She also has hypergalactosemia, galacturia, and mild hepatomegaly. What enzyme is likely impaired in this patient?",
      o: [
        "Galactose 1-phosphate uridyltransferase",
        "Aldolase B",
        "Fructokinase",
        "Glucose 6-phosphatase",
        "Fructose 1,6-bisphosphatase"
      ],
      a: 0,
      ex: "Breast milk contains lactose (glucose + galactose). Classical galactosemia is caused by galactose-1-phosphate uridyltransferase (GALT) deficiency, causing toxic accumulation of galactose-1-P and galactitol → diarrhea, jaundice, hepatomegaly, cataracts, and intellectual disability. AC77–79 gave a similar neonate (vomiting and diarrhea after breastfeeding, jaundice, hepatomegaly) but offered no GALT option; the key was galactokinase, the only galactose enzyme listed." },
    { t: "q", id: "C14", src: "AC80", core: false, keep: true,
      q: "In the case of abnormal symptoms, such as diarrhea, during breastfeeding, which of the following enzymes is likely to be impaired in children?",
      o: [
        "Galactose-1-phosphate uridyltransferase",
        "Aldolase b",
        "Fructokinase",
        "Glucose-6-phosphatase",
        "Fructose-1,6-bisphosphatase"
      ],
      a: 0,
      ex: "Same clinical classic as AC81: breastfeeding introduces lactose → galactose; GALT deficiency causes classical galactosemia (avoid lactose/milk; give soy/lactose-free formula)." },
    { t: "q", id: "C15", src: "AC81", core: true, keep: true,
      q: "A patient is presented with lactic acidosis after consuming excessive amounts of fructose. How can fructose cause this symptom?",
      o: [
        "Bypassing the key regulatory step of glycolysis",
        "Inhibiting the regulatory enzyme of glycolysis",
        "Blocking conversion of pyruvate to lactate by LDH",
        "Stimulating hepatic gluconeogenesis from lactate"
      ],
      a: 0,
      flag: "AC81 only recalled choices A and B (ไม่มีข้อมูลตัวเลือกอื่น); distractors C–D were added for practice.",
      ex: "Fructose → Fructose-1-P (fructokinase) → DHAP + glyceraldehyde (aldolase B), entering glycolysis BELOW PFK-1 (the rate-limiting step). Unregulated glycolytic flux floods pyruvate faster than aerobic oxidation can handle, shifting pyruvate to lactate." },

    { t: "c", id: "C-C8", title: "Tissue Glucose Transporters (GLUT1–4)", src: "Carb slides p.62–68",
      html: "" },
    { t: "q", id: "C16", src: "Carb slide p.62", core: true,
      q: "Which glucose transporter has a high Km (~15 mM) for sensing postprandial blood glucose in hepatocytes and pancreatic β-cells, and which transporter is insulin-dependent in skeletal muscle and adipocytes?",
      o: [
        "GLUT2 (high Km) and GLUT4 (insulin-dependent)",
        "GLUT1 (high Km) and GLUT3 (insulin-dependent)",
        "GLUT4 (high Km) and GLUT2 (insulin-dependent)",
        "GLUT3 (high Km) and GLUT1 (insulin-dependent)"
      ],
      a: 0,
      ex: "GLUT2 (Km ~15 mM) sits on hepatocytes, pancreatic β-cells, and renal tubules; GLUT4 (Km ~5 mM) translocates from intracellular vesicles to the membrane upon insulin signaling in skeletal muscle and adipocytes; GLUT1/GLUT3 have low Km (~1 mM) for basal uptake." },
    { t: "q", id: "C19", src: "AC82 draft", core: true, keep: true,
      q: "(อธิบายการขนส่งของ glucose ว่าเข้าพร้อมกับ sodium และเมื่อกลูโคสในเซลล์ลำไส้มากขึ้นเรื่อยๆ) Which process is used in the transportation of glucose through the basolateral membrane to the concentration gradient?",
      o: [
        "Simple diffusion through cell membrane",
        "Primary active transport via GLUT-2",
        "Facilitated diffusion (uniport) via GLUT-2",
        "Primary active transport via SGLT-2",
        "Receptor mediated"
      ],
      a: 2,
      ex: "Intestinal epithelial cells import glucose across the apical membrane via Na⁺-coupled secondary active transport (SGLT1), raising intracellular glucose; glucose then exits down its concentration gradient across the basolateral membrane into blood via facilitated diffusion (uniport) through GLUT2." }
  ]
});
