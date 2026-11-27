/* English recording script for the tutor deck: 5-video plan, per-section opening line + 5–8 "Understand it: the 80%" points,
   and a SAY line for every concept card and every core question. */
window.TUTOR_SCRIPT = {
  plan: [
    ["Video 1", ["I", "C"], "Bioenergetics, ETC/uncouplers, and complete Carbohydrate Metabolism (epimers, PFK-1, PDH/TCA, GNG, glycogen, PPP, galactosemia).", "40&#8211;50 min"],
    ["Video 2", ["A", "N"], "Amino Acid Metabolism (urea cycle, carbon skeletons, PKU/MSUD/homocystinuria, Cahill cycle) and Nucleotide Metabolism (gout/allopurinol, Lesch-Nyhan, ADA-SCID).", "45&#8211;55 min"],
    ["Video 3", ["L"], "Lipid Metabolism end-to-end: cholesterol &amp; statins, lipoproteins &amp; WHO types, TG/glycerol kinase, FA synthesis vs β-oxidation, ketones/SCOT, and eicosanoids.", "35&#8211;45 min"],
    ["Video 4", ["E", "M"], "Alcohol Metabolism (ADH/ALDH2 flushing, CYP2E1, high NADH/NAD⁺ cascade, methanol) and Mineral Metabolism (Ca/P/CKD, Na/K, hepcidin, Wilson ATP7B).", "30&#8211;40 min"],
    ["Video 5", ["W", "F", "O"], "Water-Soluble &amp; Fat-Soluble Vitamins (lab tests, B9 vs B12, RPE65, Bitot's spot, Vit D/K) plus Organ Metabolism &amp; Case Discussions 3–4 (Von Gierke, OTCD, folate trap).", "45&#8211;55 min"]
  ],
  sec: {
    I: {
      part: "Video 1", time: "12&#8211;15 min",
      open: "Every metabolic pathway obeys the same thermodynamic rules and cashes out at the inner mitochondrial membrane. Lock in what enzymes do and do not change, why cells split NADH from NADPH, and how ETC blockers differ from uncouplers.",
      u: [
        "<b>Thermodynamics &amp; enzymes</b>: ΔG = ΔH − TΔS determines spontaneity (ΔG &lt; 0 exergonic, ΔG &gt; 0 endergonic); enzymes lower activation energy only and NEVER change ΔG, ΔH, or ΔS.",
        "<b>Reaction coupling</b>: Drive an endergonic reaction (ΔG &gt; 0) by coupling it to an exergonic reaction (ΔG &lt; 0), not merely an exothermic one.",
        "<b>Activated carriers</b>: ATP (~−30 kJ/mol to ADP+Pi; ~−100 kJ/mol to AMP+2Pi), NADH (catabolic oxidation, high [NAD⁺]/[NADH]), NADPH (anabolic reduction, low [NADP⁺]/[NADPH]), FADH₂ (1 e⁻ at a time, enzyme-bound), and Acetyl-CoA (thioester).",
        "<b>Glycolysis, fermentation &amp; TCA</b>: Cytosolic glycolysis nets 2 ATP + 2 NADH without O₂; fermentation regenerates NAD⁺; mitochondrial TCA makes 3 NADH, 1 FADH₂, 1 GTP per acetyl-CoA and stops in hypoxia when NAD⁺ cannot be regenerated.",
        "<b>ETC &amp; ATP synthase</b>: Complexes I, III, and IV (stabilized by cardiolipin) pump H⁺ to build the proton motive force driving F₁F₀ ATP synthase; Complex II pumps 0 H⁺.",
        "<b>Inhibitors vs uncouplers</b>: Cyanide/CO block Complex IV (90% of O₂ use; ROS ↑, O₂ use ↓, anaerobic glycolysis ↑); oligomycin blocks F₀ (ATP and O₂ both stop); uncouplers (DNP, thermogenin) collapse the H⁺ gradient so O₂ use surges and energy leaves as heat."
      ],
      say: {
        "I-C1": "Start with ΔG = ΔH − TΔS: enzymes only lower the activation barrier, never the thermodynamic start or finish, and unfavorable reactions must be coupled to exergonic ones.",
        "I1": "Classic AC81 thermodynamics trap—remember enzymes touch kinetics only, so ΔH, ΔG, and ΔS all stay unchanged.",
        "I2": "To run an exergonic reaction backwards, you face ΔG &gt; 0, so you must couple it to an exergonic reaction—watch out for the exothermic distractor.",
        "I-C2": "Notice how a single extra phosphate tag on NADPH lets the cell keep two separate redox pools: oxidized NAD⁺ for catabolism and reduced NADPH for biosynthesis.",
        "I3": "Link that extra phosphate directly to enzyme specificity, not redox energy.",
        "I-C3": "Glycolysis runs in the cytosol without oxygen, fermentation exists solely to recycle NAD⁺, and the TCA cycle still depends indirectly on oxygen to clear NADH.",
        "I11": "No mitochondria in mature red cells means lactate dehydrogenase is the only way to recycle NAD⁺ back to GAPDH.",
        "I-C4": "Follow the electrons across the inner mitochondrial membrane: Complexes I, III, and IV pump protons with cardiolipin holding them together, while Complex II pumps zero.",
        "I6": "Pair succinate dehydrogenase (Complex II, zero H⁺ pumped) with cardiolipin holding the I–III–IV supercomplex.",
        "I-C5": "Compare the three poisons side by side: ETC blockers stop electrons, oligomycin plugs the turbine, and uncouplers poke holes in the membrane so oxygen burns wildly into heat.",
        "I7": "An uncoupler collapses the proton gradient so chemiosmosis fails while the ETC spins faster.",
        "I8": "Cyanide locks up Complex IV—flag for students that PS81 keyed E (ROS damage from uncontrolled O₂ reduction), while A and B are also real physiological consequences."
      }
    },
    C: {
      part: "Video 1", time: "28&#8211;35 min",
      open: "Carbohydrate metabolism is the highest-yield anchor for the entire block. Focus on epimers and HbA1c, the PFK-1 vs FBPase-1 hormonal switch, anaerobic glycogen ATP math, NADPH oxidase vs G6PD, and why fructose causes lactic acidosis while galactosemia hits breastfed newborns.",
      u: [
        "<b>Structures &amp; HbA1c</b>: Glucose/galactose are C-4 epimers (mannose = C-2); GAGs like hyaluronate are heteropolysaccharides; non-enzymatic HbA1c tracks average glycemia over 2–3 months.",
        "<b>Glycolysis vs GNG regulation</b>: Insulin raises F-2,6-BP to activate PFK-1 (glycolysis); glucagon lowers F-2,6-BP to activate FBPase-1 (gluconeogenesis).",
        "<b>PDH &amp; TCA</b>: PDHc, α-KGDH, and BCKDH share 5 coenzymes (TPP, FAD, NAD⁺, lipoate, CoA); complete glucose oxidation yields 36–38 ATP in this lecture.",
        "<b>Gluconeogenesis &amp; Cori cycle</b>: Occurs in liver (90%) and renal cortex (10%), never muscle (no G6Pase); pyruvate carboxylase needs biotin (B7) to make oxaloacetate; acetyl-CoA cannot yield net glucose.",
        "<b>Glycogen metabolism</b>: Glycogen phosphorylase yields G1P (3 anaerobic ATP); debranching glucosidase yields free glucose (2 anaerobic ATP); phosphorylation turns phosphorylase ON and synthase OFF.",
        "<b>PPP &amp; NADPH</b>: G6PD is rate-limiting for NADPH; WBC respiratory burst starts with NADPH oxidase; G6PD deficiency causes oxidant hemolytic anemia in RBCs.",
        "<b>Fructose &amp; Galactose</b>: Fructose bypasses PFK-1 via aldolase B so excess intake floods lactate; GALT deficiency causes classical galactosemia (diarrhea after breastfeeding, hepatomegaly, galactitol cataracts).",
        "<b>GLUTs</b>: GLUT1/3 have low Km (~1 mM, basal); GLUT2 has high Km (~15 mM, liver/β-cell sensor); GLUT4 is insulin-dependent in muscle and adipose."
      ],
      say: {
        "C-C1": "Anchor three rapid-fire definitions: galactose is the C-4 epimer of glucose, GAGs like hyaluronate are heteropolysaccharides, and HbA1c gives a 2-to-3-month glucose average.",
        "C1": "Single-carbon flip at C-4 between glucose and galactose—that is the textbook definition of an epimer.",
        "C3": "Two-to-three months of blood sugar history always points straight to hemoglobin A1c, matching the 120-day red cell lifespan.",
        "C-C2": "Don't memorize every glycolytic step—own the three irreversible gates, especially the insulin-versus-glucagon tug-of-war across PFK-1 and FBPase-1.",
        "C5": "Match left-to-right: insulin drives glycolysis at PFK-1, glucagon drives gluconeogenesis at FBPase-1; eliminate A and E immediately because they are backwards.",
        "C-C3": "Five coenzymes run all three α-keto acid dehydrogenases—TPP, lipoate, CoA, FAD, and NAD⁺—and remember TCA is controlled by energy charge, not hormones.",
        "C7": "Say 'Tender Loving Care For Nobody' out loud to nail all five PDH coenzymes in one breath.",
        "C-C4": "Gluconeogenesis is NOT glycolysis in reverse—its very first bypass requires biotin on pyruvate carboxylase to turn pyruvate into oxaloacetate.",
        "C8": "No biotin means pyruvate carboxylase stalls, so oxaloacetate drops right at the entry of gluconeogenesis.",
        "C-C5": "Watch the subtle ATP bonus of glycogenolysis: phosphorylase hands you G1P already phosphorylated (3 anaerobic ATP), while debranching gives free glucose (2 ATP).",
        "C10": "Quick mental math for AC80: 30 G1P times 3 equals 90, plus 10 free glucose times 2 equals 20—110 ATP total.",
        "C18": "Linear chains are α-1,4 cleaved by phosphorylase; the branch point cleaved by debranching enzyme is always α-1,6.",
        "C-C6": "Separate the two NADPH diseases cleanly: phagocyte killing fails when NADPH oxidase is missing, while red blood cells hemolyze when G6PD cannot supply NADPH for glutathione.",
        "C11": "Impaired phagocytic respiratory burst plus recurrent infections from infancy points straight to NADPH oxidase.",
        "C-C7": "Contrast the two monosaccharide traps: excess fructose bypasses PFK-1 into lactic acidosis, while a breastfed newborn with diarrhea and hepatomegaly points to GALT deficiency.",
        "C13": "Breast milk equals lactose equals galactose—with hepatomegaly on top of diarrhea, think classical galactosemia from GALT deficiency.",
        "C15": "Fructose skips the PFK-1 speed limit completely, flooding glycolysis faster than mitochondria can burn it—straight to lactate.",
        "C-C8": "Four GLUTs, four jobs: GLUT1 and 3 for constant basal uptake, high-Km GLUT2 for sensing meals in liver and β-cells, and GLUT4 waiting on insulin in muscle and fat.",
        "C16": "Pair high-Km GLUT2 in liver and pancreas with insulin-regulated GLUT4 in skeletal muscle and adipose.",
        "C19": "Apical SGLT1 concentrates glucose inside the enterocyte, so basolateral GLUT2 simply lets it glide downhill via facilitated uniport."
      }
    },
    A: {
      part: "Video 2", time: "25&#8211;30 min",
      open: "Amino acid metabolism divides neatly in half: stripping off the nitrogen via transamination and the urea cycle, then routing the carbon skeleton into glucose, ketones, or specialty molecules like melanin and catecholamines.",
      u: [
        "<b>Essential AAs &amp; proteolysis</b>: Essential AAs = Try THis VIP MaLL (histidine is semi-essential via adult gut flora; arginine via adult urea cycle); E3 ligase tags K48-polyubiquitin (fast on PEST proteins) for 26S proteasome.",
        "<b>α-Amino removal</b>: Transaminases (PLP) funnel NH₂ to glutamate (absent for Lys/Thr; BCAA transaminase absent in liver); hepatic GDH releases free NH₄⁺ (activated by ADP/GDP).",
        "<b>Ammonia toxicity &amp; urea cycle</b>: Excess NH₃ depletes brain α-KG and swells astrocytes with glutamine; urea cycle splits mitochondria (CPS-I + NAG, OTC) and cytosol (ASS, ASL releasing fumarate, arginase).",
        "<b>Glucogenic vs ketogenic</b>: Pure ketogenic = Leucine &amp; Lysine ONLY; WIFTY = both; VOMIT enters succinyl-CoA; tryptophan makes niacin (Hartnup → pellagra; B6 def. → xanthurenate).",
        "<b>Aromatic &amp; sulfur disorders</b>: Aspartate → OAA → malate (MDH) → glucose; PKU (PAH defect, Phe inhibits tyrosinase, add Tyr); alkaptonuria (homogentisate oxidase, dark urine); albinism (tyrosinase, otherwise healthy).",
        "<b>Methionine &amp; BCAAs</b>: Cystathionine β-synthase uses B6 (carbon from Ser, S from Met); MSUD = BCKDH defect (sweet urine + acidosis).",
        "<b>Interorgan exchange &amp; derivatives</b>: Post-prandial BCAAs bypass liver (~65%); fasting Cahill cycle sends alanine; chronic acidosis shifts liver to glutamine synthesis; creatine = Arg + Gly + Met."
      ],
      say: {
        "A-C1": "Pair the semi-essential pair—histidine from gut flora and arginine from the urea cycle—with the selective ubiquitin tagger, E3 ligase.",
        "A1": "Watch the exact clue 'underdeveloped gut microbiota'—that distinguishes histidine from arginine.",
        "A2": "E1 activates and E2 carries, but E3 ligase is the specific matchmaker that selects the target protein.",
        "A-C2": "Two enzymes clear almost every amino group: transaminases pass NH₂ onto α-KG to make glutamate, and hepatic GDH releases free ammonia.",
        "A5": "Aminotransferase plus glutamate dehydrogenase—that two-step tandem removes the α-amino group in the liver.",
        "A-C3": "When ammonia hits the brain, astrocytes trap it as glutamine—depleting α-KG for ATP while pulling in water to swell the brain.",
        "A-C4": "Split the urea cycle across the mitochondrial membrane and walk our interactive lab predictor: proximal OTC block raises orotic acid, while terminal arginase block raises plasma arginine.",
        "A8": "Plasma arginine accumulation plus mild hyperammonemia can only happen at the final step—arginase.",
        "A9": "CPS-II is a classic decoy from pyrimidine synthesis; among real urea cycle enzymes here, proximal OTC causes the most severe hyperammonemia.",
        "A-C5": "Memorize just two purely ketogenic amino acids—leucine and lysine—and link tryptophan directly to niacin and Hartnup disease.",
        "A11": "Check the VOMIT list: Val, Met, Ile, and Thr all yield succinyl-CoA, leaving purely ketogenic leucine as the odd one out.",
        "A12": "Pellagra symptoms plus failed intestinal amino acid absorption immediately means tryptophan (Hartnup disease).",
        "A-C6": "Separate the three tyrosine-pathway disorders cleanly: PKU affects brain and skin, alkaptonuria turns urine black in air, and albinism is isolated pigment loss.",
        "A15": "Aspartate transaminates to oxaloacetate, which cannot cross the inner mitochondrial membrane until malate dehydrogenase converts it to malate.",
        "A16": "Darkening urine on air exposure and ochronosis is the hallmark of alkaptonuria—homogentisate oxidase in tyrosine breakdown.",
        "A17": "In PKU, sky-high phenylalanine competitively inhibits tyrosinase while tyrosine drops, giving patients fairer skin.",
        "A-C7": "Two ways to clear toxic homocysteine: B12 plus folate remethylate it back to methionine, while B6 runs cystathionine β-synthase toward cysteine.",
        "A20": "Cystathionine β-synthase always pairs with vitamin B6 (PLP)—don't mix it up with B9/B12 on methionine synthase.",
        "A21": "Acidosis plus sweet-smelling urine is maple syrup urine disease—branched-chain α-keto acid dehydrogenase.",
        "A-C8": "Because the liver lacks BCAA transaminase, BCAAs sail right past the liver after a meal to feed skeletal muscle, which later returns alanine via the Cahill cycle.",
        "A23": "Isoleucine is the only BCAA in the list, so its proportion rises sharply in blood leaving the liver post-prandially.",
        "A-C9": "Use this quick table to lock in specialty products: tyrosinase for melanin, BH₄ for catecholamines and NO, and Gly + Arg + Met for creatine.",
        "A25": "Absence of melanin in an otherwise healthy child rules out PKU and points straight to tyrosinase (albinism)."
      }
    },
    N: {
      part: "Video 2", time: "18&#8211;22 min",
      open: "Nucleotide metabolism is short, logical, and extraordinarily high yield for exams: every single AC question tests one of six clinical anchors—HGPRT, allopurinol, rNDP reductase, methotrexate, β-aminoisobutyrate, or ADA-SCID.",
      u: [
        "<b>Purine de novo</b>: Built atom-by-atom on PRPP; committed step is PRPP amidotransferase (feed-forward activated by PRPP, inhibited by IMP/AMP/GMP); cross-regulation uses GTP for AMP and ATP for GMP.",
        "<b>Purine salvage &amp; Lesch-Nyhan</b>: ~90% of purines are salvaged via HGPRT/APRT using PRPP; complete HGPRT loss (Lesch-Nyhan) piles up PRPP → de novo overproduction → severe gout + self-mutilation.",
        "<b>Pyrimidine synthesis</b>: Ring assembled first from cytosolic CPS-II (CAD, activated by ATP, inhibited by UTP/CTP) + aspartate; UMP synthase defect (hereditary orotic aciduria) is treated with oral uridine.",
        "<b>Deoxyribonucleotides &amp; antifolates</b>: rNDP reductase converts rNDPs → dNDPs (e.g., ADP → dADP; ATP = ON, dATP = OFF); 5-FU blocks thymidylate synthase, methotrexate blocks DHFR.",
        "<b>Degradation &amp; gout</b>: Xanthine oxidase makes uric acid; allopurinol blocks XO → hypoxanthine ↑ → salvage consumes PRPP (PRPP ↓) → de novo ↓; thymine uniquely degrades to β-aminoisobutyrate (DNA turnover).",
        "<b>ADA-SCID &amp; antivirals</b>: ADA deficiency piles up dATP → shuts off rNDP reductase → T &amp; B cells die (SCID); AZT targets HIV RT, acyclovir needs HSV viral thymidine kinase."
      ],
      say: {
        "N-C1": "Purines are built right on top of PRPP, committed at PRPP amidotransferase, and balanced by cross-regulation using GTP for AMP and ATP for GMP.",
        "N1": "Don't confuse PRPP synthetase with the true committed step—PRPP amidotransferase.",
        "N-C2": "Ninety percent of purines get recycled by HGPRT; when HGPRT disappears in Lesch-Nyhan, unused PRPP supercharges de novo synthesis into severe hyperuricemia.",
        "N3": "Lesch-Nyhan equals complete HGPRT loss, which is the purine salvage pathway.",
        "N-C3": "Pyrimidines build the ring first via cytosolic CPS-II (CAD); if UMP synthase fails, oral uridine bypasses the block cleanly.",
        "N5": "Oral uridine jumps right past UMP synthase to form UMP and UTP, shutting down CPS-II.",
        "N-C4": "One bottleneck—rNDP reductase—makes all four deoxyribonucleotides, while methotrexate hits DHFR and 5-FU hits thymidylate synthase.",
        "N6": "rNDP reductase always works at the diphosphate level: ADP to dADP (option B).",
        "N7": "Methotrexate mimics folate to competitively inhibit dihydrofolate reductase—remember DHFR for MTX and TS for 5-FU.",
        "N-C5": "Trace allopurinol's ripple effect carefully: blocking xanthine oxidase boosts hypoxanthine, which pushes salvage and burns UP PRPP.",
        "N8": "Great AC81 trick question—allopurinol INCREASES salvage, so PRPP goes DOWN, making 'Increase of PRPP' the false statement.",
        "N9": "Only DNA has thymine, and thymine uniquely breaks down to β-aminoisobutyrate—that is why it tracks DNA turnover.",
        "N-C6": "Connect ADA deficiency straight back to the A-site off-switch of rNDP reductase: dATP shuts down DNA synthesis and wipes out both T and B cells.",
        "N10": "Absent T and B cells in an infant with SCID points directly to adenosine deaminase deficiency."
      }
    },
    L: {
      part: "Video 3", time: "35&#8211;45 min",
      open: "Lipid metabolism is our largest single lecture (8 questions every AC!), so we give it its own focused video. Master statins versus sequestrants, Friedewald LDL and WHO types, glycerol kinase, CPT-I/II, SCOT versus DKA, and aspirin-induced asthma.",
      u: [
        "<b>Membrane lipids &amp; surfactant</b>: DPPC (lecithin) prevents alveolar collapse (L/S &gt; 2 = mature); cardiolipin stabilizes IMM; sphingomyelin insulates myelin.",
        "<b>Cholesterol &amp; lipid drugs</b>: Cytosolic HMG-CoA reductase is rate-limiting; ACAT esterifies inside cells, LCAT on HDL; statins block HMG-CoA reductase while bile acid sequestrants block gut reabsorption—both raise hepatic LDL receptors.",
        "<b>Lipoproteins &amp; WHO types</b>: Friedewald LDL = TC − HDL − TG/5; Type I (LPL/Apo C-II, creamy layer, give MCFA), Type IIa (LDL-R, Achilles xanthoma), Type IIb (↑ LDL + ↑ TG, turbid, slide links to Apo B defect).",
        "<b>TG &amp; glycerol kinase</b>: Liver has glycerol kinase (defect → hyperglycerolemia/glyceroluria), adipocytes lack it (use DHAP); insulin turns on LPL (storage), glucagon/epinephrine turn on HSL (lipolysis).",
        "<b>FA synthesis vs β-oxidation</b>: Cytosolic ACC (biotin) makes malonyl-CoA, which brakes mitochondrial CPT-I; 1° carnitine def. lowers plasma carnitine, CPT-II def. causes toxic acylcarnitines &amp; cardiac arrest, MCAD raises dicarboxylic acids.",
        "<b>Ketones &amp; SCOT</b>: Liver mitochondria make ketones (HMG-CoA synthase) but lack SCOT; muscle/brain/kidney/heart use ketones (primary brain fuel after &gt;2–3 days starvation); SCOT def. gives episodic ketoacidosis.",
        "<b>Eicosanoids</b>: Corticosteroids block PLA₂; aspirin irreversibly acetylates COX (↓ TXA₂), shunting arachidonic acid into 5-LOX → leukotrienes → bronchoconstriction."
      ],
      say: {
        "L-C1": "Start with DPPC lung surfactant and the L/S &gt; 2 maturity rule, plus a quick scan of cardiolipin and sphingomyelin.",
        "L18": "Phosphatidylinositol converts to PIP₂ and splits into IP₃ plus DAG—always pair PI with cell signaling, and DPPC with lung surfactant.",
        "L-C2": "Contrast ACAT inside the cell with LCAT on HDL, then see how statins and bile acid sequestrants work through different mechanisms to achieve the same goal: more hepatic LDL receptors.",
        "L2": "Depleting hepatic cholesterol by either statins or bile acid sequestrants forces hepatocytes to upregulate LDL receptors.",
        "L3": "Bile acid sequestrants NEVER touch HMG-CoA reductase—they trap bile acids in the gut lumen, making choice A the false statement.",
        "L-C3": "Map every lipoprotein to its signature apolipoprotein: B-48 on chylomicrons, B-100 on VLDL/LDL, A-I on HDL, C-II to switch on LPL, and E for remnant uptake.",
        "L5": "Achilles tendon xanthomas are the classic exam picture of familial hypercholesterolemia from a defective LDL receptor.",
        "L-C4": "Walk our interactive Friedewald calculator right here—one quick subtraction classifies every WHO hyperlipoproteinemia case.",
        "L6": "Compute LDL first: 300 minus 40 minus 50 equals 210, plus high TG and turbid plasma equals WHO Type IIb; note our recall note on the slide's 'Apo B defect' wording.",
        "L7": "Turbid and creamy plasma plus the keyword 'enzyme deficiency' eliminates Apo E and nails lipoprotein lipase.",
        "L-C5": "Remember the one enzyme that separates liver from fat tissue: liver has glycerol kinase, adipocytes do not.",
        "L8": "Liver converts free glycerol straight to glycerol-3-P using glycerol kinase.",
        "L9": "Hyperglycerolemia plus glyceroluria is the direct signature of hepatic glycerol kinase deficiency.",
        "L-C6": "In the fed state, the citrate shuttle exports acetyl-CoA, ACC makes malonyl-CoA, and FAS builds palmitate—while humans stop desaturating at Δ9.",
        "L-C7": "Malonyl-CoA is the traffic light stopping newly made fatty acids from re-entering CPT-I; contrast primary carnitine deficiency against CPT-II sudden cardiac arrest.",
        "L11": "Low plasma carnitine with elevated free fatty acids points straight to primary carnitine deficiency.",
        "L12": "CPT-II sits on the inner membrane, so its loss traps toxic long-chain acylcarnitines that trigger sudden cardiac arrest—treat with high carbs and MCFA.",
        "L-C8": "Liver builds ketones via HMG-CoA synthase but cannot burn them because it lacks SCOT; remember MBK in Heart for the four organs that can.",
        "L13": "By day four of starvation, water-soluble ketone bodies have taken over as the brain's primary fuel.",
        "L14": "SCOT deficiency triggers episodic ketoacidosis during fasting or illness, NOT continuous persistent ketoacidosis.",
        "L-C9": "Block COX with aspirin and arachidonic acid spills sideways down 5-lipoxygenase into bronchoconstricting leukotrienes.",
        "L16": "Aspirin blocks COX for heart protection, diverting arachidonic acid into the leukotriene pathway to trigger asthma.",
        "L17": "When asked which enzyme directly makes the bronchoconstricting leukotrienes, pick 5-lipoxygenase."
      }
    },
    E: {
      part: "Video 4", time: "14&#8211;18 min",
      open: "Alcohol metabolism is a masterclass in redox chemistry: two enzymes (ADH and ALDH2), one inducible backup (CYP2E1), and one soaring NADH/NAD⁺ ratio that explains four clinical complications at once.",
      u: [
        "<b>Units &amp; kinetics</b>: Units = ABV × mL ÷ 1,000 (Thai standard drink = 10 g, 7 kcal/g); first-pass occurs in stomach and liver; BAC drops ~15 mg%/h (~1 drink/h).",
        "<b>ADH/ALDH2 &amp; flushing</b>: Cytosolic ADH (~80%) makes toxic acetaldehyde; mitochondrial ALDH2 clears it to acetate; East Asian ALDH2*2 variant causes acetaldehyde buildup → flushing and higher esophageal cancer risk.",
        "<b>MEOS / CYP2E1</b>: Chronic alcoholism induces ER CYP2E1 5–10 fold, generating ROS, DNA adducts, and acetaminophen hepatotoxicity; brain oxidizes ~60% locally via catalase.",
        "<b>High NADH/NAD⁺ cascade</b>: Inhibits gluconeogenesis (pyruvate→lactate, OAA→malate → hypoglycemia), drives fatty liver (DHAP→G3P, β-ox ↓), causes lactic acidosis &amp; gout (lactate blocks renal URAT1), and triggers alcoholic ketoacidosis (β-OHB).",
        "<b>Methanol toxicity</b>: ADH oxidizes methanol → formaldehyde → formic acid (acidosis + retinal blindness); treat by blocking ADH with fomepizole or ethanol."
      ],
      say: {
        "E-C1": "Start with the unit formula (ABV times mL over 1,000), 7 kcal per gram, and the three hepatic routes led by cytosolic ADH at 80%.",
        "E-C2": "Keep the two AC questions straight: ALDH2 is the deficient enzyme in East Asian flushing, while acetaldehyde is the toxic vasodilator.",
        "E2": "East Asian facial flushing after moderate alcohol points directly to mitochondrial aldehyde dehydrogenase (ALDH2).",
        "E3": "When the question asks for the substance causing flushing instead of the enzyme, pick acetaldehyde.",
        "E-C3": "In chronic heavy drinkers, smooth ER CYP2E1 ramps up five-to-ten fold—trading away NADPH and pumping out liver-damaging ROS.",
        "E4": "Keyword 'chronic alcoholism' shifts the primary induced ethanol enzyme from ADH to CYP2E1.",
        "E-C4": "Walk all four branches of our NADH/NAD⁺ interactive map—hypoglycemia, fatty liver, gout via URAT1, and alcoholic ketoacidosis all flow from the exact same redox shift.",
        "E6": "High NADH steals pyruvate into lactate and OAA into malate, directly choking off gluconeogenesis.",
        "E7": "Link alcohol-induced lactic acidosis straight to renal URAT1 competition to explain acute gout flares.",
        "E-C5": "Methanol walks down the exact same ADH/ALDH enzymes as ethanol, turning wood alcohol into blinding formaldehyde and formic acid.",
        "E8": "Methanol plus ADH produces toxic formaldehyde (then formic acid), which is why blocking ADH with fomepizole saves sight."
      }
    },
    M: {
      part: "Video 4", time: "16&#8211;20 min",
      open: "Mineral metabolism connects straight into clinical medicine: watch how pH swings free calcium and potassium, how sodium expands ECF volume, how hepcidin gates iron, and how ATP7B exports copper into bile.",
      u: [
        "<b>Classification &amp; bioavailability</b>: Major (&gt;5 g, &gt;100 mg/d) vs trace; gastric HCl/Vit C/Vit D enhance absorption while phytate, oxalate, polyphenols, and competing 2+ cations block it.",
        "<b>Ca²⁺ &amp; PO₄³⁻ homeostasis</b>: Alkalosis lowers ionized Ca²⁺ (tetany); PTH raises Ca²⁺ reabsorption, calcitriol, and phosphaturia; CKD causes hyperphosphatemia → ↑ FGF23 → ↓ calcitriol.",
        "<b>Mg²⁺, Na⁺ &amp; K⁺</b>: Mg-ATP runs &gt;300 enzymes and PTH release; high Na⁺ expands ECF volume → ↑ cardiac output → hypertension (suppresses renin); acidosis causes hyperkalemia, alkalosis causes hypokalemia.",
        "<b>Iron &amp; hepcidin</b>: ~80% recycled by macrophages; duodenal DMT1 takes up Fe²⁺, ferroportin exports it; hepcidin degrades ferroportin so hepcidin deficiency causes hereditary hemochromatosis.",
        "<b>Copper &amp; Wilson disease</b>: Biliary excretion is the sole exit; hepatocyte ATP7B loads ceruloplasmin and drives anterograde Golgi-to-membrane bile export; defect causes Kayser–Fleischer rings and liver/brain toxicity.",
        "<b>Trace minerals</b>: Zn (ADH, insulin storage), Se (glutathione peroxidase), I (T3/T4; cretinism/goiter), F (hydroxyfluorapatite; dental fluorosis)."
      ],
      say: {
        "M-C1": "Remember the four dietary blockers—phytate, oxalate, polyphenols, and competing 2+ ions—and that copper leaves the body only through bile.",
        "M-C2": "Tie albumin binding to pH for tetany, then connect CKD phosphate retention to FGF23 suppressing calcitriol.",
        "M2": "In CKD, impaired renal excretion means high-phosphate foods directly drive serum phosphate up—eliminate every other choice cleanly.",
        "M3": "Hyperventilation lowers blood H⁺, freeing albumin sites to grab Ca²⁺ and dropping ionized calcium into tetany.",
        "M-C3": "Remember three crisp rules: low Mg drags Ca and K down, high Na expands ECF to raise blood pressure while suppressing renin, and acidosis pushes K⁺ out of cells.",
        "M4": "High sodium causes hypertension through ECF volume retention raising cardiac output—never pick increased renin, because high Na⁺ suppresses renin.",
        "M-C4": "Hepcidin is the brake on ferroportin: cut the brake in hereditary hemochromatosis, and iron floods unchecked into the bloodstream.",
        "M6": "Hereditary hemochromatosis equals hepcidin deficiency leading to excessive intestinal iron absorption.",
        "M-C5": "Picture ATP7B inside hepatocytes moving forward—anterograde—from the Golgi out to the bile canalicular membrane to dump excess copper.",
        "M8": "Wilson disease blocks anterograde transport of ATP7B from Golgi to the canalicular membrane, trapping copper in liver, brain, and cornea.",
        "M-C6": "Close minerals with a four-row lightning scan: zinc for insulin and ADH, selenium for glutathione peroxidase, iodine for thyroid hormones, and fluoride for enamel."
      }
    },
    W: {
      part: "Video 5", time: "18&#8211;22 min",
      open: "Water-soluble vitamin questions are pure pattern recognition: pair each deficiency syndrome with its exact functional lab test, watch out for the TB/isoniazid B6 trap, and use our interactive anemia flowchart to separate B12 from folate every single time.",
      u: [
        "<b>Functional lab tests</b>: B1 = ETK (+TPP), B2 = EGRA (+FAD), B6 = tryptophan loading (xanthurenic acid), B9 = histidine loading (FIGLU, also elevated in B12), B12 = Schilling test + MMA.",
        "<b>Thiamine (B1 → TPP)</b>: PDH, α-KGDH, BCKDH, transketolase; wet beriberi (high-output HF + edema), dry beriberi (neuropathy), Wernicke–Korsakoff (ophthalmoplegia, confusion, mammillary bodies).",
        "<b>Riboflavin (B2) &amp; Niacin (B3)</b>: B2 def. → burning eyes, glossitis, cheilosis (EGRA); B3 made from tryptophan (60:1) → deficiency causes pellagra (3Ds: dermatitis, diarrhea, dementia).",
        "<b>B5, B6 &amp; B7</b>: B5 = CoA; B6 (PLP) = transamination, ALA synthase (sideroblastic anemia), GABA (seizures), depleted by anti-TB isoniazid (burning feet neuropathy); B7 = carboxylases (bound by raw egg avidin).",
        "<b>B9 vs B12 absorption &amp; anemia</b>: B12 (animal foods ONLY) needs R-factor → trypsin → parietal IF → terminal ileum; BOTH B9 and B12 raise MCV, homocysteine, and FIGLU, while ONLY B12 raises MMA and causes neuropathy.",
        "<b>Vitamin C (Ascorbic acid)</b>: Hydroxylates proline/lysine for collagen; deficiency = scurvy (swollen bleeding gums, corkscrew hairs, perifollicular petechiae, poor wound healing)."
      ],
      say: {
        "W-C1": "Memorize the four functional tests on this table—ETK for B1, EGRA for B2, tryptophan loading for B6, and histidine loading for B9—because they show up every year.",
        "W1": "EGRA tests FAD-dependent glutathione reductase, so it belongs to riboflavin (B2), never niacin.",
        "W-C2": "Connect thiamine (TPP) to both cardiac wet beriberi and mammillary-body Wernicke–Korsakoff syndrome in alcoholics.",
        "W2": "Nystagmus, ophthalmoplegia, confusion, and mammillary body damage scream thiamine deficiency—test it with erythrocyte transketolase.",
        "W-C3": "Compare B2's mucocutaneous triad (burning eyes, sore tongue, cracked lips) against B3's classic 3Ds of pellagra backed by tryptophan.",
        "W4": "Burning eyes, sore tongue, and cracked lips equal riboflavin (B2), confirmed by erythrocyte glutathione reductase.",
        "W5": "Dermatitis, diarrhea, and dementia in an alcoholic is pellagra—supplement tryptophan to rebuild niacin.",
        "W-C4": "Flag the biggest trap in this chapter: anti-TB isoniazid binds pyridoxal and causes burning-foot peripheral neuropathy—always answer pyridoxine (B6)!",
        "W6": "Mycobacterium tuberculosis therapy means isoniazid, which strips away B6—supplement pyridoxine immediately.",
        "W14": "Twelve raw egg whites equal avidin stripping biotin—blocking the single biotin-dependent exit from pyruvate: pyruvate to oxaloacetate.",
        "W-C5": "Walk Vitamin B12 down the entire GI tract from saliva to terminal ileum so you can spot every malabsorption cause in one glance.",
        "W8": "B12 exists only in animal products, so a meat eater is the least likely cause of this classic B12 deficiency.",
        "W-C6": "Run our interactive B-vitamin anemia flowchart on AC81, AC80, and Case 4: homocysteine and FIGLU rise in both, while elevated MMA and neuropathy belong solely to B12.",
        "W9": "Normal MMA and zero neurologic symptoms rule out B12 and pin down folate deficiency—defective methyl/one-carbon transfer.",
        "W15": "Flag this AC82 draft error out loud: normal methylmalonic acid with high homocysteine ALWAYS means folate (B9), NOT cobalamin!",
        "W-C7": "No vitamin C means weak collagen: swollen bleeding gums, perifollicular petechiae, corkscrew hairs, and non-healing wounds.",
        "W11": "Swollen gums, hair-follicle petechiae, easy bruising, and non-healing sacral wounds in an elderly smoker/drinker are textbook scurvy—ascorbic acid.",
        "W16": "Beyond collagen hydroxylation, slide 78 boxes dopamine β-monooxygenase in red—vitamin C powers dopamine to noradrenaline and adrenaline."
      }
    },
    F: {
      part: "Video 5", time: "12&#8211;15 min",
      open: "Fat-soluble vitamins store in liver and fat, drop in any steatorrhea, and map to four razor-sharp mechanisms: RPE65 and RA signaling for A, renal 1α-hydroxylase for D, lipid peroxidation for E, and epoxide reductase for K.",
      u: [
        "<b>Storage &amp; steatorrhea</b>: Fat-soluble A, D, E, K store in liver/adipose (higher toxicity risk) and drop in celiac disease, cystic fibrosis, cholestasis, orlistat, or mineral oil.",
        "<b>Vitamin A vision</b>: Light turns 11-cis retinal → all-trans retinal; RPE65 regenerates 11-cis retinal (defect → low 11-cis retinal → night blindness).",
        "<b>Vitamin A differentiation</b>: Irreversible retinoic acid (RA) acts on RAR/RXR; deficiency causes squamous metaplasia (keratomalacia, Bitot's spot, airway infections); isotretinoin triggers p53 apoptosis in sebocytes and neural crest cells (teratogenic).",
        "<b>Vitamin D activation</b>: Skin UVB/diet → liver 25-hydroxylase → kidney 1α-hydroxylase (+ PTH) → calcitriol → VDR induces gut Ca²⁺ absorption; nephrectomy/CKD blocks activation → rickets/osteomalacia.",
        "<b>Vitamins E &amp; K</b>: Vitamin E prevents membrane lipid peroxidation; Vitamin K γ-carboxylates clotting factors II, VII, IX, X, while warfarin inhibits epoxide reductase to deplete reduced vitamin KH₂."
      ],
      say: {
        "F-C1": "Remember the five steatorrhea triggers—celiac, cystic fibrosis, cholestasis, orlistat, and mineral oil—that wipe out all four fat-soluble vitamins together.",
        "F-C2": "Keep the visual cycle crystal clear: light bends 11-cis retinal to all-trans, and RPE65 resets it back to 11-cis.",
        "F2": "Break RPE65 and you cannot regenerate 11-cis retinal, so cis-retinal is what falls.",
        "F3": "For night blindness, retinal is the active visual form bound to opsin—remember retinoic acid can never go backwards to fix sight.",
        "F-C3": "When retinoic acid signaling drops, wet mucus epithelia turn dry and scaly—giving foamy Bitot's spots on the sclera.",
        "F4": "Note our recall warning clearly: PS81 keyed retinoic acid from slide p.17/20 explaining squamous metaplasia, while clinical practice gives oral retinol/retinyl palmitate.",
        "F-C4": "Two organs activate Vitamin D: liver adds the 25-OH, and kidney adds the crucial 1α-OH under PTH control.",
        "F6": "Total nephrectomy removes renal 1α-hydroxylase, so active calcitriol can no longer be produced.",
        "F-C5": "Pair Vitamin E guarding membrane lipids against peroxidation with warfarin blocking epoxide reductase in the Vitamin K cycle.",
        "F8": "Warfarin blocks epoxide reductase, starving γ-carboxylase of the reduced form of vitamin K."
      }
    },
    O: {
      part: "Video 5", time: "15&#8211;20 min",
      open: "Finish by pulling every pathway together into whole-body fuel switching and your two metabolism case discussions: Von Gierke disease (Case 3) and OTCD plus the methyl-folate trap (Case 4).",
      u: [
        "<b>Fed to starvation switch</b>: Fed (insulin) stores glycogen/TG; fasting (4–24 h) uses hepatic glycogenolysis + GNG; &gt;3 days starvation or ketogenic diet drives hepatic β-oxidation and ketogenesis so the brain runs on ketones.",
        "<b>Exercise fuels &amp; DM1 vs DM2</b>: 100 m sprint (12 s) runs mainly on phosphocreatine; Type 1 DM (autoimmune β-cell loss → DKA) vs Type 2 DM (acquired insulin resistance → HHS).",
        "<b>Peroxisomes &amp; organic acidemias</b>: Peroxisomes oxidize VLCFAs AND synthesize bile acids; VOMIT precursors flow through propionyl-CoA carboxylase (biotin) and methylmalonyl-CoA mutase (B12).",
        "<b>Case 3 — Von Gierke (GSD Ia)</b>: Missing G6Pase traps G6P → fasting hypoglycemia, doll face/hepatomegaly, lactic acidosis, hyperlipidemia, and hyperuricemia via PPP → PRPP; avoid sucrose/fructose/galactose, give uncooked cornstarch.",
        "<b>Case 4.1 — OTCD</b>: Blocked step 2 (OTC) causes ↑ carbamoyl-P → ↑↑ orotic acid, ↑ NH₃/glutamine, ↓ citrulline/BUN, and acidic urine; restrict protein, add Arg/citrulline and nitrogen scavengers.",
        "<b>Case 4.2 — Methyl-folate trap</b>: Taking folate alone during B12 deficiency leaves serum THF low because irreversible MTHFR traps folate as 5-methyl-THF when B12-dependent methionine synthase is stalled."
      ],
      say: {
        "O-C1": "Walk our interactive fuel-switch chart from 1 hour post-meal to 1 week of starvation—and watch how liver switches into β-oxidation and ketogenesis without ever burning ketones itself.",
        "O1": "A ketogenic diet mimics fasting: hepatic β-oxidation surges, while ketolysis is impossible in liver because it lacks SCOT.",
        "O2": "From overnight to 1-week fasting, ketone bodies rise dramatically to feed the brain.",
        "O-C2": "Lock in the 12-second phosphocreatine peak for sprinting, and the clean DM1-versus-DM2 contrast where both A and B are right on AC80.",
        "O3": "A 12-second 100-meter dash finishes right inside the phosphocreatine window, well before aerobic oxidation takes over.",
        "O4": "Multi-answer alert from AC80: both autoimmune/insulin-resistance (A) and DKA/HHS (B) accurately distinguish Type 1 from Type 2 DM.",
        "O-C3": "Remember peroxisomes wear two exam hats: shortening VLCFAs and synthesizing bile acids from cholesterol.",
        "O5": "Elevated VLCFAs identify the organelle as the peroxisome, whose other key product is bile acids.",
        "O12": "Infant hypotonia, seizures, facial deformity, and dangerously elevated VLCFAs is classic Zellweger—absent peroxisomes.",
        "O-C4": "Von Gierke is the ultimate integration case: trap G6P in the liver and it explodes into hypoglycemia, lactate, lipids, and uric acid via the pentose phosphate pathway.",
        "O7": "Trapped G6P spills into the pentose phosphate pathway, boosting ribose-5-P and PRPP to drive purine overproduction and hyperuricemia.",
        "O8": "Walk through both halves: why blocking G6Pase causes all four lab abnormalities, and why uncooked cornstarch works while fruit and milk make it worse.",
        "O-C5": "On the Case 4 urea cycle diagram, circle step 2 (OTC) and step 6 (orotic acid leak)—that one leak separates OTCD from CPS-I deficiency.",
        "O9": "High carbamoyl-P and high orotic acid with low citrulline and low BUN is the unmistakable fingerprint of OTCD.",
        "O-C6": "End on the methyl-folate trap: without B12 to run methionine synthase, supplemental folic acid gets stuck as 5-methyl-THF and active THF stays low.",
        "O11": "Because MTHFR is irreversible, folic acid without B12 gets locked inside 5-methyl-THF—leaving serum THF low and FIGLU high."
      }
    }
  }
};
