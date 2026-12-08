/* Section N: Nucleotide Metabolism (020969_Nucleotide Metabolism Yr.1 2025 (TT).pdf, 92 pp.) */
CVS.add({
  id: "N",
  short: "Nucleotide",
  title: "Nucleotide Metabolism",
  kind: "Lecture",
  blurb: "Purine de novo synthesis & salvage (HGPRT, Lesch-Nyhan), pyrimidine synthesis (CPS-II, orotic aciduria), rNDP reductase & dTMP (MTX, 5-FU), purine/pyrimidine degradation (gout, allopurinol, β-aminoisobutyrate), and ADA-SCID.",
  items: [
    { t: "c", id: "N-C1", title: "Purine De Novo Synthesis & Regulation", src: "Nucleotide slides p.24–33, 38",
      html: CVS.fig("n-purring", "Precursors of the purine ring atoms (amino acids, CO₂, and folate)", "nucl", 28) +
            CVS.fig("n-purreg", "Feedback inhibition, feed-forward activation, and AMP/GMP cross-regulation", "nucl", 33) },
    { t: "q", id: "N1", src: "Nucleotide slides p.26, 33, 38", core: true,
      q: "Which enzyme catalyzes the first committed step of de novo purine synthesis, and what acts as its feed-forward activator?",
      o: [
        "PRPP amidotransferase; activated by PRPP and inhibited by IMP, AMP, GMP",
        "Carbamoyl phosphate synthetase II; activated by UTP",
        "PRPP synthetase; activated by AMP and GMP",
        "IMP dehydrogenase; activated by GTP"
      ],
      a: 0,
      ex: "PRPP amidotransferase (glutamine + PRPP → 5-phosphoribosylamine) is the committed step of de novo purine synthesis; it is feed-forward activated by PRPP and feedback-inhibited by IMP, AMP, and GMP." },
    { t: "tf", id: "N2", src: "Nucleotide slides p.31, 33", core: false,
      q: "Cross-regulation balances purine pools: GTP is required for AMP synthesis from IMP, whereas ATP is required for GMP synthesis from IMP.",
      a: true,
      ex: "True. Adenylosuccinate synthetase uses GTP to make AMP, and GMP synthase (XMP aminase) uses ATP to make GMP." },

    { t: "c", id: "N-C2", title: "Purine Salvage (HGPRT/APRT), Lesch-Nyhan & Purine Nucleotide Cycle", src: "Nucleotide slides p.34–37, 89",
      html: CVS.fig("n-salvage", "Purine salvage (~90% recycled) via phosphoribosyltransferases", "nucl", 34) +
            CVS.fig("n-pnc", "Purine nucleotide cycle in exercising muscle (TCA anaplerosis)", "nucl", 37) },
    { t: "q", id: "N3", src: "AC77 · AC78 · AC80", core: true, keep: true,
      q: "Which of the following pathways is impaired in patients with Lesch-Nyhan Syndrome?",
      o: [
        "De novo synthesis of purine",
        "De novo synthesis of pyrimidine",
        "Salvage of purine",
        "Salvage of pyrimidine",
        "Purine nucleotide cycle"
      ],
      a: 2,
      ex: "Lesch-Nyhan syndrome (X-linked recessive) is complete deficiency of HGPRT (purine salvage). Unused PRPP accumulates and drives de novo purine overproduction → severe hyperuricemia, gout, intellectual disability, and self-mutilation. AC77/AC78 asked which process decreases in Lesch-Nyhan syndrome and keyed salvage of purine." },
    { t: "q", id: "N4", src: "Nucleotide slide p.37", core: false,
      q: "Deficiency of AMP deaminase in the purine nucleotide cycle prevents exercising skeletal muscle from generating which anaplerotic TCA intermediate from aspartate?",
      o: ["Fumarate", "Citrate", "Succinyl-CoA", "α-Ketoglutarate"],
      a: 0,
      ex: "The purine nucleotide cycle converts aspartate → fumarate (anaplerotic TCA fuel). AMP deaminase deficiency causes post-exercise fatigue, cramping, and myalgias." },

    { t: "c", id: "N-C3", title: "Pyrimidine Synthesis (CAD/CPS-II) & Hereditary Orotic Aciduria", src: "Nucleotide slides p.40–46",
      html: CVS.fig("n-pyrreg", "Cytosolic pyrimidine synthesis regulated at the trifunctional first enzyme", "nucl", 44) },
    { t: "q", id: "N5", src: "Nucleotide slide p.46", core: true,
      q: "How is hereditary orotic aciduria (UMP synthase deficiency) treated to bypass the metabolic block and suppress excess orotate production?",
      o: [
        "Oral uridine (converted via salvage to UMP → UTP, feedback-inhibiting CPS-II)",
        "Allopurinol (inhibits xanthine oxidase)",
        "High-dose glutamine and aspartate supplementation",
        "Oral adenine to replenish PRPP"
      ],
      a: 0,
      ex: "Oral uridine is phosphorylated by uridine kinase directly to UMP (bypassing defective UMP synthase), restoring pyrimidine pools and raising UTP to inhibit CPS-II." },

    { t: "c", id: "N-C4", title: "Deoxyribonucleotides: rNDP Reductase, Thymidylate Synthase & Antifolates", src: "Nucleotide slides p.29, 48–54, 75–77",
      html: CVS.fig("n-rndp", "Allosteric A-site (activity) and S-site (specificity) regulation of ribonucleotide reduction", "nucl", 51) +
            CVS.fig("n-5fu", "dUMP → dTMP pathway and its two key anticancer drug targets", "nucl", 76) },
    { t: "q", id: "N6", src: "AC75 · AC77 · AC78 · AC79 · AC81", core: true, keep: true,
      q: "What reaction is catalyzed by rNDP reductase?",
      o: ["dUMP to dTMP", "ADP to dADP", "GDP to GTP", "XMP to GTP", "AMP to IMP"],
      a: 1,
      flag: "Note: PS82 key table column correctly says B, though its explanation text header had a typo ('ตอบ C: ADP to dADP'). ADP → dADP is option B.",
      ex: "Ribonucleotide reductase (rNDP reductase) reduces ribonucleoside diphosphates (rNDP: ADP, GDP, CDP, UDP) to dNDPs (e.g., ADP → dADP) using NADPH via thioredoxin. The same reaction was tested by AC75 (hydroxyurea blocks reduction of ribose to deoxyribose), AC77/AC78 (main route to dATP: ADP → dADP by rNDP reductase, then phosphorylation) and AC79 (an RNR inhibitor blocks formation of deoxyribose from ribose)." },
    { t: "q", id: "N7", src: "AC80", core: true, keep: true,
      q: "Which of the following enzymes is directly inhibited by methotrexate?",
      o: [
        "Thymidylate synthase",
        "Thymidine kinase",
        "Dihydrofolate reductase",
        "Methylenetetrahydrofolate reductase",
        "Methionine synthase"
      ],
      a: 2,
      ex: "Methotrexate is a folate analog that competitively inhibits dihydrofolate reductase (DHFR), blocking regeneration of THF needed for dTMP and purine synthesis. (5-FU → F-dUMP inhibits thymidylate synthase.)" },

    { t: "c", id: "N-C5", title: "Purine & Pyrimidine Degradation, Gout & Allopurinol", src: "Nucleotide slides p.57–62, 86–87, 91",
      html: CVS.fig("n-purdeg", "Purine degradation pathway to its poorly soluble final product", "nucl", 58) +
            CVS.fig("n-allop", "Competitive/suicide inhibition of purine oxidation in chronic gout", "nucl", 87) },
    { t: "q", id: "N8", src: "AC76 · AC81", core: true, keep: true,
      q: "Regarding allopurinol, what is NOT true?",
      o: [
        "Increase salvage pathway of purine",
        "Increase of PRPP",
        "Increase of hypoxanthine",
        "Decrease of xanthine",
        "Decrease of de novo purine synthesis"
      ],
      a: 1,
      ex: "Allopurinol inhibits xanthine oxidase → hypoxanthine ↑, xanthine ↓, uric acid ↓. Excess hypoxanthine is salvaged by HGPRT into IMP, which CONSUMES PRPP (so PRPP decreases, NOT increases) and feedback-inhibits de novo purine synthesis. AC76 asked the same as an EXCEPT question and keyed 'decreased IMP synthesis in salvage pathway' (salvage increases); its option 'increased xanthine level' is also false, since xanthine falls." },
    { t: "q", id: "N9", src: "AC81", core: true, keep: true,
      q: "What is used to measure DNA turnover?",
      o: ["Uric acid", "β-alanine", "β-aminoisobutyrate", "NH₄⁺", "CO₂"],
      a: 2,
      ex: "Thymine (unique to DNA) is degraded via pyrimidine catabolism exclusively into β-aminoisobutyrate, making urinary β-aminoisobutyrate a specific marker of DNA turnover. (Uracil and cytosine degrade to β-alanine.)" },

    { t: "c", id: "N-C6", title: "ADA Deficiency (SCID) & Nucleotide Analog Drugs", src: "Nucleotide slides p.74–82, 90–91",
      html: "" },
    { t: "q", id: "N10", src: "AC76 · AC78 · AC79 · AC80", core: true, keep: true,
      q: "A 10-month-old boy was brought to a hospital by his mother. His blood test shows an absence of T cell and B cell. Based on several examinations, he is diagnosed with severe combined immunodeficiency (SCID). Which of the following enzymes is most likely to defect in this boy?",
      o: [
        "PRPP amidotransferase",
        "Adenosine deaminase",
        "Thymidine kinase",
        "HGPRT",
        "UMP synthase"
      ],
      a: 1,
      ex: "Adenosine deaminase (ADA) deficiency causes deoxyadenosine → dATP accumulation. High dATP binds the A-site of rNDP reductase and shuts it OFF, blocking DNA synthesis and killing dividing T and B lymphocytes → SCID. AC76/AC79 asked the same SCID case (ADA keyed) and AC78 asked which process is abnormal (degradation of adenosine)." },
    { t: "q", id: "N11", src: "Nucleotide slides p.77, 80, 82", core: false,
      q: "Why does acyclovir selectively target HSV-infected cells without killing normal host cells?",
      o: [
        "It requires viral thymidine kinase (TK) for its first phosphorylation before acting as a dGTP chain terminator",
        "It inhibits human DHFR only inside neurons",
        "It blocks viral reverse transcriptase via a 3'-azido group",
        "It irreversibly inhibits human xanthine oxidase"
      ],
      a: 0,
      ex: "Acyclovir must first be phosphorylated by HSV viral thymidine kinase to acyclovir-MP; host kinases then make acyclovir-TP, which competes with dGTP and terminates viral DNA chains. (AZT is the 3'-azido anti-HIV reverse transcriptase chain terminator.)" }
  ]
});
