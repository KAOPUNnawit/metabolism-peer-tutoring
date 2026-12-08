/* Thai explanations for every concept card (4–5 short lines each: bold topic + cause → effect chain). */
window.THAI_EXPLAIN = {
  /* ---------- I · Introduction to Metabolism ---------- */
  "I-C1": [
    "<b>สมการ ΔG = ΔH − TΔS</b>:\n- ΔG &lt; 0 = exergonic (เกิดเองได้)\n- ΔG &gt; 0 = endergonic (ต้องพึ่งพลังงาน)",
    "<b>บทบาทของ Enzyme</b>: ลดเฉพาะ activation energy (ΔG‡) → ปฏิกิริยาเร็วขึ้น แต่<b>ไม่เปลี่ยน</b> ΔG, ΔH หรือ ΔS ของปฏิกิริยา",
    "<b>Reaction coupling</b>: ΔG เป็น state function ที่บวกกันได้ → เอาปฏิกิริยาที่ ΔG &gt; 0 (เช่น B → A) ไปจับคู่กับปฏิกิริยาที่ exergonic กว่า → ΔG รวม &lt; 0",
    "<b>ข้อควรระวัง</b>: Exothermic (ΔH &lt; 0) อย่างเดียวไม่การันตีว่าเกิดเองได้ ต้องดูทั้ง ΔH และ −TΔS"
  ],
  "I-C2": [
    "<b>ATP</b>:\n- สลายเป็น ADP + Pi ได้ ~30 kJ/mol (~7.3 kcal/mol)\n- สลายเป็น AMP + PPi → 2 Pi ได้ ~100 kJ/mol (ใช้ในสังเคราะห์ DNA/RNA)",
    "<b>NADH vs NADPH</b>: หมู่ฟอสเฟตส่วนเกินบน NADPH ไม่เปลี่ยนพลังงานอิเล็กตรอน แต่แยกเอนไซม์ที่จับ → เซลล์คุม [NAD⁺]/[NADH] สูง (catabolism) และ [NADP⁺]/[NADPH] ต่ำ (anabolism)",
    "<b>FADH₂</b>: ส่งอิเล็กตรอนทีละ 1 ตัว (ต่างจาก NADH ที่ส่งทีละ 2) และมักเกาะติดกับเอนไซม์",
    "<b>Acetyl-CoA</b>: พกหมู่ acetyl ผ่านพันธะ thioester พลังงานสูง โดยมี pantothenate (B5) และ ADP เป็นโครงหลัก"
  ],
  "I-C3": [
    "<b>Glycolysis (cytosol)</b>: 1 glucose → 2 pyruvate + 2 ATP สุทธิ + 2 NADH (ไม่ใช้ O₂)",
    "<b>Fermentation</b>: ภาวะขาด O₂ →\n- กล้ามเนื้อเปลี่ยน pyruvate → lactate\n- ยีสต์เปลี่ยนเป็น ethanol เพื่อคืน NAD⁺ ให้ glycolysis เดินต่อ",
    "<b>PDHc &amp; TCA (mitochondrial matrix)</b>: pyruvate → acetyl-CoA → เข้า TCA ได้ 3 NADH + 1 FADH₂ + 1 GTP + 2 CO₂ ต่อรอบ",
    "<b>ความสัมพันธ์กับ O₂</b>: TCA ไม่ใช้ O₂ โดยตรง แต่ถ้าไม่มี O₂ ใน ETC จะคืน NAD⁺ ไม่ได้ → TCA หยุดตาม"
  ],
  "I-C4": [
    "<b>สายถ่ายทอดอิเล็กตรอน (IMM)</b>:\n- NADH เข้า Complex I\n- Succinate (FADH₂) เข้า Complex II\n- ทั้งคู่ → CoQ → Complex III → Cyt c → Complex IV → O₂ เป็น H₂O",
    "<b>Proton pump</b>: ปั๊ม H⁺ ออกเฉพาะ Complex I, III, IV (เกาะรวมเป็น supercomplex โดยอาศัย cardiolipin) ส่วน Complex II ไม่ปั๊ม H⁺",
    "<b>Chemiosmosis</b>: H⁺ ไหลกลับเข้า matrix ผ่านกังหัน F₁F₀ ATP synthase (Complex V) → สังเคราะห์ ATP",
    "<b>ผลผลิตพลังงาน</b>:\n- 1 NADH ≈ 2.5 ATP\n- 1 FADH₂ ≈ 1.5 ATP (ตำราเก่า/บทคาร์บใช้ 3 และ 2)"
  ],
  "I-C5": [
    "<b>ETC inhibitors</b>: Rotenone (I), Antimycin A (III), Cyanide/CO/Azide (IV) → หยุดการไหลของ e⁻ → ปั๊ม H⁺ ไม่ได้ → ใช้ O₂ ลดลง + เกิด ROS",
    "<b>Complex IV</b>: ใช้ O₂ ถึง 90% ของเซลล์ และจับ O₂ ที่ศูนย์ Fe-Cu จนรับครบ 4 e⁻ เพื่อกัน ROS",
    "<b>ATP synthase blocker</b>: Oligomycin อุดช่อง F₀ → H⁺ ไหลกลับไม่ได้ → ทั้ง ATP และการใช้ O₂ หยุดตาม",
    "<b>Uncouplers</b>: DNP, FCCP, valinomycin, thermogenin (ไขมันสีน้ำตาลทารก) → ทำลาย H⁺ gradient → ETC เร่งใช้ O₂ แต่ไม่สร้าง ATP → พลังงานออกเป็นความร้อน"
  ],

  /* ---------- C · Carbohydrate Metabolism ---------- */
  "C-C1": [
    "<b>Epimers</b>: น้ำตาลที่ต่างกันแค่คาร์บอนตำแหน่งเดียว →\n- Mannose = C-2 epimer\n- Galactose = C-4 epimer ของ Glucose",
    "<b>Polysaccharides</b>:\n- Homopolysaccharide = น้ำตาลชนิดเดียว (แป้ง, glycogen, cellulose)\n- Heteropolysaccharide = หลายชนิดสลับกัน เช่น GAGs (hyaluronate)",
    "<b>Glycoconjugates</b>: Glycoprotein, proteoglycan, glycolipid (cerebroside), glycoside (digoxin)",
    "<b>HbA1c</b>: Glucose เกาะ β-chain ของ Hb แบบ non-enzymatic → อายุเม็ดเลือดแดง ~120 วัน จึงบอกน้ำตาลเฉลี่ยย้อนหลัง 2–3 เดือน (glycated albumin ~2–3 สัปดาห์)"
  ],
  "C-C2": [
    "<b>3 ขั้นตอนควบคุมของ Glycolysis</b>: Hexokinase/Glucokinase → PFK-1 (rate-limiting) → Pyruvate kinase",
    "<b>Hexokinase vs Glucokinase</b>:\n- เนื้อเยื่อทั่วไปใช้ hexokinase (Km ต่ำ, ถูก G6P ยับยั้ง)\n- ตับใช้ glucokinase (Km สูง, insulin กระตุ้น)",
    "<b>คู่ตรงข้าม Insulin / Glucagon</b>:\n- Insulin เพิ่ม F-2,6-BP → กระตุ้น PFK-1 (glycolysis)\n- Glucagon ลด F-2,6-BP → ปลดล็อก FBPase-1 (gluconeogenesis)",
    "<b>Allosteric</b>:\n- AMP และ F-2,6-BP เร่ง PFK-1\n- ATP, citrate และ H⁺ ยับยั้ง PFK-1"
  ],
  "C-C3": [
    "<b>PDH complex</b>: เปลี่ยน pyruvate → acetyl-CoA + CO₂ + NADH แบบผันกลับไม่ได้ในไมโทคอนเดรีย",
    "<b>5 Coenzymes</b>: TPP (B1), FAD (B2), NAD⁺ (B3), Lipoic acid, CoA (B5) — ใช้ชุดเดียวกันใน α-KGDH และ BCKDH",
    "<b>TCA cycle</b>:\n- 1 รอบได้ 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂\n- คุมด้วยระดับพลังงาน (ATP/NADH) ไม่ได้คุมด้วยฮอร์โมนโดยตรง",
    "<b>ATP รวมต่อ 1 Glucose</b>: สไลด์บทนี้คิด NADH=3, FADH₂=2 → รวม 36 หรือ 38 ATP (ขึ้นกับ shuttle ที่พา NADH เข้าไมโทคอนเดรีย)"
  ],
  "C-C4": [
    "<b>สารตั้งต้น Gluconeogenesis</b>: Pyruvate, lactate, สารตัวกลาง TCA, glucogenic AAs, glycerol และ propionate (จากกรดไขมันคี่) — สร้างจาก acetyl-CoA ไม่ได้",
    "<b>Bypass แรก</b>: Pyruvate → Pyruvate carboxylase (ใช้ Biotin/B7, กระตุ้นด้วย acetyl-CoA) → Oxaloacetate → PEPCK → PEP",
    "<b>อวัยวะที่เกิด</b>:\n- ตับ 90% และ renal cortex 10%\n- กล้ามเนื้อทำไม่ได้เพราะไม่มี glucose-6-phosphatase",
    "<b>Cori cycle</b>: กล้ามเนื้อปล่อย lactate → ตับแปลงกลับเป็น glucose (ใช้ 6 ATP) → ส่งคืนกล้ามเนื้อ"
  ],
  "C-C5": [
    "<b>โครงสร้าง Glycogen</b>:\n- สายตรงเชื่อม α-1,4\n- แตกกิ่งเชื่อม α-1,6",
    "<b>แหล่งเก็บ Glycogen</b>: เก็บในตับ 10% (คุมน้ำตาลเลือด) และกล้ามเนื้อ 1–2% (ใช้หดตัวเอง)",
    "<b>Glycogenolysis</b>:\n- Glycogen phosphorylase ตัด α-1,4 ได้ G1P (เข้า glycolysis ได้สุทธิ 3 ATP เพราะข้ามขั้น hexokinase)\n- Debranching enzyme ตัด α-1,6 ได้ free glucose (2 ATP)",
    "<b>การคุมด้วย Phosphorylation</b>: ภาวะอดอาหาร (glucagon/epinephrine) เติมหมู่ P → Glycogen phosphorylase ทำงาน (ON), Glycogen synthase หยุด (OFF)",
    "<b>หลังมื้ออาหาร (Insulin)</b>: ถอดหมู่ P → Glycogen synthase ON, Glycogen phosphorylase OFF"
  ],
  "C-C6": [
    "<b>PPP (2 ช่วง)</b>:\n- Oxidative (G6PD เป็น rate-limiting) สร้าง NADPH + Ribose-5-P\n- Non-oxidative (transketolase ใช้ B1) หมุนกลับเข้า glycolysis",
    "<b>หน้าที่ 4 อย่างของ NADPH</b>: สังเคราะห์ FA/steroid, สร้าง ROS ฆ่าเชื้อใน WBC, รักษา GSH และรีดิวซ์ MetHb (Fe³⁺ → Fe²⁺)",
    "<b>Phagocytic respiratory burst</b>: O₂ → NADPH oxidase → O₂•⁻ → SOD → H₂O₂ → MPO + Cl⁻ → HOCl⁻ (ขาด NADPH oxidase = ติดเชื้อทางเดินหายใจซ้ำซาก)",
    "<b>G6PD deficiency (X-linked)</b>: RBC ไม่มีไมโทคอนเดรีย พึ่ง PPP สร้าง NADPH เท่านั้น → เจอยา/ถั่วปากอ้า → GSH หมด → เม็ดเลือดแดงแตก"
  ],
  "C-C7": [
    "<b>Fructose metabolism</b>: Fructose → fructokinase → F1P → aldolase B → DHAP + glyceraldehyde (เข้า glycolysis ใต้จุด PFK-1)",
    "<b>Fructose กับ Lactic acidosis</b>: ข้ามด่านควบคุม PFK-1 → ไหลท่วมเข้า glycolysis เกิน aerobic จะรับไหว → แตกเป็น lactate จนเกิด lactic acidosis",
    "<b>Galactose metabolism</b>: Galactose → galactokinase → Gal-1-P → GALT → UDP-galactose → G1P",
    "<b>Classical Galactosemia (ขาด GALT)</b>: ทารกกินนมแม่แล้วท้องเสีย ตับโต hypergalactosemia + galactitol คั่งในเลนส์ตา (ต้อกระจก) → งดนม/แลกโตส"
  ],
  "C-C8": [
    "<b>GLUT1 (Km ~1 mM)</b>: RBC และเซลล์ประสาท → ความชอบสูง ดูดกลูโคสได้ตลอดแม้น้ำตาลเลือดต่ำ",
    "<b>GLUT2 (Km ~15 mM)</b>: ตับ, β-cell ตับอ่อน, ท่อไต → ความชอบต่ำ ทำงานเด่นหลังมื้ออาหารเมื่อน้ำตาลสูง",
    "<b>GLUT3 (Km ~1 mM)</b>: เนื้อเยื่อทั่วไปและเม็ดเลือดขาว → ดูดกลูโคสได้ดีตลอดเวลา",
    "<b>GLUT4 (Km ~5 mM)</b>: กล้ามเนื้อลายและเซลล์ไขมัน → ต้องมี insulin มากระตุ้นให้ย้ายจาก vesicle ขึ้นมาที่เยื่อหุ้มเซลล์"
  ],

  /* ---------- A · Amino Acid Metabolism ---------- */
  "A-C1": [
    "<b>Essential AAs (Try THis VIP MaLL)</b>: ร่างกายสร้างเองไม่ได้ ต้องได้จากอาหาร มิฉะนั้นจะเกิด negative N-balance และสลายกล้ามเนื้อ",
    "<b>Semi-essential</b>:\n- Histidine (ผู้ใหญ่ได้จากจุลินทรีย์ลำไส้ เด็กสร้างไม่พอ)\n- Arginine (ผู้ใหญ่ได้จาก urea cycle ทารกยังไม่พอ)",
    "<b>Non-selective proteolysis</b>: Lysosome ใช้ cathepsin ย่อยในภาวะกรด (ใน cytosol มี cystatin คอยกัน)",
    "<b>Ubiquitin-proteasome (selective)</b>:\n- E1 → E2 → E3 ligase (เลือกเป้าเฉพาะเจาะจง) ต่อสาย K48-polyubiquitin → ส่ง 26S proteasome\n- โปรตีนที่มี PEST หรือปลาย N เป็น R, D, L, K, F สลายเร็ว"
  ],
  "A-C2": [
    "<b>Transamination</b>: ย้ายหมู่ α-amino จาก AA ไปให้ α-ketoglutarate → ได้ glutamate (ใช้ PLP/B6, ผันกลับได้, AST/ALT เป็นคู่หลัก)",
    "<b>ข้อยกเว้น Transaminase</b>:\n- มนุษย์ไม่มี transaminase ของ lysine &amp; threonine\n- ตับแทบไม่มี BCAA transaminase (เด่นที่กล้ามเนื้อ)",
    "<b>Oxidative deamination</b>: ตับใช้ glutamate dehydrogenase (GDH) ปลดปล่อย NH₄⁺ อิสระ →\n- พลังงานต่ำ (ADP/GDP) กระตุ้น\n- พลังงานสูง (ATP/GTP/NADPH) ยับยั้ง",
    "<b>การขนส่งจากกล้ามเนื้อ</b>: ย้ายหมู่ NH₂ ใส่ pyruvate และ glutamate → ปล่อย alanine และ glutamine ที่ไม่เป็นพิษเข้ากระแสเลือด"
  ],
  "A-C3": [
    "<b>NH₃ เข้าสมอง</b>: ดึง α-ketoglutarate → glutamate → glutamine สะสมใน astrocyte",
    "<b>ขาดพลังงาน</b>: α-KG พร่อง → TCA cycle และ malate-aspartate shuttle ชะลอ → ETC ลดลง → ATP ต่ำ",
    "<b>สมองบวม</b>: Glutamine สูงใน astrocyte ดึงน้ำเข้าเซลล์แบบ osmotic → astrocyte บวม → brain swelling",
    "<b>Encephalopathy</b>: GABAergic tone เพิ่ม + เยื่อหุ้มไมโทคอนเดรียเสีย → เซลล์ตายและสมองเสื่อมจากแอมโมเนีย"
  ],
  "A-C4": [
    "<b>ในไมโทคอนเดรีย</b>: CPS-I (rate-limiting, ต้องมี N-acetylglutamate กระตุ้น) สร้าง carbamoyl-P → OTC ต่อกับ ornithine เป็น citrulline",
    "<b>ใน Cytosol</b>: ASS เติม Asp → ASL ตัดปล่อย fumarate (เชื่อม TCA cycle) + arginine → Arginase แตกเป็น urea + ornithine",
    "<b>CPS-I vs CPS-II</b>:\n- CPS-I อยู่ในไมโทคอนเดรีย (urea cycle)\n- CPS-II อยู่ใน cytosol (สร้าง pyrimidine)",
    "<b>ความรุนแรงของโรค</b>:\n- ขาดเอนไซม์ต้นน้ำ (CPS-I, NAGS, OTC) → แอมโมเนียสูงรุนแรง + Arg ต่ำ\n- ขาด arginase → แอมโมเนียสูงไม่มากแต่ Arg ในเลือดสูง"
  ],
  "A-C5": [
    "<b>Glucogenic vs Ketogenic</b>:\n- Pure ketogenic มีแค่ 2 ตัวคือ Leucine และ Lysine (เข้า succinyl-CoA หรือสร้างกลูโคสไม่ได้)\n- ทั้งสองแบบ = WIFTY (W, I, F, T, Y)",
    "<b>Glycine–Serine (SHMT)</b>: ใช้ PLP และ THF เชื่อมเข้าสู่ thymidylate synthase cycle สำหรับสร้าง DNA",
    "<b>Tryptophan → Niacin (B3)</b>: ใช้ B2 และ B6 → ถ้าขาด B6 แล้วให้กิน Trp (tryptophan loading) จะมี xanthurenate ออกในปัสสาวะ",
    "<b>Hartnup &amp; Oxalate</b>:\n- ดูดซึม Trp ไม่ได้ → อาการคล้าย pellagra\n- Glycine → glyoxylate → ถ้าแปลงกลับไม่ได้จะกลายเป็นนิ่ว oxalate"
  ],
  "A-C6": [
    "<b>Aspartate → Glucose</b>: คู่ keto acid ของ Asp คือ OAA → แปลงเป็น malate ด้วย malate dehydrogenase ออกสู่ cytosol → OAA → PEP → glucose",
    "<b>Histidine → FIGLU</b>: การสลาย His ผ่าน FIGLU ซึ่งต้องใช้ THF → ถ้าขาด folate จะพบ FIGLU คั่ง",
    "<b>Phenylalanine → Tyrosine (PKU)</b>: ขาด PAH (ใช้ cofactor BH₄) → Phe คั่ง, กลิ่นอับ (phenylacetate), ชัก, ผิวขาวเพราะ Phe ยับยั้ง tyrosinase + ขาด Tyr → ต้องเสริม Tyr และงด aspartame",
    "<b>Tyrosine → Fumarate (Alkaptonuria)</b>: ขาด homogentisate oxidase → homogentisate คั่ง → ปัสสาวะดำเมื่อโดนอากาศ + ข้อเสื่อม/เนื้อเยื่อคล้ำ (ochronosis)"
  ],
  "A-C7": [
    "<b>SAM &amp; Homocysteine</b>: Methionine → SAM (ตัวให้หมู่เมทิล) → SAH → homocysteine (อนุมูลอิสระทำลายหลอดเลือด → atherosclerosis)",
    "<b>2 ทางกำจัด Homocysteine</b>:\n- Remethylation กลับเป็น Met (methionine synthase ใช้ B12 + B9)\n- Transsulfuration รวมกับ serine เป็น cystathionine (cystathionine β-synthase ใช้ B6) → cysteine",
    "<b>แหล่งสร้าง Cysteine</b>:\n- โครงคาร์บอนมาจาก serine\n- อะตอมกำมะถันมาจาก methionine",
    "<b>BCAA &amp; MSUD</b>: Val, Leu, Ile ถูก transaminate ที่กล้ามเนื้อ แล้วผ่าน BCKDH → ขาด BCKDH = Maple syrup urine disease (กรดคั่ง + ปัสสาวะกลิ่นหวานคล้ายน้ำเชื่อม)"
  ],
  "A-C8": [
    "<b>Post-prandial state</b>: ตับแทบไม่มี BCAA transaminase → หลังผ่านตับ สัดส่วน BCAAs (Val, Ile, Leu) จึงสูงขึ้น (~20% → 65%) เพื่อส่งไปกล้ามเนื้อ",
    "<b>Enterocytes &amp; Immune cells</b>: ใช้ glutamine เป็นเชื้อเพลิงหลัก",
    "<b>Cahill cycle (Glucose-Alanine)</b>: ช่วงอดอาหาร กล้ามเนื้อส่ง alanine ไปตับ → ตับเอาคาร์บอนไปสร้างกลูโคส และเอาไนโตรเจนเข้า urea cycle",
    "<b>Chronic acidosis</b>: ตับเพิ่มการสร้าง glutamine (ลด urea) ส่งไปไต → ไตทำ glutaminolysis ปล่อย NH₃ มาจับ H⁺ ขับออกในปัสสาวะ"
  ],
  "A-C9": [
    "<b>Melanin (จาก Tyrosine)</b>: เอนไซม์แรกคือ tyrosinase (ต้องใช้ Cu⁺) → ขาดเฉพาะ tyrosinase = ผิวเผือก (albinism) โดยร่างกายส่วนอื่นปกติ",
    "<b>Catecholamines (จาก Tyrosine)</b>: Tyrosine → L-DOPA (BH₄) → Dopamine (PLP) → NE (Vit C) → Epinephrine (SAM)",
    "<b>Serotonin &amp; Melatonin (จาก Tryptophan)</b>: Carcinoid tumor ที่สร้าง serotonin มากเกินไปอาจดึง Trp ไปหมดจนขาด niacin",
    "<b>NO &amp; Creatine</b>:\n- Arginine → NOS → Nitric oxide\n- Creatine สร้างจาก Arg + Gly + Met (ไม่ใช้ Lys; Lys+Met ใช้สร้าง carnitine)"
  ],

  /* ---------- N · Nucleotide Metabolism ---------- */
  "N-C1": [
    "<b>Purine de novo</b>:\n- สร้างวงแหวนบนน้ำตาล ribose (PRPP) โดยตรง\n- ขั้น committed step คือ PRPP amidotransferase",
    "<b>สารตั้งต้นวง Purine</b>: Glycine, aspartate, glutamine, CO₂ และ N¹⁰-formyl-THF",
    "<b>Regulation 3 แบบ</b>:\n- Feed-forward activation ด้วย PRPP\n- Feedback inhibition ด้วย IMP, AMP, GMP\n- Cross-regulation",
    "<b>Cross-regulation</b>:\n- IMP → AMP ใช้พลังงานจาก GTP\n- IMP → GMP ใช้ ATP ทำให้ปริมาณ A และ G สมดุลกัน"
  ],
  "N-C2": [
    "<b>Purine salvage</b>: รีไซเคิลเบส purine ~90% กลับเป็นนิวคลีโอไทด์ (อีก 10% เป็น uric acid) →\n- HGPRT กู้ hypoxanthine/guanine\n- APRT กู้ adenine (ทั้งคู่ใช้ PRPP)",
    "<b>Lesch-Nyhan syndrome (X-linked)</b>: ขาด HGPRT สมบูรณ์ → salvage พัง + PRPP เหลือล้นไปเร่ง de novo → ยูริกสูงมาก + ปัญญาอ่อน + ทำร้ายตัวเอง",
    "<b>Purine nucleotide cycle</b>: สำคัญในกล้ามเนื้อออกกำลังกาย ช่วยเปลี่ยน aspartate → fumarate เติมเข้า TCA cycle",
    "<b>ขาด AMP deaminase</b>: ทำ anaplerosis ไม่ทัน → อ่อนล้าและตะคริวหลังออกกำลังหนัก"
  ],
  "N-C3": [
    "<b>Pyrimidine de novo</b>: สร้างวงแหวนก่อนใน cytosol จาก carbamoyl-P (CPS-II) + aspartate แล้วค่อยต่อ PRPP เป็น OMP → UMP",
    "<b>Regulation</b>:\n- เอนไซม์ 3 หน้าที่ CAD (มี CPS-II) ถูกกระตุ้นด้วย ATP และยับยั้งด้วย UTP/CTP\n- OMP decarboxylase ถูกยับยั้งด้วย UMP",
    "<b>Hereditary orotic aciduria</b>: ขาด UMP synthase → orotic acid คั่งและขาด pyrimidine",
    "<b>การรักษา</b>: กิน uridine เพื่อเข้า salvage เปลี่ยนเป็น UMP → UTP ข้ามจุดที่เสียและไปยับยั้ง CPS-II"
  ],
  "N-C4": [
    "<b>rNDP reductase</b>: ลด rNDP เป็น dNDP (เช่น ADP → dADP) โดยใช้ NADPH ผ่าน thioredoxin",
    "<b>การคุม rNDP reductase</b>:\n- A-site จับ ATP = เปิด\n- A-site จับ dATP = ปิดทั้งหมด\n- S-site เลือกชนิดเบสให้สมดุล",
    "<b>Thymidylate synthase (TS)</b>: เปลี่ยน dUMP → dTMP โดยใช้ 5,10-methylene-THF (ได้ DHF แล้ว DHFR คืนเป็น THF)",
    "<b>ยาต้านมะเร็ง</b>:\n- Methotrexate ยับยั้ง DHFR แบบแข่งขัน\n- 5-FU (แปลงเป็น F-dUMP) ยับยั้ง thymidylate synthase"
  ],
  "N-C5": [
    "<b>Purine degradation</b>: สลายเป็น hypoxanthine → xanthine → uric acid ผ่าน xanthine oxidase → ถ้ายูริกสูงจะตกผลึกเข็ม monosodium urate ในข้อ (gout)",
    "<b>กลไก Allopurinol</b>: ยับยั้ง xanthine oxidase → hypoxanthine ↑, xanthine ↓, uric acid ↓ → hypoxanthine ถูกกู้ทาง salvage เพิ่ม → ใช้ PRPP หมดลง (PRPP ↓) → ยับยั้ง de novo purine",
    "<b>การรักษา Gout</b>:\n- ระยะอักเสบเฉียบพลันใช้ colchicine/NSAIDs\n- ระยะเรื้อรัง/สร้างเกินใช้ allopurinol",
    "<b>Pyrimidine degradation</b>:\n- C/U → β-alanine\n- Thymine (มีเฉพาะใน DNA) → β-aminoisobutyrate จึงใช้วัด DNA turnover ได้"
  ],
  "N-C6": [
    "<b>ADA deficiency (AR)</b>: ขาด adenosine deaminase → deoxyadenosine คั่งกลายเป็น dATP สูงมาก → ปิด A-site ของ rNDP reductase → T cell และ B cell แบ่งตัวไม่ได้ → SCID",
    "<b>6-Mercaptopurine (6-MP)</b>: Purine analog ที่รับ PRPP แล้วยับยั้ง committed step ของ purine de novo (ใช้รักษามะเร็งเม็ดเลือดขาวในเด็ก)",
    "<b>AZT (Zidovudine)</b>: 3'-azido thymidine analog ยับยั้ง HIV reverse transcriptase แบบตัดสาย DNA",
    "<b>Acyclovir (Anti-HSV)</b>: ต้องให้เอนไซม์ thymidine kinase ของไวรัส HSV เติมฟอสเฟตตัวแรกก่อน → แข่งกับ dGTP ตัดสาย DNA ไวรัสอย่างจำเพาะ"
  ],

  /* ---------- L · Lipid Metabolism ---------- */
  "L-C1": [
    "<b>Phospholipids &amp; Sphingolipids</b>: โมเลกุล amphipathic สร้างที่ SER/Golgi เป็นโครงสร้างเยื่อหุ้มเซลล์",
    "<b>Lung surfactant (DPPC / lecithin)</b>:\n- ลดแรงตึงผิวถุงลมไม่ให้แฟบ\n- ทารกคลอดก่อนกำหนดขาด DPPC → NRDS\n- ตรวจความพร้อมปอดด้วย L/S ratio &gt; 2 (ให้แม่รับ dexamethasone)",
    "<b>Phospholipid พิเศษ</b>:\n- Cardiolipin (IMM)\n- Phosphatidylserine (สัญญาณ apoptosis)\n- PI → PIP₂ (สื่อสัญญาณ)",
    "<b>Sphingolipid พิเศษ</b>:\n- Sphingomyelin (ปลอกไมอีลิน)\n- Ceramide (ผิวหนัง)\n- Ganglioside (ตัวรับ cholera toxin)"
  ],
  "L-C2": [
    "<b>Cholesterol synthesis (cytosol, ตับหลัก)</b>: Acetyl-CoA → HMG-CoA → HMG-CoA reductase (rate-limiting) → mevalonate → CHO (27C)",
    "<b>การคุม HMG-CoA reductase</b>:\n- Insulin ถอดหมู่ P (ON)\n- Glucagon เติมหมู่ P (OFF)\n- CHO ในเซลล์สูงยับยั้งการสร้างเอนไซม์",
    "<b>Esterification</b>:\n- ACAT ทำงานในเซลล์ (เก็บสะสม/foam cell)\n- LCAT ทำงานในพลาสมาบน HDL (reverse CHO transport)",
    "<b>การขับออก &amp; ยาลดไขมัน</b>:\n- ตับสร้าง bile acid ผ่าน CYP7A1 (ขาด bile salt → steatorrhea + นิ่ว)\n- Statin (ยับยั้ง HMG-CoA reductase) + Bile acid sequestrant (กันดูดกลับน้ำดี) → ตับขาด CHO → เพิ่ม LDL receptor → LDL ในเลือดลด"
  ],
  "L-C3": [
    "<b>Chylomicron (Apo B-48)</b>: ขนส่ง TG จากอาหารผ่านท่อน้ำเหลือง → เนื้อเยื่อ",
    "<b>VLDL → IDL → LDL (Apo B-100)</b>: ตับส่งออก TG ใน VLDL → ย่อยเหลือ LDL ที่อุดม CHO ('bad cholesterol')",
    "<b>HDL (Apo A-I)</b>: กระตุ้น LCAT ทำ reverse cholesterol transport จากเนื้อเยื่อกลับตับ ('good cholesterol') และแบ่ง Apo C-II/E ให้ CM/VLDL",
    "<b>Apolipoprotein เด่น</b>:\n- Apo C-II กระตุ้น LPL\n- Apo E จับตัวรับที่ตับเพื่อเก็บ remnant",
    "<b>MTP</b>: ขาด MTP (ถ่ายไขมันเข้า CM/VLDL) = Abetalipoproteinemia"
  ],
  "L-C4": [
    "<b>สูตร Friedewald</b>: LDL-CHO = Total CHO − HDL − (TG ÷ 5) (ใช้เมื่อ TG &lt; 400 mg/dL)",
    "<b>Type I (ขาด LPL / Apo C-II)</b>: TG สูงมาก, CM คั่ง → พลาสมาใสมีชั้นครีมลอยบน → งด LCFA, เสริม MCFA",
    "<b>Type IIa (FH, LDL receptor เสีย)</b>: CHO &amp; LDL สูงมาก, พลาสมาเหลืองใส → เกิด xanthoma ที่เอ็นร้อยหวายและหลอดเลือดหัวใจตีบเร็ว",
    "<b>Type IIb (LDL + VLDL สูง, พลาสมาขุ่น)</b>: สไลด์ระบุ Apo B defect",
    "<b>Type III–V</b>:\n- Type III (Apo E) = IDL สูง\n- Type IV = VLDL สูง\n- Type V = VLDL + CM"
  ],
  "L-C5": [
    "<b>การสร้าง Glycerol-3-P</b>:\n- ตับมี glycerol kinase เปลี่ยน glycerol → G3P ได้โดยตรง\n- เซลล์ไขมันไม่มี จึงต้องพึ่ง DHAP จาก glycolysis",
    "<b>Glycerol kinase deficiency</b>: ตับใช้ free glycerol ไม่ได้ → เกิด hyperglycerolemia และ glyceroluria",
    "<b>Fed state (↑ Insulin)</b>: กระตุ้น LPL ที่หลอดเลือดฝอยให้ย่อย TG จาก CM/VLDL เข้าเก็บในเซลล์ไขมัน + ดึงกลูโคสเข้าทาง GLUT4",
    "<b>Fasting state (↑ Glucagon/Epinephrine)</b>: ↑ cAMP → PKA เติมหมู่ P กระตุ้น HSL → สลาย TG เป็น FFA (+ albumin) ส่งเนื้อเยื่อ และ glycerol ส่งตับทำ GNG"
  ],
  "L-C6": [
    "<b>Citrate shuttle</b>: หลังอาหาร ส่ง acetyl-CoA จากไมโทคอนเดรียออกสู่ cytosol ในรูป citrate",
    "<b>ACC (rate-limiting, ใช้ Biotin)</b>:\n- เปลี่ยน acetyl-CoA → malonyl-CoA\n- กระตุ้นด้วย citrate &amp; insulin (dephosphorylation)\n- ยับยั้งด้วย palmitoyl-CoA &amp; glucagon",
    "<b>Fatty acid synthase (7 รอบ)</b>: เติมทีละ 2C จาก malonyl-CoA ใช้ 14 NADPH (จาก PPP + malic enzyme) → ได้ palmitate (16:0)",
    "<b>Desaturation (ER)</b>: คนสร้างพันธะคู่เกินตำแหน่ง Δ9 ไม่ได้ → กรดไขมันจำเป็น (EFA) คือ linoleic (ω-6) และ α-linolenic (ω-3)"
  ],
  "L-C7": [
    "<b>Carnitine shuttle (เฉพาะ LCFA C13–22)</b>:\n- กระตุ้นใช้ 2 ATP → CPT-I (rate-limiting, ถูก malonyl-CoA ยับยั้งกัน futile cycle) → translocase → CPT-II\n- SCFA/MCFA ข้ามเข้าได้เลย",
    "<b>โรคของ Carnitine &amp; β-ox</b>:\n- Primary carnitine def. (carnitine ต่ำ, FFA สูง)\n- CPT-I (น้ำตาลต่ำ)\n- CPT-II (acylcarnitine เป็นพิษ → sudden cardiac arrest)\n- MCAD (dicarboxylic acid สูง)",
    "<b>ผลผลิต Palmitate (16:0)</b>: 7 รอบได้ 8 acetyl-CoA + 7 NADH + 7 FADH₂ = 106 ATP จริง (หรือ 129 ATP ทฤษฎี)",
    "<b>กรดไขมันพิเศษ</b>:\n- VLCFA (&gt;22C) ตัดสั้นที่ peroxisome ก่อน (เสีย = Zellweger)\n- Odd-chain FA ได้ propionyl-CoA → succinyl-CoA (ใช้ biotin &amp; B12)"
  ],
  "L-C8": [
    "<b>Ketogenesis (ไมโทคอนเดรียตับ)</b>: อดอาหาร/DKA → β-ox สูง + OAA ถูกดึงไป GNG → acetyl-CoA ผ่าน HMG-CoA synthase (rate-limiting) → acetoacetate, β-hydroxybutyrate, acetone",
    "<b>เทียบกับสร้าง CHO</b>:\n- Ketogenesis เกิดในไมโทคอนเดรีย (HMG-CoA lyase)\n- CHO เกิดใน cytosol (HMG-CoA reductase)",
    "<b>Ketolysis (ใช้ SCOT)</b>:\n- เกิดใน Muscle, Brain, Kidney, Heart (MBK in Heart)\n- ตับขาด SCOT และ RBC ไม่มีไมโทคอนเดรียจึงใช้ ketone ไม่ได้",
    "<b>SCOT deficiency &amp; DKA</b>:\n- ขาด SCOT → ketoacidosis เป็นพัก ๆ ตอนอด/ติดเชื้อ (น้ำตาลปกติระหว่างรอบ)\n- DKA (T1DM) → ขาดอินซูลินจนเลือดเป็นกรดและลมหายใจกลิ่นผลไม้ (acetone)"
  ],
  "L-C9": [
    "<b>Arachidonic acid (20:4, จาก linoleic)</b>: ถูกปล่อยจากเยื่อหุ้มเซลล์ด้วย PLA₂ (Corticosteroids ยับยั้งขั้นนี้)",
    "<b>COX pathway</b>: COX-1 (housekeeping: กระเพาะ, ไต, เกล็ดเลือด) &amp; COX-2 (อักเสบ) → สร้าง PGs, PGI₂ (ต้านเกล็ดเลือด), TXA₂ (กระตุ้นเกล็ดเลือด)",
    "<b>5-LOX pathway</b>: สร้าง leukotrienes (LTC₄, LTD₄, LTE₄) → เรียกเม็ดเลือดขาวและทำให้หลอดลมหดเกร็ง",
    "<b>Aspirin-induced asthma</b>: Aspirin ยับยั้ง COX แบบถาวร (กัน MI) → arachidonic acid ไหลเทไปทาง 5-LOX แทน → leukotriene พุ่ง → หอบหืดกำเริบ"
  ],

  /* ---------- E · Alcohol Metabolism ---------- */
  "E-C1": [
    "<b>สูตรคำนวณ Unit</b>:\n- ABV (%) × ปริมาตร (mL) ÷ 1,000\n- Standard drink ไทย = 10 g (สหรัฐฯ = 14 g)",
    "<b>พลังงาน</b>: แอลกอฮอล์ 1 g ให้ 7 kcal",
    "<b>การดูดซึมและ First-pass</b>: ละลายได้ทั้งน้ำและไขมัน ซึมผ่านทางเดินอาหารแบบ passive diffusion → ผ่าน gastric ADH และเข้าตับทาง portal vein ก่อน",
    "<b>อัตราการกำจัด</b>: BAC ลดลงเฉลี่ย ~15 mg%/ชม. (ช่วง 10–35 mg%/ชม. ≈ 1 ดื่มมาตรฐาน/ชม.)",
    "<b>3 เส้นทางในตับ</b>:\n- Cytosolic ADH (~80%)\n- ER MEOS/CYP2E1 (~10–20%)\n- Peroxisomal catalase (~2%)"
  ],
  "E-C2": [
    "<b>2 ขั้นหลัก</b>: Ethanol → (cytosolic ADH) → Acetaldehyde (สารพิษ) → (mitochondrial ALDH2) → Acetate (ไม่เป็นพิษ)",
    "<b>ชะตากรรม Acetate</b>: ส่วนใหญ่ออกสู่กระแสเลือดไปเปลี่ยนเป็น acetyl-CoA ที่กล้ามเนื้อและเนื้อเยื่ออื่น",
    "<b>East Asian flushing (ALDH2*2)</b>: เอนไซม์ ALDH2 ทำงานต่ำมาก → acetaldehyde คั่งเร็วแม้ดื่มน้อย → หลอดเลือดขยาย (หน้าแดง), ใจสั่น, คลื่นไส้",
    "<b>ความเสี่ยงระยะยาว</b>: ผู้ที่หน้าแดงแต่ยังดื่มหนักมีความเสี่ยงมะเร็งหลอดอาหารสูงขึ้นมาก"
  ],
  "E-C3": [
    "<b>MEOS (CYP2E1 ใน ER)</b>: การดื่มเรื้อรังกระตุ้นกิจกรรม CYP2E1 เพิ่มขึ้น 5–10 เท่า กลายเป็นเอนไซม์หลักในการสลายเอทานอลความเข้มข้นสูง",
    "<b>อันตรายจาก ROS</b>: CYP2E1 ใช้ NADPH + O₂ → ปล่อย ROS ทำลายตับและสร้าง DNA adduct",
    "<b>Drug interaction</b>: CYP2E1 ที่ถูกกระตุ้นเปลี่ยนพาราเซตามอล (acetaminophen) เป็นสารพิษต่อตับมากขึ้น",
    "<b>สมองและทารก</b>:\n- ~60% ของเอทานอลในสมองถูกสลายด้วย catalase (ALDH ที่ BBB กัน acetaldehyde จากเลือด)\n- เอทานอลผ่านรกได้อิสระ"
  ],
  "E-C4": [
    "<b>กลไกตั้งต้น</b>: ทั้ง ADH และ ALDH เปลี่ยน NAD⁺ → NADH → อัตราส่วน NADH/NAD⁺ พุ่งสูงมาก",
    "<b>Hypoglycemia</b>: NADH สูงดัน pyruvate → lactate และ OAA → malate → ยับยั้ง gluconeogenesis (น้ำตาลตกในคนอดอาหาร)",
    "<b>Fatty liver</b>: NADH ดัน DHAP → G3P และยับยั้ง β-oxidation → กรดไขมันรวมกับ G3P สะสมเป็น TG ในตับ",
    "<b>Lactic acidosis, Gout &amp; Ketoacidosis</b>:\n- Lactate แย่งขับยูริกที่ URAT1 (ยูริกสูง)\n- TCA ชะงักทำให้ acetyl-CoA ไหลไปสร้าง β-hydroxybutyrate"
  ],
  "E-C5": [
    "<b>Methanol ('Wood alcohol')</b>: ถูก ADH เปลี่ยนเป็น formaldehyde แล้ว ALDH เปลี่ยนเป็น formic acid",
    "<b>อาการพิษเมทานอล</b>: เลือดเป็นกรดรุนแรง (metabolic acidosis), ทำลายจอประสาทตา/เส้นประสาทตา, ตามัวจนตาบอด (ขนาดถึงตาย ~0.5 mL/kg)",
    "<b>Isopropanol</b>: ถูก ADH เปลี่ยนเป็น acetone (ketosis แต่ไม่เป็นกรดรุนแรง)",
    "<b>ยาต้านพิษ</b>:\n- Fomepizole (หรือ ethanol) ยับยั้ง ADH/CYP2E1 ไม่ให้สร้างสารพิษ\n- Disulfiram ยับยั้ง ALDH"
  ],

  /* ---------- M · Mineral Metabolism ---------- */
  "M-C1": [
    "<b>แบ่งตามปริมาณ</b>:\n- Major (&gt;5 g ในร่างกาย, ต้องการ &gt;100 mg/วัน: Ca, P, Mg, Na, K, Cl, S)\n- Trace (&lt;5 g, &lt;100 mg/วัน: Fe, Cu, Zn, I, F, Se ฯลฯ)",
    "<b>ตัวช่วยดูดซึม</b>: ความต้องการของร่างกายสูง, กรด HCl ในกระเพาะ (ช่วยละลายแร่ธาตุ; ยาลดกรด/สูงอายุทำให้ดูดซึมลดลง), วิตามิน D/C",
    "<b>ตัวขัดขวาง</b>: Phytate (รำข้าว), Oxalate (ผักโขม — ดูด Ca ได้แค่ ~5%), Polyphenols (ชา/โกโก้), แร่ประจุ 2+ แย่งกัน (Zn สูงกด Cu)",
    "<b>การขับออก</b>:\n- ส่วนใหญ่ทางปัสสาวะ (ไตวายต้องคุม P และ Mg)\n- ยกเว้นทองแดง (Cu) ขับออกทางน้ำดีเท่านั้น"
  ],
  "M-C2": [
    "<b>Ca²⁺ ในเลือด (8.5–10.5 mg/dL)</b>:\n- รูป active คือ ionized Ca²⁺\n- อีกราว 40% จับ albumin โดยแย่งที่กับ H⁺",
    "<b>pH กับ Ca²⁺</b>: Alkalosis (H⁺ น้อย) → Ca²⁺ จับ albumin มากขึ้น → ionized Ca²⁺ ลด → เกิด tetany/carpopedal spasm (Acidosis ตรงข้าม)",
    "<b>PTH &amp; Calcitriol</b>: Ca²⁺ ต่ำ → PTH ↑ → ไตดูดกลับ Ca²⁺ + สร้าง calcitriol + ขับ PO₄³⁻ (phosphaturia) → ลำไส้ดูดผ่าน TRPV6/calbindin",
    "<b>Hyperphosphatemia ใน CKD</b>: ไตขับฟอสเฟตไม่ได้ + อาหารฟอสเฟตสูง → P &gt; 4.5 mg/dL → กระตุ้น FGF23 → ยับยั้ง calcitriol"
  ],
  "M-C3": [
    "<b>Magnesium</b>: ไอออนบวกอันดับ 2 ในเซลล์ จับ ATP เป็น Mg-ATP (&gt;300 เอนไซม์) และจำเป็นต่อการหลั่ง PTH ('Mg ต่ำลาก Ca และ K ลงด้วย')",
    "<b>Sodium (135–145 mM)</b>:\n- ไอออนบวกหลักใน ECF คุม osmolarity\n- กิน Na⁺ สูง → ดึงน้ำคั่งใน ECF → cardiac output ↑ → ความดันสูง (และกดการหลั่ง renin)",
    "<b>DASH Diet</b>: ลด Na⁺/ไขมันอิ่มตัว เพิ่ม K⁺/Ca²⁺/Mg²⁺/ไฟเบอร์ (UL โซเดียม 2,300 mg/วัน = เกลือ 1 ช้อนชา)",
    "<b>Potassium (98% ICF, 3.5–5.0 mM)</b>:\n- Acidosis ดัน K⁺ ออกนอกเซลล์ (hyperkalemia)\n- Alkalosis ดึง K⁺ เข้าเซลล์ (hypokalemia)"
  ],
  "M-C4": [
    "<b>สมดุลเหล็ก</b>:\n- ~80% ของเหล็กที่สร้าง RBC (20 mg/วัน) มาจากการรีไซเคิลโดย RES macrophage\n- ดูดซึมจากอาหารแค่ 1–2 mg/วัน",
    "<b>การดูดซึมที่ Duodenum</b>:\n- Heme เข้าทาง HCP1\n- Non-heme (Fe³⁺) ถูกรีดิวซ์เป็น Fe²⁺ → เข้าทาง DMT1 → เก็บเป็น ferritin หรือส่งออกเลือดทาง ferroportin (เกาะ transferrin รูป Fe³⁺)",
    "<b>Iron deficiency</b>:\n- ซีดเม็ดเล็กสีจาง (microcytic hypochromic)\n- ตรวจยืนยันแม่นสุดคือ serum ferritin ต่ำ",
    "<b>Hepcidin &amp; Hemochromatosis</b>: Hepcidin ทำลาย ferroportin → ขาด hepcidin (HFE C282Y) → ดูดซึมเหล็กไม่ยั้ง → เหล็กเกิน (ferritin &amp; transferrin sat สูง; 1° เจาะเลือดออก, 2° ให้ deferoxamine)"
  ],
  "M-C5": [
    "<b>Cuproenzymes</b>: Cytochrome c oxidase (ETC), tyrosinase (melanin), SOD, lysyl oxidase (collagen), ceruloplasmin (เปลี่ยน Fe²⁺→Fe³⁺)",
    "<b>ทางขับออกทางเดียว</b>: ทองแดงถูกตับขับออกทางน้ำดีเท่านั้น (biliary excretion)",
    "<b>บทบาท ATP7B</b>: ใส่ Cu ให้ apoceruloplasmin และขนส่ง Cu แบบ anterograde จาก Golgi ไปเยื่อหุ้มเซลล์ด้าน bile canaliculi",
    "<b>Wilson disease (AR, ATP7B เสีย)</b>: Ceruloplasmin ต่ำ, Cu คั่งในตับ สมอง และกระจกตา (Kayser–Fleischer ring) → รักษาด้วย D-penicillamine / Zn acetate"
  ],
  "M-C6": [
    "<b>Zinc (99% ICF)</b>: ช่วยสร้าง/ตกผลึก insulin และเป็น cofactor ของ ADH, carbonic anhydrase, LDH, SOD → ขาดแล้วผิวอักเสบ แผลหายช้า",
    "<b>Selenium</b>: องค์ประกอบสำคัญของเอนไซม์ต้านอนุมูลอิสระ glutathione peroxidase และการทำงานของไทรอยด์",
    "<b>Iodine</b>: 75% อยู่ในไทรอยด์ เป็นโครงสร้าง T3/T4 →\n- ขาดรุนแรงในครรภ์ = cretinism (ปัญญาอ่อน)\n- ขาดทั่วไป = คอพอก (goiter)",
    "<b>Fluoride</b>:\n- สร้างผลึก hydroxyfluorapatite กันฟันผุ\n- ได้มากเกินขณะสร้างเคลือบฟัน = ฟันตกกระ (dental fluorosis)"
  ],

  /* ---------- W · Water-Soluble Vitamins ---------- */
  "W-C1": [
    "<b>สมบัติทั่วไป</b>: ซึมตรงเข้ากระแสเลือด ขับทางปัสสาวะ ไม่สะสม (ยกเว้น B9 และ B12) ไม่ทนความร้อน (โดยเฉพาะ Vit C) และ B2 ไม่ทนแสง",
    "<b>RBC enzyme tests</b>:\n- B1 ตรวจ ETK (+TPP effect)\n- B2 ตรวจ EGRA (+FAD coeff)\n- B6 ตรวจ RBC ALT/AST (+PLP)",
    "<b>Loading tests</b>:\n- B6 ใช้ tryptophan loading (ดู xanthurenic acid)\n- B9 ใช้ histidine loading (ดู FIGLU, ขึ้นได้ใน B12 ด้วย)\n- Vit C ใช้ saturation test",
    "<b>B12 test</b>: Schilling test ใช้แยกสาเหตุการดูดซึม (เช่น pernicious anemia)"
  ],
  "W-C2": [
    "<b>Thiamine (B1 → TPP)</b>: Coenzyme ของ PDH, α-KGDH, BCKDH และ transketolase ใน PPP",
    "<b>ปัจจัยเสี่ยง</b>: พิษสุราเรื้อรัง, กินปลาร้า/หอยดิบ (มี thiaminase ทำลายด้วยความร้อนได้), ชา/หมากพลู (antithiamine ทนร้อน)",
    "<b>Wet vs Dry Beriberi</b>:\n- Wet = หัวใจวายแบบ high-output + บวมกดบุ๋ม\n- Dry = กล้ามเนื้อลีบ + ชาปลายมือปลายเท้า (ไม่บวม)",
    "<b>Wernicke–Korsakoff</b>:\n- Wernicke = สับสน, เดินเซ, ตาเหล่/ตากระตุก\n- Korsakoff = ความจำเสื่อม + แต่งเรื่อง (mammillary body เสียหาย) → ตรวจด้วย ETK"
  ],
  "W-C3": [
    "<b>Riboflavin (B2 → FMN/FAD)</b>:\n- ขนส่งอิเล็กตรอนใน ETC/TCA\n- ขาดแล้วตาแสบ (corneal neovascularization), ลิ้นเลี่ยนแดง (glossitis), ปากนกกระจอก (cheilosis) → ตรวจ EGRA",
    "<b>Niacin (B3 → NAD/NADP)</b>: สังเคราะห์จาก tryptophan ได้ (60 mg → 1 mg, ต้องใช้ B1, B2, B6)",
    "<b>สาเหตุขาด B3</b>: กินข้าวโพดเป็นหลัก (niacytin จับแน่น + Trp ต่ำ + Leu สูง), แอลกอฮอล์, Hartnup disease, carcinoid syndrome",
    "<b>Pellagra</b>: 3Ds (Dermatitis ผิวไหม้แดดลอก, Diarrhea ท้องเสีย, Dementia สมองเสื่อม)",
    "<b>Niacin ขนาดสูง</b>: ลดไขมันแต่ทำให้หน้าแดงและเกาต์"
  ],
  "W-C4": [
    "<b>Pantothenic acid (B5)</b>:\n- ส่วนประกอบ CoA และ ACP\n- ขาดยากมาก (ในงานทดลองพบ burning foot syndrome)",
    "<b>Pyridoxine (B6 → PLP)</b>: Coenzyme ของ transamination, ALA synthase (สร้าง heme), glutamate decarboxylase (สร้าง GABA)",
    "<b>INH (ยารักษาวัณโรค)</b>: จับ pyridoxal เป็น hydrazone → ขาด B6 → ปลายประสาทอักเสบ (แสบร้อนเท้า), ซีดเม็ดเล็ก sideroblastic (เหล็กปกติ/สูง), ชัก → ต้องเสริม pyridoxine",
    "<b>Biotin (B7)</b>:\n- พา CO₂ ให้ ACC, pyruvate carboxylase, propionyl-CoA carboxylase\n- ไข่ขาวดิบมี avidin จับ biotin"
  ],
  "W-C5": [
    "<b>Folate (B9)</b>: ถูกรีดิวซ์ 2 ขั้นด้วย DHFR → THF ทำหน้าที่ส่งหมู่ 1-C (dUMP→dTMP, purine, Ser↔Gly, His→Glu, Hcy→Met)",
    "<b>ผลจากการขาด B9</b>: DNA ลด → megaloblastic anemia, ท้องเสีย, homocysteine สูง, หลอดประสาทพิการในทารก (NTD)",
    "<b>เส้นทางดูดซึม B12 (มีเฉพาะในสัตว์)</b>: R-factor น้ำลาย (กันกรด) → ตับอ่อนหลั่ง trypsin ตัด R ออก → จับ Intrinsic factor (จาก parietal cell) → ดูดซึมที่ terminal ileum",
    "<b>สาเหตุขาด B12</b>: มังสวิรัติเคร่งครัด, pernicious anemia, ตัดกระเพาะ, ตับอ่อนอักเสบเรื้อรัง, พยาธิตืดปลา (D. latum), bacterial overgrowth, Crohn ที่ ileum"
  ],
  "W-C6": [
    "<b>จุดร่วม B9 &amp; B12</b>: เสียการสร้าง DNA → MCV &gt; 100 fL, hypersegmented neutrophil, homocysteine สูง และ FIGLU สูงทั้งคู่",
    "<b>จุดแยก B12</b>: Adenosyl-B12 เป็น coenzyme เดียวของ methylmalonyl-CoA mutase → ขาด B12 ทำให้ <b>MMA สูง</b> และมี<b>อาการระบบประสาท</b> (subacute combined degeneration)",
    "<b>จุดแยก B9</b>: MMA ปกติและ<b>ไม่มี</b>อาการทางระบบประสาท (เสียการส่งหมู่เมทิล/1-C)",
    "<b>เทียบกับ B6</b>: ขาด B6 เสียการสร้าง heme → ซีดเม็ดเล็กสีจาง (MCV &lt; 80 fL)"
  ],
  "W-C7": [
    "<b>Vitamin C (Ascorbic acid)</b>: จำเป็นต่อ hydroxylation ของ proline/lysine ในการสร้างคอลลาเจน, ต้านอนุมูลอิสระ และช่วยดูดซึมเหล็ก",
    "<b>กลุ่มเสี่ยง</b>: ผู้สูงอายุ, ดื่มสุรา, ใช้สารเสพติด, สูบบุหรี่, กิน aspirin ประจำ (ยับยั้งการรับ Vit C ของเกล็ดเลือด)",
    "<b>Scurvy</b>: เหงือกบวมเลือดออก (scorbutic gingivitis), ฟันหลุด, จ้ำเลือดง่าย, จุดเลือดออกรอบรูขุมขน (perifollicular petechiae), ขนหยิกงอ (corkscrew hair), แผลหายช้า",
    "<b>ความเป็นพิษ</b>: พิษต่ำ แต่ megadose (2–9 g/วัน) สลายเป็น oxalic acid → เสี่ยงนิ่ว calcium oxalate"
  ],

  /* ---------- F · Fat-Soluble Vitamins ---------- */
  "F-C1": [
    "<b>สมบัติ Fat-soluble (A, D, E, K)</b>: ดูดซึมพร้อมไขมันผ่านท่อน้ำเหลือง, มีโปรตีนขนส่ง, เก็บสะสมที่ตับ/ไขมัน → เกิดพิษ (hypervitaminosis) ได้ง่ายกว่าและทนความร้อนได้ดีกว่า",
    "<b>Steatorrhea จากผนังลำไส้/ตับอ่อน</b>:\n- Celiac disease (แพ้กลูเตนทำลายวิลไล)\n- Cystic fibrosis (ท่อตับอ่อนอุดตันขาด lipase)",
    "<b>Steatorrhea จากน้ำดี</b>: Cholestasis / ขาด bile acid → สร้าง micelle ไม่ได้",
    "<b>ยาที่ขัดขวาง</b>: Orlistat (ยับยั้ง lipase) และ mineral oil (พกวิตามินละลายไขมันออกมากับอุจจาระ)"
  ],
  "F-C2": [
    "<b>รูปของ Vitamin A</b>:\n- พืชให้ β-carotene (ตัดเป็น retinal ที่ลำไส้; แมวขาดเอนไซม์นี้)\n- สัตว์ให้ retinol (เก็บที่ตับรูป retinyl palmitate, ขนส่งด้วย RBP)",
    "<b>Visual cycle</b>: แสงเปลี่ยน 11-cis retinal (ใน rhodopsin) → all-trans retinal → ส่งกระแสประสาทการมองเห็น",
    "<b>RPE65</b>: เอนไซม์เปลี่ยน all-trans กลับมาเป็น 11-cis retinal → ถ้ากลายพันธุ์ 11-cis retinal จะต่ำ",
    "<b>Night blindness</b>: ขาด 11-cis retinal ทำให้มองไม่ชัดในที่มืด (retinoic acid เปลี่ยนย้อนกลับเป็น retinal ไม่ได้)"
  ],
  "F-C3": [
    "<b>RA Signaling</b>: Retinol → Retinal → Retinoic acid (ผันกลับไม่ได้) → จับตัวรับนิวเคลียส RAR/RXR คุมการเจริญและ differentiation ของเซลล์เยื่อบุ",
    "<b>Squamous metaplasia</b>: ขาด RA ทำให้เยื่อบุเมือกเปลี่ยนเป็นเซลล์แบนสร้างเคราตินที่แห้งและแข็ง → เสี่ยงติดเชื้อ",
    "<b>อาการตามอวัยวะ</b>:\n- กระจกตา = keratomalacia\n- ตาขาว = Bitot's spot (คราบฟองสีขาว)\n- ทางเดินหายใจ = ติดเชื้อง่าย\n- ผิวหนัง = follicular keratosis",
    "<b>Isotretinoin (13-cis RA)</b>: กระตุ้น p53/caspase apoptosis ทั้งใน sebocyte (รักษาสิว) และ neural crest cells → ห้ามใช้ในหญิงตั้งครรภ์ (teratogenic)"
  ],
  "F-C4": [
    "<b>การสร้าง active Vitamin D</b>: ผิวหนังรับแสง UVB (หรืออาหาร D2/D3) → ตับเติมหมู่ OH ที่ C-25 (25-OH-D) → ไตเติมหมู่ OH ที่ C-1 (1α-hydroxylase กระตุ้นโดย PTH) → Calcitriol",
    "<b>กลไกดูดซึม Ca²⁺ ที่ลำไส้</b>: Calcitriol + VDR → กระตุ้นการสร้างช่อง Ca²⁺ (TRPV5/6), calbindin-D และปั๊ม PMCA",
    "<b>ผลจากการตัดไต (Nephrectomy) / CKD</b>: ขาด 1α-hydroxylase → กระตุ้น calcitriol ไม่ได้ → ดูด Ca²⁺ น้อย → กระดูกนิ่ม",
    "<b>อาการขาด</b>:\n- เด็ก = Rickets (ขาโก่ง)\n- ผู้ใหญ่ = Osteomalacia (กระดูกหักง่าย; แนะนำรับแดด + แคลเซียม + วิตามิน D)"
  ],
  "F-C5": [
    "<b>Vitamin E (Tocopherol)</b>: สารต้านอนุมูลอิสระที่ฝังในเยื่อหุ้มเซลล์ → ป้องกัน lipid peroxidation (ขาดยาก พบใน fat malabsorption → ประสาท/กล้ามเนื้อเสื่อม)",
    "<b>Vitamin K cycle</b>: γ-Carboxylase ใช้ reduced vitamin KH₂ กระตุ้น clotting factors (II, VII, IX, X) แล้วเปลี่ยนเป็น vitamin K epoxide",
    "<b>กลไก Warfarin</b>: ยับยั้ง epoxide reductase → ไม่สามารถคืนรูป reduced vitamin K ได้ → เลือดแข็งตัวยาก เกิดจ้ำเลือด (ยาแก้พิษ = ให้วิตามิน K)",
    "<b>ทารกแรกเกิด</b>: ลำไส้ยังปลอดเชื้อ + ผ่านรกน้อย → ต้องฉีด Vitamin K ป้องกัน hemorrhagic disease of the newborn (HDN)"
  ],

  /* ---------- O · Organ Metabolism & Case Discussions ---------- */
  "O-C1": [
    "<b>Fed state (↑ Insulin)</b>:\n- กระตุ้น GLUT4, glycogenesis, glycolysis, PPP, สร้าง FA/TG\n- ยับยั้ง GNG และ lipolysis",
    "<b>Fasting (4–24 ชม., ↑ Glucagon)</b>:\n- ตับสลายไกลโคเจน + เริ่ม GNG\n- ไขมันเปิด HSL ปล่อย FFA และ glycerol",
    "<b>Starvation วันที่ 1–3</b>:\n- ไกลโคเจนตับหมดหลัง ~1 วัน → ตับ + ไตเร่ง GNG เต็มที่จาก lactate, Ala, glycerol\n- กล้ามเนื้อหันไปใช้ FFA",
    "<b>Starvation &gt; 3 วัน / Ketogenic diet</b>: ตับเร่ง β-oxidation และ ketogenesis (ตับทำ ketolysis เองไม่ได้เพราะไม่มี SCOT) → สมองเปลี่ยนมาใช้ ketone bodies ช่วยลดการสลายกล้ามเนื้อ"
  ],
  "O-C2": [
    "<b>เชื้อเพลิงกล้ามเนื้อตามเวลา</b>:\n- 0–2 วินาที = Stored ATP\n- 2–12 วินาที (วิ่ง 100 ม.) = Phosphocreatine\n- ~1 นาที = Anaerobic glycolysis\n- &gt;5 นาที = Aerobic\n- &gt;1 ชม. = Lipolysis",
    "<b>Type 1 DM</b>: Autoimmune ทำลาย β-cell ตับอ่อน → ขาดอินซูลิน (มักผอม อายุน้อย) → ภาวะแทรกซ้อนเฉียบพลันคือ DKA",
    "<b>Type 2 DM</b>: Acquired insulin resistance (มักอ้วน อายุมาก) → ภาวะแทรกซ้อนเฉียบพลันคือ HHS (ketosis พบน้อย)",
    "<b>การรักษา</b>:\n- Type 1 ต้องฉีดอินซูลินตลอดชีวิต\n- Type 2 เน้นคุมอาหาร/ออกกำลัง/ยากิน (และอินซูลินเมื่อจำเป็น)"
  ],
  "O-C3": [
    "<b>Peroxisome (Zellweger syndrome)</b>: มีหน้าที่หลักคือ β-oxidation ของ VLCFA (&gt;C22) และสังเคราะห์ bile acids จาก cholesterol",
    "<b>Organic acidemias</b>: VOMIT (Val, Odd-chain FA, Met, Ile, Thr) → propionyl-CoA → (biotin: propionyl-CoA carboxylase) → methylmalonyl-CoA → (B12: mutase) → succinyl-CoA",
    "<b>นิ่วท่อน้ำดี (Gallstone cholestasis)</b>: เช่น เม็ดเลือดแดงแตกใน sickle cell → ขาด bile salts → steatorrhea + ขาดวิตามิน A/D/E/K → เสริม MCFA ที่ดูดซึมตรงได้",
    "<b>Alcoholic pancreatitis</b>: อุดตันท่อตับอ่อน → amylase &amp; lipase สูงในเลือด + ขาด pancreatic lipase ย่อยไขมัน → steatorrhea → กิน pancreatic enzyme พร้อมมื้ออาหาร"
  ],
  "O-C4": [
    "<b>Von Gierke (GSD Ia)</b>: ขาด glucose-6-phosphatase ที่ตับ → ปล่อย free glucose ออกสู่เลือดไม่ได้ทั้งจาก glycogenolysis และ GNG → น้ำตาลต่ำรุนแรงตอนอดอาหาร",
    "<b>ตับโตและหน้ากลม (Doll face)</b>: ไกลโคเจนและหยดไขมันสะสมแน่นในเซลล์ตับ → massive hepatomegaly",
    "<b>3 ผลพวงจาก G6P คั่ง</b>:\n- ล้นเข้า glycolysis → lactic acidosis\n- ล้นสร้าง TG/VLDL → hyperlipidemia\n- ล้นเข้า PPP → ↑ PRPP → ↑ purine turnover → hyperuricemia (แถม lactate แย่งขับยูริก)",
    "<b>การดูแลอาหาร</b>:\n- กินคาร์บฯ บ่อย ๆ + แป้งข้าวโพดดิบ (uncooked cornstarch ค่อย ๆ ปล่อยกลูโคส)\n- ห้าม sucrose, fructose, galactose เพราะเข้าไปเป็น G6P แต่ปล่อยเป็นน้ำตาลเลือดไม่ได้"
  ],
  "O-C5": [
    "<b>OTCD (Case 4.1, X-linked)</b>: บล็อกขั้นที่ 2 ของ urea cycle (ornithine + carbamoyl-P → citrulline) → ทารกชายซึม อาเจียน หายใจเร็วภายใน 24 ชม.",
    "<b>Lab เด่นของ OTCD</b>:\n- Carbamoyl-P คั่งแล้วรั่วไปสร้าง <b>orotic acid สูงมาก</b>\n- NH₃ และ glutamine สูง\n- Citrulline และ BUN ต่ำ",
    "<b>Urine pH ต่ำ (เป็นกรด)</b>: จากภาวะ chronic acidosis ร่วมกับ hyperammonemia และกรดอินทรีย์/orotic acid ที่ขับออก",
    "<b>การป้องกัน</b>: จำกัดโปรตีนแต่ให้แคลอรีพอ (กันสลายกล้ามเนื้อ), เสริม arginine/citrulline และให้ยาจับไนโตรเจน (benzoate/phenylbutyrate)"
  ],
  "O-C6": [
    "<b>Case 4.2 (มังสวิรัติเคร่ง 10 ปี)</b>: ขาด B12 → ซีดเม็ดใหญ่ (MCV สูง), pancytopenia, hypersegmented PMN, ↑ MMA, ↑ homocysteine และ ↑ FIGLU",
    "<b>Follow-up กินแค่ Folic acid โดยขาด B12</b>: ตรวจเลือด 3 เดือนต่อมายังพบ serum THF ต่ำ",
    "<b>Methyl-folate trap</b>: MTHFR เปลี่ยน 5,10-CH₂-THF → 5-methyl-THF แบบผันกลับไม่ได้ ทางเดียวที่จะปลดปล่อย THF คืนคือ methionine synthase ซึ่งต้องใช้ B12",
    "<b>สรุปคลินิก</b>: ถ้าขาด B12 โฟเลตที่กินเข้าไปจะติดกับดักเป็น 5-methyl-THF ทำให้ขาด functional THF อยู่ดี (จึงทำให้ FIGLU สูงได้ด้วย)"
  ]
};
