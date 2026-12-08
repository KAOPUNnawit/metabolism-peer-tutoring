/* Tutor-only Thai notes beyond the slide (3–4 bullets + optional ASCII diagram per concept card). */
window.TUTOR_NOTES = {
  /* ---------- I · Introduction to Metabolism ---------- */
  "I-C1": { b: [
    "เปรียบเทียบให้เห็นภาพ: Enzyme เหมือนการเจาะอุโมงค์ทะลุภูเขา — จุดเริ่มต้น (substrate) กับปลายทาง (product) สูงเท่าเดิม (ΔG, ΔH, ΔS เท่าเดิม) แต่ยอดเขาที่ต้องปีน (ΔG‡) เตี้ยลงมาก",
    "ย้ำคำว่า <b>exergonic (ΔG &lt; 0)</b> vs <b>exothermic (ΔH &lt; 0)</b>: ข้อสอบชอบหลอกคู่คำนี้ใน AC80 (ต้องจับคู่กับ exergonic ไม่ใช่ exothermic เพราะต้องดู TΔS ด้วย)",
    "ปฏิกิริยาที่ ΔG°' เป็นบวกในหลอดทดลองสามารถเกิดในเซลล์ได้ถ้าเซลล์รีบใช้ product ออกไปเรื่อย ๆ จน [product]/[substrate] ต่ำมาก (ΔG = ΔG°' + RT ln Q)"
  ], d: [
    "Thermodynamics (state):  Delta G, Delta H, Delta S  --> UNCHANGED by enzyme",
    "Kinetics (rate):         Activation energy (Ea)     --> LOWERED by enzyme"
  ] },
  "I-C2": { b: [
    "จุดที่นิสิตสับสนบ่อย: ทำไมเซลล์ต้องแยก NAD⁺ กับ NADP⁺ ทั้งที่พลังงานอิเล็กตรอนเท่ากัน? เพราะหมู่ฟอสเฟตที่ตำแหน่ง 2'-OH ของ ribose ทำหน้าที่เหมือน 'ป้ายชื่อ' ให้เอนไซม์ catabolic จับ NAD⁺ และ anabolic จับ NADPH แยกบ่อกันได้",
    "การแตก ATP → AMP + PPi แล้วเอนไซม์ pyrophosphatase รีบสลาย PPi → 2 Pi ทันที เป็นกลยุทธ์ที่ทำให้ปฏิกิริยาอย่างการต่อสาย DNA/RNA และ fatty acyl-CoA activation เกิดทิศทางเดียวขาด",
    "Phosphocreatine (ΔG = −3.5 kcal/mol เหนือกว่า ATP) เป็น phosphagen สำรองในกล้ามเนื้อที่จะไปโผล่ซ้ำในข้อสอบ Case 6 วิ่ง 100 เมตร"
  ] },
  "I-C3": { b: [
    "เน้นว่า Fermentation ไม่ได้ทำเพื่อสร้าง ATP เพิ่ม (ยังคงได้ 2 ATP เท่าเดิม) แต่ทำเพื่อ<b>รีไซเคิล NADH กลับเป็น NAD⁺</b> ให้ขั้น GAPDH ใน glycolysis ไม่หยุดชะงัก",
    "ชี้ให้นิสิตเห็นความต่างเรื่องตัวเลข ATP ระหว่าง 2 อาจารย์: อ.พรชัย (บท Intro) และ อ.ชาลิสา (Lipid) ใช้ค่าสมัยใหม่ 2.5 / 1.5 ATP ส่วน อ.สัญชัย (Carb) ใช้ค่าคลาสสิก 3 / 2 ATP → 36–38 ATP"
  ] },
  "I-C4": { b: [
    "Cardiolipin พบเฉพาะที่ inner mitochondrial membrane (IMM) ช่วยทั้งกัน H⁺ รั่วและยึด Complex I–III–IV เป็น respirasome (supercomplex) ถ้าไม่มี cardiolipin ประสิทธิภาพ ETC จะตก",
    "Complex II (succinate dehydrogenase) เป็นเอนไซม์ตัวเดียวที่เป็นทั้งเอนไซม์ใน TCA cycle และฝังอยู่บน IMM แต่ไม่ปั๊ม H⁺ จึงให้ ATP น้อยกว่า NADH (1.5 vs 2.5)",
    "ATP ที่สร้างเสร็จใน matrix ต้องแลกออกมากับ ADP ผ่าน adenine nucleotide translocase (ANT — ถูก atractyloside ยับยั้ง)"
  ], d: [
    "NADH  --> [I]  (4H+) --\\                  (4H+)             (2H+)",
    "                        --> CoQ --> [III] -----> Cyt c --> [IV] --> O2 -> H2O",
    "FADH2 --> [II] (0H+) --/                                      ^ CN-, CO, N3-"
  ] },
  "I-C5": { b: [
    "จำแยกกราฟ O₂ consumption กับ ATP synthesis (แบบรูป Lehninger ในเฉลย AC81):\n- ใส่ Oligomycin → ทั้ง O₂ และ ATP นิ่งเป็นเส้นตรง\n- เติม DNP (uncoupler) → O₂ พุ่งชันขึ้นทันทีแต่ ATP ยังนิ่ง!",
    "<b>จุดต้องระวังตอนสอน AC80 I8 (Cyanide)</b>: เฉลย PS81 ตอบ E (ROS) แต่ในคำอธิบายเฉลยเองก็ยอมรับว่า A (O₂ consumption ลด) และ B (glycolysis เพิ่ม) ก็ถูกทางชีวเคมีด้วย → ให้นิสิตจำแนวคิดครบทั้ง 3 ข้อ",
    "Thermogenin (UCP1) ใน brown adipose tissue ของทารกแรกเกิดคือ uncoupler ตามธรรมชาติ ใช้สร้างความร้อนโดยไม่ต้องสั่น (non-shivering thermogenesis)"
  ] },

  /* ---------- C · Carbohydrate Metabolism ---------- */
  "C-C1": { b: [
    "วิธีจำ Epimer ของ D-Glucose:\n- <b>M</b>annose = C-<b>2</b> (M คว่ำเหมือนเลข 2 โค้ง)\n- <b>G</b>alactose = C-<b>4</b> (Galactose มี 4 พยางค์ กา-แลก-โทส + เอนไซม์ 4-epimerase)",
    "แยก <b>Glycation</b> (น้ำตาลเกาะโปรตีนเองแบบ non-enzymatic → HbA1c, AGEs ในเบาหวาน) ออกจาก <b>Glycosylation</b> (ใช้เอนไซม์ใน ER/Golgi เติมสายน้ำตาลให้โปรตีน)",
    "ในคลินิกถ้าผู้ป่วยมีภาวะเม็ดเลือดแดงแตกง่าย (hemolysis) ค่า HbA1c จะต่ำหลอกเพราะ RBC อายุสั้นลง → เปลี่ยนไปตรวจ glycated albumin หรือ fructosamine (ย้อนหลัง 2–3 สัปดาห์) แทน"
  ] },
  "C-C2": { b: [
    "Fructose-2,6-bisphosphate (F-2,6-BP) ไม่ใช่สารตัวกลางใน glycolysis แต่เป็น 'สวิตช์หลัก' ในตับที่ฮอร์โมนใช้คุม: Insulin เปิด PFK-2 → F-2,6-BP สูง → PFK-1 ON &amp; FBPase-1 OFF",
    "ข้อสังเกตในเฉลย PS82 ของ AC81 C5: ในเฉลย PS82 เขียนช้อยส์ A พลาดว่า Pyruvate kinase เป็นเอนไซม์ gluconeogenesis (จริง ๆ PK เป็น glycolysis, PEPCK เป็น gluconeogenesis — คือสลับข้างกันกับโจทย์ที่ถาม insulin, glucagon ตามลำดับ)",
    "Hexokinase ในกล้ามเนื้อมี Km ~0.1 mM (อิ่มตัวเร็วและถูก G6P ยับยั้งเพื่อเก็บน้ำตาลไว้ให้สมอง) ส่วน Glucokinase ในตับมี Km ~10–15 mM จับน้ำตาลมาก ๆ เฉพาะหลังกินข้าว"
  ], d: [
    "Insulin  --> PFK-2 ON  --> F-2,6-BP UP   --> PFK-1 ON  (Glycolysis)",
    "Glucagon --> FBPase-2  --> F-2,6-BP DOWN --> FBPase-1 ON (Gluconeogenesis)"
  ] },
  "C-C3": { b: [
    "สูตรจำ 5 coenzymes ของ PDHc / α-KGDH / BCKDH: <b>T</b>ender <b>L</b>oving <b>C</b>are <b>F</b>or <b>N</b>obody = TPP (B1), Lipoate, CoA (B5), FAD (B2), NAD⁺ (B3)",
    "การที่ PDH เป็นปฏิกิริยาผันกลับไม่ได้คือเหตุผลสำคัญว่าทำไมร่างกายจึง<b>เปลี่ยนกรดไขมัน (even-chain → acetyl-CoA) กลับเป็นกลูโคสไม่ได้</b>",
    "Shuttle สองแบบที่ทำให้ได้ 36 vs 38 ATP:\n- Malate-aspartate shuttle (หัวใจ, ตับ) คืนเป็น NADH ใน matrix → 38 ATP\n- Glycerol-3-P shuttle (กล้ามเนื้อลาย, สมอง) ส่งเข้า FADH₂ → 36 ATP"
  ] },
  "C-C4": { b: [
    "สูตรจำ 3 เอนไซม์หลักที่ใช้ <b>Biotin (B7)</b> ในคอร์สนี้ = <b>ABC</b> (หรือ PCC/PC/ACC): Pyruvate carboxylase (GNG), Acetyl-CoA carboxylase (FA synthesis), Propionyl-CoA carboxylase (odd-chain FA / VOMIT)",
    "Acetyl-CoA แม้ไม่ใช่สารตั้งต้นของ GNG แต่เป็น <b>obligate allosteric activator</b> ของ pyruvate carboxylase (เมื่อตับเผาไขมันได้ acetyl-CoA สูงตอนอดอาหาร จะบังคับให้ pyruvate วิ่งไปทาง OAA เพื่อสร้างกลูโคสแทนเข้า PDH)",
    "Cori cycle ขาดทุนพลังงานสุทธิ 4 ATP ต่อรอบ (กล้ามเนื้อได้ 2, ตับจ่าย 6) จึงเป็นแค่การ 'ยืมเวลาระยะสั้น' ตอนออกกำลังหนัก"
  ] },
  "C-C5": { b: [
    "เทคนิคคิดเลขข้อสอบ AC80 C10 อย่างไว: G1P จาก glycogen phosphorylase ข้ามด่าน hexokinase จึงประหยัดไป 1 ATP → <b>G1P = 3 ATP</b>, <b>Free glucose = 2 ATP</b> ในภาวะ anaerobic → 30×3 + 10×2 = 110 ATP",
    "จำกฎ phosphorylation ง่าย ๆ ในช่วงอดอาหาร (Glucagon/Epinephrine = <b>P</b>hosphorylation):\n- เอนไซม์ฝั่ง<b>สลาย</b> (Glycogen <b>P</b>hosphorylase, HSL) จะ <b>ON</b>\n- เอนไซม์ฝั่ง<b>สร้าง</b> (Glycogen synthase, ACC, HMG-CoA reductase) จะ <b>OFF</b>"
  ] },
  "C-C6": { b: [
    "แยก 2 โรคที่เกี่ยวข้องกับ NADPH ให้ขาด:\n- ขาด <b>NADPH oxidase</b> = Chronic Granulomatous Disease (WBC สร้าง O₂•⁻ ไม่ได้ → ติดเชื้อซ้ำซาก, ตรวจ DHR/NBT)\n- ขาด <b>G6PD</b> = RBC ขาด NADPH → GSH หมด → เม็ดเลือดแดงแตก (พบ Heinz bodies + bite cells)",
    "G6PD deficiency พบมากในเอเชียตะวันออกเฉียงใต้เพราะพาหะต้านมาลาเรียได้ดีกว่า (balanced polymorphism) เป็น X-linked recessive",
    "Transketolase ในช่วง non-oxidative ของ PPP ใช้ TPP (B1) → เป็นหลักการของ Erythrocyte Transketolase (ETK) test ในบทวิตามิน"
  ] },
  "C-C7": { b: [
    "แยก 2 เอนไซม์ใน Galactosemia:\n- ขาด <b>GALT</b> = Classical galactosemia (รุนแรง: ตับโต, ดีซ่าน, ท้องเสีย, เสี่ยงติดเชื้อ E. coli sepsis, ต้อกระจก)\n- ขาด <b>Galactokinase</b> = Non-classical (อาการเบากว่า เด่นที่ต้อกระจกจาก galactitol คั่งในเลนส์ตา)",
    "เปรียบเทียบกับ Fructose:\n- ขาด <b>Fructokinase</b> = Essential fructosuria (ไม่รุนแรง)\n- ขาด <b>Aldolase B</b> = Hereditary fructose intolerance (F1P คั่งดึง Pi หมด → น้ำตาลต่ำและตับวายหลังกินผลไม้/ซูโครส)",
    "Aldose reductase เปลี่ยนทั้ง glucose → sorbitol (ต้อกระจกในเบาหวาน) และ galactose → galactitol (ต้อกระจกใน galactosemia)"
  ] },
  "C-C8": { b: [
    "จำ GLUT 1–4 แบบไว:\n- <b>1</b> = หนึ่งเดียวที่เลี้ยง RBC/สมอง\n- <b>2</b> = สองทาง (bidirectional, ตับ/β-cell, Km สูง)\n- <b>3</b> = ทั่วไป + นิวโรน/WBC\n- <b>4</b> = โฟร์อินซูลิน (กล้ามเนื้อ + ไขมัน)",
    "กลไกที่การออกกำลังกายช่วยลดน้ำตาลในเบาหวานชนิดที่ 2: การหดตัวของกล้ามเนื้อ (AMPK) สามารถกระตุ้นให้ GLUT4 เคลื่อนขึ้นผิวเซลล์ได้โดยไม่ต้องพึ่งอินซูลิน"
  ] },

  /* ---------- A · Amino Acid Metabolism ---------- */
  "A-C1": { b: [
    "สูตรจำ Essential AAs จากสไลด์: <b>Try THis VIP MaLL</b> = Trp, Thr, His, Val, Ile, Phe, Met, Leu, Lys (+ Arginine ในทารกที่ urea cycle ยังไม่เต็มที่)",
    "แยกบทบาท <b>E1 / E2 / E3</b>: E1 (activating, ใช้ ATP, มีน้อยชนิด) → E2 (conjugating) → <b>E3 (ligase, มีหลายร้อยชนิด เลือกจับโปรตีนเป้าหมายอย่างจำเพาะ)</b> จึงตอบ E3 ใน AC80 A2",
    "จำความต่าง K48 vs K63 polyubiquitin:\n- ต่อที่ <b>Lys48</b> = ส่งไปทำลายที่ 26S proteasome\n- ต่อที่ <b>Lys63</b> = สัญญาณ DNA repair / trafficking (ไม่ได้ส่งทำลาย)"
  ] },
  "A-C2": { b: [
    "AST (GOT) และ ALT (GPT) ในผลตรวจเลือดคลินิกก็คือเอนไซม์ transaminase ที่รั่วออกมาเมื่อเซลล์ตับ (ALT จำเพาะตับกว่า) หรือกล้ามเนื้อ/หัวใจ (AST) บาดเจ็บ",
    "Glutamate dehydrogenase (GDH) เป็นเอนไซม์พิเศษที่ใช้ได้ทั้ง NAD⁺ และ NADP⁺ และเป็นทางออกหลักของ NH₄⁺ อิสระในไมโทคอนเดรียตับ",
    "ข้อควรจำจาก Pre-Q ของ อ.พรชัย: Lysine กับ Threonine ไม่มี transaminase → จึงไม่สามารถรับหมู่ NH₂ จากเลือดเพื่อลดแอมโมเนียได้"
  ] },
  "A-C3": { b: [
    "ในผู้ป่วยตับแข็ง (cirrhosis) ที่มี hepatic encephalopathy กลไกก็คือสมองรับ NH₃ เกินขนาดตามแผนภาพหน้า 40 → รักษาเบื้องต้นด้วย lactulose (เปลี่ยน NH₃ ในลำไส้เป็น NH₄⁺ ที่ดูดซึมไม่ได้) และ rifaximin (ลดแบคทีเรียสร้าง NH₃)",
    "เน้นว่า astrocyte เป็นเซลล์หลักที่มี glutamine synthetase ในสมอง เมื่อ glutamine คั่งจะเกิด osmotic swelling → cerebral edema"
  ] },
  "A-C4": { b: [
    "จำเอนไซม์ 5 ขั้นของ Urea cycle: <b>C</b>PS-I → <b>O</b>TC (ในไมโทคอนเดรีย) → <b>A</b>SS → <b>A</b>SL → <b>A</b>rginase (ใน cytosol)",
    "NAGS สร้าง N-acetylglutamate มาเปิดสวิตช์ CPS-I (และ Arginine กระตุ้น NAGS)",
    "จุดแยกข้อสอบที่ออกซ้ำบ่อยมาก:\n- <b>OTCD</b> = Orotic acid สูง + Citrulline ต่ำ\n- <b>CPS-I / NAGS def.</b> = Orotic acid ปกติ/ต่ำ + Citrulline ต่ำ\n- <b>Arginase def.</b> = Arginine สูง + แอมโมเนียสูงไม่รุนแรง (AC81 A8)",
    "อย่าหลงกลตัวเลือก <b>CPS-II</b>! CPS-II อยู่ใน cytosol เพื่อสร้าง pyrimidine ไม่เกี่ยวกับ urea cycle เลย"
  ], d: [
    "Mitochondria: NH4+ + HCO3- --[CPS-I (+NAG)]--> Carbamoyl-P --[OTC]--> Citrulline",
    "                                                    | (if OTC blocked)",
    "                                                    v  Cytosol -> Orotic acid UP",
    "Cytosol:      Citrulline + Asp --[ASS]--> AS --[ASL]--> Arg (+Fumarate) --[Arginase]--> Urea"
  ] },
  "A-C5": { b: [
    "จำง่ายสุดในโลก:\n- Purely ketogenic มีแค่ <b>2L = Leucine &amp; Lysine</b>\n- ทั้งสองแบบมี 5 ตัว <b>WIFTY</b> (Trp, Ile, Phe, Thr, Tyr)\n- ที่เหลืออีก 13 ตัวเป็น glucogenic ล้วน",
    "สูตรจำกลุ่มที่เข้า <b>Succinyl-CoA</b>: <b>VOMIT</b> (Valine, Odd-chain FA, Methionine, Isoleucine, Threonine) — ดังนั้น AC81 A11 ถามตัวที่เข้า succinyl-CoA ไม่ได้ ตอบ <b>Leucine</b> ทันที!",
    "Glycine → Glyoxylate → Oxalate: ถ้าขาด alanine-glyoxylate aminotransferase ใน peroxisome จะเกิด Primary hyperoxaluria (นิ่วไตในเด็ก)"
  ] },
  "A-C6": { b: [
    "AC80 A15 ถามว่า Aspartate → Glucose ใช้เอนไซม์ไหน: นิสิตมักสับสนหา PEPCK แต่ไม่มีในช้อยส์ ต้องไล่ดูว่า OAA ออกจากไมโทคอนเดรียไม่ได้โดยตรง ต้องแปลงเป็น malate ด้วย <b>malate dehydrogenase</b> ก่อน!",
    "เทียบ PKU vs Albinism: ทั้งคู่ผิวขาวผมอ่อน แต่ <b>Albinism</b> (ขาด tyrosinase) สมองและสุขภาพอื่นปกติ ('otherwise healthy' ใน AC81 A25) ส่วน <b>PKU</b> (ขาด PAH) มีปัญญาอ่อน ชัก และกลิ่นอับ (musty odor) และห้ามกินสารให้ความหวาน aspartame (มี Phe)",
    "BH₄ (tetrahydrobiopterin) ไม่ใช่วิตามิน ร่างกายสร้างจาก GTP ได้เอง และใช้ร่วมใน PAH, Tyr hydroxylase, Trp hydroxylase และ NOS"
  ] },
  "A-C7": { b: [
    "Homocysteinemia มี 3 วิตามินที่เกี่ยวข้อง:\n- <b>B6 (PLP)</b> สำหรับ cystathionine β-synthase (AC81 A20)\n- <b>B9 + B12</b> สำหรับ methionine synthase → ในคลินิกจึงมักเสริมทั้ง B6, B9, B12 เพื่อลดความเสี่ยงโรคหลอดเลือด",
    "Cystathionine β-synthase deficiency (Classic homocystinuria) นอกจากหลอดเลือดอุดตันแล้ว ยังมีลักษณะคล้าย Marfan (สูงผอม) แต่เลนส์ตาเคลื่อนลงล่างเข้าใน (downward &amp; inward, Organ metab slide p.51)",
    "MSUD (ขาด BCKDH — complex เดียวกับที่ต้องใช้ B1/TPP): บางรายที่เป็น thiamine-responsive MSUD ตอบสนองต่อวิตามิน B1 ขนาดสูงได้"
  ], d: [
    "Methionine --> SAM --> SAH --> Homocysteine --(B9+B12, MS)--> Methionine",
    "                                    |",
    "                              + Serine (B6, CBS)",
    "                                    v",
    "                              Cystathionine --> Cysteine + Propionyl-CoA"
  ] },
  "A-C8": { b: [
    "เหตุผลเชิงสรีรวิทยาที่ตับไม่ค่อยมี BCAA transaminase: เพื่อปล่อย Val, Leu, Ile ผ่านตับไปถึงกล้ามเนื้อลายโดยตรง (ช่วยซ่อมแซมและเป็นพลังงานกล้ามเนื้อ)",
    "เทียบ <b>Cahill cycle</b> (ส่ง alanine = คาร์บอน + ไนโตรเจน จากกล้ามเนื้อช่วงอดอาหาร) vs <b>Cori cycle</b> (ส่ง lactate = คาร์บอนอย่างเดียว จากกล้ามเนื้อออกแรง anaerobic)",
    "ในภาวะ metabolic acidosis ตับโซน periportal ลดการสร้าง urea (ซึ่งกิน HCO₃⁻ ไป 2 โมเลกุลต่อยูเรีย 1 ตัว) แล้วให้โซน perivenous สร้าง glutamine ส่งไปไตแทน → ประหยัด HCO₃⁻ และได้ NH₄⁺ พากรดออกทางปัสสาวะ"
  ] },
  "A-C9": { b: [
    "สูตรจำวัตถุดิบสร้าง <b>Creatine</b>: <b>G-A-M</b> = Glycine + Arginine + Methionine (SAM)",
    "<b>Carnitine</b> = Lysine + Methionine (SAM) — ระวังสับสนใน Pre-Q p.103!",
    "จำสไลด์เสริมของ อ.พรชัยเรื่องสารทำให้ผิวขาว: Glutathione, Arbutin และ Thiamidol (จับ Cu⁺ ใน active site แรงกว่า arbutin 1,000 เท่า) ยับยั้ง tyrosinase",
    "Scombroid poisoning (แพ้ปลาทูน่า/แมคเคอเรลไม่สด): แบคทีเรียเปลี่ยน histidine เป็น histamine ทำให้หน้าแดง คัน คล้ายแพ้อาหารทะเลแต่จริง ๆ คือพิษ histamine"
  ] },

  /* ---------- N · Nucleotide Metabolism ---------- */
  "N-C1": { b: [
    "ความต่างสำคัญระหว่าง Purine กับ Pyrimidine:\n- <b>Purine</b> สร้างวงแหวนบน PRPP ทีละอะตอม (เหมือนต่อเลโก้บนฐาน)\n- <b>Pyrimidine</b> สร้างวงเสร็จก่อนค่อยเสียบลงบน PRPP",
    "ระวังอย่าจำสลับ <b>PRPP synthetase</b> (ขั้นเตรียม PRPP ซึ่งใช้ได้หลายทาง) กับ <b>PRPP amidotransferase</b> (committed step ตัวจริงของ purine de novo)",
    "ตัวจำแหล่งที่มาของอะตอมวง Purine: Glycine ให้ 3 อะตอมกลาง (C4-C5-N7), Glutamine ให้ 2 ไนโตรเจน (N3, N9), Aspartate ให้ N1, CO₂ ให้ C6, N¹⁰-formyl-THF ให้ C2 และ C8"
  ] },
  "N-C2": { b: [
    "ทำไมขาด HGPRT (Lesch-Nyhan) แล้วการสร้าง purine de novo จึงพุ่งสูง? มี 2 แรงส่งพร้อมกัน: (1) PRPP ไม่ถูกใช้ใน salvage จึงคั่งไปกระตุ้น PRPP amidotransferase แบบ feed-forward และ (2) IMP/GMP ลดลงจึงไม่มี feedback inhibition",
    "อาการเด่นที่ข้อสอบชอบถามใน Lesch-Nyhan: เด็กชาย (X-linked) + ผลึกยูริกสีส้มในผ้าอ้อม + เกาต์/นิ่ว + พฤติกรรมกัดริมฝีปาก/นิ้วตัวเอง (compulsive self-mutilation)"
  ] },
  "N-C3": { b: [
    "แยก <b>Hereditary orotic aciduria</b> (ขาด UMP synthase) ออกจาก <b>OTCD</b> ให้แม่น:\n- ทั้งคู่มี <b>orotic acid สูง</b>\n- OTCD มี <b>แอมโมเนียสูงมาก (hyperammonemia)</b> ไม่มีเม็ดเลือดแดงใหญ่\n- Hereditary orotic aciduria <b>แอมโมเนียปกติ</b> แต่มี megaloblastic anemia ที่ไม่ตอบสนองต่อ B9/B12 (ต้องรักษาด้วย oral uridine)",
    "CAD เป็น trifunctional polypeptide ใน cytosol รวม 3 เอนไซม์แรก (CPS-II, ATCase, dihydroorotase)"
  ] },
  "N-C4": { b: [
    "rNDP reductase เป็นจุดคอขวดเดียวในการสร้าง deoxyribonucleotide ทั้ง 4 ชนิด (ADP, GDP, CDP, UDP → dNDP) และต้องใช้ <b>NADPH</b> (ผ่าน thioredoxin reductase) เป็นตัวรีดิวซ์",
    "<b>5-FU</b> เป็น suicide inhibitor ของ thymidylate synthase (จับเป็น covalent complex กับ 5,10-CH₂-THF)",
    "<b>Methotrexate</b> ยับยั้ง DHFR ทำให้คืน THF ไม่ได้ → ใช้ทั้งต้านมะเร็งและโรคข้ออักเสบรูมาตอยด์/สะเก็ดเงิน"
  ], d: [
    "rNDP (e.g. ADP) --[rNDP reductase + Thioredoxin/NADPH]--> dNDP (e.g. dADP)",
    "dUMP + 5,10-CH2-THF --[TS (blocked by 5-FU)]--> dTMP + DHF --[DHFR (blocked by MTX)]--> THF"
  ] },
  "N-C5": { b: [
    "อธิบาย AC81 N8 (Allopurinol) ให้เคลียร์: ยับยั้ง xanthine oxidase → hypoxanthine คั่ง → ถูก HGPRT ดึงกลับเข้า salvage → <b>กิน PRPP ไปใช้</b> → <b>PRPP จึงลดลง (NOT increase)</b> และ IMP/GMP ที่เพิ่มกลับไปยับยั้ง de novo synthesis อีกชั้น",
    "Allopurinol เป็น suicide/irreversible inhibitor: xanthine oxidase ออกซิไดซ์ allopurinol เป็น alloxanthine (oxypurinol) ซึ่งเกาะแน่นที่เอนไซม์",
    "ทำไม β-aminoisobutyrate ถึงวัด DNA turnover ได้จำเพาะ? เพราะ Thymine มีเฉพาะใน DNA (RNA ใช้ Uracil ซึ่งสลายเป็น β-alanine)"
  ] },
  "N-C6": { b: [
    "เชื่อมกลไก ADA-SCID กับสไลด์ rNDP reductase หน้า 51: เมื่อขาด ADA → deoxyadenosine เปลี่ยนเป็น <b>dATP</b> คั่งมหาศาล → dATP จับ <b>A-site (off switch)</b> ของ rNDP reductase → หยุดการสร้าง dNTP ทุกตัว → เม็ดเลือดขาว lymphocyte ที่ต้องแบ่งตัวเร็วตายหมด",
    "เทียบยาต้านไวรัส 2 ตัวในสไลด์:\n- <b>AZT</b> = anti-HIV (ยับยั้ง reverse transcriptase)\n- <b>Acyclovir</b> = anti-HSV (อาศัย viral thymidine kinase กระตุ้นขั้นแรก → ปลอดภัยต่อเซลล์คน)"
  ] },

  /* ---------- L · Lipid Metabolism ---------- */
  "L-C1": { b: [
    "เหตุผลที่ให้แม่ท้องเสี่ยงคลอดก่อนกำหนดรับ dexamethasone: Corticosteroid กระตุ้น type II pneumocyte ให้เร่งสังเคราะห์ DPPC (surfactant)",
    "Sphingolipid อื่น ๆ ที่ชอบออกในพาร์ท Clinical organ metabolism (หน้า 53): ขาด hexosaminidase A (Tay-Sachs), glucocerebrosidase (Gaucher), sphingomyelinase (Niemann-Pick)"
  ] },
  "L-C2": { b: [
    "จำสโลแกนของ อ.ชาลิสาในสไลด์หน้า 14:\n- <b>ACAT = Away inside the cell</b> (เก็บ CE ในเซลล์/foam cell)\n- <b>LCAT = Lipoprotein/HDL</b> (esterify CHO ในพลาสมาเพื่อส่งกลับตับ)",
    "เหตุผลที่ให้ <b>Statin คู่ Bile acid sequestrant</b> แล้วเสริมฤทธิ์กัน: ถ้าให้ sequestrant อย่างเดียว ตับจะเร่ง HMG-CoA reductase ชดเชย (ดูรูปหน้า 12 เฉลย AC80) การเติม Statin จึงบล็อกการสร้างชดเชยและบังคับให้ตับเพิ่ม <b>LDL receptor</b> สุดกำลังเพื่อดึง LDL ออกจากเลือด",
    "Smith-Lemli-Opitz syndrome (SLOS): ขาด 7-dehydrocholesterol reductase (ขั้นสุดท้ายของการสร้าง CHO) → พิการแต่กำเนิด รักษาด้วยการเสริม CHO ในอาหาร"
  ] },
  "L-C3": { b: [
    "จำความต่างของ <b>LPL</b> ในหัวใจ/กล้ามเนื้อ (<b>Km ต่ำ</b> → ดึง TG มาใช้ได้แม้ระดับไขมันต่ำตอนอดอาหาร) vs ในเซลล์ไขมัน (<b>Km สูง</b> → ทำงานเฉพาะหลังอาหารเมื่อ CM/VLDL สูงและมี insulin กระตุ้น)",
    "จำ Apolipoprotein ตัวสำคัญ 4 ตัว:\n- <b>B-48</b> = ลำไส้ (48% ของ B-100, อยู่บน CM)\n- <b>B-100</b> = ตับ (VLDL/LDL, จับ LDL-R)\n- <b>C-II</b> = กุญแจเปิด LPL\n- <b>E</b> = ตั๋วส่ง remnant กลับตับ\n- <b>A-I</b> = กุญแจเปิด LCAT บน HDL"
  ] },
  "L-C4": { b: [
    "<b>จุดขัดแย้งสำคัญใน AC81 L6</b>:\n- สูตร Friedewald ได้ LDL = 300 − 40 − 50 = 210 + TG 250 + พลาสมาขุ่น = WHO Type IIb\n- สไลด์หน้า 29 เขียนช่อง Type IIb ว่า 'Apo B defect' เฉลย PS82 จึงตอบ A (Apo B deficiency)\n- แต่ในตำราคลินิกจริง Apo B *deficiency* จะได้ LDL ต่ำ (hypobetalipoproteinemia) ส่วน Type IIb เกิดจาก Apo B-100 overproduction — ให้บอกนิสิตตามสไลด์พร้อมอธิบายความจริงทางคลินิก",
    "เทคนิคจำ Standing plasma:\n- <b>ชั้นครีมบน (creamy layer)</b> = Chylomicron (Type I ใสล่าง, Type V ขุ่นล่าง)\n- <b>ขุ่นทั่วหลอด (turbid)</b> = VLDL (Type IIb, IV)\n- <b>เหลืองใส (clear)</b> = LDL ล้วน (Type IIa)"
  ] },
  "L-C5": { b: [
    "เชื่อมโยงกับคลินิก: เพราะเซลล์ไขมัน<b>ไม่มี glycerol kinase</b> จึงไม่สามารถรีไซเคิล glycerol ที่ตัวเองเพิ่งสลายจาก lipolysis ได้ ต้องส่ง glycerol ไปที่ตับ (ซึ่งมี glycerol kinase) เพื่อทำ gluconeogenesis หรือ TG synthesis",
    "เปรียบเทียบ <b>LPL</b> (อยู่ผิว capillary, insulin เปิด, เก็บไขมันเข้าเซลล์ตอนอิ่ม) vs <b>HSL</b> (อยู่ใน adipocyte, glucagon/epinephrine เปิดผ่าน PKA, สลายไขมันออกตอนอด)"
  ] },
  "L-C6": { b: [
    "จำคำคล้องจองจากสไลด์ Organ metabolism p.28:\n- <b>'Sytrate' = synthesis</b> (Citrate shuttle พา acetyl-CoA ออกมาสร้าง FA)\n- <b>Carnitine = carnage</b> (Carnitine shuttle พา FA เข้าไปเผา)",
    "การคำนวณรอบสังเคราะห์ FA จากคาร์บอน n อะตอม:\n- จำนวนรอบ = (n/2) − 1\n- Palmitate (16C) = 7 รอบ ใช้ 8 Acetyl-CoA + 7 ATP + 14 NADPH",
    "ในสไลด์หน้า 45 ระวัง EFA deficiency (หายาก): ผิวหนังลอกเป็นเกล็ด แผลหายช้า พัฒนาการช้า"
  ] },
  "L-C7": { b: [
    "จำความต่างระหว่าง <b>CPT-I def.</b> (เข้าไมโทคอนเดรียไม่ได้ → ขาดพลังงาน/hypoglycemia, coma) vs <b>CPT-II def.</b> (เข้าไปแล้วเปลี่ยนกลับเป็น acyl-CoA ไม่ได้ → long-chain acylcarnitine สะสมเป็นพิษต่อกล้ามเนื้อหัวใจ → <b>sudden cardiac arrest</b>, ออก AC80 L12!)",
    "ทำไม <b>MCFA</b> ใช้รักษาทั้ง LPL def. (Type I), gallstone cholestasis และ CPT-I/II def. ได้? เพราะ MCFA ซึมเข้า portal vein โดยตรงไม่ต้องใช้ chylomicron และเข้าไมโทคอนเดรียโดยไม่ต้องใช้ carnitine shuttle (แต่<b>ห้ามให้ MCFA ใน MCAD deficiency</b>!)",
    "ใน <b>MCAD deficiency</b> จะพบ <b>hypoketotic hypoglycemia</b> + กรดไขมันสายกลางถูกเบี่ยงไป ω-oxidation ที่ ER กลายเป็น dicarboxylic acids ออกมาในปัสสาวะ"
  ] },
  "L-C8": { b: [
    "จำอวัยวะที่ใช้ Ketone bodies ได้ด้วยคำย่อของสไลด์: <b>MBK in Heart</b> = Muscle, Brain, Kidney, Heart",
    "จำ 2 อวัยวะที่ใช้ไม่ได้: <b>Liver</b> (ขาด SCOT — สร้างส่งออกอย่างเดียว) และ <b>RBC</b> (ไม่มีไมโทคอนเดรีย)",
    "อธิบาย AC81 L14 (SCOT deficiency): ผู้ป่วยมักเกิด ketoacidosis เป็นช่วง ๆ (<b>episodic</b>) ตอนอดอาหารหรือติดเชื้อ ไม่ใช่เป็นกรดรุนแรงตลอดเวลา (persistent ketoacidosis) แต่บางรายอาจตรวจเจอคีโตนในปัสสาวะเรื้อรัง (persistent ketonuria) ได้",
    "เครื่องตรวจคีโตนในปัสสาวะ (nitroprusside strip) ตรวจจับ acetoacetate และ acetone ได้ แต่จับ β-hydroxybutyrate ไม่ได้ (สำคัญใน DKA/AKA ที่มี NADH สูง)"
  ] },
  "L-C9": { b: [
    "จำด่านยาต้านการอักเสบ 3 ระดับ:\n- <b>Corticosteroids</b> บล็อกบนสุด (PLA₂ → ตัดทั้ง PG และ LT)\n- <b>NSAIDs/Aspirin</b> บล็อกเฉพาะ COX (Aspirin ถาวรโดย acetylate Ser, NSAIDs อื่นชั่วคราว)\n- <b>Zileuton/Montelukast</b> บล็อกฝั่ง 5-LOX/LT receptor (รักษาหอบหืด)",
    "เหตุผลที่ Low-dose aspirin กันลิ่มเลือดได้ดี: เกล็ดเลือดไม่มีนิวเคลียส จึงสร้าง COX-1 ใหม่ไม่ได้ตลอดอายุ 7–10 วัน (TXA₂ ลดยาว) ส่วนเซลล์บุหลอดเลือดมีนิวเคลียส สร้าง COX-1 คืน PGI₂ ได้เร็ว",
    "หมายเหตุจุดพิมพ์ผิดในสไลด์หน้า 76 (หน้า 82 เลขสไลด์): เขียนคำว่า 'TXA4' 2 จุด ที่ถูกต้องคือ <b>TXA₂</b> (ตรงกับสไลด์หน้า 70 และ 74)"
  ], d: [
    "Membrane PL --[PLA2 (X Steroids)]--> Arachidonic acid",
    "                                       /              \\",
    "              [COX-1/2 (X Aspirin/NSAIDs)]          [5-LOX (shunted when COX blocked!)]",
    "                   |                                        |",
    "             PGs, PGI2, TXA2                     Leukotrienes (LTC4/D4/E4 -> Asthma)"
  ] },

  /* ---------- E · Alcohol Metabolism ---------- */
  "E-C1": { b: [
    "ผู้หญิงเมาง่ายกว่าผู้ชายในปริมาณดื่มเท่ากันเพราะมี gastric ADH น้อยกว่า (first-pass น้อยกว่า) และสัดส่วนน้ำในร่างกายน้อยกว่า",
    "การกำจัดเอทานอลเป็น <b>zero-order kinetics</b> (อัตราคงที่ ~15 mg%/ชม.) เพราะ ADH อิ่มตัวตั้งแต่ BAC ต่ำมาก (~10 mg%) จึงเร่งสร่างเมาด้วยกาแฟหรืออาบน้ำไม่ได้",
    "กฏหมายเมาแล้วขับในไทย: BAC เกิน 50 mg% (หรือ 20 mg% สำหรับอายุต่ำกว่า 20 ปี/ใบขับขี่ชั่วคราว)"
  ] },
  "E-C2": { b: [
    "ความต่างทางพันธุกรรมในคนเอเชียตะวันออก: มักมีทั้ง <b>fast ADH1B</b> (สร้าง acetaldehyde เร็ว) ร่วมกับ <b>slow ALDH2*2</b> (กำจัดช้า) → acetaldehyde พุ่งทันทีหลังจิบ",
    "ผลดีที่ซ่อนอยู่ของ ALDH2*2: คนที่มี allele นี้มักดื่มไม่ไหวจึงเสี่ยงติดสุราต่ำลง แต่ถ้าฝืนดื่มเรื่อย ๆ จะเสี่ยงมะเร็งหลอดอาหาร (squamous cell carcinoma) สูงมากจาก acetaldehyde ทำลาย DNA"
  ] },
  "E-C3": { b: [
    "จุดออกสอบคลินิกยอดฮิตของ CYP2E1: คนดื่มเหล้าเรื้อรังที่กิน <b>acetaminophen (พาราเซตามอล)</b> จะเปลี่ยนยาไปเป็นสารพิษ NAPQI มากขึ้นและมี GSH น้อย → ตับวายเฉียบพลันได้ง่ายกว่าคนปกติ",
    "แอลกอฮอล์ผ่านรกได้โดยตรง (Fetal Alcohol Syndrome: หน้าผิดรูป, ศีรษะเล็ก, ปัญญาอ่อน) — ไม่มีปริมาณปลอดภัยในหญิงตั้งครรภ์"
  ] },
  "E-C4": { b: [
    "วิธีจำ 4 ภาวะแทรกซ้อนจาก NADH/NAD⁺ สูงให้ติดหัวใน 10 วินาที: <b>H-F-L-K</b> = <b>H</b>ypoglycemia (ดึง Pyr/OAA หนี GNG), <b>F</b>atty liver (G3P↑ + β-ox↓), <b>L</b>actic acidosis + Gout (URAT1), <b>K</b>etoacidosis (β-OHB↑)",
    "ใน Alcoholic ketoacidosis มักเกิดในคนดื่มหนักที่หยุดกินข้าวและอาเจียน — เพราะ NADH สูง อัตราส่วน β-hydroxybutyrate : acetoacetate จึงสูงมาก (อาจตรวจ urine ketone ขึ้นน้อยกว่าความจริง)",
    "ย้ำว่าผู้ป่วยเมาสุราที่มีภาวะน้ำตาลต่ำ <b>ต้องฉีด Thiamine (B1) ก่อนหรือพร้อมกลูโคสเสมอ</b> เพื่อกันการกระตุ้น Wernicke encephalopathy เฉียบพลัน"
  ] },
  "E-C5": { b: [
    "แยกพิษแอลกอฮอล์ 3 ชนิด:\n- <b>Methanol</b> (เหล้าเถื่อน) → formaldehyde → formic acid (ตาบอด + HAGMA)\n- <b>Isopropanol</b> (แอลกอฮอล์ล้างแผล) → acetone (ketosis, ไม่มี acidosis รุนแรง)\n- <b>Ethylene glycol</b> (น้ำยาหม้อน้ำ) → oxalic acid (ไตวาย + ผลึก calcium oxalate)",
    "เหตุผลที่ใช้ Ethanol หรือ Fomepizole รักษาพิษ Methanol: ทั้งคู่จับ ADH แน่นกว่า methanol (competitive inhibition) จึงซื้อเวลาให้ไตขับ methanol ออกไปก่อนถูกเปลี่ยนเป็น formaldehyde/formic acid"
  ] },

  /* ---------- M · Mineral Metabolism ---------- */
  "M-C1": { b: [
    "การให้แคลเซียมหรือธาตุเหล็กเสริมไม่ควรกินพร้อมชา กาแฟ (polyphenols) หรืออาหารกากใยสูง/ผักโขม (phytate/oxalate) และไม่ควรกินธาตุเหล็กพร้อมยาลดกรด (PPI/antacid)",
    "การเสริมสังกะสี (Zinc) ขนาดสูงเป็นเวลานานจะกระตุ้น metallothionein ในลำไส้ซึ่งจับ Cu แน่นกว่า → ทำให้ขาดทองแดงได้ (ใช้หลักการนี้รักษา Wilson disease ด้วย zinc acetate!)"
  ] },
  "M-C2": { b: [
    "จำผลของ pH ต่อ Ca²⁺ ด้วยภาพเก้าอี้ดนตรี: Albumin มีเก้าอี้ลบ (COO⁻) ที่ H⁺ กับ Ca²⁺ แย่งกันนั่ง → <b>Alkalosis</b> = H⁺ หายไป → Ca²⁺ แย่งนั่งเต็ม → free Ca²⁺ ตก → ตะคริว/มือจีบ (เช่น คนไข้หอบจาก panic attack เป่า CO₂ ทิ้ง)",
    "สูตรจำอาการ Hypercalcemia (&gt;10.5 mg/dL): <b>Stones, Bones, Groans, Psychiatric overtones</b>",
    "จำกฎคลินิกจากสไลด์หน้า 24: เมื่อพบ Ca²⁺ สูง <b>ให้ตรวจ PTH ก่อนเสมอ</b>",
    "ใน CKD ระดับฟอสเฟตสูงกระตุ้น <b>FGF23</b> จากกระดูก ซึ่งกด 1α-hydroxylase ที่ไต → calcitriol ยิ่งต่ำ → Ca²⁺ ต่ำ → secondary hyperparathyroidism (renal osteodystrophy)"
  ] },
  "M-C3": { b: [
    "ความสัมพันธ์ <b>Mg²⁺–Ca²⁺–K⁺</b>: ในคลินิกถ้าผู้ป่วยมี hypocalcemia หรือ hypokalemia ที่ให้เสริมเท่าไรก็ไม่ขึ้น ต้องเจาะตรวจ <b>serum Mg²⁺</b> เสมอ (เพราะ Mg ต่ำกดการหลั่ง PTH และทำให้ไตทิ้ง K⁺)",
    "กลไก High Na⁺ → Hypertension (AC81 M4): นอกจากเพิ่ม ECF volume &amp; cardiac output แล้ว High Na⁺ ยัง<b>ยับยั้ง</b>การหลั่ง renin (ช้อยส์ B จึงผิดชัด)",
    "จำการย้ายของ K⁺ กับ pH:\n- <b>Acidosis = K⁺ สูง (hyperkalemia)</b>\n- <b>Alkalosis = K⁺ ต่ำ (hypokalemia)</b>\n- เป็นหลักการที่ใช้อินซูลิน + กลูโคสหรือ NaHCO₃ ดึง K⁺ กลับเข้าเซลล์ในภาวะ hyperkalemia ฉุกเฉิน"
  ] },
  "M-C4": { b: [
    "<b>หมายเหตุจุดพิมพ์ผิดในสไลด์หน้า 52</b>: ข้อความ 'Most adults require 1,000 mg/day; Woman aged 51–70 require 1,200 mg/day' ที่ติดอยู่บนสไลด์เหล็ก เป็นตัวเลขความต้องการ <b>Calcium</b> ที่คัดลอกติดมาผิดหน้า (เหล็กจริง ๆ ต้องการดูดซึม 1–2 mg/วัน หรือกิน ~8–18 mg/วัน)",
    "แยก 1° vs 2° Hemochromatosis:\n- <b>Primary</b> (HFE C282Y → ขาด hepcidin) รักษาด้วยเจาะเลือดออก (phlebotomy)\n- <b>Secondary</b> (ให้เลือดซ้ำในธาลัสซีเมีย) เจาะเลือดออกไม่ได้เพราะซีดอยู่แล้ว ต้องให้ยาขับเหล็ก (iron chelator เช่น deferoxamine)",
    "อาการคลาสสิกของ iron overload = 'Bronze diabetes' (ผิวคล้ำ + เบาหวานจากเหล็กสะสมในตับอ่อน + ตับแข็ง + หัวใจล้มเหลว)"
  ] },
  "M-C5": { b: [
    "จำความต่างระหว่าง <b>Menkes disease (ATP7A)</b> กับ <b>Wilson disease (ATP7B)</b>:\n- ATP7A อยู่ที่ลำไส้ (ดูดซึม Cu ไม่ได้ → ขาด Cu, ผมหงิก)\n- <b>ATP7B</b> อยู่ที่ตับ (ส่ง Cu ออกทางน้ำดีและใส่ ceruloplasmin ไม่ได้ → Cu เกินสะสมในตับ สมอง กระจกตา)",
    "ใน AC81 M8 คำว่า <b>Anterograde transport</b> คือการเคลื่อนที่ของ vesicle ที่มี ATP7B จาก Golgi ออกไปยัง bile-canalicular plasma membrane เมื่อทองแดงในเซลล์ตับสูงขึ้น"
  ] },
  "M-C6": { b: [
    "จำทีมสารต้านอนุมูลอิสระ (Antioxidant team, สไลด์หน้า 69): วิตามิน C, E, carotenoids + แร่ธาตุ <b>Se</b> (glutathione peroxidase), <b>Zn/Cu/Mn</b> (superoxide dismutase)",
    "Zinc เป็น cofactor สำคัญของ Alcohol dehydrogenase (ADH) และช่วยตกผลึกอินซูลินใน secretory granule ของ β-cell"
  ] },

  /* ---------- W · Water-Soluble Vitamins ---------- */
  "W-C1": { b: [
    "ตาราง Lab test หน้า 5–6 ออกสอบแทบทุกปี! แนะนำให้นิสิตท่องคู่ 5 ตัวนี้ให้ขึ้นใจ:\n- <b>B1 = ETK</b>\n- <b>B2 = EGRA</b>\n- <b>B6 = Tryptophan loading (xanthurenic acid)</b>\n- <b>B9 = Histidine loading (FIGLU)</b>\n- <b>B12 = Schilling test + MMA</b>",
    "จำ 2 วิตามินละลายน้ำที่มีคลังสะสมในตับ:\n- <b>Folate (B9)</b> เก็บได้ราว 3–4 เดือน\n- <b>Cobalamin (B12)</b> เก็บได้นาน 3–5 ปี (ดังนั้นคนเริ่มกินมังสวิรัติจะยังไม่แสดงอาการในปีแรก ๆ)"
  ] },
  "W-C2": { b: [
    "จำลำดับการให้ในห้องฉุกเฉิน: คนไข้พิษสุราเรื้อรังที่มาด้วยซึม/น้ำตาลต่ำ <b>ต้องฉีด Thiamine (B1) ก่อนกลูโคส</b> เพราะกลูโคสจะใช้ TPP ที่เหลือน้อยนิดจนหมด ทำให้เกิด Wernicke encephalopathy ทันที",
    "Wernicke's encephalopathy (เฉียบพลัน ยังพอฟื้นได้ถ้าให้ B1 ทัน):\n- Triad = <b>C-A-O</b> (Confusion, Ataxia, Ophthalmoplegia/nystagmus)\n- ถ้าทิ้งไว้จะกลายเป็น <b>Korsakoff psychosis</b> (ความจำเสื่อม + confabulation + mammillary body เสียหายถาวร)"
  ] },
  "W-C3": { b: [
    "จำอาการขาด B2 (Riboflavin): <b>2C</b> = <b>C</b>heilosis (ปากนกกระจอก) + <b>C</b>orneal neovascularization (ตาแสบ) + ลิ้นแดงเลี่ยน (glossitis)",
    "จุดเชื่อมกับบท Amino acid: ทั้ง <b>Hartnup disease</b> (ดูดซึม Trp ไม่ได้) และ <b>Carcinoid syndrome</b> (เนื้องอกดึง Trp ไปสร้าง serotonin หมด) ต่างทำให้เกิดอาการ <b>Pellagra (3Ds)</b> จากการขาด niacin",
    "จำพิษของ Niacin ขนาดสูง (ใช้ลด TG/เพิ่ม HDL): หน้าแดงร้อนวูบวาบ (prostaglandin-mediated, กิน aspirin ก่อนช่วยลดได้), น้ำตาลสูง และเกาต์"
  ] },
  "W-C4": { b: [
    "<b>กับดักใหญ่ของ AC81 W6</b>: สไลด์ B5 (หน้า 40) พูดถึง 'Burning foot syndrome' แต่ในโจทย์ AC81 ระบุชัดว่าคนไข้กำลัง<b>กินยารักษาวัณโรค (Mycobacterium tuberculosis = INH)</b> แล้วแสบเท้า → ต้องตอบ <b>Pyridoxine (B6)</b> ทันที! เพราะ INH จับ pyridoxal ทำให้เกิด peripheral neuropathy",
    "จำ 3 โรคเด่นของการขาด B6: (1) Peripheral neuropathy (จาก INH), (2) Sideroblastic microcytic anemia (ALA synthase พัง, เหล็กสูงแต่สร้าง heme ไม่ได้), (3) ชักในเด็ก (สร้าง GABA ไม่ได้)"
  ] },
  "W-C5": { b: [
    "ไล่ด่านการดูดซึม B12 ให้เชื่อมกับสาเหตุโรค (ออก AC81 W8 ครบ 4 ช้อยส์!): ปาก/กระเพาะ (R-factor + parietal cell สร้าง IF → <b>gastric bypass / pernicious anemia</b>) → ลำไส้เล็กส่วนต้น (pancreatic trypsin ตัด R-factor → <b>chronic pancreatitis</b>) → ลำไส้เล็กกลาง (<b>bacterial overgrowth / พยาธิตืดปลา D. latum</b> แย่งกิน B12) → <b>terminal ileum</b> (Crohn's disease)",
    "จำข้อห้าม: ห้ามให้ Folate อย่างเดียวเพื่อรักษา megaloblastic anemia โดยยังไม่แยก B12 เพราะโฟเลตอาจแก้เม็ดเลือดให้ดูดีขึ้นชั่วคราว แต่<b>อาการเสื่อมของไขสันหลัง (subacute combined degeneration) จะยังลุกลามถาวร</b>!"
  ] },
  "W-C6": { b: [
    "สรุปตารางแยก B9 vs B12 ใน 2 บรรทัด:\n- ทั้งคู่ = MCV &gt; 100, hypersegmented PMNs, ↑ Hcy, ↑ FIGLU\n- <b>เฉพาะ B12 = ↑ MMA + Neurologic symptoms</b>",
    "ทำไมขาด B12 ถึงมีอาการประสาท? การคั่งของ methylmalonyl-CoA ทำให้เกิดกรดไขมันสายคี่/ผิดปกติไปแทรกในปลอกไมอีลิน (demyelination ของ dorsal column และ lateral corticospinal tract)"
  ], d: [
    "                 MCV    Hcy    MMA    FIGLU   Neuro",
    "Folate (B9)     >100    UP    norm     UP      No",
    "Cobalamin (B12) >100    UP     UP      UP      YES (+ folate trap)",
    "Pyridoxine (B6)  <80   (UP)   norm    norm    Neuropathy / Seizure"
  ] },
  "W-C7": { b: [
    "กลไกที่ Vitamin C ทำให้คอลลาเจนแข็งแรง: เป็น reducing agent คอยรักษา Fe²⁺ ของเอนไซม์ prolyl/lysyl hydroxylase ให้อยู่ในรูป active → ถ้าขาดจะสร้าง hydroxyproline ไม่ได้ สาย triple helix ไม่เสถียร → ผนังหลอดเลือดเปราะ เลือดออกง่าย แผลไม่ติด",
    "Vitamin C ยังช่วยรีดิวซ์ Fe³⁺ → Fe²⁺ ที่ลำไส้ (เพิ่มการดูดซึมเหล็ก) และเป็น cofactor ของ dopamine β-hydroxylase (dopamine → norepinephrine)"
  ] },

  /* ---------- F · Fat-Soluble Vitamins ---------- */
  "F-C1": { b: [
    "จำความต่างเรื่องพิษ: <b>Hypervitaminosis A</b> (ปวดหัว, ตับโต, ผิวลอก, พิการในครรภ์) และ <b>D</b> (hypercalcemia, นิ่วไต) พบบ่อยกว่า E และ K",
    "Cystic fibrosis (กลายพันธุ์ CFTR → เสมหะและน้ำย่อยข้นเหนียวอุดท่อตับอ่อน) เป็นจุดเชื่อมระหว่าง Case 1 (Part I) กับบท Fat-soluble vitamin (Part II)"
  ] },
  "F-C2": { b: [
    "<b>RPE65 gene therapy (Luxturna)</b> เป็นหนึ่งในยีนบำบัดรุ่นแรกที่ผ่าน FDA สำหรับรักษาโรคตาบอดแต่กำเนิด Leber congenital amaurosis ที่เกิดจาก RPE65 mutation — ช่วยให้นิสิตจำชื่อ RPE65 แม่นขึ้น!",
    "เกร็ดจากสไลด์หน้า 8: แมวเป็นสัตว์กินเนื้อแท้ ขาด β-carotene 15,15'-dioxygenase จึงเปลี่ยนแคโรทีนจากพืชเป็นวิตามิน A ไม่ได้ ต้องกินจากเนื้อ/ตับสัตว์"
  ] },
  "F-C3": { b: [
    "<b>จุดต้องเน้นเป็นพิเศษสำหรับ AC80 F4 (Bitot's spot)</b>:\n- เฉลย PS81 ตอบ <b>C. Retinoic acid</b> ตามสไลด์หน้า 17 และ 20 ของ อ.ชัยบุตรที่โยง Bitot's spot (squamous metaplasia) กับการขาด RA signaling โดยตรง\n- แต่ในเวชปฏิบัติจริง แพทย์จะให้กิน <b>retinol / retinyl palmitate</b> เพราะ RA แปลงกลับเป็น retinal เพื่อแก้ตาบอดกลางคืนไม่ได้!",
    "จำการรักษาสิวด้วย Isotretinoin (13-cis RA): กลไกคือกระตุ้น p53 → caspase apoptosis ของ sebocyte (ลดไขมัน) และ neural crest cell → ต้องคุมกำเนิดเคร่งครัดก่อนและระหว่างใช้ยา"
  ] },
  "F-C4": { b: [
    "จำ 2 ด่าน Hydroxylation ของ Vitamin D: <b>25-hydroxylase ที่ตับ</b> (สร้างรูปเก็บในเลือด 25-OH-D ซึ่งใช้เจาะวัดระดับวิตามิน D ของร่างกาย) → <b>1α-hydroxylase ที่ไต</b> (จุดควบคุมโดย PTH, สร้างรูป active 1,25-(OH)₂-D หรือ calcitriol)",
    "ดังนั้นคนไข้ที่ตัดไตทั้ง 2 ข้าง (AC81 F6) หรือไตวายระยะสุดท้าย (CKD) จึงต้องได้รับ active vitamin D (calcitriol) โดยตรง แทนที่จะให้ vitamin D₃ ธรรมดา"
  ], d: [
    "Skin (UVB) / Diet --> Vit D3 --> [Liver: 25-OHase] --> 25(OH)D (storage)",
    "                                                         |",
    "                                               [Kidney: 1a-OHase] <-- PTH (+), FGF23 (-)",
    "                                                         v",
    "                                              1,25(OH)2D (Calcitriol) --> Gut VDR -> Ca2+ UP"
  ] },
  "F-C5": { b: [
    "ตอบคำถามชวนคิดในสไลด์หน้า 32 ('ทำไมถึงเลือกยับยั้ง Epoxide reductase?'): เพราะเมื่อผู้ป่วยได้ Warfarin เกินขนาดจนเลือดออก เรายังสามารถให้ <b>Vitamin K เป็น antidote</b> ได้ เนื่องจาก Vitamin K ที่ให้ใหม่จะถูกรีดิวซ์ผ่านเอนไซม์ทางเลือก (quinone reductase ที่ไม่ไวต่อ warfarin) เข้าสู่รอบ γ-carboxylation ข้ามด่าน epoxide reductase ได้!",
    "Clotting factors ที่พึ่งวิตามิน K: <b>2, 7, 9, 10</b> (และโปรตีน C, S)",
    "ตรวจติดตามผล warfarin ด้วย PT/INR"
  ] },

  /* ---------- O · Organ Metabolism & Case Discussions ---------- */
  "O-C1": { b: [
    "เน้นกราฟ 5 ระยะ (Carb slide p.55 + Organ metab p.48): หลังกิน 0–4 ชม. = Exogenous → 4–16 ชม. = Glycogenolysis เด่น → 16–48 ชม. = Hepatic GNG เด่น (ไกลโคเจนหมดใน ~24 ชม.) → &gt;3 วัน = Renal GNG ช่วยเกือบครึ่ง + สมองหันไปใช้ <b>Ketone bodies</b> สูงสุดถึง ~70%",
    "ย้ำจุดหลอกใน AC80 O2 ช้อยส์ B ('Decreased usage of ketone body in muscle'): ช่วงอด 3–5 วันขึ้นไปกล้ามเนื้อจะลดการใช้ ketone ลงเทียบกับวันที่ 2–3 เพื่อออมไว้ให้สมองจริง แต่เมื่อเทียบกับ <b>overnight fasting</b> (ซึ่งแทบไม่มี ketone เลย) การใช้ ketone หลังอด 1 สัปดาห์ก็ยังมากกว่าอยู่ดี → คำตอบที่ชัดที่สุดคือ A"
  ] },
  "O-C2": { b: [
    "กราฟเชื้อเพลิงกล้ามเนื้อ (Organ metab p.47) ออกตรงเป๊ะใน AC80 O3: วิ่ง 100 เมตรใช้เวลา 12 วินาที → Stored ATP หมดใน 2 วินาทีแรก → <b>Phosphocreatine</b> รับช่วงหลักจนครบ ~10–12 วินาที (Anaerobic glycolysis พีคช่วง ~30–60 วินาที)",
    "DKA vs HHS (AC80 O4 ตอบได้ทั้ง A และ B!): Type 2 DM มักไม่เกิด DKA เพราะยังมีอินซูลินเหลือพอที่จะกด lipolysis/HSL ในเซลล์ไขมัน แต่ไม่พอคุมน้ำตาลเลือด จึงเกิดภาวะเลือดข้นออสโมลาริตีสูง (HHS)"
  ] },
  "O-C3": { b: [
    "AC81 O5 (VLCFA สูง → ถามว่า organelle นี้สร้างอะไรอีก): Peroxisome มี 3 หน้าที่หลักที่ต้องจำ = (1) β-oxidation ของ VLCFA (&gt;C22), (2) สังเคราะห์ <b>bile acids</b> จาก cholesterol, (3) สังเคราะห์ plasmalogen (ether lipid ในไมอีลิน) + มี catalase สลาย H₂O₂",
    "คำย่อ <b>VOMIT</b> สำหรับสารที่เปลี่ยนเป็น Propionyl-CoA: <b>V</b>aline, <b>O</b>dd-chain FA, <b>M</b>ethionine, <b>I</b>soleucine, <b>T</b>hreonine → ทั้งหมดต้องผ่าน Propionyl-CoA carboxylase (biotin) และ Methylmalonyl-CoA mutase (B12) เพื่อเข้า TCA ที่ Succinyl-CoA"
  ] },
  "O-C4": { b: [
    "Von Gierke (GSD Type Ia) เป็นโรคที่รวมทุกบทเข้าด้วยกันได้อย่างลงตัว: ขาด G6Pase → (1) Hypoglycemia หนักมากเพราะปิดประตูออกทั้ง glycogenolysis และ GNG, (2) Lactic acidosis (G6P ล้นเข้า glycolysis), (3) Hyperlipidemia (acetyl-CoA/G3P ล้น), (4) Hyperuricemia (G6P ล้นเข้า <b>PPP → PRPP → purine</b> + lactate แย่งขับยูริกที่ไต, ออก AC81 O7!)",
    "ทำไมต้องห้ามกินผลไม้ (fructose) และนม (galactose)? เพราะทั้งคู่เข้าตับไปเป็น G6P/triose-P แต่หลุดออกมาเป็น free glucose ไม่ได้ กลับยิ่งเพิ่มกรดแลกติกและตับโต — ส่วน <b>uncooked cornstarch</b> ค่อย ๆ ถูก amylase ย่อยในลำไส้ปล่อย free glucose เข้าเลือดช้า ๆ ตลอดคืน"
  ], d: [
    "Glycogen / GNG / Fructose / Galactose --> [G6P TRAPPED!] --X (No G6Pase) --> Blood Glucose LOW",
    "                                           /       |       \\",
    "                                 Glycolysis      Lipids      PPP --> Ribose-5-P --> PRPP",
    "                                     |             |                         |",
    "                              Lactic acidosis  Hyperlipidemia         Hyperuricemia (Gout)"
  ] },
  "O-C5": { b: [
    "เฉลย Case 4.1 อยู่ใน text layer ของไฟล์ PDF โดยตรง! ย้ำนิสิตให้ดูรูปหมายเลขใน Case 4: หมายเลข 1 = CPS-I, <b>หมายเลข 2 = OTC</b>, หมายเลข 3 = ASS, หมายเลข 4 = ASL, หมายเลข 5 = Arginase, หมายเลข 6 = ทางรั่วไป Orotic acid",
    "กลไกยาจับไนโตรเจนใน OTCD:\n- <b>Sodium benzoate</b> จับ glycine → hippurate\n- <b>Sodium phenylbutyrate</b> (→ phenylacetate) จับ glutamine → phenylacetylglutamine ขับออกทางปัสสาวะข้าม urea cycle ไปเลย"
  ] },
  "O-C6": { b: [
    "Case 4.2 เป็นตัวอย่างสุดคลาสสิกของ <b>Methyl-folate trap</b>:\n- MTHFR เป็นปฏิกิริยาทางเดียว (irreversible) ที่เปลี่ยน 5,10-CH₂-THF → 5-methyl-THF\n- เมื่อขาด B12 เอนไซม์ methionine synthase จึงหยุดทำงาน ต่อให้กินกรดโฟลิกเสริมเข้าไป โฟเลตทั้งหมดก็ไหลลงไปกองเป็น 5-methyl-THF ทำให้ระดับ active THF ยังต่ำและ FIGLU ยังสูง",
    "ย้ำให้นิสิตจำ 2 จุดจากเคส Jacob: (1) ทำไม FIGLU สูงทั้งที่กินมังสวิรัติ (กินผักเยอะ โฟเลตเยอะ)? เพราะ methyl-folate trap ทำให้ขาด functional THF! (2) ต้องรักษาด้วย B12 ร่วมด้วยเสมอ"
  ] }
};
