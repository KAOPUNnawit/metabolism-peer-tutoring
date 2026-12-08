/* AC75–79 past-paper items (MDCU 75–79 recall, compiled with key): placed after the concept each tests by CVS.after. */

/* ---------- I · Introduction ---------- */
CVS.after("I-C1", [
  { id: "I12", src: "AC75 · AC76 · AC78", core: false,
    q: "What is considered as anabolism?",
    o: ["HMG-CoA → Cholesterol", "Glycogen → Glucose", "Triglyceride → Glycerol", "Sucrose → Fructose", "Fatty acid → Acetyl-CoA"],
    a: 0,
    ex: "Anabolic pathways use small molecules to build larger ones (often spending energy); catabolic pathways break food down to small molecules (Intro slide p.4). Only HMG-CoA → cholesterol is a synthesis; the other four are breakdown steps. AC75 asked the reverse ('which is NOT catabolism?') and keyed glycogen from glucose (glycogenesis); read literally, its option 'triglyceride from fatty acid' is also a synthesis. AC76 asked the same and keyed acetyl-CoA → ketone body (ketogenesis builds a 4-C body from 2-C units)." },
  { id: "I13", src: "AC77", core: false,
    q: "Which is correct about aerobic respiration?",
    o: ["O₂ isn’t required", "Is an anabolism", "Single step", "Energy release as small pocket energy", "Energy release use in FADH₂ synthesis"],
    a: 3,
    ex: "Aerobic respiration combines sugar with O₂ to give CO₂ and H₂O by gradual oxidation ('controlled burning'), so the energy comes out in many small packets rather than all at once (Intro slide p.5). It needs O₂, it is catabolic and it has many steps; FADH₂ is an electron carrier made along the way, not what the energy is used for." }
]);

CVS.after("I-C4", [
  { id: "I14", src: "AC76", core: false,
    q: "During a heart attack, blood flowing to the heart muscle is interrupted by blockage of a coronary artery. Which of the following about the metabolism in the heart is most likely to change?",
    o: ["Oxidative phosphorylation in the mitochondria would slow down.", "The rate of production of lactic acid would be stimulated.", "The use of glucose by the muscular tissue would increase.", "The production of water by the mitochondria would be inhibited.", "All are expected metabolic changes."],
    a: 4,
    ex: "Without blood flow the heart muscle lacks O₂, the final electron acceptor of the ETC that combines with H⁺ to form H₂O (Intro slide p.35). Oxidative phosphorylation and mitochondrial water production fall, and the cells fall back on glycolysis without O₂, reducing pyruvate to lactate (fermentation, Intro slide p.27). Glycolysis alone nets only 2 ATP per glucose (Intro slide p.25), so glucose use rises. All four changes are expected." }
]);

/* ---------- C · Carbohydrate ---------- */
CVS.after("C-C1", [
  { id: "C20", src: "AC76", core: false,
    q: "Which of the following is correct regarding glycosaminoglycans (GAGs)?",
    o: ["Every O-linked glycosylation occurs at Ser/Thr", "Every GAGs are having N-linked glycosylation", "Every GAGs are sulfated", "Every GAGs compose of amino sugar and acidic sugar", "Hyaluronan is a sulfated GAG"],
    a: 0,
    ex: "O-linked glycosylation targets the hydroxyl group of Ser/Thr (in the Golgi); N-linked glycosylation targets the amino group of Asn (in the ER) (Carb slide p.23). Hyaluronate is the GAG that is not sulfated (Carb slide p.17 lists it apart from heparan, chondroitin, dermatan and keratan sulfate), so 'every GAG is sulfated' and 'hyaluronan is sulfated' are false. The other 'every GAG' statements also fail on exceptions (for example, keratan sulfate has galactose instead of an acidic sugar)." },
  { id: "C21", src: "AC78", core: false,
    q: "Which of the following is the function of proteoglycan?",
    o: ["Heme conjugation", "Collagen synthesis", "Component of cartilage", "Identification of ABO blood group", "SARS-CoV-2 spike protein"],
    a: 2,
    ex: "Proteoglycans are a core protein carrying GAG chains. They are major extracellular-matrix components (joint lubricant, structural support), and GAGs make up cartilage, vitreous humor, bone and heart valves (Carb slides p.17, p.24). ABO antigens are oligosaccharides on glycolipids/glycoproteins, and the spike protein is a viral glycoprotein." }
]);

CVS.after("C-C2", [
  { id: "C22", src: "AC76", core: false,
    q: "Which enzyme is in the rate-limiting step of glycolysis?",
    o: ["Hexokinase", "Glucokinase", "Phosphofructokinase-1", "Phosphofructokinase-2", "Pyruvate kinase"],
    a: 2,
    ex: "PFK-1 (F6P → F-1,6-BP) is the rate-limiting step of glycolysis. It is activated by F-2,6-BP, AMP and ADP and inhibited by ATP, citrate and H⁺ (Carb slide p.34). PFK-2 only makes the regulator F-2,6-BP." },
  { id: "C23", src: "AC78", core: false,
    q: "After a meal, glucose is absorbed through the intestinal epithelium and passed through the hepatic portal vein to the liver, where glucose uptake occurs. Uptake and trapping of glucose in the liver after meals is facilitated by which of the following enzymes?",
    o: ["Hexokinase", "Glucokinase", "Phosphoenolpyruvate carboxykinase (PEPCK)", "Phosphofructokinase – 1 (PFK – 1)", "Pyruvate dehydrogenase"],
    a: 1,
    ex: "The liver traps glucose as G6P with glucokinase, which insulin stimulates and G6P does not feedback-inhibit; extrahepatic hexokinase is inhibited by G6P (Carb slide p.34). Together with high-Km GLUT2 (15 mM, Carb slide p.62), this lets the liver take up glucose mainly when portal glucose is high after a meal." },
  { id: "C24", src: "AC76 · AC78 · AC79", core: false,
    q: "A 40-year-old man was diagnosed with diabetes mellitus. A novel treatment for diabetes mellitus has been discovered by giving fructose-2,6-bisphosphate to the patient. Fructose-2,6-bisphosphate given stimulates the activity of which enzyme?",
    o: ["Phosphofructokinase – 1", "Phosphofructokinase – 2", "Pyruvate carboxylase", "Phosphoenolpyruvate carboxykinase (PEPCK)", "Fructose-1,6-bisphosphatase"],
    a: 0,
    ex: "PFK-2 makes F-2,6-BP, which activates PFK-1 and inhibits fructose-1,6-bisphosphatase (Carb slides p.34, p.47), so it pushes glycolysis and holds back gluconeogenesis. AC76 asked the idea directly ('function of F-2,6-BP in glycolysis') and keyed 'increases activity of PFK1'." },
  { id: "C25", src: "AC75", core: false,
    q: "A researcher is examining a regulatory control of glycolysis by adding a novel compound into a hepatocyte cell culture system. Adding this compound results in increased rate of ATP production from glucose while simultaneously reducing glucose output into the culture medium. This compound is most likely similar to which of the following?",
    o: ["PEP", "G-6-P", "F-1-P", "F-1,6-BP", "F-2,6-BP"],
    a: 4,
    ex: "More ATP from glucose (glycolysis ↑) together with less glucose output (gluconeogenesis ↓) is the reciprocal switch set by F-2,6-BP: it activates PFK-1 and inhibits fructose-1,6-bisphosphatase (Carb slides p.34, p.47). F-1,6-BP only feeds forward to pyruvate kinase." },
  { id: "C26", src: "AC78", core: false,
    q: "One of the end-products of the beta-oxidation process is acetyl-CoA. Which of the following enzymes is inhibited by acetyl-CoA?",
    o: ["Pyruvate carboxylase", "Pyruvate kinase", "Phosphoenolpyruvate carboxykinase (PEPCK)", "Fructose 1,6-bisphosphatase", "Phosphofructokinase – 1 (PFK – 1)"],
    a: 1,
    ex: "Acetyl-CoA (plentiful during β-oxidation) inhibits pyruvate kinase and activates pyruvate carboxylase (Carb slides p.34, p.47), so pyruvate is sent toward oxaloacetate and gluconeogenesis instead of being oxidized." },
  { id: "C27", src: "AC77 · AC78 · AC79", core: false,
    q: "Which of the following mechanisms plays a role in greater glycogen storage in liver in term of mass to mass ratio compared with muscle tissue?",
    o: ["Glycogen gives the greater feedback inhibition to muscle hexokinase than liver glucokinase", "Glucose-6-phosphate gives the greater feedback inhibition to muscle hexokinase than liver glucokinase", "Glucose gives the greater feed forward activation to muscle hexokinase than liver glucokinase", "Glycogen gives the greater feedback inhibition to liver glycogen synthase than muscle enzyme"],
    a: 1,
    ex: "G6P feedback-inhibits extrahepatic hexokinase but not liver glucokinase (Carb slide p.34). Muscle stops phosphorylating glucose once G6P builds up, while the liver keeps trapping glucose and storing it as glycogen. AC78/AC79 asked 'why does liver glycogen have a larger mass-to-mass ratio than muscle?' and keyed two options: 'liver glucokinase is better stimulated by glucose' and 'muscle hexokinase is better inhibited by glucose 6-phosphate'." }
]);

CVS.after("C-C3", [
  { id: "C28", src: "AC76 · AC79", core: false,
    q: "8 glucose molecules undergo cellular respiration which produces 8 lactate molecules and 24 CO₂ molecules (via glycerol-3-phosphate shuttle). Calculate how many ATP molecules are yielded from this reaction?",
    o: ["80", "88", "144", "148", "152"],
    a: 4,
    ex: "24 CO₂ ÷ 6 = 4 glucose fully oxidized at 36 ATP each (glycerol-3-phosphate shuttle) = 144. 8 lactate ÷ 2 = 4 glucose by anaerobic glycolysis at 2 ATP each = 8. Total 152 (lecture convention: 38 ATP per glucose with the malate-aspartate shuttle, 36 with the G3P shuttle). AC79 variant: 10 glucose → 8 lactate + 36 CO₂ (G3P shuttle) = 6 × 36 + 4 × 2 = 224." },
  { id: "C29", src: "AC76 · AC78", core: false,
    q: "In a muscle, glycogenolysis generates 50 glucose-1-phosphate molecules and 10 glucose molecules. What is the net yield ATP for this reaction if G1P undergo aerobic respiration (via malate-aspartate shuttle) and glucose by anaerobic respiration?",
    o: ["120", "170", "1,820", "1,920", "1,970"],
    a: 4,
    ex: "Glucose-1-P from glycogen skips the hexokinase ATP, so it yields 1 ATP more than free glucose: 38 + 1 = 39 aerobically (malate-aspartate shuttle), so 50 × 39 = 1,950. Free glucose yields 2 ATP anaerobically, so 10 × 2 = 20. Total 1,970." }
]);

CVS.after("C-C4", [
  { id: "C30", src: "AC76 · AC78", core: false,
    q: "A 50-year-old woman was exposed to endotoxin which inhibits phosphoenolpyruvate carboxykinase. Which of the following precursors to gluconeogenesis is affected by this inhibition?",
    o: ["Alanine", "Galactose", "Glycerol", "Phosphoenolpyruvate", "Even-chained fatty acids"],
    a: 0,
    ex: "Alanine → pyruvate → (pyruvate carboxylase) oxaloacetate → (PEPCK) PEP, so it must pass PEPCK (Carb slide p.47). Glycerol enters at DHAP and galactose at glucose-1-P, both above PEPCK; PEP is already past the block; even-chain fatty acids give only acetyl-CoA, which cannot make glucose." },
  { id: "C31", src: "AC77 · AC79", core: false,
    q: "A patient’s PEPCK has been blocked. What can still be used for gluconeogenesis?",
    o: ["Glycerol", "Pyruvate", "Lactate", "Alanine", "Leucine"],
    a: 0,
    ex: "Glycerol → glycerol-3-P → DHAP joins gluconeogenesis above both pyruvate carboxylase and PEPCK. Pyruvate, lactate and alanine all have to go pyruvate → OAA → PEP (Carb slide p.47), and leucine is purely ketogenic. AC77 asked the same with pyruvate carboxylase deficiency and keyed glycerol." },
  { id: "C32", src: "AC77", core: false,
    q: "If a patient has hypoglycemia and intake a lot of fatty acid. Which is correct?",
    o: ["Pyruvate carboxylase is stimulated", "Shift malate toward OAA", "Pyruvate kinase is stimulated"],
    a: 0,
    ex: "β-oxidation of the fatty acids makes acetyl-CoA, which activates pyruvate carboxylase and inhibits pyruvate kinase (Carb slide p.47), steering pyruvate into gluconeogenesis. The NADH from β-oxidation shifts OAA toward malate (Lipid slide p.65), the opposite of option B." },
  { id: "C33", src: "AC76", core: false,
    q: "The Cori cycle shifted the metabolic burden between which of the following?",
    o: ["Brain to Liver", "Liver to Brain", "Muscle to Liver", "Liver to Muscle", "Muscle to Heart"],
    a: 2,
    ex: "In the Cori (lactic acid) cycle, lactate from anaerobic glycolysis in working muscle goes to the liver, which spends ATP to remake glucose by gluconeogenesis and returns it to muscle (Carb slide p.48). The cost of regenerating glucose moves from muscle to liver." }
]);

CVS.after("C-C5", [
  { id: "C34", src: "AC76", core: false,
    q: "During starvation, which one is true about glucagon? I. Glucagon activates phosphoenolpyruvate carboxylase; II. Glucagon activates glycogen phosphorylase; III. Glucagon activates phosphofructokinase-2 in the liver; IV. Glucagon facilitates dephosphorylation of enzymes in the carbohydrate metabolic pathway",
    o: ["I and II", "I and III", "I and IV", "II and III", "II and IV"],
    a: 0,
    flag: "Recall wording: 'phosphoenolpyruvate carboxylase' in statement I should be PEP carboxykinase (PEPCK), which glucagon activates (Carb slide p.47). Read I as PEPCK and the AC76 key (I and II) holds.",
    ex: "Glucagon activates hepatic glycogen phosphorylase (Carb slide p.53) and PEPCK (Carb slide p.47). It acts through cAMP/PKA phosphorylation, which switches OFF hepatic PFK-2 (less F-2,6-BP) and favors phosphorylated (not dephosphorylated) enzymes, so III and IV are false." },
  { id: "C35", src: "AC77 · AC79", core: false,
    q: "A patient with DM type I fell asleep without eating dinner. Blood glucose is low so the doctor prescribes glucagon. Which of the following pathways will be stimulated?",
    o: ["Glycogenesis", "Glycogenolysis", "Lipid synthesis", "Glycolysis", "Protein synthesis"],
    a: 1,
    ex: "Glucagon acts on the liver to activate glycogen phosphorylase → glycogenolysis (Carb slide p.53), and also stimulates gluconeogenesis through PEPCK (Carb slide p.47). The other options are insulin-driven fed-state pathways." },
  { id: "C36", src: "AC76 · AC78 · AC79", core: false,
    q: "Which of the following effects occurs when the epinephrine level is high?",
    o: ["Increased glycolysis in the heart", "Decreased glycolysis in muscle", "Increased uptake of glucose by adipose tissue", "Increased ketogenesis by muscle", "Decreased gluconeogenesis in the liver"],
    a: 0,
    ex: "Epinephrine activates glycogen phosphorylase in liver AND muscle (Carb slide p.53). In muscle, including heart muscle, the released glucose-P goes straight into glycolysis for ATP. Epinephrine activates PEPCK, so hepatic gluconeogenesis rises (Carb slide p.47); glucose uptake into adipose is an insulin (GLUT4) action; only the liver makes ketone bodies. AC76 asked about epinephrine in exercise and keyed 'activates both glycolysis and glycogenolysis in heart'." }
]);

CVS.after("C-C6", [
  { id: "C37", src: "AC76", core: false,
    q: "Deficiency of which enzyme can lead to inability of neutrophil to eliminate bacteria via phagocytosis?",
    o: ["Pyruvate dehydrogenase", "Alpha-ketoglutarate dehydrogenase", "Glucose-6-phosphate dehydrogenase", "Glyceraldehyde-3-phosphate dehydrogenase", "Alcohol dehydrogenase"],
    a: 2,
    ex: "Neutrophils kill bacteria with the respiratory burst: NADPH oxidase uses NADPH to make superoxide → H₂O₂ → HOCl (Carb slide p.57). G6PD is the PPP enzyme that supplies that NADPH, so severe G6PD deficiency weakens bacterial killing." },
  { id: "C38", src: "AC78", core: false,
    q: "A patient suffered from Chronic Granulomatous Disease (CGD) due to the inability of macrophages to synthesize ROS to destroy pathogens. Which of the following enzymes is not related to ROS synthesis in macrophages?",
    o: ["Myeloperoxidase", "Superoxide dismutase", "Glucose-6-phosphate dehydrogenase", "NADPH Oxidase", "Nitric Oxide Synthase"],
    a: 4,
    ex: "The respiratory-burst chain on Carb slide p.57 is G6PD (makes NADPH) → NADPH oxidase (O₂ → superoxide) → superoxide dismutase (→ H₂O₂) → myeloperoxidase (+ Cl⁻ → HOCl). Nitric oxide synthase is not part of this chain. CGD itself is NADPH oxidase deficiency." },
  { id: "C39", src: "AC77 · AC79", core: false,
    q: "A patient has been administered with primaquine but then comes back to the doctor with signs of anemia. This means that primaquine inhibits which enzyme?",
    o: ["Phosphofructokinase-1", "Galactokinase", "Glucose-6-phosphatase", "Glucose-6-phosphate dehydrogenase", "Transketolase"],
    a: 3,
    flag: "Recall wording: primaquine does not inhibit G6PD. It is an oxidant drug that triggers hemolysis in people who already lack G6PD (Carb slide p.58 lists sulfonamide, primaquine and aspirin as triggers). G6PD is still the enzyme the question is after.",
    ex: "Hemolytic anemia after primaquine (also sulfonamides, aspirin, fava beans) points to G6PD deficiency (X-linked recessive): RBCs cannot make enough NADPH to keep glutathione reduced, so oxidant stress lyses them (Carb slides p.57–58). AC77 asked 'which is deficient in malaria patients who take primaquine?' and keyed G6PD." }
]);

CVS.after("C-C7", [
  { id: "C40", src: "AC76 · AC78", core: false,
    q: "Which sugar other than fructose should the patient with Aldolase B deficiency avoid?",
    o: ["Galactose", "Sorbitol", "Mannose", "Maltose", "Ribulose"],
    a: 1,
    ex: "Sorbitol is oxidized to fructose by sorbitol dehydrogenase (polyol pathway, Carb slide p.60), so it feeds the same fructose-1-P → aldolase B block. Patients with hereditary fructose intolerance avoid fructose, sucrose and sorbitol." },
  { id: "C41", src: "AC76", core: false,
    q: "A 10-year-old boy has elevated level of blood galactose and galactitol but low level of galactose-1-phosphate. Which of the following enzymes is deficient in this patient?",
    o: ["Galactokinase", "Galactose-1-phosphate uridyltransferase", "Phosphoglucomutase", "Hexokinase", "Phosphofructokinase 1"],
    a: 0,
    ex: "High galactose and galactitol with LOW galactose-1-P puts the block before galactose-1-P, at galactokinase (non-classical galactosemia). GALT deficiency (classical) would pile up galactose-1-P. In both, excess galactose is reduced by aldose reductase to galactitol → cataract (Carb slide p.61)." },
  { id: "C42", src: "AC77 · AC79", core: false,
    q: "Which of the following causes cataract in diabetes mellitus patients?",
    o: ["Galactitol", "Sorbitol", "Fructose", "Galactose", "Glucose"],
    a: 1,
    flag: "AC77/AC79 key marks A and B (galactitol and sorbitol). Carb slide p.60 says sorbitol builds up in hyperglycemia and draws water into cells; Carb slide p.61 ties galactitol to galactosemia (galactokinase or GALT deficiency), not to diabetes. Lecture answer: B only.",
    ex: "In diabetes, high glucose is reduced by aldose reductase to sorbitol, which is trapped in the lens, draws in water and causes osmotic cataract (Carb slide p.60). Galactitol causes cataract the same way, but in galactosemia (Carb slide p.61)." }
]);

CVS.after("C-C8", [
  { id: "C43", src: "AC75 · AC76", core: false,
    q: "Which of the following relies on insulin-dependent glucose uptake?",
    o: ["Brain", "Liver", "Kidney", "Muscle", "Red blood cells"],
    a: 3,
    ex: "Muscle and adipose take up glucose through GLUT4, which insulin brings to the cell surface (Organ metab p.41). Brain (GLUT3), RBCs (GLUT1) and liver/kidney (GLUT2) take up glucose without insulin (Carb slide p.62). AC76 asked the same and keyed adipose tissue." },
  { id: "C44", src: "AC76", core: false,
    q: "Why does extrahepatic tissues utilize nutrients after a meal better than the hepatic tissues?",
    o: ["Hepatic tissue is more reactive to insulin", "Anabolic enzymes in hepatic tissue have lower Km", "Anabolic enzymes in hepatic tissue have lower Vmax", "Transport proteins of hepatic tissue have higher Km", "Transport proteins of hepatic tissue have higher Vmax"],
    a: 3,
    ex: "Liver GLUT2 has a high Km (15 mM), so it takes up glucose well only when blood glucose is high, while GLUT1 (Km 1 mM) binds glucose even when blood glucose is low (Carb slide p.62). Extrahepatic tissues get first call on glucose and the liver takes the excess." }
]);

/* ---------- A · Amino acid ---------- */
CVS.after("A-C1", [
  { id: "A29", src: "AC75", core: false,
    q: "Which of the following persons has positive nitrogen balance?",
    o: ["A normal 80-year-old woman", "A 25-year-old woman with high fever", "A 15-year-old man after surgery 2 hours", "A 50-year-old man training for weightlifting", "A 5-month-old baby girl fed with sweetener condensed milk for 3 months"],
    a: 3,
    ex: "Positive nitrogen balance (N intake &gt; N output) happens when the body is building protein: children, pregnancy, recovering patients and muscle building with training (Amino slide p.14). Elderly people, high fever and the post-surgery period are negative; a baby fed only condensed milk gets the wrong nutrient proportion (too little protein)." },
  { id: "A30", src: "AC76", core: false,
    q: "Who is most likely to have a negative nitrogen balance?",
    o: ["Pregnant woman", "80-year-old man with good condition on his age", "1-month-old kid", "60-year-old man training for weightlifting", "25-year-old woman recovering from surgery"],
    a: 1,
    ex: "Amino slide p.14 lists elderly people with fasting, high fever, post-surgery and some diseases under negative nitrogen balance, and children, pregnant women and recovering patients under positive balance. Even a healthy 80-year-old slowly loses body protein." },
  { id: "A31", src: "AC76", core: false,
    q: "Which sets of these amino acids are essential in adult?",
    o: ["Proline Alanine Methionine", "Leucine Tyrosine Methionine", "Methionine Threonine Valine", "Valine Arginine Lysine", "Serine Glycine Methionine"],
    a: 2,
    ex: "Essential amino acids: 'Try THis VIP MaLL' = Trp, Thr, His, Val, Ile, Phe, Met, Leu, Lys (Amino slides p.8–9). Pro, Ala, Tyr, Ser and Gly are non-essential, and arginine is semi-essential: adults make enough through the urea cycle (Amino slides p.10, p.42)." },
  { id: "A32", src: "AC79", core: false,
    q: "Which amino acids are essential for children?",
    o: ["Arginine Histidine Lysine", "Alanine Histidine Leucine", "Tyrosine Methionine Valine", "Isoleucine Threonine Proline", "Isoleucine Phenylalanine Cysteine"],
    a: 0,
    flag: "No key is highlighted for this item in the AC75–79 compilation; the answer is taken from Amino slides p.8–10 and p.42 (Arg and His are semi-essential: required in children).",
    ex: "Arginine (urea cycle less active in newborns, Amino slide p.42) and histidine (supplied by gut microbiota only in adults, Amino slide p.10) are needed from the diet in children, and lysine is always essential. Every other set contains a non-essential amino acid (Ala, Tyr, Pro, Cys)." }
]);

CVS.after("A-C3", [
  { id: "A33", src: "AC77", core: false,
    q: "Which of the following increases in the brain when the urea cycle is impaired?",
    o: ["Glutamate", "Glutamine", "alpha-ketoglutarate", "OAA"],
    a: 1,
    ex: "With hyperammonemia the brain traps NH₃ as glutamine: α-KG → glutamate → glutamine. Glutamine rises while glutamate and α-KG fall, slowing the TCA cycle and ATP synthesis, and glutamine causes osmotic swelling of astrocytes (Amino slide p.40)." }
]);

CVS.after("A-C4", [
  { id: "A34", src: "AC75", core: false,
    q: "When arginine is metabolized to urea, what is also produced?",
    o: ["CO₂", "Citrulline", "Ornithine", "Fumarate", "Glutamate semialdehyde"],
    a: 2,
    ex: "Arginase cleaves arginine into urea + ornithine; ornithine returns to the mitochondria to accept the next carbamoyl phosphate (urea/ornithine cycle, Amino slide p.42). Fumarate is released one step earlier, from argininosuccinate." },
  { id: "A35", src: "AC76 · AC78", core: false,
    q: "Where do the nitrogen atoms in urea come from?",
    o: ["Glutamine and Aspartate", "Ornithine and Carbamoyl phosphate", "Bicarbonate and Aspartate", "Free ammonia and Aspartate", "Carbon dioxide and Glutamine"],
    a: 3,
    ex: "Urea gets rid of 2 amino groups: free NH₃ (via carbamoyl phosphate made by CPS-I from NH₄⁺ + HCO₃⁻) and the NH₂ of aspartate (Amino slide p.45). The carbon comes from HCO₃⁻." },
  { id: "A36", src: "AC76", core: false,
    q: "A researcher put a radioactive carbon atom in aspartate. Where will the radioactive carbon atom least likely to be found?",
    o: ["Urea", "Oxaloacetate", "Asparagine", "Malate", "Glucose"],
    a: 0,
    ex: "Aspartate gives only its amino nitrogen to urea. Its carbon skeleton leaves as fumarate → malate → OAA → PEP → glucose (Amino slide p.45), and asparagine is made directly from aspartate. Urea's single carbon comes from HCO₃⁻." },
  { id: "A37", src: "AC76", core: false,
    q: "Which is not the difference between carbamoyl phosphate synthase 1 and 2?",
    o: ["Source of carbon precursor", "Source of nitrogen precursor", "Cellular location", "Regulated by N-acetyl glutamate", "Involve in urea cycle"],
    a: 0,
    ex: "Both CPS-I and CPS-II take their carbon from HCO₃⁻/CO₂. They differ in N source (CPS-I free NH₃, CPS-II glutamine), location (CPS-I mitochondria, CPS-II cytosol), activator (N-acetylglutamate for CPS-I only) and pathway (urea cycle vs pyrimidine synthesis) (Amino slides p.42, p.44; Nucleotide slide p.41)." }
]);

CVS.after("A-C5", [
  { id: "A38", src: "AC75 · AC76 · AC77 · AC78", core: false,
    q: "Which amino acid cannot be used to synthesize glucose?",
    o: ["Tryptophan", "Lysine", "Threonine", "Methionine", "Phenylalanine"],
    a: 1,
    ex: "Lysine and leucine are the only purely ketogenic amino acids (Amino slide p.52); they give acetyl-CoA/acetoacetate, which cannot make net glucose. Trp, Thr and Phe are both glucogenic and ketogenic, and Met is glucogenic. AC78 asked 'low blood glucose: intake of which amino acid cannot help?' and keyed leucine." },
  { id: "A39", src: "AC79", core: false,
    q: "Which amino acid doesn’t give acetyl CoA when metabolized?",
    o: ["Isoleucine", "Valine", "Tryptophan", "Lysine", "Leucine"],
    a: 1,
    ex: "Valine is purely glucogenic (Amino slide p.52): its skeleton ends as propionyl-CoA → succinyl-CoA. Isoleucine and tryptophan are glucogenic AND ketogenic, and lysine and leucine are ketogenic, so all four yield acetyl-CoA/acetoacetyl-CoA." },
  { id: "A40", src: "AC75 · AC76", core: false,
    q: "A 4 month old infant has a defect in serine synthesis pathway and lead to low level of serine in plasma and CSF. What is the most possible amino acid to be also in decreased level?",
    o: ["Alanine", "Glycine", "Tyrosine", "Glutamate", "Threonine"],
    a: 1,
    ex: "Glycine is made from serine by serine hydroxymethyltransferase (SHMT, needs PLP and THF) (Amino slide p.56), so a serine-synthesis defect lowers glycine too. AC76 asked the same (it described the enzyme as converting 'glycerol-3-phosphate' to serine; the true precursor is 3-phosphoglycerate) and keyed glycine." }
]);

CVS.after("A-C6", [
  { id: "A41", src: "AC76 · AC77", core: false,
    q: "A patient suffers from a disease resulting from mutations in the bifunctional glutamate-formiminotransferase-cyclodeaminase enzyme gene. His symptoms include macrocytosis and hypersegmented neutrophils, delayed speech, seizures and mental retardation. Which of the following substances will make the level of N-formiminoglutamate in this patient becomes elevated?",
    o: ["Glutamate", "Histidine", "Xanthurinate", "Tryptophan", "Tyrosine"],
    a: 1,
    ex: "Histidine is degraded by histidase to N-formiminoglutamate (FIGLU), which glutamate formiminotransferase converts to glutamate using THF (Amino slide p.66; Water-soluble vit slide p.58). With the transferase blocked, or folate lacking, histidine raises FIGLU, the basis of the histidine loading test. AC77 asked 'B9 deficiency affects which amino acid metabolism?' and keyed histidine." },
  { id: "A42", src: "AC78", core: false,
    q: "Folate deficiency will affect the metabolic pathways of the following amino acids, EXCEPT?",
    o: ["Serine", "Glycine", "Histidine", "Methionine", "Phenylalanine"],
    a: 4,
    ex: "Folate (THF) is needed for serine ⇄ glycine, histidine → FIGLU → glutamate, and homocysteine → methionine (Water-soluble vit slide p.58). Phenylalanine hydroxylase uses the biopterin cofactor (BH4), not folate (Amino slide p.69)." },
  { id: "A43", src: "AC79", core: false,
    q: "A patient’s laboratory findings indicate high levels of phenylalanine but low levels of dopamine, serotonin and epinephrine. However, the patient’s urine doesn’t have a musty odor. How should the patient be treated?",
    o: ["Avoid phenylalanine diet", "Tetrahydrobiopterin supplements", "Tyrosine supplements", "Serotonin injection"],
    a: 1,
    ex: "Biopterin (BH4) is the cofactor for phenylalanine hydroxylase and for making tyrosine, dopamine and 5-hydroxytryptophan (serotonin) (Amino slides p.69, p.71). High Phe with low dopamine, serotonin AND epinephrine points to BH4 deficiency rather than classic PAH-deficiency PKU (the stem uses the missing musty odor to steer away from it), so replace BH4." }
]);

CVS.after("A-C7", [
  { id: "A44", src: "AC75", core: false,
    q: "Which amino acid will be especially needed in a patient with cysteine deficiency?",
    o: ["Serine", "Lysine", "Threonine", "Methionine", "Phenylalanine"],
    a: 3,
    ex: "Cysteine = carbon from serine + sulfur from methionine: Met → SAM → homocysteine; homocysteine + serine → cystathionine → cysteine (both steps need B6) (Amino slide p.76). Serine is non-essential, so methionine is the amino acid that must come from the diet." },
  { id: "A45", src: "AC77", core: false,
    q: "Lack of intakes of which of the amino acids can lead to negative nitrogen balance and might cause methyl folate trap?",
    o: ["Tryptophan", "Isoleucine", "Cysteine", "Phenylalanine", "Methionine"],
    a: 4,
    ex: "Methionine is essential, so a lack causes negative nitrogen balance. Folate, B12 and methionine all work together in the TMP cycle (Amino slide p.79): with too little methionine/SAM, folate gets locked as 5-methyl-THF that only B12-dependent methionine synthase can release, which is the methyl-folate trap." }
]);

CVS.after("A-C8", [
  { id: "A46", src: "AC77", core: false,
    q: "Glutamine catabolism is increased in which tissue and conditions?",
    o: ["Brain in starving", "Liver in metabolic acidosis", "Liver in metabolic alkalosis", "Kidney in metabolic acidosis", "Kidney in metabolic alkalosis"],
    a: 3,
    ex: "Glutaminolysis in the kidney (glutaminase, then glutamate dehydrogenase) releases NH₃ to excrete acid as NH₄⁺ and rises sharply in acidosis (Amino slide p.64). In acidosis the liver makes glutamine FOR the kidney rather than breaking it down (Amino slide p.84)." },
  { id: "A47", src: "AC79", core: false,
    q: "A caveman hasn’t eaten any food during the past four days. Which nutrient will be used as the main energy resource for intestinal cells?",
    o: ["Leucine", "Alanine", "Glutamine", "Tryptophan", "Serine"],
    a: 2,
    ex: "The primary fuel for enterocytes is glutamine; BCAA and ketone bodies are secondary fuels (Amino slide p.97)." },
  { id: "A48", src: "AC79", core: false,
    q: "A patient comes to see the doctor during fasting. Blood test and further analysis reveals metabolic acidosis, high levels of alanine and alanine transaminase (ALT) in the blood. Which pathway is disturbed in this patient?",
    o: ["Cahill cycle", "Cori cycle", "Urea cycle", "Krebs cycle", "Glycolysis"],
    a: 0,
    ex: "The glucose-alanine (Cahill) cycle moves carbon and amino groups from muscle to liver: muscle transaminates pyruvate to alanine (ALT), and the liver turns the carbon back into glucose and the N into urea (Amino slide p.99). High blood alanine and ALT during fasting point to this cycle; the Cori cycle carries lactate, not alanine." }
]);

CVS.after("A-C9", [
  { id: "A49", src: "AC76", core: false,
    q: "A patient diagnosed with the Hartnup disease, due to the deficiency of transporter required for the absorption of amino acid tryptophan, has been brought to the outpatient department with skin rashes and suicidal attempt. Tryptophan is a precursor for many different compounds, the deficiency of which can cause the symptoms. Which of the following compounds is not synthesized by tryptophan?",
    o: ["Serotonin", "Kynurenine", "Epinephrine", "Melatonin", "Niacin"],
    a: 2,
    ex: "Tryptophan → serotonin → melatonin (Amino slide p.110) and tryptophan → kynurenine → niacin (Water-soluble vit slide p.33). Epinephrine is made from tyrosine (Tyr → DOPA → dopamine → norepinephrine → epinephrine)." },
  { id: "A50", src: "AC77 · AC78", core: false,
    q: "A 40-year-old man is fond of red meat-containing meals. His blood test shows a high level of TMAO. Which amino acid is a precursor of TMAO?",
    o: ["Arginine", "Lysine", "Leucine", "Phenylalanine", "Aspartate"],
    a: 1,
    ex: "Carnitine is made from lysine residues methylated by SAM (Amino slide p.108). Red meat is rich in carnitine; gut bacteria turn it into trimethylamine (TMA), which is converted to the pro-atherogenic TMAO (Amino slide p.108). AC77 asked the same and keyed lysine." },
  { id: "A51", src: "AC77 · AC79", core: false,
    q: "A 30-year-old woman presented with a rash, itching and burning, throbbing headache. He had eaten scombroid fish. What is the toxin?",
    o: ["Histamine", "Arginine", "Tyramine", "Amino sugar", "Glycoalkaloid"],
    a: 0,
    ex: "Scombroid is the common term for histamine fish poisoning: scombroid fish are high in histidine, which bacteria decarboxylate to histamine when the fish is not kept cold (Amino slide p.115). AC79's version (rash, flushing, burning mouth) offered both 'biogenic amines' and 'histamine' with no key highlighted; histamine is the specific toxin." },
  { id: "A52", src: "AC76", core: false,
    q: "A male patient presenting with flushing skin, rash, blurred vision, abdominal cramps and diarrhea has been hospitalized. History taking showed that he had eaten scombroid fish 30 minutes before admission. What type of chemical reaction gives rise to toxin in the fish meat?",
    o: ["Glycosylation", "Peroxidation", "Transamination", "Monooxygenation", "Decarboxylation"],
    a: 4,
    ex: "Histidine decarboxylase (PLP) removes the carboxyl group of histidine to give histamine, the toxin of scombroid poisoning (Amino slide p.115)." },
  { id: "A53", src: "AC79", core: false,
    q: "What substance doesn’t need methionine for synthesis in the metabolic pathway?",
    o: ["Carnitine", "Creatine", "Dopamine", "Epinephrine", "Cysteine"],
    a: 2,
    ex: "SAM from methionine donates the methyl groups for carnitine (methylated lysine, Amino slide p.108), creatine and epinephrine (norepinephrine → epinephrine), and methionine gives cysteine its sulfur (Amino slide p.76). Dopamine is made from tyrosine by hydroxylation and decarboxylation only, with no methyl transfer." }
]);

/* ---------- N · Nucleotide ---------- */
CVS.after("N-C2", [
  { id: "N12", src: "AC76 · AC79", core: false,
    q: "Regarding Lesch Nyhan syndrome, which of the following is the substrate of the defective enzyme?",
    o: ["Guanine", "Uridine", "Adenosine", "Inosine", "Cytosine"],
    a: 0,
    ex: "Lesch-Nyhan syndrome is HGPRT deficiency. HGPRT salvages the free bases hypoxanthine and guanine with PRPP into IMP and GMP (Nucleotide slide p.36). Adenine is salvaged by APRT; inosine and adenosine are nucleosides, not HGPRT substrates." }
]);

CVS.after("N-C3", [
  { id: "N13", src: "AC76 · AC79", core: false,
    q: "A 4-year-old patient presented with megaloblastic anemia. Urinary demonstrated the formation of the orotate crystal. The laboratory result shows a normal level of vitamin B12 and folate. Which of the following enzyme is most likely defective in this patient?",
    o: ["UMP synthase", "Carbamoyl phosphate synthase II", "Aspartate transcarbamoylase", "HGPRT", "XMP aminase"],
    a: 0,
    ex: "Megaloblastic anemia with orotate crystals and normal B12/folate = hereditary orotic aciduria, a defect of UMP synthase (orotate → OMP → UMP); oral uridine bypasses the block (Nucleotide slide p.46). A CPS-II or ATCase defect would act before orotate and could not pile it up." },
  { id: "N14", src: "AC78", core: false,
    q: "A 5-month-old baby has global developmental delays. Blood tests reveal megaloblastic anemia. In urine analysis, crystals are present in large quantities. Uridine is prescribed by the pediatrician as a treatment. Which of the following is most likely to be the component of the crystals?",
    o: ["Orotate", "Cytosine", "Urate", "Xanthine", "Xanthurenate"],
    a: 0,
    ex: "Developmental delay + megaloblastic anemia + urinary crystals treated with uridine = hereditary orotic aciduria (UMP synthase defect), so the crystals are orotic acid (Nucleotide slide p.46)." },
  { id: "N15", src: "AC78", core: false,
    q: "A 5-month-old baby has global developmental delays. Blood tests reveal megaloblastic anemia. In urine analysis, crystals are present in large quantities. Uridine is prescribed by the pediatrician as a treatment. Which of the following processes is defective?",
    o: ["Conversion of rNDP to dNDP", "Production of thymidine", "Salvage of pyrimidine", "De novo purine synthesis", "Purine nucleotide cycle"],
    a: 1,
    flag: "The actual defect is de novo pyrimidine synthesis (UMP synthase, Nucleotide slide p.46), which is not among the options. 'Production of thymidine' is the keyed best fit: low UMP means low dTMP for DNA, which causes the megaloblastic anemia.",
    ex: "In orotic aciduria UMP cannot be made, so all pyrimidine nucleotides made from it fall, including dUMP → dTMP (thymidine nucleotide) for DNA. Pyrimidine salvage still works, which is why uridine treatment helps (Nucleotide slides p.45–46)." },
  { id: "N16", src: "AC77 · AC79", core: false,
    q: "Which of the following is used to convert UTP to CTP?",
    o: ["Glycine", "Glutamate", "Glutamine", "Aspartate", "Asparagine"],
    a: 2,
    ex: "CTP synthetase adds the amide N of glutamine to UTP to make CTP (Nucleotide slide p.41). AC79 asked it the other way round ('glutamine is used in conversion of uridine to which molecule?') and keyed CTP." },
  { id: "N17", src: "AC76", core: false,
    q: "Feedback inhibition of pyrimidine nucleotide synthesis can occur by which of the following?",
    o: ["Increased activity of Carbamoyl phosphate synthetase", "Increased activity of Aspartate transcarbamoylase", "CTP allosteric effects", "UMP competitive inhibition", "TTP allosteric effects"],
    a: 2,
    ex: "The main regulated step is CPS-II (part of the trifunctional CAD enzyme), inhibited by UTP and CTP and activated by ATP (Nucleotide slides p.44, p.46). The slides also show UMP inhibiting OMP decarboxylase, but not as competitive inhibition, so CTP allosteric inhibition is the intended answer." }
]);

CVS.after("N-C4", [
  { id: "N18", src: "AC75 · AC77 · AC78", core: false,
    q: "Methotrexate, a potent anticancer drug, would be expected to elevate which of the following?",
    o: ["Serine and dTMP", "Glycine and Methionine", "Thymine and Glycine", "Thymine and Methionine", "Homocysteine and dUMP"],
    a: 4,
    ex: "Methotrexate inhibits dihydrofolate reductase (Nucleotide slide p.29; Amino slide p.56), so THF is not regenerated. Without 5,10-methylene-THF, thymidylate synthase stops and dUMP builds up; without 5-methyl-THF, homocysteine → methionine slows and homocysteine rises (Amino slide p.79). AC77 asked 'which molecule increases after methotrexate?' and keyed homocysteine." }
]);

CVS.after("N-C5", [
  { id: "N19", src: "AC77", core: false,
    q: "Which product do uridine, cytidine, thymidine share in common?",
    o: ["NH₃", "beta-alanine", "beta-aminoisobutyrate", "Succinyl CoA", "Malonyl CoA"],
    a: 0,
    ex: "Pyrimidine degradation opens the ring and releases NH₃ and CO₂ (Nucleotide slide p.61). Uracil (from uridine and, after deamination, cytidine) ends as β-alanine, while thymine ends as β-aminoisobutyrate, so NH₃ is the shared product." }
]);

CVS.after("N-C6", [
  { id: "N20", src: "AC76 · AC79", core: false,
    q: "What is the mechanism of acyclovir?",
    o: ["HSV virus analog", "Inhibit reverse transcriptase", "Inhibit DNA polymerase", "Pyrimidine analog", "Nucleoside analog"],
    a: [2, 4],
    flag: "AC76/AC79 key marks E only. Nucleotide slide p.82 says acyclovir triphosphate competes with dGTP as a substrate for the viral DNA polymerase and acts as a chain terminator, so C (inhibits DNA polymerase) is also correct. Accept C and E.",
    ex: "Acyclovir (acycloguanosine) is a guanosine nucleoside analog. HSV thymidine kinase phosphorylates it to the monophosphate, host enzymes make the triphosphate, and that competes with dGTP at the viral DNA polymerase and terminates the chain (Nucleotide slides p.73, p.82). It is not a pyrimidine analog and does not act on reverse transcriptase." },
  { id: "N21", src: "AC77", core: false,
    q: "Which of the following is a defining characteristic of Zidovudine (AZT) that is crucial for its mechanism of action as an antiviral agent against HIV?",
    o: ["It contains a free hydroxyl (-OH) group at the 2' carbon of its sugar moiety.", "It lacks a free hydroxyl (-OH) group at the 3' carbon of its sugar moiety.", "It is unable to be phosphorylated by cellular kinases into its active form.", "It functions as a competitive inhibitor of viral protease.", "It is an analog of deoxyguanosine"],
    a: 1,
    ex: "AZT is 3′-azido-3′-deoxythymidine (Nucleotide slide p.73): an azido group replaces the 3′-OH, so after HIV reverse transcriptase adds it, no next nucleotide can be joined (chain termination). It must be phosphorylated by cellular kinases to work, and it is a thymidine analog." }
]);

/* ---------- L · Lipid ---------- */
CVS.after("L-C1", [
  { id: "L19", src: "AC76", core: false,
    q: "If choline group in lecithin was replaced by ethanolamine group, what is the product from this reaction?",
    o: ["Cephalin", "Cardiolipin", "Cerebroside", "Plasmalogen", "Sphingomyelin"],
    a: 0,
    ex: "Lecithin is phosphatidylcholine (PC); with ethanolamine instead of choline it becomes phosphatidylethanolamine (PE), also called cephalin (Lipid slide p.6)." },
  { id: "L20", src: "AC77", core: false,
    q: "Accumulation of ganglioside is the characteristic of which of the following?",
    o: ["Zellweger", "Niemann Pick", "Gaucher", "Tay Sach"],
    a: 3,
    ex: "Tay-Sachs disease = hexosaminidase A deficiency, so GM2 ganglioside accumulates: progressive neurodegeneration, cherry-red macula, no hepatosplenomegaly (Organ metab p.53). Niemann-Pick stores sphingomyelin, Gaucher stores glucocerebroside, and Zellweger is a peroxisome disorder." },
  { id: "L21", src: "AC78", core: false,
    q: "A 40-year-old man comes with unexplained fatigue, enlarged spleen, and bruising. In investigating these symptoms, the focus turns to the abnormality of lysosomal endoglycosidase within his cells. He has a glucocerebrosidase deficiency. The accumulation of glucocerebroside causes which of the following diseases?",
    o: ["Niemann Pick Syndrome", "Tay Sach Syndrome", "Gaucher Syndrome", "Zellweger Syndrome", "Smith-Lemli-Opitz Syndrome"],
    a: 2,
    ex: "Glucocerebrosidase (β-glucosidase) deficiency = Gaucher disease, the most common sphingolipidosis: hepatosplenomegaly, pancytopenia (bruising, fatigue), bone crises and Gaucher cells (Organ metab p.53)." },
  { id: "L22", src: "AC79", core: false,
    q: "A 1-year-old child comes to see the doctor with his mother, which complains about his severe mental retardation. Further examination indicates splenomegaly and hepatomegaly. His laboratory examination reveals an abnormally high amount of sphingomyelin. What is the disease the child presents?",
    o: ["Tay-Sach syndrome", "Gaucher syndrome", "Niemann-Pick syndrome", "Abetalipoproteinemia", "Hyperchylomicronemia"],
    a: 2,
    ex: "Sphingomyelinase deficiency = Niemann-Pick disease: sphingomyelin accumulates, with progressive neurodegeneration, hepatosplenomegaly, foam cells and a cherry-red macula (Organ metab p.53). Tay-Sachs has no hepatosplenomegaly." }
]);

CVS.after("L-C2", [
  { id: "L48", src: "AC77 · AC79", core: false,
    q: "What is the primary role of bile acid sequestrants in cholesterol metabolism to lower LDL-C levels?",
    o: ["Directly increase cholesterol ester synthesis in the liver", "Directly inhibit cholesterol synthesis (e.g., via HMG-CoA reductase)", "Divert hepatic cholesterol to bile acid synthesis", "Enhance the excretion of dietary cholesterol directly", "Increase the absorption of fats from the intestine"],
    a: 2,
    ex: "Bile acid sequestrants bind bile acids in the intestine and prevent their enterohepatic recirculation, so the liver uses more cholesterol to make new bile acids (Lipid slides p.18, p.32); the rate-limiting enzyme of that step is cholesterol 7α-hydroxylase (CYP7A1, Lipid slide p.15). Less hepatic cholesterol raises LDL-receptor expression and lowers plasma LDL. Only statins inhibit HMG-CoA reductase. AC79 asked the consequence of taking a bile acid sequestrant and keyed 'stimulates cholesterol 7α-hydroxylase'." }
]);

CVS.after("L-C3", [
  { id: "L23", src: "AC76", core: false,
    q: "Which of the following lipoproteins is released by the liver?",
    o: ["HDL", "LDL", "VLDL", "Chylomicron", "Chylomicron Remnant"],
    a: 2,
    ex: "The liver releases its cholesterol and TG into blood as VLDL (Lipid slides p.18, p.32). LDL forms from VLDL in plasma (VLDL → IDL → LDL) and chylomicrons come from the intestine. The liver and intestine also make nascent HDL (Lipid slide p.26), but VLDL is the lipoprotein the liver exports its lipid in." },
  { id: "L24", src: "AC76", core: false,
    q: "Which of the followings is true about HDL?",
    o: ["HDL is used to transport cholesterol.", "HDL contains Apo E.", "HDL is larger and denser than LDL.", "HDL is used in steroid hormone synthesis.", "HDL is pickup mainly be peripheral tissues."],
    a: [0, 1, 3],
    ex: "HDL carries cholesterol from peripheral tissues back to the liver (reverse cholesterol transport), delivers cholesterol to steroidogenic tissues for hormone synthesis, and carries Apo E and C-II that it transfers to chylomicrons and VLDL (Lipid slides p.21, p.26). HDL is the smallest, densest lipoprotein, and it returns cholesterol to the liver rather than being taken up mainly by peripheral tissues." },
  { id: "L25", src: "AC78", core: false,
    q: "Which of the following plays an important role in causing atherosclerosis which later leads to cardiovascular diseases?",
    o: ["HDL", "Oxidized LDL", "Ascorbic acid", "Chylomicron", "Beta-carotene"],
    a: 1,
    ex: "High LDL → more oxidized LDL, which macrophages take up to become foam cells, the start of atherosclerotic plaque (Lipid slide p.31). HDL protects, and ascorbic acid and β-carotene are antioxidants." },
  { id: "L26", src: "AC78", core: false,
    q: "During the fed state, the heart utilizes chylomicrons as a source of fuel. What enzyme is necessary for the heart to uptake chylomicrons?",
    o: ["Lipoprotein lipase", "ATP Citrate lyase", "Acetyl-CoA carboxylase", "Hormone-sensitive lipase", "Acyl-CoA dehydrogenase"],
    a: 0,
    ex: "Lipoprotein lipase on the capillary wall, activated by Apo C-II, removes TG from chylomicrons so tissues such as heart, muscle and adipose can take up the fatty acids (Lipid slides p.21, p.32). Hormone-sensitive lipase breaks down TG stored inside adipocytes." },
  { id: "L27", src: "AC79", core: false,
    q: "A patient presents with these laboratory test values: Total cholesterol 250 mg/dl, Triglyceride 200 mg/dl, HDL 10 mg/dl. What seems to be impaired?",
    o: ["Cholesterol synthesis by liver", "Cholesterol transport from tissue to liver", "Cholesterol absorption by enterocyte", "Triglyceride production by enterocyte", "Triglyceride transport from intestine to tissue"],
    a: 1,
    ex: "A very low HDL means poor reverse cholesterol transport, HDL's job of carrying cholesterol from peripheral tissues back to the liver (Lipid slide p.26)." },
  { id: "L28", src: "AC79", core: false,
    q: "Which lipoprotein is reduced in patients with hypercholesterolemia who take low-carb diet?",
    o: ["LDL", "IDL", "HDL", "VLDL", "Chylomicron"],
    a: 3,
    ex: "After a carbohydrate-rich meal, insulin drives the liver to turn excess glucose into fatty acids and TG (Lipid slide p.60), which it exports in VLDL (Lipid slide p.32). A low-carb diet removes that drive, so hepatic VLDL output falls." },
  { id: "L29", src: "AC79", core: false,
    q: "Fill the sentence in the blanks from left to right: “The lipids we’ve taken are emulsified by ______ and then are packed into ______ in intestinal cells. The lipids are then transported to the bloodstream by _____.”",
    o: ["Bile, Cholesterol, VLDL", "Bile, Triglyceride, Chylomicrons", "Bile, Triglyceride, VLDL", "Lipase, Cholesterol, VLDL", "Lipase, Triglyceride, Chylomicrons"],
    a: 1,
    ex: "Bile salts emulsify dietary fat. In the intestinal lumen TG is hydrolyzed to 2-MG and fatty acids, which enterocytes take up and re-form into TG, then secrete inside chylomicrons (Lipid slide p.41). VLDL is the liver's lipoprotein." },
  { id: "L30", src: "AC77 · AC78", core: false,
    q: "Patient in which of the following conditions cannot synthesize chylomicron?",
    o: ["Hyperglycemia", "Hypercholesterolemia", "Blood nitrogen increase", "Abetalipoproteinemia", "LPL dysfunction"],
    a: 3,
    ex: "Abetalipoproteinemia = loss-of-function of microsomal triglyceride transfer protein (MTP), which loads lipid onto chylomicrons in the intestine and VLDL in the liver. No chylomicrons or VLDL form: low plasma cholesterol and TG, steatorrhea, failure to thrive and fat-soluble vitamin malabsorption (Lipid slide p.30). AC78 gave a profile with no VLDL, IDL, LDL or HDL and keyed MTP; HDL does not depend on MTP, so 'no HDL' in that stem is probably a recall slip." }
]);

CVS.after("L-C4", [
  { id: "L31", src: "AC75", core: false,
    q: "A 28 year-old man came with an abnormal lipid profile. His brother also has abnormal lipid profile. His father passed away at age 35 because of myocardial infarction. Physical examination reveals xanthomas at Achilles tendon and corneal arcus. Blood examination: total cholesterol 533 mg/dL, HDL 45 mg/dL, TG 135 mg/dL. He is diagnosed with familial hypercholesterolemia. Which of the following is not a diagnosis clue?",
    o: ["Age", "Sex", "Lipid profile", "Familial history", "Corneal arcus and xanthomas"],
    a: 1,
    ex: "Familial hypercholesterolemia (LDL receptor defect, type IIa) is recognized by very high cholesterol/LDL with normal TG, a family history of early MI, and tendon xanthomas and corneal arcus at a young age (Lipid slides p.29, p.31). It is not sex-linked, so sex gives no clue." },
  { id: "L32", src: "AC77 · AC78 · AC79", core: false,
    q: "A 60-year-old man came to the hospital with the appearance shown in the picture <span class=\"muted\">[photo: yellow plaques on both upper eyelids (xanthelasma)]</span>. The cholesterol profile (in mg/dL) provided is as follows: Total Cholesterol 300, LDL Cholesterol 200, HDL Cholesterol 60, Triglycerides 130, with other values within the normal range. Which of the following is likely to be abnormal and responsible for this cholesterol profile?",
    o: ["Lipoprotein lipase", "Apolipoprotein A-II", "Apolipoprotein B-100", "Apolipoprotein C-II", "Apolipoprotein E"],
    a: 2,
    ex: "High LDL with normal TG plus xanthelasma means LDL is not being cleared through the LDL receptor. Apo B-100 is the ligand for the LDL receptor (Lipid slide p.21), so a defective Apo B-100 behaves like LDL receptor deficiency. LPL or Apo C-II defects would raise TG and chylomicrons instead (Lipid slide p.29). AC77 asked 'deficiency of which causes xanthoma?' and keyed Apo B-100." }
]);

CVS.after("L-C6", [
  { id: "L33", src: "AC76", core: false,
    q: "Woman eat totally non-fat diet, which of the following synthesis will be defected?",
    o: ["Cholesterol", "Sphingolipid", "Phospholipid", "Triacylglycerol", "Prostaglandins"],
    a: 4,
    ex: "Humans cannot make ω-6 and ω-3 essential fatty acids (linoleic, α-linolenic) (Lipid slides p.45, p.60). Prostaglandins are eicosanoids made from arachidonic acid, which comes from dietary linoleic acid, so a fat-free diet starves this pathway. Cholesterol, sphingolipids, phospholipids and TG can all be built from glucose-derived acetyl-CoA." },
  { id: "L34", src: "AC76", core: false,
    q: "An infant patient comes to a hospital with a dry red scaly rash, decreased growth and, increased susceptibility to infection, and poor wound healing. Which of the following is most likely be deficient in this patient?",
    o: ["Unsaturated fatty acid", "Saturated fatty acid", "Essential fatty acid", "Phospholipid", "Cholesterol"],
    a: 2,
    ex: "Essential fatty acid deficiency: scaly dermatitis, inflamed skin rash, poor growth and delayed wound healing (Lipid slide p.45)." },
  { id: "L35", src: "AC77 · AC78", core: false,
    q: "Fatty acid catabolism requires Acetyl-CoA Carboxylase (ACC) as a rate-limiting step. Which of the following stimulates this enzyme?",
    o: ["Citrate", "Glucagon", "Palmitoyl-CoA", "Epinephrine", "Triglyceride degradation"],
    a: 0,
    flag: "Recall wording: ACC is the rate-limiting step of fatty acid SYNTHESIS, not catabolism (Lipid slide p.60). AC77 also asked 'which inhibits ACC?' and its key marks malonyl-CoA; Lipid slide p.49 shows palmitoyl-CoA and glucagon/epinephrine as the inhibitors, so that AC77 key is not supported.",
    ex: "ACC (acetyl-CoA → malonyl-CoA) is activated by citrate (polymerization) and by insulin (dephosphorylation), and inhibited by palmitoyl-CoA (depolymerization) and by glucagon/epinephrine (phosphorylation) (Lipid slide p.49)." }
]);

CVS.after("L-C7", [
  { id: "L36", src: "AC75 · AC76", core: false,
    q: "An animal was fed with ¹⁴CH₃−(C)₁₇−COOH (the omega carbon is a C-14 isotope label). Which of the following molecules, as a direct product of this fatty acid’s catabolic metabolism, would contain the C-14 label?",
    o: ["Propionyl CoA", "Malonyl CoA", "Acetyl CoA", "Triacylglycerol", "Glucose"],
    a: 0,
    ex: "Count the carbons: CH₃ + 17 + COOH = 19, an odd-chain fatty acid. β-oxidation removes 2-C acetyl-CoA units from the carboxyl end, so the last 3 carbons, including the ω-carbon, are left as propionyl-CoA (Lipid slide p.57). AC76 used CH₃(CH₂)₁₉COOH (21 C, also odd) and keyed propionyl-CoA." },
  { id: "L37", src: "AC75", core: false,
    q: "A 10-year-old boy suffers from respiratory failure, liver failure, seizures, and cardiomyopathy. His blood analysis displayed 40 mg/dL of glucose level, absences of ketone bodies and dicarboxylic acid. Acylcarnitine is accumulated in muscle. Which of the following is incorrect?",
    o: ["Avoid starvation", "Provide Carbohydrate", "Provide MCFA", "Dysfunction of CPT II", "Dysfunction of MCAD"],
    a: 4,
    ex: "Hypoketotic hypoglycemia, cardiomyopathy and long-chain acylcarnitine piling up = CPT-II deficiency, treated with carbohydrate, MCFA (bypass the carnitine shuttle) and avoiding starvation (Lipid slide p.53). MCAD deficiency is the incorrect statement: it would raise dicarboxylic acids by ω-oxidation, and MCFA must be avoided in it (Lipid slide p.56)." },
  { id: "L38", src: "AC77", core: false,
    q: "How is the level of glucose, fatty acid and ketone body in MCAD deficiency patients?",
    o: ["Glucose-low, Fatty acid-normal, Ketone body-high", "Glucose-low, Fatty acid-high, Ketone body-high", "Glucose-low, Fatty acid-high, Ketone body-low", "Glucose-high, Fatty acid-low, Ketone body-high"],
    a: 2,
    ex: "MCAD deficiency blocks β-oxidation of medium-chain fatty acids: MCFA accumulate in blood, too little acetyl-CoA reaches ketogenesis, and the body depends on glucose, giving hypoketotic hypoglycemia (Lipid slide p.56)." },
  { id: "L39", src: "AC78", core: false,
    q: "After a patient drinks a bottle of cow's milk, a blood test reveals a significantly elevated dicarboxylic acid level. What would be an appropriate long-term treatment for this patient?",
    o: ["Avoid fasting", "Carnitine supplement", "Medium-chain fatty acid supplement", "Intermediate fasting", "Avoid carbohydrates"],
    a: 0,
    ex: "Milk is rich in medium-chain fatty acids; high dicarboxylic acid after milk means MCFA are being diverted to ω-oxidation, which is MCAD deficiency. Treatment: carbohydrate-rich diet, avoid MCFA-rich foods (milk), avoid fasting, and glucose during illness (Lipid slide p.56). MCFA supplements are the treatment for CPT-II deficiency, and carnitine for carnitine deficiency (Lipid slide p.53)." },
  { id: "L40", src: "AC79", core: false,
    q: "The laboratory findings of a patient reveal severe hypoglycemia, but it is not known whether it is caused from glycolysis/gluconeogenesis problems or medium-chain fatty acyl CoA dehydrogenase (MCAD) deficiency. Which findings may confirm that it is caused from MCAD deficiency?",
    o: ["High dicarboxylic acid in blood", "High acylcarnitine in blood", "High methylmalonic acid in blood", "High beta-hydroxybutyrate in blood", "High lactic acid in blood"],
    a: 0,
    ex: "In MCAD deficiency the excess MCFA undergo ω-oxidation in the ER, giving dicarboxylic acids in blood and urine with low ketones despite hypoglycemia (Lipid slide p.56). In the lecture, accumulated long-chain acylcarnitine is the CPT-II marker (Lipid slide p.53), and high β-hydroxybutyrate would argue against a fatty-acid oxidation defect." },
  { id: "L41", src: "AC77", core: false,
    q: "A 3-year-old boy with carnitine acetyltransferase II deficiency always feels sleepy during the period before/between meals. What is the main fuel of the brain during that period?",
    o: ["Glucose", "Lactate", "Ketone body", "Long-chain fatty acid", "Glutamine"],
    a: 0,
    ex: "With a carnitine-shuttle defect (the stem's 'carnitine acetyltransferase II' means CPT-II), long-chain fatty acids cannot enter mitochondria, so the liver makes almost no ketone bodies and fasting brings hypoglycemia (Lipid slide p.53). The brain therefore still runs on glucose, which is why he gets sleepy when it falls; the brain does not use fatty acids (Organ metab p.41)." }
]);

CVS.after("L-C8", [
  { id: "L42", src: "AC79", core: false,
    q: "A person is suffering from a disease and can’t eat anything for 2 days. Explain the metabolic state of the liver in this person. <span class=\"muted\">(The original options were a table of fatty acid synthesis / ketone body synthesis / ketone body oxidation: + = active, 0 = inactive.)</span>",
    o: ["FA synthesis +, KB synthesis +, KB oxidation 0", "FA synthesis 0, KB synthesis +, KB oxidation +", "FA synthesis 0, KB synthesis 0, KB oxidation +", "FA synthesis 0, KB synthesis +, KB oxidation 0", "FA synthesis +, KB synthesis 0, KB oxidation 0"],
    a: 3,
    ex: "After 2 days without food, liver fatty acid synthesis is off (glucagon/epinephrine inhibit ACC, Lipid slide p.49). The liver makes ketone bodies from β-oxidation acetyl-CoA (Lipid slide p.65) but cannot oxidize them because it lacks SCOT (Lipid slide p.64)." },
  { id: "L43", src: "AC75", core: false,
    q: "Why can hepatic tissue produce ketone bodies but cannot metabolize them and extra-hepatic tissue cannot produce ketone bodies but can metabolize them?",
    o: ["Hepatic tissue has HMG-CoA synthase", "Hepatic tissue lacks HMG-CoA reductase", "Hepatic tissue lacks acetoacetate-succinyl CoA transferase", "Extra-hepatic tissue has HMG-CoA synthase", "Extra-hepatic tissue lacks HMG-CoA reductase"],
    a: 2,
    ex: "Ketolysis needs succinyl-CoA:acetoacetate CoA transferase (SCOT) in the mitochondria of muscle, brain, kidney and heart; the liver lacks SCOT, so it exports every ketone body it makes (Lipid slide p.64). HMG-CoA reductase belongs to cholesterol synthesis, not ketone metabolism." },
  { id: "L44", src: "AC75", core: false,
    q: "A 50-year-old man presents polyuria, polydipsia, polyphagia. A laboratory biochemistry results shows glucose level of 300 mg/dL. Which of the following is true for this patient?",
    o: ["Increased ACC function", "Decreased free fatty acid level in liver from lipolysis", "Decreased conversion of glycerol to be glucose in liver", "Decreased synthesis of citrate from Acetyl CoA and OAA", "Increased conversion of acetoacetate from B-hydroxybutyrate"],
    a: 3,
    ex: "Uncontrolled diabetes acts like starvation: lipolysis floods the liver with fatty acids, and β-oxidation makes acetyl-CoA and NADH. NADH shifts OAA → malate for gluconeogenesis, so with OAA scarce, acetyl-CoA cannot form citrate and is diverted to ketone bodies (Lipid slide p.65). High NADH also favors acetoacetate → β-hydroxybutyrate, not the reverse." }
]);

CVS.after("L-C9", [
  { id: "L45", src: "AC78", core: false,
    q: "After administering cortisol, a type of corticosteroid, to a patient with atherosclerosis, which enzyme is inhibited by this medication?",
    o: ["COX-1", "Phospholipase A2", "Phospholipase C", "Phospholipase D", "Lipoxygenase"],
    a: 1,
    ex: "Corticosteroids (cortisol) inhibit phospholipase A2, blocking release of arachidonic acid from membrane phospholipids (Lipid slide p.74). NSAIDs and aspirin act on COX-1/COX-2 instead." },
  { id: "L46", src: "AC79", core: false,
    q: "A patient comes to the doctor due to worsening asthma. She seems to be overusing beta agonists and corticosteroid medications and the symptoms didn’t improve. Drug A is administered to alleviate the symptoms. What is the mechanism of drug A?",
    o: ["Acts as leukotriene receptor antagonist", "Inhibits COX-1", "Inhibit COX-2", "Inhibit phospholipase A2"],
    a: 0,
    ex: "Leukotriene-pathway inhibitors (leukotriene receptor antagonists, lipoxygenase inhibitors) are used in asthma to reduce bronchoconstriction and inflammation (Lipid slide p.74). Corticosteroids already block PLA2, and COX inhibitors can shunt arachidonate toward leukotrienes and worsen asthma." },
  { id: "L47", src: "AC77 · AC78", core: false,
    q: "Which of the following consequences occurs after eating salmon with Omega-3?",
    o: ["Produce less potent thromboxane", "Produce less potent leukotriene", "Produce vasoconstrictor prostaglandin", "Inhibit COX-1", "Inhibit lipoxygenase"],
    a: 0,
    ex: "Fish-oil ω-3 PUFAs (EPA, DHA) shift eicosanoid synthesis from ω-6 to ω-3: TXA₃ is a weak platelet aggregator (weaker than TXA₂) while PGI₃ is a strong anti-aggregator, lowering thrombosis and atherosclerosis risk (Lipid slide p.75). AC77 asked 'what makes fish oil able to reduce atherosclerosis?' and keyed two options: less potent TX and vasodilator PGI₃." }
]);

/* ---------- E · Alcohol ---------- */
CVS.after("E-C1", [
  { id: "E9", src: "AC76", core: false,
    q: "Which of the following is true?",
    o: ["Men have lower Alcohol dehydrogenase activity than women", "20mg% is the maximum legal alcohol level for drivers", "90% of alcohol is excreted through urine, sweat, and breathing", "After one last drink, alcohol concentration continues to increase for 30-60 minutes", "Eating does not help slow alcohol absorption"],
    a: 3,
    ex: "On Alcohol slide p.13, drinks finished within 15–25 min give blood-alcohol curves that keep rising and peak about 30–60 min later, because absorption continues. About 80% of ethanol is oxidized by ADH and 10–20% by CYP2E1 (Alcohol slide p.14), so only a few percent leaves unchanged in urine, sweat and breath. Women, not men, have lower (gastric) ADH activity, and food slows absorption." }
]);

CVS.after("E-C2", [
  { id: "E10", src: "AC78", core: false,
    q: "Which of the following processes occur in the cytosol of a hepatocyte?",
    o: ["Ethanol to acetate by CYP2E1", "Ethanol to acetate by Alcohol dehydrogenase", "Ethanol to acetaldehyde by CYP2E1", "Ethanol to acetaldehyde by Alcohol Dehydrogenase", "Ethanol to acetaldehyde by Catalase"],
    a: 3,
    ex: "ADH oxidizes ethanol to acetaldehyde (NAD⁺ → NADH), mainly in the hepatocyte cytosol (Alcohol slide p.14). CYP2E1 (MEOS) is microsomal (smooth ER), catalase is peroxisomal, and ALDH turns acetaldehyde into acetate; neither ADH nor CYP2E1 makes acetate directly." },
  { id: "E11", src: "AC78 · AC79", core: false,
    q: "Which alcohol metabolite causes cancer?",
    o: ["Alcohol", "Acetaldehyde", "Acetate", "Fatty acid", "Acetyl-CoA"],
    a: 1,
    ex: "Acetaldehyde is the toxic metabolite. People with slow ALDH2 (ALDH2*2) accumulate it even after moderate drinking, and the flushing response is a risk factor for esophageal cancer (Alcohol slides p.19, p.21). Acetate is non-toxic. AC79 asked 'what is the most dangerous metabolite in alcohol metabolism?' and keyed acetaldehyde." },
  { id: "E12", src: "AC78 · AC79", core: false,
    q: "Which of the following situations causes flushing when alcohol is taken?",
    o: ["High ADH and low ALDH", "Low ADH and low ALDH", "High ADH and high ALDH", "High CYP2E1 and low ALDH", "Low CYP2E1 and high ALDH"],
    a: 0,
    ex: "Fast ADH makes acetaldehyde quickly and slow ALDH2 clears it slowly, so acetaldehyde builds up and causes flushing (Alcohol slide p.21, 'Fast ADH, slow ALDH2'). AC78 asked who is most likely to have a hang-over and keyed the same pattern: high alcohol dehydrogenase with low aldehyde dehydrogenase." }
]);

CVS.after("E-C3", [
  { id: "E13", src: "AC79", core: false,
    q: "Which of the following is not related to liver cancer formation in alcoholism?",
    o: ["Acetaldehyde accumulation", "Microbiota compartment changes leading to changes in gut permeability", "Gene susceptibility", "Increased ratio of NADH/NAD⁺ leading to increased fatty acid oxidation", "Formation of reactive oxygen species"],
    a: 3,
    ex: "A high NADH/NAD⁺ ratio slows fatty acid oxidation; that is why alcohol causes hyperlipidemia and fatty liver (Alcohol slide p.24). So 'increased fatty acid oxidation' is false. Acetaldehyde, ROS from induced CYP2E1, gut microbiota/permeability changes and genetic susceptibility all contribute to alcohol-related cancer." }
]);

CVS.after("E-C4", [
  { id: "E14", src: "AC75 · AC77", core: false,
    q: "Which of the following will be least likely found in a healthy man who has had excessive alcohol drinking for 7 years?",
    o: ["Ketoacidosis", "Lactic acidosis", "Hyperuricemia", "Hyperglycemia", "Hyperlipidemia"],
    a: 3,
    ex: "The high NADH/NAD⁺ ratio from ethanol oxidation causes hyperlipidemia, ketoacidosis, hyperuricemia and HYPOglycemia (Alcohol slide p.24), plus lactic acidosis from pyruvate → lactate (Alcohol slide p.27). Gluconeogenesis is blocked, so glucose falls, not rises. AC77 asked the same for one week of binge drinking and keyed hyperglycemia." },
  { id: "E15", src: "AC76", core: false,
    q: "A patient presents with alcoholism accompanied by fatty liver and hypertriglyceridemia. What is the pathophysiology?",
    o: ["Low NADH/NAD⁺ impairs β-oxidation", "High NADH/NAD⁺ impairs β-oxidation", "High NADH/NAD⁺ impairs glycolysis", "High NADH/NAD⁺ impairs glycogenesis", "High NADH/NAD⁺ stimulates glycogenesis"],
    a: 1,
    ex: "ADH and ALDH both make NADH. The high NADH/NAD⁺ ratio slows β-oxidation and favors glycerol-3-P formation, so fatty acids are re-esterified into TG, giving fatty liver and hyperlipidemia (Alcohol slide p.24)." },
  { id: "E16", src: "AC77", core: false,
    q: "If NADH/NAD⁺ ratio increases after drinking ethanol, what will happen?",
    o: ["Inhibit ALDH", "Stimulate MEOS", "Stimulate catalase", "Inhibit production of G3P", "Stimulate pyruvate → lactate"],
    a: 4,
    ex: "A high NADH/NAD⁺ ratio favors reduction of pyruvate to lactate and of OAA to malate (Alcohol slide p.27), causing lactic acidosis and starving gluconeogenesis of substrate. It increases (not decreases) glycerol-3-P from DHAP." },
  { id: "E17", src: "AC76 · AC79", core: false,
    q: "A patient presents in the emergency room with signs of acute alcoholism. Which of the following metabolites is most likely to be significantly increased in this patient due to the altered redox state from ethanol metabolism?",
    o: ["Malic acid", "Oxaloacetic acid", "Pyruvic acid", "Glucose", "Acetyl-CoA"],
    a: 0,
    ex: "High NADH/NAD⁺ reduces OAA to malate and pyruvate to lactate (Alcohol slide p.27), so malate rises while OAA, pyruvate and glucose (from gluconeogenesis) fall. AC76 asked 'which is accumulated in alcoholic patients?' with nearly the same options and keyed malate." }
]);

CVS.after("E-C5", [
  { id: "E18", src: "AC75 · AC76", core: false,
    q: "A man is admitted with blurred vision. He was diagnosed with methanol intoxication and was prescribed medicine A. What is a function of A?",
    o: ["Induces ADH", "Inhibits ADH", "Induces CYP450", "Inhibits CYP450", "Inhibits catalase in peroxisome"],
    a: 1,
    ex: "ADH turns methanol into formaldehyde (then formic acid), which the slide links to metabolic acidosis, retinal damage, blurred vision and blindness (Alcohol slide p.40). 4-methylpyrazole (fomepizole), or ethanol as a competing substrate, blocks ADH so methanol is excreted unchanged. The slide also labels 4-methylpyrazole a CYP2E1 inhibitor, but in methanol poisoning it is given to block ADH. AC75 gave a full methanol case treated with IV ethanol and keyed 'ethanol prevents toxic metabolites by competitively inhibiting alcohol dehydrogenase'." }
]);

/* ---------- M · Mineral ---------- */
CVS.after("M-C1", [
  { id: "M10", src: "AC76", core: false,
    q: "Which of the following is not a function of minerals?",
    o: ["Bone and teeth structure", "Regulate balance in cell", "Regulate body fat and fat mass", "Oxygen carrying capacity", "Act as coenzyme"],
    a: 2,
    ex: "Minerals act as enzyme cofactors (Mg, Cu), regulate acid-base and water balance (Na, K, Cl), support nerve and muscle function, build bone and teeth (Ca, P) and have unique roles such as Fe in heme (Mineral slide p.4). They provide no energy and do not regulate body fat." },
  { id: "M11", src: "AC76 · AC78 · AC79", core: false,
    q: "Which of the following pairs should be eaten together to facilitate absorption?",
    o: ["Iron - Tea", "Iron - Orange", "Zinc - Copper", "Broccoli - Copper", "Magnesium – Copper"],
    a: 1,
    ex: "Vitamin C in orange is a dietary reducing agent that helps iron absorption (Mineral slide p.11). Tea polyphenols lower iron and calcium bioavailability (p.11), and divalent minerals compete with each other, e.g. excess zinc lowers copper absorption (p.9). AC79 asked the same and keyed vitamin D with calcium (Mineral slide p.18); AC76 ('which could be taken together?') keyed black coffee with phosphate, since polyphenols mainly hit iron and calcium." }
]);

CVS.after("M-C2", [
  { id: "M12", src: "AC78", core: false,
    q: "A 40-year-old woman has been diagnosed with parathyroid carcinoma with high production of parathyroid hormone. Her blood has been analyzed for levels of calcium and the active form of vitamin D. What do you expect from the results?",
    o: ["PTH overstimulation", "High active vitamin D, high Ca²⁺ level", "Normal active vitamin D, high Ca²⁺ level", "High active vitamin D, low Ca²⁺ level", "Normal active vitamin D, low Ca²⁺ level"],
    a: 1,
    ex: "PTH acts on the kidney to raise Ca²⁺ reabsorption and calcitriol production, and on bone to release minerals; calcitriol increases intestinal Ca²⁺ absorption (Mineral slide p.21). Excess PTH therefore gives high calcitriol and hypercalcemia (hyperparathyroidism is a listed cause, Mineral slide p.24)." },
  { id: "M13", src: "AC78 · AC79", core: false,
    q: "Which of the following is not the role of calcium?",
    o: ["Second messenger", "Coagulation factor", "Maintenance of cell membrane permeability", "Osmotic equilibrium", "Nerve impulse transmission"],
    a: 3,
    ex: "Calcium functions: bone and teeth (hydroxyapatite), cell membrane permeability, muscle contraction, nerve impulse transmission, coagulation factor and second messenger (Mineral slide p.19). Osmotic equilibrium is a sodium function (Mineral slide p.38). AC79 asked the same and keyed 'maintenance of osmolarity equilibrium'." },
  { id: "M14", src: "AC76 · AC79", core: false,
    q: "Which condition is most commonly found in patients with end-stage renal disease (ESRD)?",
    o: ["Hyponatremia", "Hypokalemia", "Hypophosphatemia", "Hypomagnesemia", "Hypocalcemia"],
    a: 4,
    ex: "In CKD the kidney retains phosphate; hyperphosphatemia induces FGF23 and calcitriol falls, so intestinal Ca²⁺ absorption drops and calcium falls (Mineral slides p.24, p.29). K⁺, phosphate and Mg are retained, not low. AC76 asked 'which is a consequence of renal failure?' and keyed hyperkalemia (renal failure is a listed cause, Mineral slide p.48); hypocalcemia was also among its options and is equally true." },
  { id: "M15", src: "AC76 · AC78", core: false,
    q: "Excessive uptake of which of the following minerals causes cardiac arrhythmia and renal failure?",
    o: ["Zinc, Iron", "Potassium, Magnesium", "Potassium, Phosphate", "Selenium, Potassium", "Sodium, Calcium"],
    a: [1, 2],
    flag: "AC76 key marks C only. Mineral slide p.12 names phosphorus AND magnesium as minerals whose intake must be controlled when kidney function fails, and p.48 gives hyperkalemia → cardiac arrest, so B is equally supported. Accept B and C. AC78 asked about end-stage kidney disease with other options and keyed potassium and sodium.",
    ex: "When the kidneys fail, minerals normally excreted in urine accumulate: phosphorus and magnesium must be restricted (Mineral slide p.12), and hyperkalemia causes muscle weakness and cardiac arrest (Mineral slide p.48). Zinc, iron, selenium and calcium are not the usual problem." }
]);

CVS.after("M-C4", [
  { id: "M16", src: "AC76", core: false,
    q: "A male patient is being treat with a “Phlebotomy”. What mineral does this man have in excess?",
    o: ["Copper", "Iron", "Zinc", "Magnesium", "Calcium"],
    a: 1,
    ex: "Hemochromatosis (iron overload, e.g. HFE C282Y with hepcidin deficiency) is treated by removing iron-rich blood (phlebotomy) in the primary form and with an iron chelator (deferoxamine) in the transfusion-related secondary form (Mineral slides p.57, p.60)." },
  { id: "M17", src: "AC77 · AC78", core: false,
    q: "A patient is taking iron supplements, and a laboratory analysis of iron-related parameters has been conducted. Determine which set of findings would raise concerns regarding potential issues with iron supplementation.",
    o: ["Low ferritin and transferrin saturation, high TIBC", "Low ferritin, high transferrin saturation, and TIBC", "Low transferrin saturation and TIBC, high ferritin", "Low TIBC, high ferritin, and transferrin saturation", "Low TIBC and transferrin saturation, high ferritin"],
    a: 3,
    ex: "Iron overload shows high serum ferritin, high serum iron and high transferrin saturation (Mineral slide p.57), with TIBC low. Low ferritin with high TIBC is iron deficiency (Mineral slide p.56). AC77 asked about heavy Fe intake and keyed 'low transferrin, high ferritin'." },
  { id: "M18", src: "AC79", core: false,
    q: "Which of the following is correct regarding iron metabolism?",
    o: ["Iron content is mainly controlled via biliary excretion.", "When iron is low in blood, TIBC also decreases.", "Problems in the distal part of small intestine may cause iron malabsorption.", "Ingestion of proton pump inhibitors decrease gastric acid secretion, which lessens iron absorption."],
    a: 3,
    ex: "Gastric acid dissolves minerals and improves iron solubility; reduced stomach acid (old age, antacids, and likewise PPIs) lowers mineral bioavailability (Mineral slide p.11). Iron is absorbed in the duodenum with duodenal ferrireductase (p.11), body iron is controlled at absorption rather than by biliary excretion, and TIBC rises when iron is low." }
]);

CVS.after("M-C5", [
  { id: "M19", src: "AC77", core: false,
    q: "A man has a defect in ATP7B, high mineral accumulation in liver and brain. What substance is present in low concentration in blood?",
    o: ["Fe, Zn", "K, Fe", "Zn, Cu", "Fe, Cu", "Cu, Ceruloplasmin"],
    a: 4,
    ex: "ATP7B loads copper onto apoceruloplasmin and excretes copper into bile (Mineral slide p.63). In Wilson disease copper builds up in liver, brain and cornea, while serum ceruloplasmin is low (Mineral slide p.65); ceruloplasmin carries 90% of plasma copper, so total serum copper is low too." },
  { id: "M20", src: "AC79", core: false,
    q: "Which symptom or sign is NOT found in Wilson’s disease?",
    o: ["Eye defect", "Muscle cramps", "Liver dysfunction", "Brain degeneration", "K-f ring"],
    a: 1,
    ex: "Wilson disease deposits copper mainly in liver (liver damage), brain (degeneration) and cornea (Kayser-Fleischer ring) (Mineral slide p.65). Muscle cramps are not a feature." }
]);

CVS.after("M-C6", [
  { id: "M21", src: "AC76 · AC78 · AC79", core: false,
    q: "A patient underwent surgery. Unfortunately, her wounds are not healed properly. The patient has a deficiency in which of the following elements?",
    o: ["Zinc", "Copper", "Iron", "Selenium", "Magnesium"],
    a: 0,
    ex: "Zinc is needed for collagen formation and as a cofactor for many enzymes (Mineral slide p.68); deficiency gives poor wound healing and skin rash/dermatitis. AC76 asked 'which mineral is associated with wound healing?' and AC79 'inadequate ingestion of which mineral may lead to skin rash and inflammation?'; both keyed zinc." }
]);

/* ---------- W · Water-soluble vitamins ---------- */
CVS.after("W-C1", [
  { id: "W17", src: "AC77", core: false,
    q: "Which test should be performed in patients whose symptoms are nail bleed, hemorrhage?",
    o: ["Glutathione reductive activity", "Tryptophan loading test", "Histidine loading test", "Schilling test", "Ascorbic saturation test"],
    a: 4,
    ex: "Bleeding under the nails and other hemorrhages suggest vitamin C deficiency, checked with the ascorbic acid saturation (loading) test: give excess vitamin C and measure the urinary output; low excretion means deficiency (Water-soluble vit slides p.6, p.83). Tryptophan loading tests B6 (p.6), glutathione reductase B2, histidine loading folate, and the Schilling test B12 absorption." }
]);

CVS.after("W-C2", [
  { id: "W18", src: "AC77", core: false,
    q: "Deficiency of Vitamin B1 exhibits fatigue and muscle cramp. Which of the following accumulate?",
    o: ["Pyruvic acid", "Isocitric acid", "Oxaloacetic acid", "Succinate acid", "Malic acid"],
    a: 0,
    ex: "TPP is the coenzyme of pyruvate dehydrogenase (Water-soluble vit slide p.12). Without it pyruvate cannot become acetyl-CoA, so pyruvate and lactate build up; blood [pyruvate + lactate] is a B1 status test (Water-soluble vit slide p.18)." },
  { id: "W19", src: "AC77", core: false,
    q: "Which of the following is deficient in patients whose symptoms are cardiomyopathy, edema?",
    o: ["Thiamine", "Riboflavin", "Niacin", "Pyridoxine", "Cobalamin"],
    a: 0,
    ex: "Wet beriberi (thiamine deficiency): dilated cardiomyopathy, high-output heart failure, pitting edema, dyspnea and tachypnea, with rapid response to B1 (Water-soluble vit slide p.15)." },
  { id: "W20", src: "AC78 · AC79", core: false,
    q: "A 30-year-old patient comes with confusion; ataxia and jerky eyes are also presented. Which enzyme cannot work in this patient’s condition?",
    o: ["Acetyl-CoA carboxylase", "α-ketoglutarate dehydrogenase", "Alanine transaminase", "ALA synthase", "Aspartate aminotransferase"],
    a: 1,
    ex: "Confusion + ataxia + ophthalmoplegia/jerky eyes = Wernicke encephalopathy from thiamine deficiency (Water-soluble vit slide p.17). TPP is needed by pyruvate dehydrogenase, α-ketoglutarate dehydrogenase, branched-chain keto-acid dehydrogenase and transketolase (Water-soluble vit slide p.12). ACC needs biotin; ALT, AST and ALA synthase need PLP (B6). AC79 gave a longer beriberi + Wernicke-Korsakoff case and keyed pyruvate dehydrogenase; its 'alpha-ketoglutarate decarboxylase' option is the same TPP-dependent step." }
]);

CVS.after("W-C3", [
  { id: "W21", src: "AC76", core: false,
    q: "A male patient presented with a red, flaky skin with rash on the face, feet, and hands along with an area of discoloration that ranges from red to brown. The patient also experience diarrhea, mood swing, restlessness and delusions. Which of the following nutrients is likely to be deficient in this patient?",
    o: ["Thiamine", "Riboflavin", "Niacin", "Folate", "Cobalamin"],
    a: 2,
    ex: "Photosensitive dermatitis with pigmentation, diarrhea and mental changes are the 3 Ds of pellagra, niacin (B3) deficiency (Water-soluble vit slides p.33 onward)." },
  { id: "W22", src: "AC79", core: false,
    q: "A patient complains about having a bad rash around the neck, profuse diarrhea and loss of memory. Further diagnosis reveals that she has problems with tryptophan transport in the small intestine. In addition to tryptophan supplementation, which vitamin should be administered with?",
    o: ["Vitamin B1", "Vitamin B2", "Vitamin B3", "Vitamin B6", "Vitamin B12"],
    a: 2,
    ex: "Hartnup disease is a defect in intestinal and renal reabsorption of tryptophan, so less tryptophan is available to make niacin, giving pellagra (rash around the neck, diarrhea, dementia) (Water-soluble vit slide p.33). Give niacin (B3)." }
]);

CVS.after("W-C4", [
  { id: "W23", src: "AC76", core: false,
    q: "Which of the following is a component in egg white which, in large amount, could lead to “egg white syndrome” found especially in bodybuilders?",
    o: ["Choline", "Biotin", "Avidin", "Pantothenic acid", "Cobalamin"],
    a: 2,
    ex: "Raw egg white contains avidin, which binds biotin and blocks its absorption; volunteers eating 12 raw egg whites a day developed biotin deficiency (scaly dermatitis, fatigue, muscle pain, anemia) (Water-soluble vit slide p.52)." },
  { id: "W24", src: "AC77 · AC78", core: false,
    q: "Patient with tuberculosis is prescribed isoniazid and rifampicin. Which of the following processes is not affected?",
    o: ["Glycine + Succinyl-CoA → Gamma-aminolevulinic acid", "N-formylkynurenine → Kynurenine", "Glutamate → Gamma-aminobutyric acid", "Aspartate + Alpha-ketoglutarate → Oxaloacetate + Glutamate", "Alanine + Alpha-ketoglutarate → Pyruvate + Glutamate"],
    a: 1,
    ex: "Isoniazid causes B6 (PLP) deficiency. PLP is the cofactor of ALA synthase (heme), glutamate decarboxylase (GABA), AST and ALT (Water-soluble vit slide p.45). N-formylkynurenine → kynurenine is a formamidase step that does not use PLP. AC77 asked 'a TB patient on INH: what will happen?' with no key highlighted; of its options, glutamate → GABA is the PLP-dependent step that fails." },
  { id: "W25", src: "AC79", core: false,
    q: "A patient comes to the doctor with irritability, seizures and peripheral neuropathy. Blood test reveals hypochromic microcytic anemia. Past history taking reveals isoniazid intake for treating tuberculosis. The patient is lacking in a certain vitamin. Which is true in patients with this vitamin deficiency?",
    o: ["Increase in orotate", "Increase in formiminoglutamate", "Increase in homocysteine", "Decrease in globin synthesis", "Decrease in niacytin"],
    a: 2,
    flag: "AC79 key marks D (decrease in globin synthesis). B6 (PLP) is the cofactor of ALA synthase, so B6 deficiency lowers HEME, not globin, synthesis (Water-soluble vit slides p.45, p.73). PLP is also needed to turn homocysteine + serine into cystathionine (Amino slide p.76), so homocysteine rises. Lecture answer: C.",
    ex: "Isoniazid + irritability, seizures (↓ GABA), peripheral neuropathy and microcytic hypochromic anemia (↓ heme) = B6 deficiency (Water-soluble vit slides p.45, p.73). Homocysteine accumulates because its B6-dependent conversion to cystathionine slows (Amino slides p.76, p.78). FIGLU rises in folate deficiency, orotate in UMP synthase defects, and niacytin is the bound niacin of cereals." }
]);

CVS.after("W-C5", [
  { id: "W26", src: "AC79", core: false,
    q: "A neonatal baby is born with red lumps on lower back <span class=\"muted\">[photo: newborn with a sac-like swelling over the lower spine]</span>. Which vitamin may the mother lack?",
    o: ["Thiamine", "Niacin", "Folate", "Cobalamin", "Riboflavin"],
    a: 2,
    ex: "A swelling over the lower spine at birth is a neural tube defect (spina bifida/myelomeningocele). Folate deficiency in pregnancy causes abortion, prematurity, fetal malformation and neural tube defects (Water-soluble vit slide p.59)." },
  { id: "W27", src: "AC79", core: false,
    q: "A patient who has been eating a lot of sushi lately comes to the doctor from general weakness and paleness of skin. She has an organism like this picture <span class=\"muted\">[photo: a long, flat, segmented worm (tapeworm)]</span> in her stool. Blood test reveals that she has macrocytic anemia. Which factors should be elevated in her blood test?",
    o: ["Propionyl CoA", "Cystathionine", "Pyruvate", "Lactate", "Methylmalonic acid"],
    a: 4,
    ex: "Raw fish can carry the fish tapeworm (Diphyllobothrium latum), which uses up vitamin B12 in the gut (Water-soluble vit slides p.65, p.71). B12 deficiency blocks methylmalonyl-CoA mutase, so methylmalonic acid (MMA) rises; MMA separates B12 from folate deficiency (Water-soluble vit slide p.73)." }
]);

CVS.after("W-C6", [
  { id: "W28", src: "AC76 · AC77", core: false,
    q: "A 73-year-old woman comes to the physician because of a 2-month history of diffuse weakness and tingling of her arms and legs. Neurologic examination shows weakness of the extensor and flexor muscles of the lower extremities. Knee- and ankle-deep tendon reflexes are exaggerated. Sensation to vibration and position is decreased in all extremities, but the decrease is more prominent in the lower extremities than in the upper extremities. Blood test reveals elevated level of methyl malonic acid. This patient most likely has a deficiency of which of the following vitamins?",
    o: ["Niacin", "Thiamine", "Riboflavin", "Pyridoxine", "Cyanocobalamin"],
    a: 4,
    ex: "High methylmalonic acid with neurologic signs (weakness, brisk reflexes, loss of vibration and position sense) = vitamin B12 deficiency; folate deficiency raises homocysteine but not MMA and has no neurologic sequelae (Water-soluble vit slide p.73). AC76 also gave macrocytic anemia (MCV 120 fL) with hypersegmented neutrophils and reduced touch sensation, and AC77 hypersegmented neutrophils with MCV &gt; 100; both keyed cobalamin." },
  { id: "W29", src: "AC79", core: false,
    q: "A patient comes to the doctor with the chief complaint of weakness. Laboratory results reveal macrocytic anemia in the blood while the methylmalonic acid level in the urine is normal. Which substance should be decreased in the blood?",
    o: ["Cysteine", "Thymine", "Threonine", "Adenosine", "Histidine"],
    a: 1,
    ex: "Macrocytic anemia with normal MMA points to folate rather than B12 deficiency (Water-soluble vit slide p.73). Folate (5,10-methylene-THF) is needed for dUMP → dTMP, so thymine nucleotides for DNA fall (Water-soluble vit slide p.58; Amino slide p.56)." }
]);

CVS.after("W-C7", [
  { id: "W30", src: "AC76", core: false,
    q: "A body of a 5-year-old girl is found in a moat. An autopsy shows that she has a distorted bone, but surprisingly, there is no bone fracture. Further laboratory examination is done and hydroxyproline and hydroxylysine deficiency in collagen is found. Which of the following nutrients is likely to be deficient in this patient?",
    o: ["Vitamin B1", "Vitamin B3", "Vitamin B9", "Vitamin C", "Vitamin D"],
    a: 3,
    ex: "Vitamin C (with Fe²⁺ and O₂) is the cofactor for protocollagen proline hydroxylase and lysine hydroxylase (Water-soluble vit slide p.78), so low hydroxyproline/hydroxylysine means scurvy. In children scurvy causes limb pain from subperiosteal hemorrhage and scorbutic beads at the costochondral junctions (Water-soluble vit slide p.81)." },
  { id: "W31", src: "AC78 · AC79", core: false,
    q: "A 70-year-old man notices that a bruise he received 3 weeks ago is not resolving. He also has a burn from an oven from 6 weeks ago, which is still slowly healing. On physical examination, he has swollen gums, minute hemorrhages around hair follicles, and splinter hemorrhages in the nail beds. Which of the following enzymes should also be impaired in this patient?",
    o: ["Prolyl hydroxylase", "Pyruvate dehydrogenase", "Cystathionine synthase", "Acetyl-CoA carboxylase", "Thymidylate synthase"],
    a: 0,
    flag: "AC79 asked the same (pallor, easy fatigue, red skin spots, inflamed gums) and its key marks transketolase, a thiamine enzyme. Water-soluble vit slide p.78 makes vitamin C the cofactor of protocollagen proline and lysine hydroxylases, so in the AC79 option list the lecture answer is lysine hydroxylase.",
    ex: "Slow-healing wounds, swollen gums and perifollicular and nail-bed hemorrhages = scurvy (Water-soluble vit slides p.80–81). Vitamin C keeps the Fe²⁺ of prolyl and lysyl hydroxylases reduced so collagen can be hydroxylated (Water-soluble vit slide p.78)." }
]);

/* ---------- F · Fat-soluble vitamins ---------- */
CVS.after("F-C2", [
  { id: "F10", src: "AC76", core: false,
    q: "Which of the following supplement helps rod cell and cone cell to function properly?",
    o: ["Ascorbic acid", "Phylloquinone", "Retinol", "Tocopherol", "Calciferol"],
    a: 2,
    ex: "Retinol (vitamin A) is oxidized to retinal; 11-cis-retinal bound to opsin in the photoreceptors generates the nerve impulse for vision, and deficiency causes night blindness (Fat-soluble vit slides p.10–11)." }
]);

CVS.after("F-C3", [
  { id: "F11", src: "AC75", core: false,
    q: "Deficiency of which of the following is associated with xerophthalmia, conjunctiva xerosis and hyperkeratinosis?",
    o: ["Biotin", "Niacin", "Ascorbic acid", "Retinoic acid", "Pyridoxamine"],
    a: 3,
    ex: "Without retinoic acid (RA) signaling, epithelia undergo squamous metaplasia and make keratin, becoming hard and dry: conjunctival xerosis, Bitot's spots and keratomalacia in the eye, and follicular keratosis in the skin (Fat-soluble vit slides p.17, p.20). Retinoic acid is the only vitamin A form listed." }
]);

CVS.after("F-C5", [
  { id: "F12", src: "AC76", core: false,
    q: "Which of the following supplement should be provided to the newborn to prevent hemorrhage?",
    o: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin E", "Vitamin K"],
    a: 4,
    ex: "Vitamin K deficiency causes abnormal clotting and bleeding; newborns are given a vitamin K shot to prevent hemorrhagic disease of the newborn (Fat-soluble vit slide p.33)." },
  { id: "F13", src: "AC77 · AC78", core: false,
    q: "A newborn baby presented with a large purple bruise and bleeding at the injection sites of the first dose of hepatitis B vaccine. What is a possible cause of the manifestations?",
    o: ["Immature development of gut bacteria", "Vitamin A deficiency", "Vitamin D deficiency", "Excess vitamin A from the diet", "Limited sunlight exposure"],
    a: 0,
    ex: "Bleeding in a newborn = vitamin K deficiency (hemorrhagic disease of the newborn, Fat-soluble vit slide p.33). Part of our vitamin K is made by intestinal bacteria (Fat-soluble vit slide p.34), which a newborn does not have yet. AC77 asked (in Thai) about a man with bruises who was taking warfarin plus antibiotics and keyed 'interrupted gut microflora': antibiotics remove the K-producing bacteria on top of warfarin's block of the vitamin K cycle." }
]);

/* ---------- O · Organ metabolism ---------- */
CVS.after("O-C1", [
  { id: "O13", src: "AC77", core: false,
    q: "What occurs in fast state?",
    o: ["Lipogenesis", "Glycogenesis", "Protein synthesis", "Glycogenolysis"],
    a: 3,
    ex: "Between meals, hepatic glycogenolysis (major) plus hepatic gluconeogenesis and adipose FFA release (minor) keep fuel supplied, driven by glucagon and epinephrine (Organ metab p.48). Lipogenesis, glycogenesis and protein synthesis are insulin-driven fed-state processes." },
  { id: "O14", src: "AC78", core: false,
    q: "A man has fasted for 4 days; still, his blood sugar level is normal. Which of the following mechanisms leads to the phenomenon?",
    o: ["Glycogenolysis", "Gluconeogenesis", "Glycogenesis", "Ketogenesis", "Ketoacidosis"],
    a: 1,
    ex: "Glycogen reserves are depleted after about day 1, so by day 4 blood glucose is maintained by hepatic gluconeogenesis from lactate, alanine, glycerol and propionyl-CoA (Organ metab p.48), with renal gluconeogenesis added in later phases (Carb slide p.55). Ketogenesis spares glucose but does not make it." },
  { id: "O15", src: "AC78", core: false,
    q: "In a fast strike, a protester had fasted for 2 weeks. After 2 weeks of starvation, Blood Urine Nitrogen (BUN) decreased. What was the cause of this?",
    o: ["Decrease in gluconeogenesis", "Decrease in lipolysis", "Decrease in glycolysis", "Decrease in ketogenesis", "Enhanced in glycogenolysis"],
    a: 0,
    ex: "After about day 3, ketone bodies become the main fuel for the brain (Organ metab p.48), which lowers glucose demand and so the need for gluconeogenesis (Lipid slide p.64). Less muscle protein is broken down for gluconeogenesis, so less urea is made and BUN falls." },
  { id: "O16", src: "AC75", core: false,
    q: "Which of the following is the most abundant fuel stored in the human body?",
    o: ["Glycogen", "Glycolipid", "Triglyceride", "Cholesterol", "Phospholipid"],
    a: 2,
    ex: "For long-term storage, animals keep fatty acids as triacylglycerol droplets in adipocytes; fat is the more efficient store and lasts almost a month, while glycogen lasts about a day (Intro slide p.49)." },
  { id: "O17", src: "AC78 · AC79", core: false,
    q: "Which of the following is not the consequence of consuming a ketogenic diet?",
    o: ["Glycogenesis", "Lipolysis", "Ketogenesis", "Gluconeogenesis", "Ketolysis"],
    a: 0,
    ex: "A ketogenic (very low-carbohydrate, high-fat) diet keeps insulin low and glucagon high, like fasting: lipolysis, hepatic ketogenesis, ketolysis in extrahepatic tissues, and gluconeogenesis for glucose-dependent cells (Organ metab p.48). With almost no carbohydrate to store, glycogenesis is not stimulated (it is a fed-state process, Organ metab p.42)." },
  { id: "O18", src: "AC77 · AC78", core: false,
    q: "Which is correct when starving for 2 weeks?",
    o: ["The brain uses fatty acid.", "The liver uses ketone bodies.", "High insulin/glucagon ratio.", "Muscle uses glucose.", "Red blood cells use glucose."],
    a: 4,
    ex: "RBCs have no mitochondria, so they cannot use ketone bodies and keep using glucose even in prolonged starvation (Organ metab p.48). The brain switches to ketone bodies, not fatty acids; the liver makes ketones but cannot use them (no SCOT, Lipid slide p.64); insulin/glucagon is low; muscle runs on fatty acids. AC77 asked the same for 1 week of starvation and keyed 'muscle uses fatty acid'; its option 'kidney releases glucose' is also true then (renal gluconeogenesis, Carb slide p.55)." },
  { id: "O19", src: "AC75 · AC77 · AC78 · AC79", core: false,
    q: "A 50-year-old man slept for 8 hours then went for a jogging for 1 hour. Which of the following is true?",
    o: ["The brain uses glucose as the main fuel", "The heart uses ketone as the main fuel", "Kidneys use ketone bodies as the main fuel", "Muscle uses lactate as the main fuel", "Cori cycle transport increased. Muscles and the liver are more metabolically interlinked."],
    a: 0,
    flag: "AC78/AC79 key marks B (the heart uses ketone as the main fuel). After only an overnight fast ketone bodies are still low; they become a main fuel after about 3 days of starvation, and the brain still runs on glucose (Organ metab p.41, p.48). AC77's version keyed 'brain uses glucose' (plus 'liver uses fatty acid') and AC75's keyed 'cardiac muscle uses fatty acid'. Lecture answer here: A.",
    ex: "After an overnight fast, hepatic glycogenolysis keeps blood glucose up and the brain, which stores no fuel, keeps using glucose (Organ metab p.41, p.48). Steady jogging is aerobic: muscle and heart burn fatty acids and glucose, so lactate and the Cori cycle are not dominant." },
  { id: "O20", src: "AC77", core: false,
    q: "What is the primary metabolic result of eating pasta (Carbohydrate loading) in the human body?",
    o: ["Stimulate glycogenesis in liver", "Stimulate glycolysis in liver", "Stimulate fatty acid oxidation in muscle", "Increase gluconeogenesis in kidney", "Promote ketogenesis in adipose tissue"],
    a: [0, 1],
    flag: "AC77 key marks B only. Organ metab p.42 lists both ↑ glycogenesis and ↑ glycolysis in the fed state, so A is equally supported (carbohydrate loading is classically used to fill glycogen stores). Accept A and B.",
    ex: "A carbohydrate meal raises insulin: the liver increases glucose phosphorylation, glycogenesis, glycolysis, PPP and fatty acid synthesis, and decreases gluconeogenesis and glycogenolysis (Organ metab p.42). Fatty acid oxidation, gluconeogenesis and ketogenesis are fasting pathways, and adipose tissue does not make ketone bodies." }
]);

CVS.after("O-C2", [
  { id: "O21", src: "AC76", core: false,
    q: "Your mother told you that you were starting to get fat, so you decided to practice basketball. Which of the following biochemical changes are observed in your muscle some minutes after you begin playing?",
    o: ["A high ratio of ATP to ADP when compared the resting state", "A decreased oxygen consumption as a consequence of an increasing in anaerobic glycolysis.", "An increased formation of lactate from pyruvate.", "An increased formation of phosphocreatine from creatine in muscle tissue.", "A decreased consumption of fatty acids because of a decrease in beta-oxidation."],
    a: 2,
    ex: "In the first minutes of intense exercise ATP demand outruns O₂ delivery, so muscle relies on anaerobic glycolysis and reduces pyruvate to lactate to regenerate NAD⁺ (Organ metab p.47). ATP/ADP falls, O₂ consumption rises, phosphocreatine is used up rather than made, and β-oxidation increases." },
  { id: "O22", src: "AC78 · AC79", core: false,
    q: "What happens mainly when a man runs 400 meters for 90 seconds?",
    o: ["Lactate oxidation", "Anaerobic metabolism from glycogen", "Aerobic beta-oxidation", "Liver produces ketone", "Fatty acid from muscle"],
    a: 1,
    ex: "After the first seconds (stored ATP and phosphocreatine), an all-out run of 1–2 minutes depends on anaerobic glycolysis from muscle glycogen, producing lactate. Aerobic fat oxidation is too slow for this rate of ATP use and dominates only in long, moderate exercise (Organ metab p.47)." },
  { id: "O23", src: "AC78 · AC79", core: false,
    q: "A 10-year-old boy normally looks healthy. He cannot perform any heavy exercise since he easily develops fatigue, painful cramps, weakness, and sometimes myoglobinuria. He has a better tolerance for aerobic exercise such as walking and slow jogging. He never shows any symptoms of trembling, sweating, anxiety, or fast heartbeating after the overnight sleep. Which of the following processes is most likely a deficit in this patient?",
    o: ["Muscle glycolysis", "Muscle beta-oxidation", "Liver gluconeogenesis", "Adipose tissue lipolysis", "Muscle glycogenolysis"],
    a: [0, 4],
    ex: "Cramps, weakness and myoglobinuria with strenuous exercise, normal blood glucose after fasting and better tolerance of light aerobic exercise fit McArdle disease (GSD V): skeletal muscle glycogen phosphorylase deficiency, so muscle cannot break glycogen down to feed glycolysis (flat venous lactate curve) (Organ metab p.53). The AC78/AC79 key marks both muscle glycolysis and muscle glycogenolysis; glycogenolysis is the primary defect." }
]);

CVS.after("O-C3", [
  { id: "O24", src: "AC79", core: false,
    q: "A baby with jaundice comes to the doctor with light clay color stool and milk tea urine. Blood test shows elevated direct bilirubin. What might be the cause?",
    o: ["Lead poisoning", "Bile duct obstruction", "Vitamin B6 defect", "Liver dysfunction", "Uroporphyrinogen decarboxylase deficiency"],
    a: 1,
    flag: "No key is highlighted for this item in the AC75–79 compilation; the answer is taken from Organ metab p.21 (stone in the bile duct → cholestasis with tea-colored urine and light clay-colored stool).",
    ex: "Raised direct (conjugated) bilirubin with pale clay-colored stool and dark tea-colored urine means bilirubin is conjugated but cannot reach the gut: bile duct obstruction (cholestasis) (Organ metab p.21). Lead poisoning, B6 deficiency and uroporphyrinogen decarboxylase deficiency affect heme synthesis and do not raise conjugated bilirubin." }
]);

CVS.after("O-C4", [
  { id: "O25", src: "AC76 · AC79", core: false,
    q: "What is going to happen if glucose-6-phosphatase is deficient?",
    o: ["Accumulation of glycogen in liver", "Accumulation of unbranched glycogen in liver", "Accumulation of glycogen in muscle", "Accumulation of unbranched glycogen in muscle", "Hypoglycemia due to liver is unable to release glucose"],
    a: [0, 4],
    flag: "AC76/AC79 key marks E only. Organ metab p.53 describes von Gierke disease (G6Pase deficiency) with severe fasting hypoglycemia AND ↑↑ glycogen in liver and kidneys, so A is also correct. Accept A and E.",
    ex: "Glucose-6-phosphatase is the last step for releasing free glucose from the liver (Carb slide p.53). Without it the liver cannot release glucose, so there is severe fasting hypoglycemia, ↑ lactate, ↑ TG, ↑ uric acid, and normally structured glycogen piling up in liver and kidneys with hepatomegaly (Organ metab p.53). Muscle never had G6Pase (Carb slide p.46)." },
  { id: "O26", src: "AC75 · AC78", core: false,
    q: "Hyperuricemia can result from a deficiency of which enzyme?",
    o: ["PRPP synthase", "Xanthine oxidase", "Glucose 6-phosphatase", "PRPP amidotransferase", "Glucose 6-phosphate dehydrogenase"],
    a: 2,
    ex: "Von Gierke disease (G6Pase deficiency) raises uric acid (gout) along with lactate and TG (Organ metab p.53): trapped G6P feeds the PPP and purine synthesis, and lactate competes with urate for renal excretion. Xanthine oxidase deficiency would lower uric acid; PRPP synthase over-activity, not deficiency, causes gout." }
]);
