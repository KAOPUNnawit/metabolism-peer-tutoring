/* Section W: Vitamins I — Water-Soluble Vitamins (190869 Water soluble vitamin-Final-In Class.pdf, 84 pp.) */
CVS.add({
  id: "W",
  short: "Water Vit",
  title: "Vitamins I: Water-Soluble Vitamins",
  kind: "Lecture",
  blurb: "Diagnostic lab assays (ETK, EGRA, Trp/His loading, Schilling), B1 (beriberi, Wernicke-Korsakoff), B2, B3 (pellagra), B5/B7, B6 (INH neuropathy, sideroblastic anemia), B9 vs B12 (megaloblastic anemia), and Vitamin C (scurvy).",
  items: [
    { t: "c", id: "W-C1", title: "Water-Soluble Overview & Diagnostic Functional Lab Tests", src: "Water-soluble vit slides p.2–8",
      html: "" },
    { t: "q", id: "W1", src: "Water-soluble vit slides p.5–6, 62, 72", core: true,
      q: "Which pairing of water-soluble vitamin and its classic functional/diagnostic laboratory test is INCORRECT?",
      o: [
        "Vitamin B3 (niacin) → Erythrocyte glutathione reductase activity (EGRA)",
        "Vitamin B1 (thiamine) → Erythrocyte transketolase (ETK) & TPP effect",
        "Vitamin B6 (pyridoxine) → Tryptophan loading test (urinary xanthurenic acid)",
        "Vitamin B9 (folate) → Histidine loading test (urinary FIGLU)"
      ],
      a: 0,
      ex: "Erythrocyte glutathione reductase activity (EGRA + FAD activity coefficient) tests Vitamin B2 (riboflavin), NOT B3. B3 is assessed via urinary N-methylnicotinamide and blood NAD/NADP." },

    { t: "c", id: "W-C2", title: "Thiamine (B1): TPP, Beriberi & Wernicke–Korsakoff Syndrome", src: "Water-soluble vit slides p.10–19",
      html: CVS.fig("w-wk", "Mammillary body hemorrhage/necrosis in severe thiamine (B1) encephalopathy", "vitw", 17) },
    { t: "q", id: "W2", src: "AC80", core: true, keep: true,
      q: "A 40-year-old patient presents with confusion, peripheral neuropathy, nystagmus, lateral ophthalmoplegia, and damage to the mammillary bodies. Which method should be used to assess vitamin deficiency?",
      o: [
        "Histidine loading test",
        "Schilling test",
        "Erythrocyte transketolase test",
        "Erythrocyte glutathione reductase test",
        "Tryptophan loading test"
      ],
      a: 2,
      ex: "Confusion, ophthalmoplegia/nystagmus, peripheral neuropathy, and mammillary body damage are classic Wernicke–Korsakoff syndrome from thiamine (B1) deficiency. TPP is the coenzyme for transketolase → assessed by the erythrocyte transketolase (ETK) test (&gt;15–25% activation)." },
    { t: "tf", id: "W3", src: "Water-soluble vit slides p.13, 15–16", core: false,
      q: "Wet beriberi affects the cardiovascular system (high-output biventricular heart failure with pitting edema), whereas dry beriberi presents with symmetrical muscle wasting and peripheral neuropathy without edema.",
      a: true,
      ex: "True. Also remember antithiamine factors: thermolabile thiaminase in raw fermented fish/shellfish (ปลาร้า หอยดิบ) and thermostable antagonists in tea/betel nut." },

    { t: "c", id: "W-C3", title: "Riboflavin (B2) & Niacin (B3): FMN/FAD, NAD/NADP & Pellagra", src: "Water-soluble vit slides p.20–37",
      html: CVS.fig("w-b2", "Riboflavin (B2) deficiency: glossitis and angular stomatitis", "vitw", 24) +
            CVS.fig("w-pellagra", "Niacin (B3) deficiency: photosensitive Casal necklace dermatitis", "vitw", 35) },
    { t: "q", id: "W4", src: "AC76 · AC77 · AC79 · AC81", core: true, keep: true,
      q: "A patient presents with burning eyes, sore tongue and cracked lips. What test is the most appropriate for this patient?",
      o: [
        "Erythrocyte transketolase test",
        "Erythrocyte glutathione reductase test",
        "Tryptophan loading test",
        "Histidine loading test",
        "Schilling test"
      ],
      a: 1,
      flag: "AC79 key marks E (Schilling test) for the same case. Water-soluble vit slides p.24–25 tie sore tongue, cheilosis and burning eyes to riboflavin (B2) deficiency, diagnosed by erythrocyte glutathione reductase; the Schilling test is for B12 absorption. Lecture answer: B.",
      ex: "Burning eyes (corneal neovascularization), sore smooth tongue (glossitis), and cracked lips/mouth corners (cheilosis, angular stomatitis) are classic riboflavin (B2) deficiency → confirmed by erythrocyte glutathione reductase activity (EGRA &gt; 1.2–1.3). AC76 asked which finding fits an alcoholic with burning eyes, cracked lips and an inflamed tongue (decreased glutathione reductase); AC77 asked the test for cheilosis and glossitis (glutathione reductase activity); AC79 asked the test for painful tongue and burning eyes with this same option list." },
    { t: "q", id: "W5", src: "AC77 · AC78 · AC79 · AC80", core: true, keep: true,
      q: "A patient with a past history of malnourishment and chronic alcoholism presents to the clinic with scaly skin dermatitis, watery diarrhea, and dementia. Which amino acid should be supplemented to this patient?",
      o: ["Serine", "Proline", "Tryptophan", "Leucine", "Tyrosine"],
      a: 2,
      ex: "Scaly photosensitive dermatitis, watery diarrhea, and dementia = the 3 Ds of pellagra (niacin/B3 deficiency). Niacin can be synthesized endogenously from tryptophan (60 mg Trp → 1 mg niacin, requiring B1, B2, B6). Note: excess leucine in maize inhibits conversion to NAD⁺. AC77, AC78 (twice) and AC79 asked pellagra-type cases (photosensitive rash, diarrhea, memory loss or hallucinations) and all keyed tryptophan." },

    { t: "c", id: "W-C4", title: "Pantothenic Acid (B5), Pyridoxine (B6) & Biotin (B7)", src: "Water-soluble vit slides p.38–52",
      html: "" },
    { t: "q", id: "W6", src: "AC81", core: true, keep: true,
      q: "A patient undergoes treatment and takes a medication for Mycobacterium tuberculosis. She returns to the hospital with a burning foot sensation. What should be supplemented for this patient?",
      o: ["Tocopherol", "Riboflavin", "Pyridoxine", "Cobalamin", "Thiamine"],
      a: 2,
      flag: "Exam trap: Water-soluble vit slide p.40 mentions 'Burning foot syndrome' under B5 (pantothenic acid), but in a patient taking anti-TB medication (isoniazid / INH), INH forms a hydrazone complex with pyridoxal → B6 (pyridoxine) deficiency causing peripheral neuropathy (burning feet). Always link TB/INH → Pyridoxine (B6)!",
      ex: "Isoniazid (INH) used for tuberculosis binds pyridoxal (forming a hydrazone) and depletes vitamin B6 (PLP), causing peripheral neuropathy (burning feet), sideroblastic microcytic anemia, and seizures → supplement pyridoxine (10 mg per 300 mg INH)." },
    { t: "tf", id: "W7", src: "Water-soluble vit slides p.45–46, 50, 52", core: false,
      q: "Biotin (B7) serves as a CO₂ carrier for acetyl-CoA carboxylase, pyruvate carboxylase, and propionyl-CoA carboxylase, and raw egg-white avidin binds biotin tightly to induce deficiency.",
      a: true,
      ex: "True. Meanwhile, B6 (PLP) is required for transamination (ALT/AST), ALA synthase (heme → sideroblastic anemia if low), and glutamate decarboxylase (GABA → seizures if low)." },
    { t: "q", id: "W13", src: "AC82 draft", core: false, keep: true,
      q: "acylCoA <span class=\"muted\">(Which water-soluble vitamin is an essential structural component of Coenzyme A / acyl-CoA?)</span>",
      o: [
        "Vitamin B5 (pantothenic acid)",
        "Vitamin B1 (thiamine)",
        "Vitamin B2 (riboflavin)",
        "Vitamin B6 (pyridoxine)",
        "Vitamin B7 (biotin)"
      ],
      a: 0,
      flag: "AC82 draft only recalled the prompt keyword ('acylCoA' → key: B5); distractors B1/B2/B6/B7 were added for practice.",
      ex: "Pantothenic acid (vitamin B5) is required to build Coenzyme A (forming acetyl-CoA and fatty acyl-CoA) as well as acyl carrier protein (ACP)." },
    { t: "q", id: "W14", src: "AC82 draft", core: true, keep: true,
      q: "รูปชี้จาก Pyruvate ไป Lactate, Oxaloacetate, Acetyl CoA, … คนไข้กินไข่ขาว 12 ฟองบ่อย ขัด pathway ไหน <span class=\"muted\">(A patient frequently eats 12 raw egg whites; which pyruvate-conversion pathway is blocked?)</span>",
      o: [
        "Pyruvate → Oxaloacetate (pyruvate carboxylase)",
        "Pyruvate → Lactate (lactate dehydrogenase)",
        "Pyruvate → Acetyl-CoA (PDH complex)",
        "Pyruvate → Alanine (ALT)",
        "Pyruvate → Ethanol (pyruvate decarboxylase)"
      ],
      a: 0,
      flag: "AC82 draft recalled a pyruvate branch diagram with A–E arrows ('อันที่ชี้ไป OAA'); choices are written out as the named arrows.",
      ex: "Raw egg whites contain avidin, which binds biotin (vitamin B7) tightly and blocks its absorption. Among pyruvate's fates, pyruvate → oxaloacetate (pyruvate carboxylase) is biotin-dependent (PDH uses B1/B2/B3/B5/lipoate, ALT uses B6, and LDH uses NADH)." },

    { t: "c", id: "W-C5", title: "Folate (B9) & Vitamin B12 Absorption and Biochemical Roles", src: "Water-soluble vit slides p.53–71",
      html: CVS.fig("w-folate", "Two-step reduction of B9 to active THF and its pharmacologic blocks", "vitw", 57) +
            CVS.fig("w-b12abs", "Sequential gastrointestinal pathway for cobalamin absorption", "vitw", 67) },
    { t: "q", id: "W8", src: "AC81", core: true, keep: true,
      q: "A blood test is performed on a patient. Hypersegmented leukocytes are found and mean corpuscular volume is 115 fL. High levels of plasma homocysteine and methylmalonic acid are also found. What is the LEAST likely cause in this patient?",
      o: [
        "Infection of Diphyllobothrium latum",
        "Meat eater",
        "Bacterial overgrowth",
        "Gastric bypass surgery",
        "Pancreatitis"
      ],
      a: 1,
      ex: "MCV 115 fL + hypersegmented PMNs + ↑ homocysteine + ↑ methylmalonic acid (MMA) = Vitamin B12 deficiency. B12 comes exclusively from animal foods (meat, liver, eggs, dairy), so a meat eater is LEAST likely to be deficient. All other choices impair B12 availability/absorption." },

    { t: "c", id: "W-C6", title: "Megaloblastic Anemia: Differentiating B9 vs B12 vs B6 & Folate Trap", src: "Water-soluble vit slides p.60, 68–75",
      html: CVS.fig("w-b12met", "Methionine synthase requires BOTH methyl-B12 and 5-methyl-THF (homocysteine → methionine)", "vitw", 68) +
            CVS.fig("w-b12mma", "Adenosyl-B12-only isomerase step that separates B12 from B9 deficiency", "vitw", 69) },
    { t: "q", id: "W9", src: "AC80", core: true, keep: true,
      q: "A blood investigation performed on a 50-year-old man indicates a normal methylmalonic acid level, while homocysteine is elevated. His blood MCV is 105 fL (normal &lt; 100 fL). Formiminoglutamic acid is present in the urine after performing a histidine loading test. No neurological symptoms are found in this patient. Which of the following mechanisms is defective in this patient?",
      o: [
        "Conversion of alpha ketoglutarate to succinyl CoA",
        "Decarboxylation of glutamic acid",
        "Carboxylation of Acetyl CoA",
        "Transfer of the methyl group",
        "Conversion of methylmalonyl CoA to succinyl CoA"
      ],
      a: 3,
      ex: "Normal MMA + NO neurologic symptoms + ↑ homocysteine + macrocytosis + urinary FIGLU = Folate (B9) deficiency (NOT B12). THF carries one-carbon/methyl groups (e.g., 5,10-methylene-THF for dUMP → dTMP and 5-methyl-THF for homocysteine → methionine)." },
    { t: "open", id: "W10", src: "AC80", core: false,
      q: "ให้รูป macrocytic anemia มา <span class=\"muted\">(AC80 showed this peripheral blood smear; exact stem and choices were not recalled.)</span> Identify the key morphologic findings on this smear and explain how to distinguish its two main vitamin causes.",
      fig: CVS.fig("w-macro", "Peripheral blood smear from AC80 showing macrocytes and a hypersegmented neutrophil", "ac80", 15),
      flag: "AC80 only recalled the blood smear image ('ให้รูป macrocytic anemia มา · ไม่มีข้อมูลคำถามและตัวเลือก'). Turned into an image-reading Think & Explain item.",
      ans: "The smear shows macrocytic ovalocytes (MCV &gt; 100 fL) and a hypersegmented neutrophil (≥ 6 nuclear lobes) = megaloblastic anemia from impaired DNA synthesis (folate B9 or cobalamin B12 deficiency). Both elevate homocysteine and FIGLU; ONLY B12 deficiency elevates methylmalonic acid (MMA) and causes subacute combined degeneration / peripheral neuropathy." },
    { t: "q", id: "W15", src: "AC78 · AC82 draft", core: true, keep: true,
      q: "รูป megaloblastic anemia บอก homocysteine สูง methylmalonic ปกติ มีอาการ fatigue, dizziness และ palpitation <span class=\"muted\">(Megaloblastic anemia with HIGH homocysteine, NORMAL methylmalonic acid, fatigue, dizziness, and palpitation — which vitamin is deficient?)</span>",
      o: [
        "Folate (vitamin B9)",
        "Cobalamin (vitamin B12)",
        "Pyridoxine (vitamin B6)",
        "Thiamine (vitamin B1)",
        "Ascorbic acid (vitamin C)"
      ],
      a: 0,
      flag: "Recall note (DRAFT KEY CONFLICT): The raw AC82 draft table wrote 'cobalamin' in the answer column, which contradicts the recalled lab ('methylmalonic ปกติ' = normal MMA). Per Water-soluble vit slides p.68–69, ONLY B12 deficiency elevates MMA (methylmalonyl-CoA mutase); megaloblastic anemia with HIGH homocysteine + NORMAL MMA is Folate (B9) deficiency. Distractors B6/B1/C were added since the draft only listed 'folate, cobalamin, …'.",
      ex: "Both folate (B9) and cobalamin (B12) deficiencies cause megaloblastic anemia with high homocysteine, but ONLY B12 deficiency raises methylmalonic acid (MMA). Normal MMA + high homocysteine identifies Folate (B9) deficiency. AC78 asked the same lab picture (normal MMA, high homocysteine, MCV 105 fL) and keyed folic acid." },

    { t: "c", id: "W-C7", title: "Vitamin C (Ascorbic Acid): Collagen Hydroxylation & Scurvy", src: "Water-soluble vit slides p.77–83",
      html: CVS.fig("w-scurvy", "Scorbutic gingivitis (swollen, bleeding gums) in Vitamin C deficiency", "vitw", 80) },
    { t: "q", id: "W11", src: "AC81", core: true, keep: true,
      q: "An 80-year-old woman comes into the hospital with easy bruising. She has a history of chronic alcohol use, IV drug use, 20-pack-years of smoking. She also has swollen gum, petechiae of the hair, and 2 non-healing sacral wounds. What vitamin is most likely to be deficient?",
      o: ["Ascorbic acid", "Thiamine", "Niacin", "Riboflavin", "Folic acid"],
      a: 0,
      ex: "Swollen bleeding gums, perifollicular petechiae, easy bruising, and non-healing wounds = scurvy from vitamin C (ascorbic acid) deficiency (smokers and alcoholics are high-risk). Vitamin C is required for proline/lysine hydroxylation in collagen synthesis." },
    { t: "q", id: "W12", src: "AC76 · AC80", core: false, keep: true,
      q: "A 25-year-old patient presents with coiled hair, thickened skin, and edema in the gum. Which vitamin deficiency is most likely responsible for these clinical findings?",
      o: ["Ascorbic acid", "Thiamine", "Biotin", "Folate", "Cobalamin"],
      a: 0,
      ex: "Corkscrew/coiled hairs, hyperkeratosis/thickened skin, and gingival swelling/bleeding are classic collagen-synthesis defects in scurvy (ascorbic acid / vitamin C deficiency). AC76 described scorbutic gingivitis with hemorrhages at the nail bed and hair follicles and keyed ascorbic acid." },
    { t: "q", id: "W16", src: "AC82 draft", core: true, keep: true,
      q: "scurvy แล้วถามว่าขั้นตอนไหนผิดปกติ <span class=\"muted\">(In a patient with scurvy / vitamin C deficiency, which metabolic reaction is impaired?)</span>",
      o: [
        "Propionyl-CoA → acetyl-CoA",
        "Dopamine → adrenaline (via noradrenaline)",
        "Homocysteine → cysteine",
        "Pyruvate → oxaloacetate"
      ],
      a: 1,
      flag: "AC82 draft recalled choices 1–3 without filling an answer key; choice 4 was added for practice. Vitamin C (ascorbic acid) is a required hydrogen donor for dopamine β-monooxygenase in catecholamine synthesis (Dopamine → Noradrenaline → Adrenaline, boxed in red on Water-soluble vit slide p.78).",
      ex: "In addition to proline/lysine hydroxylation in collagen, Vitamin C serves as a required reducing cofactor for dopamine β-monooxygenase (Dopamine → Noradrenaline → Adrenaline, Water-soluble vit slide p.78). Propionyl-CoA carboxylation needs biotin (B7), and homocysteine → cysteine needs B6 (PLP)." }
  ]
});
