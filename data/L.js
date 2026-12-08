/* Section L: Lipid Metabolism (310869_LIPID METABOLISM_CLC.pdf, 79 pp.) */
CVS.add({
  id: "L",
  short: "Lipids",
  title: "Lipid Metabolism",
  kind: "Lecture",
  blurb: "Phospholipids/surfactant, cholesterol synthesis (HMG-CoA reductase, statins & bile acid sequestrants), lipoproteins & WHO hyperlipoproteinemias, TG storage/lipolysis, FA synthesis vs β-oxidation (CPT-I/II, MCAD), ketones (SCOT, DKA), and eicosanoids (COX/LOX).",
  items: [
    { t: "c", id: "L-C1", title: "Phospholipids, Lung Surfactant (DPPC) & Sphingolipids", src: "Lipid slides p.6–9",
      html: CVS.fig("l-surf", "Alveolar phospholipid surfactant and fetal lung maturity testing", "lipid", 8) },
    { t: "q", id: "L1", src: "Lipid slide p.8", core: false,
      q: "Insufficient dipalmitoyl-phosphatidylcholine (DPPC) in premature newborns causes neonatal RDS. Which amniotic fluid ratio indicates fetal lung maturity?",
      o: [
        "Lecithin / sphingomyelin (L/S) ratio &gt; 2",
        "Cholesterol / triglyceride ratio &gt; 5",
        "Sphingomyelin / cardiolipin ratio &gt; 2",
        "Phosphatidylserine / lecithin ratio &lt; 1"
      ],
      a: 0,
      ex: "Lecithin (DPPC) lowers alveolar surface tension; an amniotic fluid L/S ratio &gt; 2 signals adequate surfactant production (maternal dexamethasone accelerates maturation)." },
    { t: "q", id: "L18", src: "AC82 draft", core: true, keep: true,
      q: "In which process does Phosphatidylinositol play a critical role?",
      o: [
        "Signal induction",
        "Energy storage in adipose tissue",
        "Steroid precursor",
        "Lung surfactant",
        "Membrane fluidity regulation"
      ],
      a: 0,
      ex: "Phosphatidylinositol (PI) is phosphorylated to PIP₂, which PLC cleaves into IP₃ and DAG second messengers for intracellular cell signaling (Lipid slide p.7). DPPC is lung surfactant, TG stores energy in adipose, and cholesterol is the steroid precursor and fluidity regulator." },

    { t: "c", id: "L-C2", title: "Cholesterol Synthesis, Esterification (ACAT vs LCAT) & Bile Acid Excretion", src: "Lipid slides p.12–18",
      html: CVS.fig("l-chosyn", "Cytosolic cholesterol synthesis from acetyl-CoA via HMG-CoA reductase", "lipid", 13) +
            CVS.fig("l-choreg", "Regulation of HMG-CoA reductase by hormones, intracellular cholesterol, and drugs", "lipid", 17) },
    { t: "q", id: "L2", src: "AC78 · AC81", core: true, keep: true,
      q: "A patient is treated with statins and bile acid sequestrants. What is the consequence of this treatment?",
      o: [
        "ACAT is fully active after treatment",
        "LDL receptor increases after treatment",
        "Bile acid sequestrant directly inhibits cholesterol 7-alpha hydroxylase.",
        "Plasma LDL-cholesterol increases due to impaired hepatic uptake"
      ],
      a: 1,
      flag: "AC81 only recalled choices A–C (ไม่มีข้อมูลตัวเลือกอื่น); distractor D was added for practice.",
      ex: "Statins inhibit HMG-CoA reductase (↓ de novo CHO) and bile acid sequestrants block bile acid reabsorption (diverting hepatic CHO to CYP7A1 bile acid synthesis). Both deplete intrahepatic cholesterol → upregulate LDL receptors → lower plasma LDL. AC78 asked the statin-only version (atorvastatin) and keyed increased LDL receptor." },
    { t: "q", id: "L3", src: "AC80", core: true, keep: true,
      q: "When comparing the statin group of drugs with bile acid sequestrants, which of the following statements is incorrect?",
      o: [
        "Both statin group of drugs and bile acid sequestrants inhibit HMG CoA reductase",
        "Statins act as HMG-CoA analogs to inhibit hepatic cholesterol synthesis",
        "Bile acid sequestrants prevent intestinal reabsorption of bile acids",
        "Both drugs lower plasma LDL-cholesterol by increasing hepatic LDL receptor expression"
      ],
      a: 0,
      flag: "AC80 only recalled the correct answer choice A (ไม่มีข้อมูลตัวเลือกที่เหลือ); true statements B–D from Lipid slides p.17–18 were added for practice.",
      ex: "Only statins inhibit HMG-CoA reductase. Bile acid sequestrants bind bile acids in the gut lumen, blocking enterohepatic recirculation and forcing the liver to convert cholesterol into new bile acids." },
    { t: "open", id: "L4", src: "AC80", core: false,
      q: "A 35-year-old patient with a history of type 2 diabetes mellitus presents with steatorrhea and low blood levels of VLDL and cholesterol. Which of the following is NOT appropriate advice for this patient?",
      flag: "AC80 did not recall the MCQ options (ไม่มีข้อมูลตัวเลือก). Converted to Think & Explain using PS81 key + Lipid slides p.16 & 30.",
      ans: "Steatorrhea with low VLDL &amp; cholesterol indicates fat malabsorption (bile salt deficiency or MTP/abetalipoproteinemia). Appropriate advice: low-fat (low-LCFA) diet, supplement medium-chain fatty acids (MCFA, absorbed directly without micelles/chylomicrons), and supplement fat-soluble vitamins (A, D, E, K). Inappropriate advice: increasing dietary fat/LCFA intake or skipping fat-soluble vitamins." },

    { t: "c", id: "L-C3", title: "Lipoprotein Transport Pathways & Apolipoproteins", src: "Lipid slides p.20–27",
      html: CVS.fig("l-lipopro", "Exogenous (CM), endogenous (VLDL → IDL → LDL), and reverse (HDL) lipoprotein transport", "lipid", 22) },
    { t: "q", id: "L5", src: "AC76 · AC81", core: true, keep: true,
      q: "Dysfunction of which structure causes xanthoma at Achilles tendon?",
      o: ["LDL receptor", "LPL", "MTP", "Apo C-II", "CPT-I"],
      a: 0,
      ex: "Familial hypercholesterolemia (WHO Type IIa) is caused by LDL receptor defect → very high plasma LDL → oxidized LDL phagocytosed by macrophages → foam cells deposit in skin and Achilles tendon (xanthomas). AC76 showed a photo of these lesions and keyed LDL receptor deficiency." },

    { t: "c", id: "L-C4", title: "Friedewald Formula & WHO Hyperlipoproteinemia Types I–V", src: "Lipid slides p.28–31",
      html: CVS.fig("l-who", "WHO hyperlipoproteinemia Types I–V: lipid changes, standing plasma, genetic defects, and therapy", "lipid", 29) +
            CVS.fig("l-fh", "Familial hypercholesterolemia signs and mechanism of combination lipid therapy", "lipid", 31) },
    { t: "q", id: "L6", src: "AC81", core: true, keep: true,
      q: "A patient comes to the hospital for a follow-up examination. She has a 40-year-old father who had an incidence of myocardial infarction. Blood tests show turbid plasma. Lipid profiles show triglycerides of 250 mg/dL, total cholesterol of 300 mg/dL, and HDL of 40 mg/dL. Which of the following is true about this patient?",
      o: [
        "Apo B deficiency",
        "Apo C deficiency",
        "LCAT deficiency",
        "LPL deficiency",
        "Normal LDL levels"
      ],
      a: 0,
      flag: "Friedewald LDL = 300 − 40 − (250/5) = 210 mg/dL (↑↑ LDL + ↑↑ TG + turbid plasma = WHO Type IIb). Lipid slide p.29 lists 'Apo B defect' under Type IIb, which is why PS82 keyed A. Note: clinically, Apo B *deficiency* causes hypobetalipoproteinemia (low LDL), whereas Type IIb involves Apo B-100 overproduction/defect.",
      ex: "LDL = 300 − 40 − 250/5 = 210 mg/dL (high) with TG 250 mg/dL (high) and turbid plasma → WHO Type IIb (familial combined hyperlipidemia; slide p.29 links Type IIb to Apo B defect)." },
    { t: "q", id: "L7", src: "AC76 · AC80", core: true, keep: true,
      q: "A 30-year-old patient presents with hyperlipoproteinemia, characterized by a turbid and creamy appearance of the plasma. Which enzyme deficiency is most likely responsible in this patient?",
      o: ["Apo E", "Lipoprotein lipase", "LDL receptor", "LCAT", "MTP"],
      a: 1,
      ex: "Lipoprotein lipase (LPL) hydrolyzes TG in chylomicrons and VLDL. LPL deficiency (WHO Type I) causes massive chylomicron accumulation → creamy top layer on standing plasma. (Apo E is an apolipoprotein, not an enzyme.) AC76 asked the same (hypertriglyceridemia + creamy plasma) and keyed LPL deficiency." },

    { t: "c", id: "L-C5", title: "Triacylglycerol Synthesis (Glycerol Kinase) & Lipolysis (LPL vs HSL)", src: "Lipid slides p.34–41",
      html: CVS.fig("l-tgsyn", "TG backbone sources: liver phosphorylation vs adipose glycolytic DHAP", "lipid", 36) +
            CVS.fig("l-tgreg", "Fed (insulin → LPL ↑) vs fasting (glucagon/epinephrine → cAMP → PKA → HSL ↑)", "lipid", 39) },
    { t: "q", id: "L8", src: "AC75 · AC78 · AC79 · AC80", core: true, keep: true,
      q: "Glycerol phosphate is one of the key substrates in triglyceride synthesis. Unlike adipocytes, glycerol phosphate can be synthesized directly from glycerol in the liver. Which of the following is the enzyme involved in this process?",
      o: [
        "Phosphofructokinase-1 (PFK-1)",
        "Glyceraldehyde-3-phosphate dehydrogenase",
        "Pyruvate kinase",
        "Glycerol kinase",
        "Glycerol-3-phosphate dehydrogenase"
      ],
      a: 3,
      ex: "Liver expresses glycerol kinase (glycerol + ATP → glycerol-3-P). Adipocytes lack glycerol kinase and must obtain glycerol-3-P from glycolysis (DHAP via glycerol-3-P dehydrogenase). AC75 asked which enzyme lets the liver make triacylglycerol from glycerol (glycerokinase); AC78/AC79 asked why adipose tissue must rely on carbohydrate metabolism for TG synthesis (it lacks glycerol kinase)." },
    { t: "q", id: "L9", src: "AC81", core: true, keep: true,
      q: "A patient is presented to the out-patient department. Lab investigations showed hyperglycerolemia and glyceroluria. Which of the following is true?",
      o: [
        "Phosphorylation of glycerol in adipose tissue",
        "Defect in glycerol kinase",
        "Glycerol dehydrogenase isn’t involved.",
        "Increased activity of hepatic glycerol-3-phosphate dehydrogenase"
      ],
      a: 1,
      flag: "AC81 only recalled choices A–C (ไม่มีข้อมูลตัวเลือกอื่น); distractor D was added for practice.",
      ex: "Deficiency of hepatic glycerol kinase prevents phosphorylation of free glycerol to glycerol-3-P, causing free glycerol to build up in blood (hyperglycerolemia) and spill into urine (glyceroluria)." },

    { t: "c", id: "L-C6", title: "Fatty Acid Synthesis (Citrate Shuttle, ACC & Palmitate) vs Desaturation", src: "Lipid slides p.43–50",
      html: CVS.fig("l-fareg", "Regulation of acetyl-CoA carboxylase (ACC): citrate/insulin ON; palmitoyl-CoA/glucagon OFF", "lipid", 49) },
    { t: "q", id: "L10", src: "Lipid slides p.45, 47, 50", core: false,
      q: "Which statement about mammalian de novo fatty acid synthesis is correct?",
      o: [
        "ACC (biotin-dependent) makes malonyl-CoA in cytosol; mammals cannot insert double bonds past Δ9 (so linoleic and α-linolenic acids are essential)",
        "Fatty acid synthase runs in the mitochondrial matrix using NADH",
        "Malonyl-CoA activates CPT-I to speed up β-oxidation",
        "Arachidonic acid is synthesized directly from palmitate without dietary EFAs"
      ],
      a: 0,
      ex: "De novo FA synthesis occurs in cytosol via ACC (rate-limiting, biotin) and FAS (NADPH → palmitate 16:0). Mammalian desaturases stop at Δ9, making ω-6 linoleic and ω-3 α-linolenic acids essential." },

    { t: "c", id: "L-C7", title: "β-Oxidation, Carnitine Shuttle (CPT-I/II), MCAD & Peroxisomes", src: "Lipid slides p.51–59",
      html: CVS.fig("l-cpt", "Mitochondrial LCFA transport shuttle and its fed-state allosteric brake", "lipid", 52) },
    { t: "q", id: "L11", src: "AC81", core: true, keep: true,
      q: "Blood tests show low plasma carnitine and elevated serum free fatty acid. What is most likely to be defected?",
      o: ["Carnitine", "CAT I", "SCOT", "MTP", "ACC"],
      a: 0,
      ex: "Primary carnitine deficiency (defect in cellular carnitine uptake/transport) lowers plasma carnitine, prevents LCFA import into mitochondria for β-oxidation, and elevates serum free fatty acids with hypoketotic hypoglycemia." },
    { t: "open", id: "L12", src: "AC80", core: true,
      q: "What condition is caused by CPT II deficiency?",
      flag: "AC80 did not recall the MCQ options (ไม่มีข้อมูลตัวเลือก). Answer directly from Lipid slide p.53 & PS81 key.",
      ans: "CPT-II (on the inner mitochondrial membrane) converts acylcarnitine back to acyl-CoA. Its deficiency causes toxic accumulation of long-chain acylcarnitines → cardiomyopathy, arrhythmias, and sudden cardiac arrest (plus hypoketotic hypoglycemia and myoglobinuria). Treatment: high-carbohydrate diet, MCFA supplementation (bypasses carnitine shuttle), and avoiding fasting." },

    { t: "c", id: "L-C8", title: "Ketogenesis, Ketolysis (SCOT) & Diabetic Ketoacidosis", src: "Lipid slides p.61–67",
      html: CVS.fig("l-ketogen", "Hepatic ketone body synthesis from acetyl-CoA in mitochondria", "lipid", 62) +
            CVS.fig("l-ketovcho", "Mitochondrial ketogenesis vs cytosolic cholesterol synthesis", "lipid", 63) +
            CVS.fig("l-ketolys", "Extrahepatic ketone body utilization in muscle, brain, kidney, and heart", "lipid", 64) },
    { t: "q", id: "L13", src: "AC80", core: true, keep: true,
      q: "A healthy man who has been starving for 4 days. What is the primary source of energy for his brain?",
      o: ["Free fatty acids", "Glucose", "Ketone bodies", "Amino acids", "Lactic acids"],
      a: 2,
      ex: "After &gt; 2–3 days of starvation, hepatic ketogenesis surges and the brain adapts to use water-soluble ketone bodies (acetoacetate, β-hydroxybutyrate) as its major fuel, sparing muscle protein from gluconeogenesis. (FFAs cannot cross the BBB.)" },
    { t: "q", id: "L14", src: "AC81", core: true, keep: true,
      q: "A patient is diagnosed with SCOT deficiency. What is NOT a symptom of this patient?",
      o: [
        "Persistent ketoacidosis",
        "Normal glucose levels between episodes",
        "Episodes of lethargy",
        "Severe ketoacidosis triggered by fasting or infection"
      ],
      a: 0,
      flag: "AC81 only recalled choices A–C (ไม่มีข้อมูลตัวเลือกอื่น); distractor D was added for practice. Note: SCOT deficiency causes *episodic* ketoacidosis during fasting/illness (PS82 key: A), though mild persistent ketonuria can occur between attacks.",
      ex: "SCOT (succinyl-CoA:acetoacetate CoA transferase) is required for peripheral ketolysis. SCOT deficiency causes episodic ketoacidosis (lethargy, vomiting) triggered by fasting or infection, with normal glucose between episodes — not continuous persistent ketoacidosis." },
    { t: "open", id: "L15", src: "AC80", core: false,
      q: "A patient with a past history of diabetes mellitus type I presents to the clinic with fruity odor and ketonuria. Which of the following statements is correct regarding symptoms of this patient?",
      flag: "AC80 did not recall the MCQ options (ไม่มีข้อมูลตัวเลือก). Model answer from Lipid slide p.66 & PS81 key.",
      ans: "Diabetic ketoacidosis (DKA): insulin deficiency + high glucagon activates HSL → ↑ lipolysis → ↑ hepatic β-oxidation → ↑ acetyl-CoA → massive ketogenesis (acetoacetate, β-hydroxybutyrate, and volatile acetone causing fruity breath) → metabolic acidosis with compensatory Kussmaul breathing, ketonemia, and ketonuria despite severe hyperglycemia." },

    { t: "c", id: "L-C9", title: "Eicosanoids (COX vs LOX), Aspirin Asthma & Omega-3 PUFAs", src: "Lipid slides p.69–76",
      html: CVS.fig("l-eicos", "Arachidonic acid conversion via cyclic COX vs linear lipoxygenase", "lipid", 71) +
            CVS.fig("l-aspirin", "Irreversible acetylation of COX serine residue by salicylate", "lipid", 74) },
    { t: "q", id: "L16", src: "AC81", core: true, keep: true,
      q: "A 50-year-old patient with a history of myocardial infarction is currently receiving aspirin therapy. The patient presents with symptoms of asthma. What is the most likely underlying mechanism for these respiratory symptoms observed in this case?",
      o: [
        "Inhibit COX and arachidonic acid is then diverted to leukotriene pathway",
        "Inhibit COX and increased prostacyclin production leads to airway hyperreactivity",
        "Inhibit LOX and decreased leukotriene pathway",
        "Inhibit LOX and increased synthesis of thromboxane pathway",
        "Inhibit PLA2 and decreased synthesis of eicosanoids"
      ],
      a: 0,
      ex: "Aspirin irreversibly inhibits COX (reducing TXA₂ to prevent MI) but does NOT inhibit 5-lipoxygenase (LOX). Arachidonic acid is shunted into the LOX pathway → ↑ cysteinyl leukotrienes (LTC₄, LTD₄, LTE₄) → bronchoconstriction (aspirin-induced asthma)." },
    { t: "q", id: "L17", src: "AC80", core: true, keep: true,
      q: "A patient is receiving aspirin as part of treatment for a heart attack but develops bronchoconstriction from asthmatic attack. Which of the following enzymes is most directly associated with these symptoms?",
      o: ["5-Lipoxygenase", "Cyclooxygenase", "Phospholipase A2", "Phospholipase C", "Peroxidase"],
      a: 0,
      ex: "When aspirin blocks COX, arachidonic acid is diverted through 5-lipoxygenase (5-LOX) to produce leukotrienes (LTC₄, LTD₄, LTE₄), which directly trigger bronchoconstriction." }
  ]
});
