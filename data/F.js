/* Section F: Vitamins II — Fat-Soluble Vitamins (310869_Fat_Soluble_Vitamin.pdf, 39 pp.) */
CVS.add({
  id: "F",
  short: "Fat Vit",
  title: "Vitamins II: Fat-Soluble Vitamins",
  kind: "Lecture",
  blurb: "Fat-soluble storage & steatorrhea causes, Vitamin A (RPE65 visual cycle, RA/RAR/RXR, Bitot's spot, isotretinoin), Vitamin D (hepatic 25-OH & renal 1α-OH, rickets/osteomalacia), Vitamin E (lipid peroxidation), and Vitamin K cycle (warfarin).",
  items: [
    { t: "c", id: "F-C1", title: "Fat-Soluble Vitamins: Storage, Toxicity & Steatorrhea Causes", src: "Fat-soluble vit slides p.4–7",
      html: "" },
    { t: "q", id: "F1", src: "Fat-soluble vit slides p.5–7", core: false,
      q: "Which of the following is NOT a cause of steatorrhea leading to fat-soluble vitamin (A, D, E, K) malabsorption?",
      o: [
        "High dietary intake of green leafy vegetables",
        "Celiac disease (gluten-induced villous injury) or cystic fibrosis (pancreatic lipase deficiency)",
        "Cholestasis / bile acid deficiency",
        "Orlistat (lipase inhibitor) or mineral oil (traps fat-soluble vitamins in GI lumen)"
      ],
      a: 0,
      ex: "Fat-soluble vitamin absorption requires bile salts, pancreatic lipase, and intact gut mucosa. Celiac disease, cystic fibrosis, cholestasis, orlistat, and mineral oil all impair absorption and cause steatorrhea." },

    { t: "c", id: "F-C2", title: "Vitamin A: Visual Cycle (RPE65) & Night Blindness", src: "Fat-soluble vit slides p.8–11",
      html: CVS.fig("f-vita", "Plant provitamin vs animal storage form → visual and gene-regulation derivatives", "vitf", 8) +
            CVS.fig("f-rpe65", "Phototransduction isomerization and enzymatic regeneration in the retinal pigment epithelium", "vitf", 10) },
    { t: "q", id: "F2", src: "AC81", core: true, keep: true,
      q: "Which substance is low in patients with RPE65 defect compared to a normal person?",
      o: ["Cis retinal", "Trans retinal", "Retinol", "Retinoic acid", "Retinyl palmitate"],
      a: 0,
      ex: "In the visual cycle (Fat-soluble vit slide p.10), light converts 11-cis retinal → all-trans retinal; RPE65 isomerizes all-trans retinoid back to 11-cis retinal. An RPE65 mutation depletes 11-cis retinal (causing severe night blindness/Leber congenital amaurosis)." },
    { t: "q", id: "F3", src: "Fat-soluble vit slide p.36", core: true, keep: true,
      q: "Lisa has undergone intestinal bypass surgery and then suffers from an inability to see well at night or in poor light, such as in a movie theater. Which of the following molecules is most crucial to correcting this abnormality?",
      o: ["Retinol", "Retinal", "Retinoic acid", "Beta-carotene", "Retinyl palmitate"],
      a: 1,
      flag: "Lecture practice question (p.36): emphasizes that *retinal* (11-cis retinal) is the active visual form for rhodopsin. Note: retinol/retinyl palmitate can interconvert with retinal, whereas retinoic acid CANNOT convert back to retinal.",
      ex: "Night blindness (nyctalopia) reflects loss of 11-cis retinal bound to opsin (rhodopsin) in rod photoreceptors; retinal is the functional form required for vision." },

    { t: "c", id: "F-C3", title: "Vitamin A: Retinoic Acid Signaling, Bitot’s Spot & Isotretinoin Teratogenicity", src: "Fat-soluble vit slides p.12–23",
      html: CVS.fig("f-bitot", "Foamy keratinized conjunctival plaques from epithelial keratinization (lack of RA signaling)", "vitf", 17) },
    { t: "q", id: "F4", src: "AC78 · AC79 · AC80", core: true, keep: true,
      q: "A 35-year-old patient presents to the clinic with foamy patches developed in his conjunctiva. He was diagnosed with vitamin A deficiency. Which of the following should be supplemented as a treatment?",
      fig: CVS.fig("f-ac80bitot", "Clinical photograph from AC80 showing bilateral foamy bulbar conjunctival patches (Bitot's spots)", "ac80", 17),
      o: ["Retinol", "Retinal", "Retinoic acid", "Retinyl palmitate", "Beta carotene"],
      a: 2,
      flag: "Course-specific key: PS81 keyed C (Retinoic acid) following slides p.17 & 20, which attribute Bitot's spot / squamous metaplasia specifically to lack of RA signaling. Clinically, however, vitamin A deficiency is treated orally with retinol / retinyl palmitate because retinoic acid cannot be reduced back to retinal to protect vision.",
      ex: "Foamy bulbar conjunctival plaques = Bitot's spots (squamous metaplasia of conjunctiva). Slides p.17 & 20 emphasize that retinoic acid (RA via RAR/RXR) maintains normal mucus-secreting epithelial differentiation (PS81 key: C; see Recall note for clinical dosing). AC78 (squamous metaplasia + poor vision in dim light) and AC79 (foamy patches in the eye) asked for the treatment; retinyl palmitate was the only vitamin A form offered there and was keyed." },
    { t: "tf", id: "F5", src: "Fat-soluble vit slides p.14, 21–22", core: false,
      q: "Isotretinoin (13-cis retinoic acid) clears acne by triggering p53/caspase-mediated apoptosis in sebocytes, and causes teratogenicity in pregnancy by also inducing apoptosis in neural crest cells.",
      a: true,
      ex: "True. Both vitamin A deficiency AND vitamin A/retinoid excess (isotretinoin) cause severe birth defects (facial anomalies, thymic agenesis, neurodevelopmental disability)." },

    { t: "c", id: "F-C4", title: "Vitamin D (Calciferol): Two-Step Activation, VDR & Rickets/Osteomalacia", src: "Fat-soluble vit slides p.24–28",
      html: CVS.fig("f-vitd", "Two-organ sequential hydroxylation activating vitamin D", "vitf", 25) },
    { t: "q", id: "F6", src: "AC79 · AC81", core: true, keep: true,
      q: "A patient undergoes a total nephrectomy due to renal cell carcinoma. He later develops symptoms such as bowing of the legs. What happened?",
      o: [
        "Calcitriol can’t be activated.",
        "Liver 25-hydroxylase is destroyed",
        "Intestinal TRPV6 channels are mutated",
        "Skin cannot convert 7-dehydrocholesterol under UV light"
      ],
      a: 0,
      flag: "AC81 only recalled choice A ('Calcitriol can't be activated.', ไม่มีข้อมูลตัวเลือกอื่น); distractors B–D were added for practice. Note: bowing of legs classically describes rickets in children (osteomalacia in adults).",
      ex: "Renal proximal tubules express 1α-hydroxylase, which converts inactive 25(OH)D into active 1,25(OH)₂D (calcitriol). Total nephrectomy abolishes renal activation → low Ca²⁺ absorption → soft, poorly mineralized bone (rickets/osteomalacia). AC79 asked what is NOT a consequence after both kidneys are removed and keyed 'lower 24,25-(OH)₂D₃'; lower Ca²⁺ absorption, calcitriol, calbindin/TRPV and 1α-hydroxylase activity all follow from losing renal activation." },
    { t: "q", id: "F7", src: "AC76 · Fat-soluble vit slide p.38", core: false, keep: true,
      q: "A 65-year-old woman has a femoral fracture after falling in the bathroom. She is diagnosed with osteomalacia. If you were a doctor, which of the following advice should NOT be given to this patient?",
      o: [
        "Increase phosphate intake.",
        "Take a calcium supplement",
        "Take a vitamin D supplement",
        "Consume more dairy products",
        "Stay indoor as much as possible"
      ],
      a: 4,
      ex: "Sunlight (UVB) converts skin 7-dehydrocholesterol into vitamin D₃; telling an osteomalacia patient to stay indoors worsens vitamin D deficiency. AC76 asked the same for osteopenia ('avoid sunlight exposure' was the inappropriate advice)." },

    { t: "c", id: "F-C5", title: "Vitamin E (Antioxidant) & Vitamin K Cycle (Clotting Factors & Warfarin)", src: "Fat-soluble vit slides p.29–35",
      html: CVS.fig("f-vite", "Vitamin E embeds in lipid bilayers to protect polyunsaturated fatty acids", "vitf", 29) +
            CVS.fig("f-vitk", "Vitamin K clotting-factor carboxylation cycle and anticoagulant target", "vitf", 32) },
    { t: "q", id: "F8", src: "AC79 · AC80", core: true, keep: true,
      q: "A 30-year-old patient presents with bruising on the skin and has a history of taking warfarin before. What is the most likely underlying cause of this symptom regarding vitamin K cycle?",
      o: [
        "Decreased vitamin K-dependent carboxylase activity",
        "Decreased reduced form of vitamin K",
        "Decreased inactive clotting factor",
        "Increased epoxide reductase activity",
        "Increased prothrombin activator"
      ],
      a: 1,
      ex: "Warfarin inhibits vitamin K epoxide reductase, preventing regeneration of the active reduced form (vitamin KH₂) from vitamin K epoxide → clotting factors II, VII, IX, X cannot be γ-carboxylated → bleeding/bruising. AC79 asked directly what warfarin inhibits: the vitamin K cycle." },
    { t: "q", id: "F9", src: "AC75 · AC76 · Fat-soluble vit slide p.37", core: false, keep: true,
      q: "Vitamin E is a fat-soluble vitamin and represents a minor constituent of most membranes. What is the key function of vitamin E in the cell membrane?",
      o: [
        "Acts as a co-enzyme",
        "Prevents lipid peroxidation",
        "Supports membrane fluidity",
        "Promotes membrane selectivity",
        "Facilitates the membrane transport"
      ],
      a: 1,
      ex: "Vitamin E (tocopherol) is the chief membrane-embedded lipid-soluble antioxidant that stops free-radical lipid peroxidation (complementing cytosolic antioxidants like vitamin C and GSH). AC75 asked the mechanism of a drug for anemia (fragile RBCs) with sensory and visual loss and keyed 'antioxidant for lipid peroxidation'; AC76 asked which membrane reaction of PUFA vitamin E prevents (peroxidation)." }
  ]
});
