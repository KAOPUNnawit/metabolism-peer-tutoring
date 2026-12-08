/* Short concept cards: each card's body is written here as arrow chains and brief bullets.
   Loaded last (data/sections.json), so it rebuilds the html of every card listed below.
   The card's figures and flow widgets are taken from its original html in the section file;
   the text there is superseded. Block syntax (one string per block):
     '> A → B → C'      cause → effect chain          '- text'   bullet (consecutive bullets form one list)
     '## Heading'        small group label            '! text'   exam trap / past-paper note
     '| a | b |'         table row (first row = head)  '= text'   centered equation
     '@F1' '@F2'         place that figure here; figures not placed go to a column beside the text
     '@X1'               place that flow widget        {{...}}    cloze blank (keep 3–8 per card, key ideas only)
     '@flow:name'        an interactive chart from src/flows.js
     '---'               what follows goes full width under the text and figure columns 
     Sub-points: 'Head:\n- point\n- point' in any block or table cell puts each point on its own line under the head.
     One fact per line: never join separate facts with ' · ' (node check.js rejects it). */
(function () {
  var C = window.CVS, byId = {};
  C.sections.forEach(function (s) { s.items.forEach(function (it) { byId[it.id] = it; }); });
  function inl(t) { return C.sub(C.cloze(String(t)).replace(/(→|↔|⇄)/g, '<span class="lt-ar">$1</span>')); }
  function render(blocks, F, X) {
    var out = [], main = out, below = null, ul = null, tb = null, used = {};
    function flush() {
      if (ul) { out.push('<ul class="lt-pts">' + ul.join('') + '</ul>'); ul = null; }
      if (tb) {
        out.push('<div class="tblwrap"><table class="lt-tbl"><thead><tr>' + tb[0].map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
          tb.slice(1).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + inl(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>');
        tb = null;
      }
    }
    blocks.forEach(function (b) {
      b = b.replace(/<(?![A-Za-z\/!])/g, '&lt;');
      var k = b.slice(0, 2), t = b.slice(2);
      if (k === '- ') { if (tb) flush(); (ul = ul || []).push('<li>' + inl(t) + '</li>'); return; }
      if (b[0] === '|') { if (ul) flush(); (tb = tb || []).push(b.replace(/^\| *| *\| *$/g, '').split(/ *\| */)); return; }
      flush();
      if (b === '---') { below = []; out = below; return; }
      if (k === '> ') out.push('<div class="lt-chain">' + inl(t) + '</div>');
      else if (b.slice(0, 3) === '## ') out.push('<h4 class="lt-h">' + b.slice(3) + '</h4>');
      else if (k === '! ') out.push('<div class="lt-trap">' + inl(t) + '</div>');
      else if (k === '= ') out.push('<div class="eqn">' + inl(t) + '</div>');
      else if (/^@F\d+$/.test(b)) { var i = +b.slice(2) - 1; if (!F[i]) throw new Error('no figure ' + b); used[i] = 1; out.push(F[i]); }
      else if (/^@flow:\w+$/.test(b)) out.push('<div class="flowx" data-flow="' + b.slice(6) + '"></div>');
      else if (/^@X\d+$/.test(b)) { var j = +b.slice(2) - 1; if (!X[j]) throw new Error('no flow ' + b); out.push(X[j]); }
      else out.push('<div class="lt-p">' + inl(b) + '</div>');
    });
    flush();
    var rest = F.filter(function (f, i) { return !used[i]; });
    var text = '<div class="lt">' + main.join('') + '</div>';
    var top = rest.length ? '<div class="two lt-two">' + text + '<div class="lt-figs">' + rest.join('') + '</div></div>' : text;
    return below ? '<div class="lt">' + top + below.join('') + '</div>' : top;
  }
  C.short = function (id, blocks, opt) {
    var it = byId[id];
    if (!it || it.t !== 'c') throw new Error('short(): no concept ' + id);
    var F = [], X = [];
    String(it.html).replace(/<details\b[\s\S]*?<\/details>|<figure\b[\s\S]*?<\/figure>/g, function (m) { if (/^<figure/.test(m) || /<figure\b/.test(m)) F.push(m); return m; });
    String(it.html).replace(/<div class="flowx"[^>]*><\/div>/g, function (m) { X.push(m); return m; });
    if (opt && opt.drop) F = F.filter(function (f, i) { return opt.drop.indexOf(i + 1) < 0; });
    it.html = render(blocks, F, X);
  };
})();
var S_ = CVS.short;

/* ---------- I · Introduction to Metabolism ---------- */
S_('I-C1', [
  '= ΔG = ΔH − TΔS',
  '- ΔG &lt; 0 = {{exergonic}} (spontaneous)',
  '- ΔG &gt; 0 = {{endergonic}} (needs coupling)',
  '> Enzyme → lowers {{activation energy}} → speeds rate without changing ΔG, ΔH, or ΔS',
  '> Unfavorable reaction (ΔG &gt; 0) + favorable reaction (ΔG &lt; 0) → {{additive}} net ΔG &lt; 0',
  '! Exothermic (ΔH &lt; 0) alone does NOT guarantee spontaneity — check {{free energy}}'
]);
S_('I-C2', [
  '| Carrier | Group carried | Primary role |',
  '| ATP | terminal phosphate | ~30 kJ/mol (ADP+Pi) or ~{{100 kJ/mol}} (AMP+2Pi) |',
  '| NADH | 2 e⁻ at once | {{catabolic}} oxidation (high NAD⁺/NADH) |',
  '| NADPH | 2 e⁻ at once | {{anabolic}} biosynthesis (low NADP⁺/NADPH) |',
  '| FADH₂ | {{1 e⁻}} at a time | enzyme-bound redox carrier |',
  '| Acetyl-CoA | acetyl via {{thioester}} | built on pantothenate (B5) + ADP |'
]);
S_('I-C3', [
  '> Cytosol glycolysis: 1 glucose → 2 {{pyruvate}} + 2 net ATP + 2 NADH (no O₂ needed)',
  '> Anaerobic fermentation (regenerates NAD⁺):\n- muscle → {{lactate}}\n- yeast → ethanol',
  '> Mitochondrial matrix: 3-carbon product → PDHc → acetyl-CoA → {{TCA cycle}} (3 NADH, 1 FADH₂, 1 GTP)',
  '! TCA does not consume {{O₂}} directly, yet stops in hypoxia because NAD⁺ cannot regenerate'
]);
S_('I-C4', [
  '> Complex I (NADH) &amp; {{Complex II}} (succinate → FADH₂) → ubiquinone → Complex III → cyt c → Complex IV → H₂O',
  '- Proton pumps:\n- Complexes {{I, III, IV}} (assembled into a supercomplex by {{cardiolipin}})\n- succinate dehydrogenase pumps 0 H⁺',
  '> H⁺ gradient (PMF) → flows back via F₁F₀ {{ATP synthase}} → ADP + Pi → ATP',
  '- Modern yield (classical: 3 &amp; 2):\n- 1 NADH ≈ {{2.5 ATP}}\n- 1 FADH₂ ≈ 1.5 ATP'
]);
S_('I-C5', [
  '| Class | Examples | Effect on ETC &amp; ATP |',
  '| Complex I–IV blockers | rotenone, antimycin A, {{cyanide}}, CO | \n- electron flow stops\n- O₂ use ↓\n- {{ROS}} ↑ |',
  '| ATP synthase blocker | {{oligomycin}} (blocks F₀) | \n- H⁺ flow &amp; ATP stop\n- O₂ use ↓ |',
  '| {{Uncouplers}} | DNP, FCCP, {{thermogenin}} (BAT) | \n- H⁺ gradient collapses\n- O₂ use ↑\n- ATP ↓\n- {{heat}} ↑ |',
  '! Complex IV consumes ~90% of cellular O₂ and holds O₂ at heme-Fe/Cu until 4 e⁻ transfer'
]);

/* ---------- C · Carbohydrate Metabolism ---------- */
S_('C-C1', [
  '- {{Epimers}}: differ at 1 carbon\n- C-2 = mannose\n- C-4 = galactose',
  '- {{Anomers}}: α vs β at C-1',
  '- Homopolysaccharide: starch, glycogen, cellulose',
  '- {{Heteropolysaccharide}}: GAGs (e.g., {{hyaluronate}})',
  '- Glycoconjugates: glycoproteins, proteoglycans, glycolipids (cerebroside), glycosides (digoxin)',
  '> Non-enzymatic glucose binding to Hb β-chain → {{HbA1c}} → tracks glycemia over {{2–3 months}}'
]);
S_('C-C2', [
  '| Step | Glycolysis (insulin ↑) | Gluconeogenesis (glucagon ↑) |',
  '| Hexose entry | hexokinase (low Km) / {{glucokinase}} (liver, high Km) | glucose-6-phosphatase |',
  '| Rate-limiting | {{PFK-1}} (+ AMP, {{F-2,6-BP}}; − ATP, citrate) | {{FBPase-1}} (− fructose-2,6-bisphosphate, AMP) |',
  '| Final step | pyruvate kinase (+ F-1,6-BP; − ATP, alanine) | PC + PEPCK |',
  '! \n- Insulin activates PFK-2 → ↑ allosteric signal → glycolysis ON\n- Glucagon flips FBPase-2 → ↓ signal'
]);
S_('C-C3', [
  '> Pyruvate → {{PDHc}} (mitochondria, irreversible) → acetyl-CoA + CO₂ + NADH',
  '- 5 shared coenzymes (this complex, α-KGDH, BCKDH): {{TPP}} (B1), {{lipoate}}, CoA (B5), FAD (B2), NAD⁺ (B3)',
  '- TCA:\n- yield (1 acetyl-CoA): 3 NADH + 1 FADH₂ + 1 GTP + 2 CO₂\n- regulated by {{energy state}}, not hormones',
  '! Complete oxidation of 1 glucose yields {{36 or 38 ATP}} in this lecture (shuttle-dependent)'
]);
S_('C-C4', [
  '> Substrates: pyruvate, lactate, TCA intermediates, glucogenic AAs, glycerol, {{propionate}} (odd-chain FA)',
  '- Cannot make net glucose from {{even-chain FAs}} (yield only 2-C acetyl units)',
  '> First bypass: pyruvate → {{pyruvate carboxylase}} ({{biotin}} B7, + acetyl-CoA) → {{oxaloacetate}} → PEPCK → PEP',
  '- Sites:\n- liver (~90%) &amp; {{renal cortex}} (~10%)\n- absent in muscle (lacks G6Pase)',
  '> Active muscle lactate → blood → liver gluconeogenesis → glucose back to muscle ({{Cori cycle}})'
]);
S_('C-C5', [
  '- Glycogen: α-D-glucose polymer with {{α-1,4}} linear chains and {{α-1,6}} branches (liver 10% wt; muscle 1–2%)',
  '> Breakdown:\n- glycogen phosphorylase → {{G1P}} (~3 anaerobic ATP)\n- debranching glucosidase → {{free glucose}} (2 ATP)',
  '> Phosphorylation (glucagon/epinephrine):\n- glycogen phosphorylase {{ON}}\n- glycogen synthase {{OFF}}',
  '! \n- Liver glycogen buffers blood glucose\n- Muscle glycogen fuels contraction only (no G6Pase)'
]);
S_('C-C6', [
  '> Oxidative PPP (rate-limiting {{G6PD}}): G6P → ribose-5-P + {{NADPH}} + CO₂',
  '- Non-oxidative PPP: {{transketolase}} (needs B1 TPP) &amp; transaldolase recycle pentoses to glycolysis',
  '> WBC killing: O₂ → {{phagocyte oxidase}} → O₂•⁻ → SOD → H₂O₂ → MPO + Cl⁻ → HOCl⁻ (respiratory burst)',
  '> RBC defense: reducing equivalents → glutathione reductase → reduced {{GSH}} → neutralizes H₂O₂',
  '! Deficiency (X-linked): oxidants (fava beans, primaquine, sulfa) → {{hemolytic anemia}}'
]);
S_('C-C7', [
  '> Fructose → fructokinase → F1P → {{aldolase B}} → DHAP + glyceraldehyde',
  '! Fructose {{bypasses PFK-1}} (rate-limiting step) → excess intake floods pyruvate → {{lactic acidosis}}',
  '> Galactose → galactokinase → Gal-1-P → {{GALT}} → UDP-galactose → G1P',
  '> Enzyme deficiency (classical {{galactosemia}}): diarrhea after breastfeeding + hepatomegaly + {{galactitol}} cataracts',
  '- Management: eliminate lactose/galactose (soy or lactose-free formula)'
]);
S_('C-C8', [
  '| Transporter | Main tissues | Km | Key feature |',
  '| {{GLUT1}} | RBCs, brain/nerves | ~1 mM | high affinity basal uptake |',
  '| {{GLUT2}} | liver, β-cells, kidney | ~{{15 mM}} | postprandial glucose sensor |',
  '| GLUT3 | most tissues, WBCs | ~1 mM | high affinity |',
  '| {{GLUT4}} | skeletal muscle, adipose | ~5 mM | {{insulin}}-induced vesicle translocation |'
]);

/* ---------- A · Amino Acid Metabolism ---------- */
S_('A-C1', [
  '- Essential (Try THis VIP MaLL): Trp, Thr, His, Val, Ile, Phe, Met, Leu, Lys (+ Arg in newborns)',
  '- Semi-essential:\n- {{histidine}} (adult gut microbiota)\n- {{arginine}} (adult urea cycle)',
  '- N-balance:\n- Positive: growth, pregnancy, recovery\n- Negative: starvation, fever, post-surgery, missing essential AA',
  '- Lysosome (non-selective): {{cathepsin}} (inhibited in cytosol by cystatin)',
  '> Selective degradation: E1 → E2 → {{E3 ligase}} tags K48 polyubiquitin → 26S {{proteasome}} (fast if {{PEST}} or Arg/Asp/Leu/Lys/Phe N-term)'
]);
S_('A-C2', [
  '> Step 1 {{Transamination}} (PLP / B6): AA + α-KG ⇄ α-keto acid + {{glutamate}} (AST/ALT reversible, Keq ≈ 1)',
  '- No human transaminase for {{lysine}} &amp; threonine',
  '- {{BCAA}} transaminase absent in liver (high in muscle)',
  '> Step 2 Oxidative deamination (liver): that product → {{GDH}} → α-KG + free NH₄⁺',
  '- GDH regulation:\n- {{ADP/GDP}} activate (low energy)\n- ATP/GTP/NADPH inhibit (high energy)',
  '- Muscle exports amino groups safely as {{alanine}} and glutamine (non-toxic carriers)'
]);
S_('A-C3', [
  '> High NH₃ enters brain → pushes α-KG → glutamate → {{glutamine}}',
  '> α-KG depleted → TCA cycle ↓ + malate-aspartate shuttle ↓ → {{ATP}} ↓',
  '> Astrocyte accumulation ↑ → {{osmotic}} water influx → astrocyte &amp; brain swelling',
  '> GABAergic tone ↑ + mitochondrial permeability change → {{encephalopathy}} &amp; cell death'
]);
S_('A-C4', [
  '- Mitochondria: NH₄⁺ + HCO₃⁻ → {{CPS-I}} (+ {{N-acetylglutamate}}) → carbamoyl-P → {{OTC}} → citrulline',
  '- Cytosol: citrulline + Asp → ASS → argininosuccinate → ASL → {{fumarate}} (TCA link) + arginine → {{arginase}} → urea + ornithine',
  '- Cost: 3 ATP (4 high-energy bonds)',
  '- CPS-II is cytosolic for pyrimidine synthesis, NOT urea',
  '> \n- Proximal blocks (steps 1–2, NAGS) → severe hyperammonemia\n- Final-step defect → mild NH₃ ↑ + high plasma Arg',
  '---',
  '@flow:urea'
]);
S_('A-C5', [
  '- Purely {{ketogenic}}: {{leucine}} &amp; lysine (cannot form glucose or succinyl-CoA)',
  '- Both (WIFTY): Trp, Ile, Phe, Thr, Tyr',
  '- All other 13 AAs = purely glucogenic',
  '> Serine ⇄ glycine via {{SHMT}} (PLP + THF) → feeds 5,10-CH₂-THF to thymidylate synthase (DNA)',
  '> \n- {{Tryptophan}} → niacin (B3; needs B2, B6)\n- B6 defect → Trp load yields urinary {{xanthurenate}}',
  '! Impaired gut Trp absorption ({{Hartnup}} disease) → pellagra-like 3Ds',
  '! Excess glycine → glyoxylate → oxalate stones'
]);
S_('A-C6', [
  '> Aspartate ⇄ {{oxaloacetate}} → {{malate dehydrogenase}} → malate leaves mitochondria → OAA → PEP → glucose',
  '> Histidine → histidase → {{FIGLU}} (+ THF) → glutamate (biomarker of folate deficiency)',
  '> Phenylalanine → {{PAH}} (BH₄) → tyrosine → homogentisate → {{homogentisate oxidase}} → fumarate + acetoacetate',
  '- PAH defect = {{PKU}} (musty odor, seizures, fair skin via Phe inhibiting tyrosinase; avoid aspartame, add Tyr)',
  '- Last-step defect = {{alkaptonuria}} (urine darkens in air, ochronosis, arthritis)'
]);
S_('A-C7', [
  '> Methionine → {{SAM}} (methyl donor) → SAH → homocysteine (oxidative vascular injury)',
  '> Remethylation: homocysteine → {{methionine synthase}} (B12 + B9) → Met (recycling only, still essential)',
  '> Transsulfuration: homocysteine + {{serine}} → {{cystathionine β-synthase}} ({{B6}}) → cystathionine → cysteine + propionyl-CoA',
  '> Val, Ile, Met, Thr → propionyl-CoA → biotin &amp; B12 → succinyl-CoA',
  '> BCAAs (Val, Leu, Ile): muscle BCAT → {{BCKDH}} (defect = {{MSUD}}: acidosis + sweet maple-syrup urine)'
]);
S_('A-C8', [
  '> Post-prandial: liver lacks BCAA transaminase → {{BCAAs}} jump from 20% to ~65% of AAs exiting liver to muscle',
  '- Enterocytes &amp; immune/tumor cells burn {{glutamine}} as primary fuel (output: citrulline, NH₃)',
  '> Fasting {{Cahill cycle}}: muscle pyruvate + NH₂ → alanine → liver → glucose + urea (vs Cori = lactate)',
  '> Chronic {{acidosis}}: liver upregulates {{glutamine synthetase}} (↓ urea) → kidney glutaminolysis makes NH₃ to trap H⁺',
  '- Brain recycling: neuron glutamate/GABA → astrocytes amidate it → return carrier back to neuron'
]);
S_('A-C9', [
  '| Precursor AA | Enzyme / cofactors | Product &amp; clinical note |',
  '| {{Tyrosine}} | {{tyrosinase}} (Cu⁺; inhibited by GSH/arbutin) | {{melanin}} (defect = albinism, otherwise healthy) |',
  '| Same precursor | Tyr hydroxylase (BH₄) → DOPA → SAM | dopamine, NE, epinephrine |',
  '| Tryptophan | BH₄, PLP, acetyl-CoA, SAM | {{serotonin}} (mood) &amp; melatonin (sleep) |',
  '| Arginine | NOS (nNOS, eNOS, iNOS; BH₄) | {{nitric oxide}} (vasodilator) |',
  '| Arg + Gly + Met | kidney + liver → muscle | {{creatine}} (phosphagen → creatinine) |',
  '! \n- Lys + Met (SAM) → carnitine (gut bacteria → TMAO)\n- Glu-Cys-Gly = GSH\n- His → histamine (scombroid)'
]);

/* ---------- N · Nucleotide Metabolism ---------- */
S_('N-C1', [
  '> Ribose-5-P + ATP → synthase → {{PRPP}} → {{PRPP amidotransferase}} (committed step) → → IMP',
  '- Ring atoms: {{glycine}}, aspartate, glutamine, CO₂, and N¹⁰-formyl-THF',
  '- Regulation:\n- feed-forward activation by substrate\n- feedback inhibition by {{IMP, AMP, GMP}}',
  '> Cross-regulation (keeps pools balanced):\n- IMP → AMP uses {{GTP}}\n- IMP → GMP uses {{ATP}}'
]);
S_('N-C2', [
  '- Salvage recycles ~{{90%}} of purines (only ~10% oxidized to uric acid)',
  '> \n- {{HGPRT}}: hypoxanthine/guanine + PRPP → IMP/GMP\n- APRT: adenine + PRPP → AMP',
  '> Complete loss = {{Lesch-Nyhan}} (X-linked): PRPP ↑ → de novo purines ↑↑ → hyperuricemia + {{self-mutilation}}',
  '> Exercising muscle purine nucleotide cycle:\n- Asp → {{fumarate}} (TCA anaplerosis)\n- AMP deaminase loss → cramps'
]);
S_('N-C3', [
  '- Ring assembled FIRST (from cytosolic {{CPS-II}} + {{aspartate}}), then attached to PRPP → OMP → UMP',
  '- Rate-limiting trifunctional {{CAD}}:\n- activated by {{ATP}}\n- inhibited by {{UTP, CTP}}',
  '> UMP synthase defect = hereditary {{orotic aciduria}} → treat with oral {{uridine}} (bypasses block via salvage to UMP)'
]);
S_('N-C4', [
  '> {{rNDP reductase}} (uses thioredoxin + NADPH): reduces rNDP (e.g., {{ADP → dADP}}) to dNDP',
  '- A-site switch:\n- ATP = ON\n- {{dATP}} = OFF (shuts down all DNA precursor synthesis)',
  '> dUMP + 5,10-CH₂-THF → {{thymidylate synthase}} → dTMP + DHF → {{DHFR}} → THF',
  '- Anticancer blocks:\n- {{5-FU}} (as F-dUMP) inhibits TS\n- {{methotrexate}} competitively blocks folate reduction'
]);
S_('N-C5', [
  '> Purine catabolism: AMP/GMP → hypoxanthine/guanine → {{xanthine oxidase}} → xanthine → {{uric acid}} (poorly soluble → gout)',
  '> {{Allopurinol}} blocks this oxidase → hypoxanthine ↑, xanthine ↓, end-product ↓ → salvage ↑ → {{PRPP ↓}} → de novo ↓',
  '- Acute gout inflammation: colchicine / NSAIDs',
  '- Chronic overproduction: xanthine-oxidase inhibitor',
  '> Pyrimidine catabolism:\n- C/U → β-alanine\n- {{thymine}} (DNA only) → {{β-aminoisobutyrate}} (measures DNA turnover)'
]);
S_('N-C6', [
  '> {{ADA deficiency}} (AR) → deoxyadenosine → {{dATP}} ↑↑ → shuts off rNDP reductase A-site → T &amp; B cells die → {{SCID}}',
  '- 6-Mercaptopurine (6-MP): purine analog → activated with PRPP → blocks committed de novo step (childhood leukemia)',
  '- {{AZT}} (zidovudine): 3′-azido thymidine analog → inhibits HIV reverse transcriptase (chain terminator)',
  '- {{Acyclovir}}: requires viral HSV {{thymidine kinase}} first → host kinases → competes with dGTP on viral DNA pol'
]);

/* ---------- L · Lipid Metabolism ---------- */
S_('L-C1', [
  '- Amphipathic membrane lipids: phospholipids (SER) &amp; sphingolipids (SER/Golgi)',
  '> {{DPPC}} (lecithin) = lung surfactant → lowers alveolar surface tension → deficit in preterms = {{NRDS}}',
  '- Lung maturity:\n- test = amniotic fluid {{L/S ratio &gt; 2}}\n- antenatal {{dexamethasone}} boosts surfactant',
  '- Special roles:\n- {{cardiolipin}} (IMM)\n- PS (apoptosis signal)\n- PI→PIP₂ (signaling)\n- {{sphingomyelin}} (myelin)\n- ganglioside (cholera toxin receptor)'
]);
S_('L-C2', [
  '> Cytosol (liver main): acetyl-CoA → HMG-CoA → {{mevalonate}} (rate-limiting enzyme: insulin dephosphorylates ON, glucagon OFF)',
  '- Esterification: {{ACAT}} (inside cells, storage, foam cells) vs {{LCAT}} (plasma HDL, reverse transport)',
  '- Excretion: free CHO or bile acids via {{CYP7A1}} (rate-limiting) → deficiency = steatorrhea + gallstones',
  '> {{Statins}} (inhibit synthesis) + {{bile acid sequestrants}} (block gut reabsorption) → ↓ liver CHO → {{LDL receptors ↑}} → plasma LDL ↓'
]);
S_('L-C3', [
  '| Lipoprotein | Main cargo | Key apolipoprotein | Role |',
  '| {{Chylomicron}} | dietary TG | {{Apo B-48}} (+ C-II, E) | gut → lymph → tissues |',
  '| VLDL | hepatic TG | B-100 (+ C-II, E) | liver export |',
  '| {{LDL}} | cholesterol | {{Apo B-100}} | peripheral delivery ("bad") |',
  '| {{HDL}} | cholesterol | {{Apo A-I}} (activates LCAT) | reverse transport ("good") |',
  '! \n- Apo C-II activates LPL (heart low Km, adipose high Km)\n- Apo E mediates hepatic remnant clearance\n- MTP defect = abetalipoproteinemia'
]);
S_('L-C4', [
  '= LDL = Total CHO − HDL − (TG ÷ 5)',
  '- Type I (LPL / Apo C-II): ↑↑↑ TG, ↑ CM, {{creamy layer}} → treat with low LCFA + {{MCFA}}',
  '- Type IIa (FH, {{LDL-R}} defect): ↑↑ CHO, ↑ LDL, clear yellow plasma → tendon {{xanthomas}}, early MI',
  '- Type IIb ({{Apo B}} defect per slide): ↑↑ CHO + ↑↑ TG, ↑ LDL &amp; VLDL, {{turbid}} plasma',
  '- Type III (Apo E): ↑ IDL',
  '- Type IV (↑ VLDL)',
  '- Type V (↑ VLDL + CM)',
  '---',
  '@flow:lipid'
]);
S_('L-C5', [
  '> TG synthesis needs {{glycerol-3-P}} + 3 fatty acyl-CoA',
  '- Liver vs adipose:\n- liver has {{glycerol kinase}} (glycerol → G3P)\n- {{adipocytes}} lack it (must use glycolytic DHAP)',
  '> Hepatic kinase defect → {{hyperglycerolemia}} + glyceroluria',
  '> \n- Fed (↑ insulin): activates capillary {{LPL}} → TG stored\n- Fasting (↑ glucagon/epi): cAMP/PKA activates {{HSL}} → FFA + glycerol released'
]);
S_('L-C6', [
  '> Cytosol (fed, ↑ insulin): mitochondrial acetyl-CoA exported via {{citrate shuttle}} → {{ACC}} ({{biotin}}) → {{malonyl-CoA}}',
  '- Fatty acid synthase uses 14 {{NADPH}} (PPP + malic enzyme) over 7 cycles → {{palmitate}} (16:0)',
  '- ACC control:\n- citrate + insulin dephosphorylate ON\n- palmitoyl-CoA + glucagon phosphorylate OFF',
  '! Mammalian ER desaturases cannot add double bonds past {{Δ9}} → ω-6 linoleic &amp; ω-3 α-linolenic acids are essential'
]);
S_('L-C7', [
  '> Activation (2 ATP) → LCFA (C13–22) enters matrix via {{carnitine}} shuttle: {{CPT-I}} (rate-limiting) → translocase → {{CPT-II}}',
  '- Reciprocal brake: fed {{malonyl-CoA}} inhibits outer shuttle enzyme (blocks futile cycling)',
  '- SCFA/MCFA bypass shuttle',
  '- Defects:\n- 1° carrier loss (↓ plasma levels, ↑ FFA)\n- outer enzyme (hypoglycemia)\n- inner enzyme (toxic acyl esters → {{cardiac arrest}})\n- {{MCAD}} (↑ dicarboxylic acids via ω-ox)',
  '- Yield (palmitate 16:0): 7 cycles → 8 acetyl-CoA + 7 NADH + 7 FADH₂ = 106 actual (129 theoretical) ATP',
  '! \n- VLCFA (&gt;C22) → {{peroxisome}} first (defect = Zellweger)\n- Odd-chain FA → propionyl-CoA → succinyl-CoA (biotin, B12)'
]);
S_('L-C8', [
  '> Starvation / DKA: ↑ lipolysis → ↑ β-oxidation → OAA pulled to GNG → acetyl-CoA → {{HMG-CoA synthase}} (hepatic matrix) → acetoacetate + {{β-hydroxybutyrate}} + volatile ketone',
  '- Water-soluble ketones travel freely in blood → brain’s primary fuel after {{&gt; 2–3 days}} starvation',
  '- Ketolysis uses {{SCOT}}:\n- in muscle, brain, kidney, heart (MBK in Heart)\n- absent in {{liver}} &amp; RBCs',
  '> Ketolysis enzyme deficiency → {{episodic}} ketoacidosis during fasting/illness (normal glucose between attacks)',
  '! DKA (T1DM): ↓ insulin / ↑ glucagon → ketonemia, ketonuria, fruity {{acetone}} breath despite hyperglycemia'
]);
S_('L-C9', [
  '> Membrane PL → {{PLA₂}} (blocked by {{corticosteroids}}) → arachidonic acid (20:4, from linoleic acid)',
  '- Cyclic {{COX}} (COX-1 housekeeping, COX-2 inducible) → PGs + PGI₂ (anti-platelet) + {{TXA₂}} (pro-platelet)',
  '- Linear {{5-LOX}} → {{leukotrienes}} (LTC₄/D₄/E₄: chemotaxis, bronchoconstriction)',
  '> {{Aspirin}} irreversibly acetylates COX (↓ thromboxane) → shunts arachidonic acid into lipoxygenase → asthma attack',
  '- Fish oil ω-3 (EPA/DHA) → strong anti-platelet PGI₃ + weak TXA₃ → lower CVD risk'
]);

/* ---------- E · Alcohol Metabolism ---------- */
S_('E-C1', [
  '= Units = ABV (%) × volume (mL) ÷ 1,000',
  '- Standard drink:\n- {{10 g}} pure ethanol (Thailand)\n- 14 g (US)',
  '- 1 g ethanol = {{7 kcal}}',
  '- Limit: ≤ 2 drinks/day (men), ≤ 1 drink/day (women)',
  '- Absorbed by passive diffusion (portal vein hits liver first)',
  '- First-pass metabolism: gastric ADH + liver',
  '- Blood elimination ≈ {{15 mg%/h}} (~1 drink/hour)',
  '- Hepatic routes:\n- cytosolic {{ADH}} (~80%)\n- ER {{CYP2E1}} (~10–20%)\n- peroxisomal catalase (~2%)'
]);
S_('E-C2', [
  '> Ethanol + NAD⁺ → cytosolic ADH → {{acetaldehyde}} (toxic) → mitochondrial {{ALDH2}} → {{acetate}} (non-toxic) → acetyl-CoA',
  '- Most of this 2-C acid enters blood and is activated to acetyl-CoA in skeletal muscle &amp; other tissues',
  '> East Asian {{ALDH2*2}} variant (low activity) → rapid toxic intermediate buildup → {{vasodilation}} (facial flushing), tachycardia, nausea',
  '! Flushing drinkers who keep drinking face markedly elevated {{esophageal cancer}} risk'
]);
S_('E-C3', [
  '> Chronic heavy drinking → induces ER {{MEOS}} (CYP2E1) by {{5–10 fold}} → becomes primary high-BAC oxidation route',
  '> CYP2E1 uses NADPH + O₂ → generates {{ROS}} → lipid peroxidation, DNA adducts, and alcoholic liver injury',
  '- Drug interaction: induced CYP2E1 converts {{acetaminophen}} to hepatotoxic reactive metabolite',
  '- Brain: ~60% of local ethanol oxidation uses {{catalase}} (BBB ALDH blocks systemic acetaldehyde); ethanol freely crosses placenta'
]);
S_('E-C4', [
  '> ADH + ALDH both reduce NAD⁺ → sharply elevated {{NADH/NAD⁺}} ratio drives 4 acute complications:',
  '- {{Hypoglycemia}}: pyruvate → lactate &amp; OAA → malate → starves {{gluconeogenesis}}',
  '- {{Fatty liver}}: DHAP → glycerol-3-P ↑ + β-oxidation ↓ → hepatic TG ↑',
  '- Lactic acidosis &amp; {{hyperuricemia}}: high blood lactate competes with urate at renal {{URAT1}} → gout',
  '- {{Ketoacidosis}}: OAA depleted → TCA stalls → acetyl-CoA → β-hydroxybutyrate',
  '---',
  '@flow:etoh'
]);
S_('E-C5', [
  '> {{Methanol}} ("wood alcohol") → ADH → {{formaldehyde}} → ALDH → {{formic acid}}',
  '- Clinical toxicity: severe metabolic acidosis, {{retinal}} damage, blurred vision, and blindness (fatal ~0.5 mL/kg)',
  '> Isopropanol → ADH → {{acetone}} (ketosis without severe acidosis)',
  '- Antidotes: {{fomepizole}} (4-methylpyrazole) or ethanol inhibits ADH',
  '- Disulfiram inhibits ALDH (aversion therapy)'
]);

/* ---------- M · Mineral Metabolism ---------- */
S_('M-C1', [
  '- {{Major}} minerals (&gt; 5 g body, &gt; 100 mg/d): Ca, P, Mg, Na, K, Cl, S',
  '- {{Trace}} elements (&lt; 5 g body, &lt; 100 mg/d): Fe, Cu, Zn, I, F, Se, Co, Cr, Mn, Mo',
  '- Bioavailability enhancers: physiological need ↑, {{gastric HCl}} (dissolves minerals), vitamin D (Ca), vitamin C (Fe)',
  '- Blockers: {{phytate}} (wheat fiber), {{oxalate}} (spinach), {{polyphenols}} (tea/cacao), competing 2+ cations (high Zn blocks Cu)',
  '- Excretion:\n- mainly urine (control P &amp; Mg in renal failure)\n- Cu excreted ONLY in {{bile}}'
]);
S_('M-C2', [
  '- Plasma Ca²⁺ (8.5–10.5 mg/dL):\n- {{ionized Ca²⁺}} is active\n- bound to albumin (competes with H⁺)\n- complexed with PO₄³⁻',
  '> {{Alkalosis}} (↓ H⁺) → more Ca²⁺ binds albumin → free active Ca²⁺ ↓ → neuromuscular irritability ↑ → {{tetany}}',
  '> Low Ca²⁺ → ↑ {{PTH}} → kidney (↑ Ca²⁺ reabs, ↑ calcitriol, ↑ {{phosphaturia}}) + bone resorption + gut TRPV6/calbindin',
  '> {{CKD}} → ↓ renal PO₄³⁻ excretion (+ dietary P load) → hyperphosphatemia (&gt; 4.5 mg/dL) → ↑ {{FGF23}} → ↓ calcitriol'
]);
S_('M-C3', [
  '- {{Mg²⁺}} (2nd ICF cation):\n- forms active {{Mg-ATP}} (&gt; 300 enzymes)\n- needed for PTH release ("deficiency drags Ca²⁺ &amp; K⁺ down")',
  '- {{Na⁺}} (main ECF cation, 135–145 mM):\n- sets osmolarity\n- high Na⁺ → {{ECF volume}} ↑ → cardiac output ↑ → hypertension (renin ↓)',
  '- DASH diet: low Na⁺, high K⁺/Ca²⁺/magnesium/fiber',
  '- UL Na⁺ = 2,300 mg/d (1 tsp salt)',
  '> {{K⁺}} (98% ICF, 3.5–5.0 mM):\n- {{acidosis}} shifts K⁺ out of cells (hyperkalemia)\n- {{alkalosis}} shifts K⁺ into cells (hypokalemia)'
]);
S_('M-C4', [
  '- ~80% of daily erythropoietic Fe (~20 mg/d) is recycled from senescent RBCs by RES macrophages (diet = 1–2 mg/d)',
  '> Duodenum:\n- heme via HCP1\n- non-heme Fe³⁺ → Dcytb → {{Fe²⁺}} → {{DMT1}} → stored as {{ferritin}} or exported via {{ferroportin}} → blood transferrin (Fe³⁺)',
  '- Iron deficiency:\n- microcytic hypochromic anemia\n- best diagnostic test = low {{serum ferritin}}',
  '> {{Hepcidin}} degrades the basolateral exporter → hormone deficiency (HFE C282Y) = 1° {{hemochromatosis}} (↑ iron absorption; Rx: phlebotomy; 2° Rx: deferoxamine)'
]);
S_('M-C5', [
  '- Cuproenzymes: cytochrome c oxidase (ETC), tyrosinase (melanin), SOD, lysyl oxidase (collagen), {{ceruloplasmin}} (Fe²⁺→Fe³⁺)',
  '- {{Biliary excretion}} is the ONLY physiological route for copper elimination',
  '> Hepatocyte {{ATP7B}}: loads Cu onto apoceruloplasmin AND mediates {{anterograde}} Golgi → canalicular membrane export',
  '> {{Wilson disease}} (AR pump mutation): ↓ copper-binding globulin, ↑ urine/hepatic Cu → liver, brain, corneal {{Kayser–Fleischer}} rings (Rx: D-penicillamine, Zn acetate)'
]);
S_('M-C6', [
  '| Trace mineral | Core biochemical role | Deficiency / Toxicity |',
  '| {{Zinc}} | ADH, carbonic anhydrase, LDH, SOD, {{insulin}} storage | dermatitis, poor wound healing |',
  '| {{Selenium}} | {{glutathione peroxidase}} (antioxidant), thyroid | oxidative damage |',
  '| {{Iodine}} | T3 &amp; T4 thyroid hormones (75% in thyroid) | fetal {{cretinism}}, adult goiter |',
  '| {{Fluoride}} | acid-resistant {{hydroxyfluorapatite}} in enamel | \n- caries (low)\n- dental fluorosis (excess) |'
]);

/* ---------- W · Water-Soluble Vitamins ---------- */
S_('W-C1', [
  '- Water-soluble (B-complex + C): absorbed directly into blood, minimal storage (except {{B9}} &amp; {{B12}}), excreted in urine, rare toxicity',
  '- Heat-labile (esp. vitamin C); light-stable EXCEPT {{riboflavin}} (B2)',
  '| Vitamin | Functional lab test | Biomarker / enzyme |',
  '| B1 | {{ETK}} &amp; TPP effect | erythrocyte transketolase (&gt;15–25%) |',
  '| B2 | {{EGRA}} &amp; FAD coeff | erythrocyte glutathione reductase (&gt;1.2–1.3) |',
  '| B6 | {{Tryptophan}} loading | urinary xanthurenic acid (or RBC ALT/AST) |',
  '| B9 / B12 | {{Histidine}} loading / Schilling | \n- urinary FIGLU (B9/B12)\n- IF absorption (B12) |'
]);
S_('W-C2', [
  '- Active {{TPP}} coenzyme: PDH, α-KGDH, BCKDH (oxidative decarboxylation), and PPP {{transketolase}}',
  '- Risks: alcoholism, raw fermented fish/shellfish ({{thiaminase}}), tea/betel nut (thermostable antagonists)',
  '- {{Wet beriberi}} (acute + high carb): dilated cardiomyopathy, high-output heart failure, pitting edema',
  '- {{Dry beriberi}} (chronic): symmetrical muscle wasting, peripheral neuropathy, NO edema',
  '> CNS: {{Wernicke}} triad (confusion, ataxia, ophthalmoplegia/nystagmus) + {{Korsakoff}} (amnesia, confabulation, mammillary body damage)'
]);
S_('W-C3', [
  '## Riboflavin (B2)',
  '- Coenzymes {{FMN &amp; FAD}} (ETC, TCA, β-ox)',
  '- Deficiency: {{cheilosis}} (cracked lips), angular stomatitis, glossitis, burning eyes (corneal neovascularization)',
  '- Test = EGRA',
  '## Niacin (B3)',
  '- Coenzymes {{NAD &amp; NADP}} (200+ redox steps)',
  '- Made from {{tryptophan}} (60 mg → 1 mg; needs B1, B2, B6)',
  '- Risks: maize-only diet (bound niacytin, low Trp, high Leu), alcoholism, Hartnup, carcinoid tumor',
  '> \n- Deficiency = {{pellagra}} (3Ds: photosensitive dermatitis, diarrhea, dementia)\n- High-dose Rx for lipids causes flushing/gout'
]);
S_('W-C4', [
  '- B5 (pantothenic acid):\n- part of {{CoA}} &amp; ACP\n- deficiency rare (experimentally "burning foot syndrome")',
  '- {{B6}} (pyridoxine → {{PLP}}): transamination (ALT/AST), {{ALA synthase}} (heme), glutamate decarboxylase (GABA), Trp→B3',
  '> {{Isoniazid}} (TB drug) forms hydrazone with pyridoxal → B6 deficiency → peripheral neuropathy (burning feet), {{sideroblastic}} microcytic anemia, seizures',
  '- {{B7}} (biotin):\n- CO₂ carrier for ACC, pyruvate carboxylase, propionyl-CoA carboxylase\n- raw egg white {{avidin}} induces deficiency'
]);
S_('W-C5', [
  '- {{Folate}} (B9): reduced twice by {{DHFR}} → active THF (one-carbon carrier for dTMP, purines, Ser↔Gly, His→Glu, Met)',
  '- B9 deficiency: megaloblastic anemia, diarrhea, ↑ homocysteine, neural tube defects (risk: pregnancy, alcoholism, MTX, phenytoin)',
  '> {{B12}} (animal foods ONLY) absorption: salivary {{R-factor}} → gastric parietal {{intrinsic factor}} → pancreatic {{trypsin}} cleaves R → B12-IF absorbed in {{terminal ileum}}',
  '! B12 deficiency causes: strict vegan, pernicious anemia (anti-parietal Ab), gastrectomy, chronic pancreatitis, D. latum, bacterial overgrowth, Crohn ileum'
]);
S_('W-C6', [
  '- Both B9 &amp; B12 defects impair DNA synthesis → {{MCV &gt; 100 fL}} + {{hypersegmented}} neutrophils + ↑ homocysteine + ↑ FIGLU',
  '- ONLY {{B12}} is cofactor for {{methylmalonyl-CoA mutase}} → ↑ {{methylmalonic acid}} (MMA) + neurologic degeneration',
  '- {{Folate}} deficiency:\n- normal MMA + NO neurologic symptoms\n- defective methyl/one-carbon transfer',
  '- {{B6}} deficiency: impaired heme synthesis → microcytic hypochromic anemia (normal/high serum Fe)',
  '---',
  '@flow:anemia'
]);
S_('W-C7', [
  '- {{Ascorbic acid}} (fresh citrus/vegetables; heat-labile): cofactor for proline/lysine {{hydroxylation}} in collagen + catecholamine synthesis (dopamine → noradrenaline/adrenaline) + antioxidant + enhances Fe²⁺ absorption',
  '- Risks: elderly, alcoholism, IV drug use, {{smokers}}, chronic aspirin (blocks platelet uptake)',
  '> Deficiency = {{scurvy}}: swollen bleeding gums (scorbutic gingivitis), loose teeth, easy bruising, {{perifollicular}} petechiae, {{corkscrew}} hairs, non-healing wounds',
  '! Megadose (&gt; 2–9 g/d) degrades to dicarboxylic acid → risk of calcium {{oxalate}} kidney stones'
]);

/* ---------- F · Fat-Soluble Vitamins ---------- */
S_('F-C1', [
  '- Fat-soluble ({{A, D, E, K}}): absorbed via lymphatics with fat, carried by binding proteins, stored in {{liver}} &amp; adipose → prone to {{hypervitaminosis}} toxicity',
  '- Fairly heat-stable during cooking (unlike water-soluble vitamins)',
  '> Any cause of {{steatorrhea}} depletes all four:',
  '- Mucosa/pancreas: {{celiac}} disease (gluten), {{cystic fibrosis}} (thick mucus blocks pancreatic lipase)',
  '- Bile/drugs: {{cholestasis}} (↓ bile salts), {{orlistat}} (lipase inhibitor), mineral oil'
]);
S_('F-C2', [
  '- Plant {{β-carotene}} (provitamin, cleaved by dioxygenase — absent in cats)',
  '- Animal {{retinol}} (stored in liver as retinyl palmitate, carried by RBP)',
  '> Visual cycle: light hits rhodopsin → {{11-cis retinal}} isomerizes to {{all-trans retinal}} → nerve impulse',
  '> Regeneration: {{RPE65}} isomerase converts all-trans back to the cis isomer',
  '! Isomerase mutation or Vitamin A deficiency → low cis-retinal → {{night blindness}} (retinoic acid CANNOT reverse this)'
]);
S_('F-C3', [
  '> Retinol → retinal → {{retinoic acid}} (RA, irreversible) → binds nuclear {{RAR/RXR}} → gene expression for development &amp; epithelial differentiation',
  '> Lack of RA → mucus/ciliated epithelia undergo {{squamous metaplasia}} (hard, dry keratin):',
  '- Cornea = {{keratomalacia}}',
  '- Conjunctiva = {{Bitot’s spot}} (foamy patches)',
  '- Airway = infections',
  '- Skin = follicular keratosis',
  '> {{Isotretinoin}} (13-cis RA): triggers p53/caspase apoptosis in {{sebocytes}} (acne Rx) AND {{neural crest}} cells → severe teratogenicity'
]);
S_('F-C4', [
  '- Sources:\n- skin 7-dehydrocholesterol + {{UVB sunlight}} → D₃ (cholecalciferol)\n- plant D₂\n- fish liver oil, dairy',
  '> Activation: liver {{25-hydroxylase}} → 25(OH)D → kidney {{1α-hydroxylase}} (stimulated by {{PTH}}) → active {{calcitriol}} (1,25(OH)₂D)',
  '> Gut action: active hormone + VDR → induces Ca²⁺ channels (TRPV5/6), calbindin-D, and PMCA → ↑ Ca²⁺ &amp; PO₄³⁻ absorption',
  '! Total {{nephrectomy}} / CKD abolishes renal activation → no active vitamin D → {{rickets}} (bowed legs in children) / {{osteomalacia}} (adults)'
]);
S_('F-C5', [
  '## Vitamin E (Tocopherol)',
  '- Membrane-embedded {{antioxidant}} → halts {{lipid peroxidation}} (rare deficiency in fat malabsorption → nerve/muscle damage)',
  '## Vitamin K (Phylloquinone)',
  '- Sources: green leafy veg + gut bacteria',
  '> {{γ-Carboxylase}} activates clotting factors (II, VII, IX, X), oxidizing vitamin KH₂ → vitamin K epoxide',
  '> {{Epoxide reductase}} regenerates active {{reduced}} vitamin KH₂ → blocked by {{warfarin}} (bruising/bleeding; antidote = vitamin K)',
  '! Newborns get a Vitamin K shot (sterile gut, poor placental transfer) to prevent {{HDN}}'
]);

/* ---------- O · Organ Metabolism & Case Discussions ---------- */
S_('O-C1', [
  '- {{Fed}} (↑ insulin):\n- ↑ glycogenesis, glycolysis, PPP, FA/TG synthesis\n- ↓ GNG, lipolysis',
  '- {{Fasting}} (4–24 h, ↑ glucagon): hepatic glycogenolysis → early GNG; adipose HSL releases FFA + glycerol',
  '- {{Starvation days 1–3}}: glycogen exhausted (after ~1 day); hepatic + renal GNG from lactate, Ala, glycerol; muscle switches to FFA',
  '- {{Starvation &gt; 3 days}} / ketogenic diet: hepatic β-oxidation &amp; {{ketogenesis}} surge → brain switches to {{ketone bodies}} (spares muscle protein)',
  '---',
  '@flow:fuel'
]);
S_('O-C2', [
  '## Skeletal muscle exercise fuels',
  '> 0–2 s: stored {{ATP}} → 2–12 s (100 m sprint): {{phosphocreatine}} → ~1 min: anaerobic glycolysis → &gt; 5 min: aerobic glucose → &gt; 1 h: lipolysis/FFA',
  '## Diabetes Mellitus Type 1 vs Type 2',
  '| Feature | Type 1 DM | Type 2 DM |',
  '| Cause | {{autoimmune}} β-cell destruction | acquired {{insulin resistance}} |',
  '| Typical patient | children/young, lean | older, obese |',
  '| Acute crisis | {{DKA}} (ketonemia, acidosis) | {{HHS}} (hyperosmolar, rare ketosis) |'
]);
S_('O-C3', [
  '> {{Peroxisome}} dysfunction (Zellweger): cannot β-oxidize {{VLCFA}} (&gt; C22) AND cannot complete {{bile acid}} synthesis from cholesterol',
  '- {{Organic acidemias}}: VOMIT (Val, Odd-chain FA, Met, Ile, Thr) → propionyl-CoA → {{propionyl-CoA carboxylase}} (biotin) → methylmalonyl-CoA → mutase (B12) → succinyl-CoA',
  '- Gallstone cholestasis (e.g., sickle cell Ca bilirubinate stone) → ↓ bile salts → steatorrhea + A/D/E/K loss → treat with {{MCFA}}',
  '- Alcoholic pancreatitis → ↑ serum {{amylase &amp; lipase}}, steatorrhea (lack pancreatic lipase) → treat with pancreatic enzymes'
]);
S_('O-C4', [
  '> {{Von Gierke}} (GSD Ia): hepatic {{glucose-6-phosphatase}} deficiency → blocks final exit of BOTH glycogenolysis &amp; GNG',
  '- Clinical: doll-like face, massive {{hepatomegaly}} (glycogen + lipid droplets), severe fasting {{hypoglycemia}}',
  '> Trapped G6P overflows 3 ways:\n- glycolysis → {{lactic acidosis}}\n- acetyl-CoA/G3P → {{hyperlipidemia}}\n- PPP → ↑ PRPP → ↑ purines → {{hyperuricemia}}',
  '! Rx:\n- frequent high-carb feeds + uncooked {{cornstarch}}\n- AVOID sucrose, fructose, and galactose (feed G6P without giving free glucose)'
]);
S_('O-C5', [
  '> {{OTCD}} (X-linked, step 2 of urea cycle): blocks mitochondrial condensation of carbamoyl-P + ornithine',
  '| Lab marker | Expected | Mechanism |',
  '| Carbamoyl-P &amp; {{orotic acid}} | {{↑↑}} | excess carbamoyl-P leaks to cytosolic pyrimidine pathway |',
  '| {{Citrulline}} &amp; BUN | {{↓↓}} | downstream urea cycle blocked |',
  '| NH₃ &amp; {{glutamine}} | {{↑↑}} | failed detoxification; glutamate traps NH₃ |',
  '| Urine pH | {{low}} (acidic) | chronic acidosis from hyperammonemia |',
  '! Rx: low-protein high-calorie diet, Arg supplementation, and nitrogen scavengers (benzoate/phenylbutyrate)'
]);
S_('O-C6', [
  '> Strict {{vegan}} (10 yr) → B12 depleted → pancytopenia, {{MCV ↑}}, hypersegmented PMNs, ↑ {{MMA}}, ↑ homocysteine, ↑ FIGLU',
  '> Follow-up (took folic acid ONLY, stopped B12): serum {{THF}} stays {{low}}!',
  '> Mechanism — {{methyl-folate trap}}: 5,10-CH₂-THF → (irreversible MTHFR) → {{5-methyl-THF}}',
  '> Only B12-dependent {{methionine synthase}} frees THF → without B12, supplemental folate stays trapped in the methylated form (functional folate deficiency)'
]);
