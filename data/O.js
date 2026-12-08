/* Section O: Clinical Correlation in Organ Metabolism & Case Discussions 3–4
   Sources: 040969_Clinical correlation organ metabolism-Sittisak.pdf (54 pp.), 108-69 Case 3.pdf (Case 1 GSD Ia), 108-69 Case 4..pdf (Case 1 OTCD, Case 2 B12) */
CVS.add({
  id: "O",
  short: "Organ & Cases",
  title: "Organ Metabolism & Case Discussions",
  kind: "Lecture + Case",
  blurb: "Fed → fasting → prolonged starvation fuel switching, muscle exercise fuels, peroxisomes & organ clinical cases (DM1 vs DM2, gallstone, pancreatitis), Case 3 Von Gierke (GSD Ia), and Case 4 OTCD & B12 folate trap.",
  items: [
    { t: "c", id: "O-C1", title: "Fed → Fasting → Prolonged Starvation & Ketogenic Diet Fuel Switch", src: "Organ metab slides p.39–48",
      html: CVS.fig("o-fast", "Organ crosstalk after glycogen falls: adipose lipolysis, hepatic β-oxidation, and GNG", "clin", 44) +
            CVS.fig("o-starv", "Metabolic fuel transitions across the fed–starvation continuum", "clin", 48) },
    { t: "q", id: "O1", src: "AC80", core: true, keep: true,
      q: "Which metabolic process in the liver is enhanced during a ketogenic diet?",
      o: ["Beta oxidation", "Glycolysis", "Glycogenesis", "Ketolysis", "Citric acid cycle"],
      a: 0,
      ex: "A ketogenic (very low-carb, high-fat) diet mimics fasting: low insulin / high glucagon drives hepatic β-oxidation and ketogenesis. Liver lacks SCOT so it CANNOT perform ketolysis; glycolysis, glycogenesis, and hepatic TCA are suppressed." },
    { t: "q", id: "O2", src: "AC76 · AC80", core: true, keep: true,
      q: "A healthy man shifts from overnight to 1 week fasting. What metabolic processes are likely to occur in this individual?",
      o: [
        "Increased ketone body level in blood stream for brain",
        "Decreased usage of ketone body in muscle cells",
        "Increased triacylglycerol production in adipocyte",
        "Increased glucose production for liver and muscle",
        "Decreased glucagon level in bloodstream"
      ],
      a: 0,
      ex: "By 1 week of fasting (&gt; 3 days), hepatic ketogenesis elevates blood ketone bodies to become the brain's primary fuel (reducing glucose demand and sparing muscle protein). Note: choice B is a classic trap — although muscle switches toward FFAs after days 3–5, its ketone use at 1 week is still higher than after a brief overnight fast; choice D is wrong because muscle cannot do gluconeogenesis. AC76 asked what is true in starvation and keyed 'ketone is produced for brain and muscle'." },

    { t: "c", id: "O-C2", title: "Skeletal Muscle Exercise Fuels & Diabetes Mellitus Type 1 vs Type 2", src: "Organ metab slides p.37–38, 47",
      html: CVS.fig("o-exercise", "Relative skeletal muscle energy systems from 2 s to 2 h: stored ATP → creatine phosphate → anaerobic → aerobic", "clin", 47) +
            CVS.fig("o-dm", "Comparison of Type 1 vs Type 2 diabetes mellitus: pathogenesis, insulin, and acute complications (DKA vs HHS)", "clin", 37) },
    { t: "q", id: "O3", src: "AC77 · AC80", core: true, keep: true,
      q: "(Case 6 – Fed Fast Metabolic and Metabolic Fuel use) A man performed in a 12 seconds 100 meter running competition. What is the primary source of the energy?",
      o: [
        "Phosphocreatine",
        "Oxidative phosphorylation of glucose",
        "Glycogenolysis",
        "Gluconeogenesis",
        "Fatty acid oxidation"
      ],
      a: 0,
      ex: "In maximal short-burst exercise (~10–12 s 100 m sprint), free intramuscular ATP lasts ~2 s and phosphocreatine (creatine phosphate) is the dominant energy source for the first ~10–12 seconds before anaerobic glycolysis takes over. AC77 asked the energy source for a sprint over the last 50 m of a 10,000 m race and keyed creatine phosphate." },
    { t: "q", id: "O4", src: "AC80", core: true, keep: true,
      q: "(Case 4 – Alcohol ketoacidosis and Vitamin B1 Deficiency) Which of the following statements is correct regarding comparison between diabetes mellitus type 1 and 2?",
      o: [
        "Type 1 = autoimmune attack of pancreatic beta cell; Type 2 = acquired insulin resistance",
        "Type 1 = usually have DKA; Type 2 = usually have HHS",
        "Type 1 = found in adults; Type 2 = found in infants",
        "Type 1 = obesity; Type 2 = undernourished",
        "Type 1 = high insulin level; Type 2 = low insulin level"
      ],
      a: [0, 1],
      flag: "Multi-answer item (PS81 official key: A & B). Both A and B directly match Organ metabolism slide p.37.",
      ex: "Both A and B are correct: Type 1 DM results from autoimmune β-cell destruction (low/absent insulin → DKA); Type 2 DM results from acquired insulin resistance (typically obese adults → HHS)." },

    { t: "c", id: "O-C3", title: "Peroxisomes (VLCFA & Bile Acids), Organic Acidemias & Fat Malabsorption", src: "Organ metab slides p.21–29, 52 & Lipid p.51",
      html: "" },
    { t: "q", id: "O5", src: "AC81", core: true, keep: true,
      q: "A patient has elevated very-long-chain fatty acid levels. Electron microscopy imaging found the dysfunction of an organelle. Which of the following is also produced by this organelle?",
      o: [
        "Oxidative phosphorylase",
        "Hydroxylase",
        "Glucocerebrosidase",
        "Bile acids",
        "Myeloperoxidase"
      ],
      a: 3,
      ex: "Elevated VLCFAs (&gt; C22) indicate peroxisomal dysfunction (Zellweger syndrome). In addition to VLCFA β-oxidation (and plasmalogen synthesis), peroxisomes complete bile acid synthesis from cholesterol." },
    { t: "q", id: "O12", src: "AC82 draft", core: true, keep: true,
      q: "A 1-year-old infant presents with profound muscle weakness, seizures, and facial deformity, and laboratory testing reveals dangerously elevated very-long-chain fatty acids. Which organelle function is absent or found at low levels?",
      o: [
        "Mitochondria",
        "Peroxisome",
        "Smooth endoplasmic reticulum",
        "Lysosome",
        "Nucleus"
      ],
      a: 1,
      ex: "Zellweger (cerebrohepatorenal) syndrome is caused by absent/defective peroxisomes: very-long-chain fatty acids (&gt; C22) cannot undergo initial peroxisomal β-oxidation and accumulate dangerously, causing profound hypotonia, seizures, and craniofacial dysmorphism." },
    { t: "q", id: "O6", src: "AC80", core: false, keep: true,
      q: "According to the figure, the affected individual has a condition caused by an enzyme deficiency. Which metabolic pathway could be inhibited?",
      o: [
        "Pyruvate to acetyl-CoA",
        "Propionyl-CoA to methylmalonyl-CoA",
        "Succinyl-CoA to succinate",
        "Succinate to fumarate",
        "Homocysteine to methionine"
      ],
      a: 1,
      flag: "Recall note: AC80 omitted the original exam figure (PS81 key noted 'ไม่สามารถตอบได้เพราะไม่มีรูปภาพประกอบ'). Shown here keyed to B (propionyl-CoA carboxylase → propionic acidemia, Organ metabolism slide p.52), which links VOMIT precursors (Val, Odd-chain FA, Met, Ile, Thr) via biotin/B12 to succinyl-CoA. Re-check if the original figure depicted PDH (A) or B12/homocystinuria (E).",
      ex: "Organ metabolism slide p.52 highlights propionic acidemia (propionyl-CoA → methylmalonyl-CoA via biotin-dependent propionyl-CoA carboxylase) and methylmalonic acidemia (methylmalonyl-CoA mutase, B12). Original AC80 figure was not recalled." },

    { t: "c", id: "O-C4", title: "Case 3: Von Gierke Disease (GSD Type Ia — G6Pase Deficiency)", src: "Case 3 p.1–2 & Organ metab p.53",
      html: CVS.fig("o-gsd", "Liver biopsy in GSD Ia: swollen hepatocytes packed with glycogen and lipid droplets", "case3", 2) },
    { t: "q", id: "O7", src: "AC81", core: true, keep: true,
      q: "(Case 3 – Glycogen Storage Disease) A 1-year-old boy is diagnosed with Von Gierke disease. He is presented with hyperuricemia. This symptom can be explained with which pathway?",
      o: [
        "Pentose phosphate pathway",
        "Gluconeogenesis",
        "Urea cycle",
        "TCA cycle",
        "Glycolysis"
      ],
      a: 0,
      ex: "In Von Gierke disease (glucose-6-phosphatase deficiency), trapped hepatic G6P overflows into the pentose phosphate pathway → ↑ ribose-5-P → ↑ PRPP → ↑ purine synthesis and turnover → hyperuricemia (further worsened because lactic acidosis competes with renal urate excretion)." },
    { t: "open", id: "O8", src: "Case 3 Q2–Q5", core: true,
      q: "In Von Gierke disease (G6Pase deficiency), explain (1) why fasting hypoglycemia, lactic acidosis, and hyperlipidemia occur, and (2) why sucrose, fructose, and galactose must be restricted while uncooked cornstarch helps.",
      ans: "(1) Blocked G6P → free glucose shuts down BOTH hepatic glycogenolysis and gluconeogenesis → severe fasting hypoglycemia. Trapped G6P floods glycolysis → pyruvate → lactic acidosis, and floods acetyl-CoA/G3P → TG/VLDL → hyperlipidemia. (2) Sucrose (Glc+Fru), fructose, and galactose all feed into hepatic G6P/triose-P without producing free blood glucose, worsening lactic acidosis and hepatomegaly; frequent meals and slow-release uncooked cornstarch supply steady free glucose directly from the gut." },

    { t: "c", id: "O-C5", title: "Case 4.1: Ornithine Transcarbamylase Deficiency (OTCD)", src: "Case 4 p.1",
      html: CVS.fig("o-otcd", "Numbered urea cycle diagram from Case 4: step 2 (mitochondrial) and step 6 (leak)", "case4", 1) },
    { t: "q", id: "O9", src: "Case 4.1 Q1–Q2", core: true,
      q: "In a newborn boy with OTC deficiency (step 2 on the Case 4 diagram), which laboratory profile is expected?",
      o: [
        "↑ Carbamoyl phosphate, ↓ Citrulline, ↑ Glutamine, ↑ Orotic acid, ↑ Ammonia, ↓ BUN",
        "↓ Carbamoyl phosphate, ↑ Citrulline, ↓ Glutamine, ↓ Orotic acid, ↑ Ammonia, ↑ BUN",
        "↑ Carbamoyl phosphate, ↑ Citrulline, ↑ Arginine, ↓ Orotic acid, ↓ Ammonia, ↑ BUN",
        "Normal carbamoyl phosphate, ↑ Citrulline, ↑ Orotic acid, ↓ Ammonia, normal BUN"
      ],
      a: 0,
      ex: "Blocking OTC (step 2) backs up mitochondrial carbamoyl phosphate (leaks into cytosol → pyrimidine pathway → ↑ orotic acid), drops downstream citrulline and BUN, and raises NH₃ + glutamine (buffering NH₃). Unlike CPS-I deficiency, OTCD produces HIGH orotic acid." },
    { t: "open", id: "O10", src: "Case 4.1 Q3–Q4", core: false,
      q: "In Case 4 (OTCD newborn Octave), what causes the low/acidic urine pH, and how should the pediatrician prevent recurrent hyperammonemia?",
      ans: "High NH₃ + metabolic/chronic acidosis from hyperammonemia (and elevated organic/orotic acid excretion) drives acidic urine pH (Case 4 key: 'Chronic acidosis from hyperammonemia'). Prevention: protein-restricted diet with adequate calories to avoid catabolism, arginine/citrulline supplementation (to keep remaining urea cycle intermediates moving), and nitrogen-scavenging drugs (sodium benzoate / sodium phenylbutyrate)." },

    { t: "c", id: "O-C6", title: "Case 4.2: Strict Vegan B12 Deficiency & the Methyl-Folate Trap", src: "Case 4 p.2",
      html: CVS.fig("a-tmp", "Folate–methionine one-carbon cycle linking MTHFR, B12/MS, SHMT, DHFR, and TS", "amino", 79) },
    { t: "q", id: "O11", src: "Case 4.2 Q1–Q2", core: true,
      q: "Jacob (strict vegan for 10 years, MCV high, ↑ MMA, ↑ homocysteine, ↑ FIGLU) stopped taking B12 during travel and took ONLY folic acid for 3 months. Why is his serum tetrahydrofolate (THF) STILL low?",
      o: [
        "Without B12, methionine synthase cannot demethylate 5-methyl-THF → THF (the irreversible methyl-folate trap)",
        "Folic acid cannot be absorbed by the intestine without intrinsic factor",
        "Folic acid is degraded directly into methylmalonic acid",
        "Without B12, DHFR is permanently destroyed in hepatocytes"
      ],
      a: 0,
      ex: "MTHFR irreversibly reduces 5,10-methylene-THF → 5-methyl-THF. The ONLY way to regenerate free THF is via B12-dependent methionine synthase (5-methyl-THF + homocysteine → THF + methionine). Without B12, supplemental folate gets trapped as 5-methyl-THF ('methyl-folate trap'), leaving active THF low and FIGLU high." }
  ]
});
