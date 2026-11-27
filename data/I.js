/* Section I: Introduction to Metabolism (280869 Introduction to metabolism 2026.pdf, 50 pp.) */
CVS.add({
  id: "I",
  short: "Intro",
  title: "Introduction to Metabolism & Bioenergetics",
  kind: "Lecture",
  blurb: "Thermodynamics (ΔG, ΔH, ΔS, enzymes, coupled reactions), activated carriers (ATP, NADH/NADPH, FADH₂, Acetyl-CoA), ETC complexes I–V, chemiosmosis, and uncouplers.",
  items: [
    { t: "c", id: "I-C1", title: "Thermodynamics, Enzymes & Reaction Coupling", src: "Intro slides p.4–13",
      html: CVS.fig("i-gibbs", "Spontaneity matrix for ΔG = ΔH − TΔS", "intro", 11) },
    { t: "q", id: "I1", src: "AC81", core: true, keep: true,
      q: "Thermodynamically, what is the mechanism of enzymes when added to reactions?",
      o: [
        "They decrease the ΔH of the reaction.",
        "They decrease the ΔG of the reaction.",
        "They decrease the ΔS of the reaction.",
        "They do not change the activation energy",
        "They do not change the ΔS of the reaction."
      ],
      a: 4,
      ex: "Enzymes lower activation energy (ΔG‡) to speed up the reaction rate, without changing thermodynamic state functions (ΔG, ΔH, or ΔS) between substrate and product." },
    { t: "q", id: "I2", src: "AC80", core: true, keep: true,
      q: "The reaction A → B has ΔG &lt; 0 kcal/mol. How to synthesize substrate A from product B?",
      o: [
        "Couple the reaction with exergonic reaction",
        "Couple the reaction with endergonic reaction",
        "Couple the reaction with exothermic reaction",
        "Couple the reaction with endothermic reaction",
        "Decrease Entropy of the reaction"
      ],
      a: 0,
      ex: "Reversing A → B (i.e., B → A) has ΔG &gt; 0 (endergonic, non-spontaneous). Because ΔG is additive, coupling it with a sufficiently exergonic reaction (ΔG &lt; 0) makes net ΔG &lt; 0. Exothermic (ΔH &lt; 0) alone does not guarantee ΔG &lt; 0." },
    { t: "q", id: "I10", src: "AC82 draft", core: false, keep: true,
      q: "อยากให้ reaction spontaneous, entrophy = negative enthalpy = negative ต้องทำไง <span class=\"muted\">(To make a reaction with negative entropy ΔS &lt; 0 and negative enthalpy ΔH &lt; 0 spontaneous, what should be done?)</span>",
      o: [
        "Decrease temperature",
        "Increase temperature",
        "Couple with exothermic reaction",
        "Couple with endothermic reaction",
        "Increase the concentration"
      ],
      a: 0,
      ex: "From ΔG = ΔH − TΔS, when both ΔH &lt; 0 and ΔS &lt; 0, the −TΔS term is positive. Decreasing temperature (T) reduces the opposing −TΔS term so ΔG becomes negative (spontaneous, Intro slide p.11)." },

    { t: "c", id: "I-C2", title: "Activated Carrier Molecules (ATP, NADH/NADPH, FADH₂, Acetyl-CoA)", src: "Intro slides p.14–24",
      html: CVS.fig("i-nadph", "Separate cellular pools: NAD⁺/NADH (catabolism) vs NADP⁺/NADPH (anabolism)", "intro", 18) },
    { t: "q", id: "I3", src: "Intro slide p.18", core: true,
      q: "Why do cells keep [NAD⁺]/[NADH] high while keeping [NADP⁺]/[NADPH] low?",
      o: [
        "To favor oxidation in catabolism (NAD⁺) and reduction in anabolism (NADPH)",
        "Because the extra phosphate on NADPH increases its redox potential",
        "Because NAD⁺ and NADP⁺ bind the exact same dehydrogenases",
        "To drive ATP synthesis directly via substrate-level phosphorylation"
      ],
      a: 0,
      ex: "The 2'-phosphate on NADP⁺/NADPH does not alter electron transfer energy; it serves as a tag so separate enzymes bind them. High [NAD⁺]/[NADH] drives catabolic oxidation; high [NADPH]/[NADP⁺] drives anabolic reductive biosynthesis." },
    { t: "tf", id: "I4", src: "Intro slide p.19 & 23", core: false,
      q: "Hydrolyzing ATP to AMP + PPi followed by pyrophosphatase cleavage of PPi → 2 Pi releases roughly −100 kJ/mol, making polymer and nucleotide synthesis effectively irreversible.",
      a: true,
      ex: "True. Standard ATP → ADP + Pi yields ~−30 kJ/mol (~−7.3 kcal/mol), whereas ATP → AMP + PPi → AMP + 2 Pi releases ~−100 kJ/mol." },

    { t: "c", id: "I-C3", title: "Glycolysis, Fermentation & TCA Overview", src: "Intro slides p.25–30, 45",
      html: CVS.fig("i-yield", "Summary of NADH, FADH₂, and ATP/GTP yields from glucose and palmitoyl-CoA", "intro", 45) },
    { t: "tf", id: "I5", src: "Intro slide p.30", core: false,
      q: "The TCA cycle directly consumes O₂ as a substrate in the mitochondrial matrix to oxidize acetyl-CoA.",
      a: false,
      ex: "False. The TCA cycle does not directly use O₂, but O₂ is required downstream in the ETC to reoxidize NADH and FADH₂ back to NAD⁺ and FAD." },
    { t: "q", id: "I11", src: "AC82 draft", core: true, keep: true,
      q: "In glycolysis, which enzyme allows erythrocytes to regenerate NAD⁺ after it has been used to produce 3-phosphoglycerate?",
      o: [
        "Pyruvate kinase",
        "Lactate dehydrogenase",
        "Glyceraldehyde-3-phosphate dehydrogenase",
        "Phosphoglycerate dehydrogenase",
        "Malate dehydrogenase"
      ],
      a: 1,
      ex: "Mature erythrocytes lack mitochondria and cannot regenerate NAD⁺ via the ETC. Lactate dehydrogenase (LDH) reduces pyruvate + NADH → lactate + NAD⁺, restoring NAD⁺ so GAPDH can keep running glycolysis." },

    { t: "c", id: "I-C4", title: "Electron Transport Chain & Chemiosmotic ATP Synthase", src: "Intro slides p.32–44",
      html: CVS.fig("i-etc", "ETC complexes I, III, and IV pumping H⁺ across the inner mitochondrial membrane", "intro", 37) +
            CVS.fig("i-atpsyn", "F₁F₀ rotor turbine driven by H⁺ flow back into the matrix", "intro", 42) },
    { t: "q", id: "I6", src: "Intro slide p.37–41", core: true,
      q: "Which ETC complex transfers electrons from succinate via tightly bound FADH₂ to ubiquinone without pumping protons, and which lipid helps assemble complexes I, III, and IV into a supercomplex?",
      o: [
        "Complex II (succinate dehydrogenase); cardiolipin",
        "Complex I (NADH dehydrogenase); phosphatidylcholine",
        "Complex III (cytochrome c reductase); sphingomyelin",
        "Complex IV (cytochrome c oxidase); cholesterol"
      ],
      a: 0,
      ex: "Succinate dehydrogenase (Complex II) passes electrons from succinate → FADH₂ → ubiquinone without pumping H⁺. Complexes I, III, and IV form a supercomplex stabilized by the inner mitochondrial membrane lipid cardiolipin." },

    { t: "c", id: "I-C5", title: "ETC Inhibitors vs Uncouplers", src: "Intro slides p.40, 46",
      html: CVS.fig("i-inhib", "Sites of action of ETC inhibitors, F₀ blockers, and proton-gradient dissipators", "intro", 46) },
    { t: "q", id: "I7", src: "AC81", core: true, keep: true,
      q: "A patient is exposed to an uncoupling agent. Which of the following is the consequence?",
      o: [
        "Inhibition of proton gradient",
        "Direct blockade of Complex I electron flow",
        "Decreased O₂ consumption and decreased heat production",
        "Increased ATP synthesis via Complex V"
      ],
      a: 0,
      flag: "AC81 only recalled choice A ('Inhibition of proton gradient', ไม่มีข้อมูลตัวเลือกอื่น). Distractors B–D were added for practice; uncouplers (DNP, FCCP, thermogenin/UCP1) dissipate the H⁺ gradient so ETC and O₂ consumption speed up while ATP synthesis drops and energy is lost as heat.",
      ex: "Uncouplers collapse the proton motive force across the inner mitochondrial membrane. Electron transport continues (O₂ consumption rises), but chemiosmotic ATP synthesis stops and energy dissipates as heat." },
    { t: "q", id: "I8", src: "AC80", core: true, keep: true,
      q: "A woman presents with symptoms of dizziness, rapid heart rate, shortness of breath, and vomiting after being exposed to cyanide in her workplace. Cyanide inhibits complex IV of the electron transport chain. Which of the following describes a possible consequence of this inhibition?",
      o: [
        "Reduced oxygen consumption.",
        "Enhanced glycolysis.",
        "Increased activity of the TCA cycle.",
        "Direct transfer of electrons to ATP synthase.",
        "Accumulation of free radicals, leading to oxidative damage to cell membranes."
      ],
      a: 4,
      flag: "PS81 official key chose E (matching Intro slide p.40: tightly controlled 4-electron transfer to O₂ at Complex IV prevents ROS). However, PS81's own key notes that A (reduced O₂ consumption, since Complex IV uses 90% of O₂) and B (compensatory anaerobic glycolysis) are also biochemically correct consequences of cyanide poisoning.",
      ex: "Cyanide binds the heme-iron/copper center of Complex IV, halting electron transfer to O₂. Incomplete electron handling promotes ROS accumulation (PS81 key: E), while simultaneously cutting O₂ consumption (A) and forcing anaerobic glycolysis (B)." },
    { t: "q", id: "I9", src: "Intro slide p.46", core: false,
      q: "Which compound directly blocks H⁺ flow through the F₀ subunit of ATP synthase (stopping both ATP synthesis and, secondarily, O₂ consumption until an uncoupler is added)?",
      o: [
        "Oligomycin",
        "2,4-Dinitrophenol (DNP)",
        "Rotenone",
        "Antimycin A"
      ],
      a: 0,
      ex: "Oligomycin inhibits the F₀ proton channel of ATP synthase. Rotenone inhibits Complex I, antimycin A inhibits Complex III, and DNP is a proton-carrier uncoupler." }
  ]
});
