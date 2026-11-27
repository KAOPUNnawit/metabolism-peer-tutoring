/* Shared Thai data for student deck, tutor deck, and print.js: THAI_SEC, THAI_CONCEPT, THAI_Q */
window.THAI_SEC = {
  I: {
    big: "ปูพื้นฐานพลังงานในเซลล์ตั้งแต่ <b>ΔG = ΔH − TΔS และการจับคู่ปฏิกิริยา → Activated carriers (ATP, NADH/NADPH, FADH₂, Acetyl-CoA) → สาย ETC และ ATP synthase</b> พร้อมแยกผลของ <b>ETC inhibitors, Oligomycin และ Uncouplers</b>",
    traps: [
      "<b>Enzyme</b> ลดเฉพาะ activation energy (ΔG‡) แต่<b>ไม่เปลี่ยน ΔG, ΔH หรือ ΔS</b> ของปฏิกิริยา",
      "ปฏิกิริยาที่ไม่เกิดเอง (ΔG &gt; 0) ต้องจับคู่กับ <b>exergonic (ΔG &lt; 0)</b> ไม่ใช่แค่ exothermic (ΔH &lt; 0)",
      "<b>Uncoupler</b> (DNP, thermogenin) ทำลาย H⁺ gradient → ETC ยังเดินต่อและใช้ O₂ เพิ่ม แต่ ATP ตกและเกิดความร้อน ส่วน <b>Oligomycin</b> หยุดทั้ง ATP และ O₂",
      "<b>Cyanide</b> ยับยั้ง Complex IV → ลดการใช้ O₂, บังคับ anaerobic glycolysis และเกิด ROS (เฉลย PS81 AC80 เลือก ROS)"
    ]
  },
  C: {
    big: "ไล่ครบเส้นทางคาร์โบไฮเดรต: <b>โครงสร้างน้ำตาล/Epimer/GAG/HbA1c → Glycolysis &amp; PFK-1 → PDH &amp; TCA → Gluconeogenesis &amp; Cori → Glycogen → PPP/NADPH → Fructose &amp; Galactosemia → GLUT1–4</b>",
    traps: [
      "<b>Epimer</b> ของ Glucose: C-2 = Mannose, C-4 = Galactose · <b>Heteropolysaccharide</b> = GAGs (เช่น hyaluronate) ส่วน glycogen/amylopectin เป็น homopolysaccharide",
      "<b>Insulin vs Glucagon</b>: Insulin กระตุ้น <b>PFK-1</b> (ผ่าน F-2,6-BP) · Glucagon กระตุ้น <b>FBPase-1</b> (ระวังช้อยส์สลับคู่)",
      "<b>Glycogenolysis แบบ anaerobic</b>: G1P ให้ <b>3 ATP</b> (ข้าม hexokinase), free glucose ให้ <b>2 ATP</b>",
      "<b>Fructose</b> เข้า glycolysis ใต้ด่าน PFK-1 → กินเกินเกิด lactic acidosis · <b>Classical galactosemia</b> (ทารกท้องเสียหลังกินนมแม่ + ตับโต) = ขาด <b>GALT</b>",
      "<b>Phagocytic respiratory burst</b> เสีย = ขาด <b>NADPH oxidase</b> · เม็ดเลือดแดงแตกจากถั่วปากอ้า/ยา = ขาด <b>G6PD</b>"
    ]
  },
  A: {
    big: "แยกการจัดการกรดอะมิโนเป็น 2 ส่วน: <b>หมู่ α-amino (Transamination → GDH → Urea cycle)</b> และ <b>โครงคาร์บอน (Glucogenic/Ketogenic + โรคพันธุกรรม PKU, Alkaptonuria, MSUD, Homocystinuria)</b> พร้อมสารชีวโมเลกุลสำคัญ",
    traps: [
      "<b>Pure ketogenic</b> มีแค่ 2 ตัวคือ <b>Leucine และ Lysine</b> (เข้า succinyl-CoA ไม่ได้) · ตัวเข้า succinyl-CoA = VOMIT",
      "<b>Arginase deficiency</b> = แอมโมเนียสูงไม่รุนแรง + <b>arginine สูงในพลาสมา</b> · ขาด CPS-I/OTC = แอมโมเนียสูงรุนแรง + arginine ต่ำ",
      "<b>Aspartate → Glucose</b>: OAA ออกจากไมโทคอนเดรียไม่ได้ตรง ๆ ต้องผ่าน <b>malate dehydrogenase</b> ก่อน",
      "<b>Albinism</b> (ขาด tyrosinase, สุขภาพอื่นปกติ) vs <b>PKU</b> (ขาด PAH, มีชัก/ปัญญาอ่อน + Phe กด tyrosinase) · <b>MSUD</b> (ปัสสาวะกลิ่นหวาน) = ขาด <b>BCKDH</b>",
      "<b>Cystathionine β-synthase</b> ใช้ <b>B6</b> · <b>Methionine synthase</b> ใช้ B9 + B12 · <b>Histidine</b> ขาดในเด็กเพราะ gut microbiota ยังไม่สมบูรณ์"
    ]
  },
  N: {
    big: "เชื่อมการสร้างและการสลายนิวคลีโอไทด์เข้ากับโรคและยา: <b>Purine de novo &amp; Salvage (HGPRT/Lesch-Nyhan) → Pyrimidine (CPS-II/Orotic aciduria) → rNDP reductase &amp; dTMP (MTX, 5-FU) → Gout/Allopurinol &amp; ADA-SCID</b>",
    traps: [
      "<b>Allopurinol</b> ยับยั้ง xanthine oxidase → hypoxanthine ↑ → ถูกดึงเข้า salvage มากขึ้น → <b>PRPP ลดลง (ไม่ใช่เพิ่มขึ้น!)</b> และ de novo ลดลง",
      "<b>rNDP reductase</b> ลด rNDP เป็น dNDP (เช่น <b>ADP → dADP</b>) และถูกปิดสวิตช์เมื่อ <b>dATP</b> คั่งใน <b>ADA deficiency (SCID)</b>",
      "<b>Methotrexate</b> ยับยั้ง <b>DHFR</b> · <b>5-FU</b> (F-dUMP) ยับยั้ง <b>Thymidylate synthase</b>",
      "<b>β-Aminoisobutyrate</b> มาจากการสลาย Thymine (เฉพาะ DNA) → ใช้วัด <b>DNA turnover</b> · C/U สลายเป็น β-alanine"
    ]
  },
  L: {
    big: "ครอบคลุมไขมันทั้ง 7 กลุ่ม: <b>Phospholipid/Surfactant → Cholesterol (HMG-CoA reductase, Statin + Sequestrant) → Lipoproteins &amp; WHO I–V → TG (LPL/HSL, Glycerol kinase) → FA synthesis vs β-oxidation (CPT-I/II) → Ketones (SCOT, DKA) → Eicosanoids (COX/LOX)</b>",
    traps: [
      "<b>Friedewald LDL = TC − HDL − TG/5</b> · <b>Type I</b> (LPL/Apo C-II) = ชั้นครีม · <b>Type IIa</b> (LDL-R) = xanthoma เอ็นร้อยหวาย · <b>Type IIb</b> (LDL+TG สูง, ขุ่น) = สไลด์ระบุ Apo B defect",
      "<b>Statin</b> ยับยั้ง HMG-CoA reductase · <b>Bile acid sequestrant</b> ไม่ได้ยับยั้ง HMG-CoA reductase แต่กันดูดกลับน้ำดี → ทั้งคู่ทำให้ตับเพิ่ม <b>LDL receptor</b>",
      "<b>ตับมี glycerol kinase</b> แต่เซลล์ไขมันไม่มี → ขาด glycerol kinase = hyperglycerolemia + glyceroluria",
      "<b>Primary carnitine def.</b> (carnitine ต่ำ, FFA สูง) vs <b>CPT-II def.</b> (LC acylcarnitine พิษ → sudden cardiac arrest) · <b>SCOT def.</b> = ketoacidosis เป็นพัก ๆ (ไม่ใช่ persistent)",
      "<b>Aspirin-induced asthma</b>: Aspirin ยับยั้ง <b>COX</b> → arachidonic acid เทไปทาง <b>5-LOX</b> → leukotrienes พุ่ง → หลอดลมตีบ"
    ]
  },
  E: {
    big: "เข้าใจเส้นทางสลายแอลกอฮอล์ <b>ADH/ALDH2 (ปกติ &amp; East Asian flushing)</b>, <b>MEOS/CYP2E1 (ดื่มเรื้อรัง + ROS)</b>, ผลพวง 4 อย่างจาก <b>NADH/NAD⁺ สูง</b> และพิษของ <b>Methanol</b>",
    traps: [
      "<b>Asian flushing</b>: เอนไซม์ที่ขาดคือ <b>ALDH2</b> · สารพิษที่คั่งทำให้หน้าแดงคือ <b>Acetaldehyde</b> (แยกคำถามว่าถามเอนไซม์หรือถามสาร)",
      "ดื่มปกติใช้ <b>ADH (~80%)</b> · ดื่มหนักเรื้อรังเหนี่ยวนำ <b>CYP2E1 (MEOS)</b> ขึ้น 5–10 เท่า → เกิด ROS และพิษพาราเซตามอล",
      "<b>NADH/NAD⁺ สูง</b> กด <b>Gluconeogenesis</b> (pyruvate→lactate, OAA→malate), เกิด fatty liver, lactic acidosis/gout (URAT1) และ ketoacidosis",
      "<b>Methanol</b> → ADH เปลี่ยนเป็น <b>Formaldehyde</b> → Formic acid (ตาบอด + acidosis) · รักษาด้วย fomepizole/ethanol"
    ]
  },
  M: {
    big: "จับกลไกสมดุลแร่ธาตุหลักและรอง: <b>Ca²⁺/PO₄³⁻ (Albumin-pH, PTH, FGF23, CKD) → Mg²⁺/Na⁺/K⁺ (ความดัน, pH shift) → Iron (Hepcidin, Hemochromatosis) → Copper (ATP7B, Wilson) → Zn/Se/I/F</b>",
    traps: [
      "<b>High Na⁺ → Hypertension</b> จาก <b>ECF retention เพิ่ม cardiac output</b> (High Na⁺ กด renin ไม่ใช่เพิ่ม renin!)",
      "<b>Hemochromatosis</b> เกิดจาก <b>Hepcidin deficiency</b> → ferroportin ทำงานเกิน → ดูดเหล็กเข้าเลือดมากเกิน",
      "<b>Wilson disease</b>: ATP7B บกพร่องใน <b>anterograde transport จาก Golgi → cell membrane (bile canaliculi)</b> → ทองแดงขับออกน้ำดีไม่ได้",
      "<b>Alkalosis</b> ลด ionized Ca²⁺ (tetany) และดึง K⁺ เข้าเซลล์ (hypokalemia) · <b>Acidosis</b> ทำตรงข้าม"
    ]
  },
  W: {
    big: "จับคู่ <b>วิตามินละลายน้ำ (B1, B2, B3, B5, B6, B7, B9, B12, C)</b> กับ <b>Coenzyme, อาการขาด, สาเหตุจำเพาะ และ Lab test</b> โดยเฉพาะการแยก <b>B9 vs B12 vs B6</b>",
    traps: [
      "<b>Lab test ที่ออกซ้ำ</b>: B1 (Wernicke-Korsakoff) = <b>ETK</b> · B2 (ตาแสบ ปากนกกระจอก ลิ้นเจ็บ) = <b>EGRA</b> · B6 = Trp loading · B9 = His loading (FIGLU)",
      "<b>คนไข้กินยาวัณโรค (INH) + แสบเท้า</b> → ตอบ <b>Pyridoxine (B6)</b> ไม่ใช่ B5!",
      "<b>B12</b> พบเฉพาะในอาหารสัตว์ (คนกินเนื้อสัตว์เสี่ยงน้อยสุด) · แยก B12 จาก B9 ด้วย <b>↑ MMA + อาการระบบประสาท</b> (ส่วน Hcy และ FIGLU สูงทั้งคู่)",
      "<b>Scurvy (ขาด Vit C)</b>: เหงือกบวมเลือดออก, ขนหยิกงอ (coiled/corkscrew hair), จุดเลือดออกรอบรูขุมขน, แผลหายช้า"
    ]
  },
  F: {
    big: "เจาะกลไก <b>วิตามินละลายไขมัน A, D, E, K</b>: <b>Visual cycle (RPE65) &amp; RA signaling (Bitot's spot, Isotretinoin) → การกระตุ้น Vit D ที่ตับ/ไต → Vit E กัน lipid peroxidation → Vit K cycle &amp; Warfarin</b>",
    traps: [
      "<b>RPE65 defect</b> → เปลี่ยน trans เป็น cis ไม่ได้ → <b>11-cis retinal ต่ำ</b> (ตาบอดกลางคืน)",
      "<b>Bitot's spot (AC80)</b>: สไลด์และเฉลย PS81 เน้น <b>Retinoic acid</b> (squamous metaplasia) แต่ทางคลินิกจริงเสริมด้วย retinol/retinyl palmitate เพราะ RA คืนเป็น retinal ไม่ได้",
      "<b>ตัดไตทั้งหมด (Total nephrectomy)</b> → ขาด 1α-hydroxylase → <b>กระตุ้น calcitriol ไม่ได้</b> → กระดูกนิ่ม/ขาโก่ง",
      "<b>Warfarin</b> ยับยั้ง <b>epoxide reductase</b> → ทำให้ <b>reduced form of vitamin K ลดลง</b>"
    ]
  },
  O: {
    big: "บูรณาการข้ามระบบในภาวะจริง: <b>Fed → Fasting → Starvation &amp; Ketogenic diet · เชื้อเพลิงออกกำลังกาย · DM1 vs DM2 · Peroxisome · Case 3 (Von Gierke GSD Ia) · Case 4 (OTCD &amp; Methyl-folate trap)</b>",
    traps: [
      "<b>Ketogenic diet / Starvation &gt; 3 วัน</b>: ตับเร่ง <b>β-oxidation</b> และ ketogenesis แต่ทำ ketolysis เองไม่ได้ (ขาด SCOT) → สมองใช้ ketone bodies",
      "<b>วิ่ง 100 เมตร (12 วินาที)</b>: แหล่งพลังงานหลักคือ <b>Phosphocreatine</b> · <b>DM1 vs DM2 (AC80)</b> ตอบได้ทั้ง A และ B",
      "<b>VLCFA สูง</b> = <b>Peroxisome</b> เสีย → ออร์แกเนลล์นี้ยังสังเคราะห์ <b>bile acids</b> ด้วย",
      "<b>Von Gierke (G6Pase def.)</b>: G6P คั่งล้นเข้า <b>PPP → PRPP → hyperuricemia</b> · <b>OTCD</b> = ↑ orotic acid, ↓ citrulline · <b>B12 def.</b> ที่กินแค่โฟเลต = THF ยังต่ำจาก <b>methyl-folate trap</b>"
    ]
  }
};

window.THAI_CONCEPT = {
  "I-C1": ["แยกความต่างระหว่างเทอร์โมไดนามิกส์ (ΔG, ΔH, ΔS) กับจลนพลศาสตร์ (activation energy) ที่เอนไซม์เข้าไปเร่ง", "ดูเงื่อนไขการจับคู่ปฏิกิริยาเพื่อให้ปฏิกิริยาที่ไม่เกิดเองสามารถเดินหน้าได้"],
  "I-C2": ["เปรียบเทียบตัวพาพลังงานหลัก 4 ชนิดตามหมู่ที่ขนส่งและบทบาทในฝั่งสลายเทียบฝั่งสร้าง", "จำเหตุผลที่เซลล์แยกบ่อ NAD⁺/NADH ออกจาก NADP⁺/NADPH"],
  "I-C3": ["ทบทวนภาพรวม Glycolysis, Fermentation และ TCA cycle รวมถึงตำแหน่งที่เกิดในเซลล์", "เข้าใจเหตุผลที่ TCA cycle หยุดชะงักเมื่อขาดออกซิเจนแม้ไม่ได้ใช้ O₂ โดยตรง"],
  "I-C4": ["ไล่เส้นทางอิเล็กตรอนจาก NADH และ FADH₂ ผ่าน Complex I–IV จนถึง O₂ และการสร้าง H⁺ gradient", "เชื่อมโยงการไหลกลับของโปรตอนผ่าน ATP synthase กับปริมาณ ATP ที่ได้"],
  "I-C5": ["แยกผลของสารยับยั้ง 3 กลุ่ม: ETC blockers, ATP synthase blocker และ Uncouplers ต่อการใช้ O₂, ATP และความร้อน", "จำจุดออกสอบของ Cyanide ที่ Complex IV และบทบาทของ thermogenin"],

  "C-C1": ["จำแนกไอโซเมอร์ของน้ำตาลโมเลกุลเดี่ยว โพลีแซ็กคาไรด์ชนิดเดี่ยวกับผสม และ glycoconjugates", "เข้าใจหลักการวัดระดับน้ำตาลสะสมระยะยาวจาก non-enzymatic glycation ของฮีโมโกลบิน"],
  "C-C2": ["จับคู่ 3 จุดควบคุมหลักของ Glycolysis กับเอนไซม์ฝั่งตรงข้ามใน Gluconeogenesis", "ดูวิธีที่ Insulin และ Glucagon สลับทิศทางทั้งสองวิถีผ่าน F-2,6-BP"],
  "C-C3": ["จำชุด coenzyme 5 ตัวของ PDH complex ที่ใช้ซ้ำใน α-keto acid dehydrogenase อื่นด้วย", "สรุปผลผลิตต่อรอบของ TCA cycle และผลรวม ATP จากการเผาผลาญกลูโคส 1 โมเลกุล"],
  "C-C4": ["แยกสารตั้งต้นที่เปลี่ยนเป็นกลูโคสได้ออกจากสารที่เปลี่ยนไม่ได้ พร้อมอวัยวะที่ทำ Gluconeogenesis ได้", "จำบทบาทของ Biotin ในขั้นแรกของ bypass และการวน lactate ผ่าน Cori cycle"],
  "C-C5": ["แยกความต่างของผลผลิตจาก glycogen phosphorylase กับ debranching enzyme เพื่อคำนวณ ATP ได้แม่น", "จำทิศทางการเปิด-ปิดเอนไซม์สร้างและสลายไกลโคเจนเมื่อถูกเติมหมู่ฟอสเฟต"],
  "C-C6": ["แยกผลผลิตของ PPP ทั้งช่วง oxidative และ non-oxidative พร้อม 4 บทบาทสำคัญของ NADPH", "แยกโรคจากความบกพร่องของเอนไซม์สร้าง ROS ในเม็ดเลือดขาวกับเอนไซม์ป้องกันเม็ดเลือดแดงแตก"],
  "C-C7": ["เทียบเส้นทางการเข้าสู่ glycolysis ของ Fructose (ข้ามด่านควบคุม) กับ Galactose", "เชื่อมอาการทารกหลังดื่มนมแม่เข้ากับเอนไซม์ที่ขาดและพิษของน้ำตาลแอลกอฮอล์"],
  "C-C8": ["เปรียบเทียบ GLUT1–4 ตามเนื้อเยื่อหลัก ค่า Km และการตอบสนองต่ออินซูลิน"],

  "A-C1": ["จำกลุ่มกรดอะมิโนจำเป็นกับกึ่งจำเป็นและภาวะสมดุลไนโตรเจน", "แยกการย่อยโปรตีนแบบไม่จำเพาะใน lysosome ออกจากระบบ ubiquitin-proteasome และสัญญาณที่ทำให้สลายเร็ว"],
  "A-C2": ["ติดตาม 2 ขั้นตอนหลักในการถอดหมู่ α-amino และเอนไซม์ที่ตับกับกล้ามเนื้อใช้ต่างกัน", "จำข้อยกเว้นของกรดอะมิโนที่ไม่มี transaminase หรือไม่ถูกย่อยที่ตับ"],
  "A-C3": ["ไล่ลำดับพิษของแอมโมเนียต่อสมองตั้งแต่การดึง α-KG ไปจนถึงสมองบวมและเซลล์ตาย"],
  "A-C4": ["แบ่งขั้นตอน Urea cycle ระหว่างไมโทคอนเดรียกับไซโทซอล พร้อมตัวกระตุ้นหลักและจุดเชื่อม TCA", "ใช้แผนผังโต้ตอบด้านล่างฝึกทายผลแล็บของความผิดปกติแต่ละเอนไซม์"],
  "A-C5": ["แยกกรดอะมิโนที่สร้างกลูโคสได้ สร้างคีโตนได้ และสร้างได้ทั้งคู่ รวมถึงกลุ่มที่เข้า succinyl-CoA", "เชื่อมเมแทบอลิซึมของ Ser/Gly เข้ากับโฟเลต และ Trp เข้ากับวิตามิน B3/B6"],
  "A-C6": ["ติดตามทางเข้าสู่ TCA/กลูโคสของ Asp, His, Phe และ Tyr", "แยกอาการและเอนไซม์ที่ขาดระหว่าง PKU กับ Alkaptonuria"],
  "A-C7": ["แยก 2 ทางกำจัด Homocysteine (remethylation vs transsulfuration) พร้อมวิตามินที่ใช้แต่ละทาง", "จำแหล่งคาร์บอน/ซัลเฟอร์ของ Cysteine และเอนไซม์ที่บกพร่องใน MSUD"],
  "A-C8": ["ดูการแลกเปลี่ยนกรดอะมิโนระหว่างลำไส้ ตับ กล้ามเนื้อ ไต และสมองในภาวะหลังอาหาร อดอาหาร และเลือดเป็นกรด", "แยกจุดประสงค์ของ Cahill cycle ออกจาก Cori cycle"],
  "A-C9": ["จับคู่กรดอะมิโนตั้งต้น เอนไซม์/โคแฟกเตอร์ และผลิตภัณฑ์สำคัญ (เมลานิน แคทีโคลามีน ซีโรโทนิน NO ครีเอทีน)", "แยกอาการผิวเผือกจากความบกพร่องของ tyrosinase ออกจาก PKU"],

  "N-C1": ["จำสารตั้งต้นวงแหวน purine ขั้น committed step และการควบคุมทั้ง 3 รูปแบบ", "ดูวิธีที่ ATP และ GTP ช่วยถ่วงสมดุลการสร้าง GMP และ AMP"],
  "N-C2": ["เปรียบเทียบสัดส่วนการรีไซเคิล purine ผ่าน salvage กับการสลายเป็นกรดยูริก", "เชื่อมการขาด HGPRT กับอาการ Lesch-Nyhan และบทบาทของ purine nucleotide cycle ในกล้ามเนื้อ"],
  "N-C3": ["เทียบลำดับการสร้างวงแหวน pyrimidine กับ purine พร้อมเอนไซม์ควบคุมในไซโทซอล", "เข้าใจกลไกการรักษา hereditary orotic aciduria ด้วยการกิน uridine"],
  "N-C4": ["จำปฏิกิริยาและการควบคุมสวิตช์เปิด-ปิดของ rNDP reductase", "แยกตำแหน่งออกฤทธิ์ของยาต้านมะเร็ง 5-FU กับ Methotrexate ในวงจร dTMP"],
  "N-C5": ["ไล่ผลกระทบแบบลูกโซ่ของ Allopurinol ต่อ hypoxanthine, xanthine, salvage, PRPP และ de novo synthesis", "แยกสารปลายทางจากการสลาย purine กับ pyrimidine ที่ใช้วัด DNA turnover"],
  "N-C6": ["เชื่อมการขาด ADA กับการสะสม dATP จนปิด rNDP reductase และทำให้เกิด SCID", "จำกลไกจำเพาะของยาต้านมะเร็งและไวรัส (6-MP, AZT, Acyclovir)"],

  "L-C1": ["ทบทวนหน้าที่ของ phospholipid และ sphingolipid เด่นแต่ละชนิด", "เชื่อมสารลดแรงตึงผิวถุงลมกับการประเมินความพร้อมปอดทารกก่อนคลอด"],
  "L-C2": ["จำขั้นควบคุมการสร้างคอเลสเตอรอลในไซโทซอล ความต่างของ ACAT vs LCAT และขั้นสร้างน้ำดี", "เข้าใจกลไกที่ Statin และ Bile acid sequestrant ช่วยกันลด LDL ในเลือด"],
  "L-C3": ["จับคู่ Lipoprotein ทั้ง 5 ชนิดกับไขมันหลัก Apolipoprotein สำคัญ และทิศทางการขนส่ง", "จำหน้าที่เฉพาะของ Apo B-48, B-100, C-II, E, A-I และโปรตีน MTP"],
  "L-C4": ["คำนวณ LDL ด้วยสูตร Friedewald และจำแนก Hyperlipoproteinemia Type I–V จากลักษณะพลาสมาและผลแล็บ", "ลองฝึกกดเคสข้อสอบจริงในแผนผังโต้ตอบด้านล่าง"],
  "L-C5": ["แยกแหล่งสร้าง glycerol-3-P ระหว่างตับกับเซลล์ไขมัน และโรคจากการขาดเอนไซม์ในตับ", "เปรียบเทียบการสลับงานระหว่าง LPL ตอนอิ่ม กับ HSL ตอนอดอาหาร"],
  "L-C6": ["ติดตามการสร้างกรดไขมันในไซโทซอลตั้งแต่ citrate shuttle, ACC ไปจนถึง palmitate", "เข้าใจเหตุผลที่ร่างกายสร้างกรดไขมันจำเป็น ω-6 และ ω-3 เองไม่ได้"],
  "L-C7": ["แยกการขนส่งกรดไขมันตามความยาวสาย โดยเฉพาะ carnitine shuttle และตัวเบรก malonyl-CoA", "แยกอาการของ Primary carnitine, CPT-I, CPT-II, MCAD และความผิดปกติของ peroxisome"],
  "L-C8": ["เทียบ Ketogenesis ในไมโทคอนเดรียตับกับ Cholesterol synthesis ในไซโทซอล", "จำอวัยวะที่ใช้ ketone ได้ (SCOT) อวัยวะที่ใช้ไม่ได้ และความต่างระหว่าง SCOT deficiency กับ DKA"],
  "L-C9": ["แยกเส้นทาง COX (PGs, PGI₂, TXA₂) ออกจาก 5-LOX (Leukotrienes) และจุดยับยั้งของสเตียรอยด์/NSAIDs/Aspirin", "เข้าใจกลไกที่ Aspirin กระตุ้นอาการหอบหืด และประโยชน์ของ ω-3 จากน้ำมันปลา"],

  "E-C1": ["คำนวณหน่วยแอลกอฮอล์มาตรฐาน และทบทวนการดูดซึม first-pass รวมถึงอัตราการกำจัดจากเลือด", "จำสัดส่วนของ 3 เส้นทางหลักในการเผาผลาญเอทานอลที่ตับ"],
  "E-C2": ["ไล่ 2 ขั้นตอนหลักของ ADH และ ALDH2 รวมถึงปลายทางของ acetate", "เชื่อมยีน ALDH2*2 ในชาวเอเชียตะวันออกกับอาการหน้าแดงและความเสี่ยงมะเร็งหลอดอาหาร"],
  "E-C3": ["เข้าใจการเหนี่ยวนำ MEOS (CYP2E1) ในผู้ดื่มเรื้อรัง ผลเสียจาก ROS และปฏิกิริยากับยา", "จำเส้นทางสลายเอทานอลในสมองและการผ่านรก"],
  "E-C4": ["เชื่อมอัตราส่วน NADH/NAD⁺ ที่สูงขึ้นเข้ากับ 4 ภาวะแทรกซ้อนเฉียบพลันในคนดื่มสุรา", "ใช้แผนผังโต้ตอบด้านล่างไล่ทีละภาวะแทรกซ้อน"],
  "E-C5": ["เทียบผลิตภัณฑ์พิษของ Methanol กับ Isopropanol และกลไกของยาต้านพิษแต่ละชนิด"],

  "M-C1": ["แยกแร่ธาตุหลักกับแร่ธาตุรอง และจำปัจจัยที่ส่งเสริมหรือขัดขวางการดูดซึมในทางเดินอาหาร"],
  "M-C2": ["เข้าใจผลของภาวะกรด-ด่างต่อแคลเซียมอิสระที่จับกับอัลบูมิน และวงจร PTH–Calcitriol", "เชื่อมไตวายเรื้อรังเข้ากับฟอสเฟตสูงและ FGF23"],
  "M-C3": ["เชื่อม Mg²⁺ กับ ATP/PTH, Na⁺ กับปริมาตร ECF/ความดันโลหิต และ K⁺ กับการย้ายข้ามเซลล์ตาม pH"],
  "M-C4": ["ไล่เส้นทางการดูดซึม รีไซเคิล ขนส่ง และสะสมเหล็ก รวมถึงการตรวจวินิจฉัยภาวะขาดเหล็ก", "เข้าใจบทบาทของ Hepcidin–Ferroportin ในการเกิด Hemochromatosis"],
  "M-C5": ["จำหน้าที่ของทองแดงในเอนไซม์และทางขับออกทางเดียวผ่านน้ำดี", "ระบุตำแหน่งการทำงานของ ATP7B ที่บกพร่องใน Wilson disease"],
  "M-C6": ["จับคู่แร่ธาตุรอง Zn, Se, I และ F กับเอนไซม์/ฮอร์โมนและโรคจากการขาดหรือเกิน"],

  "W-C1": ["ทบทวนสมบัติทั่วไปของวิตามินละลายน้ำและตารางการตรวจทางห้องปฏิบัติการจำเพาะของแต่ละตัว"],
  "W-C2": ["เชื่อมบทบาทของ TPP กับอาการขาด B1 แบบ Wet beriberi, Dry beriberi และ Wernicke–Korsakoff"],
  "W-C3": ["แยกกลุ่มอาการและ lab test ของ B2 (FMN/FAD) ออกจาก B3 (NAD/NADP, Pellagra และ Tryptophan)"],
  "W-C4": ["จำหน้าที่ของ B5, B6 และ B7 พร้อมแยกสาเหตุอาการแสบร้อนเท้าในผู้ป่วยกินยาวัณโรค"],
  "W-C5": ["ทบทวนบทบาทของ Folate (THF) และไล่ขั้นตอนการดูดซึม Vitamin B12 ตั้งแต่น้ำลายถึงปลายลำไส้เล็ก"],
  "W-C6": ["ใช้ผล MCV, Homocysteine, MMA และอาการระบบประสาทแยก B12, B9 และ B6 ออกจากกัน", "ลองใส่ค่าแล็บหรือกดเคสข้อสอบในแผนผังโต้ตอบด้านล่าง"],
  "W-C7": ["เชื่อมบทบาทของ Vitamin C ในการสร้างคอลลาเจนกับกลุ่มอาการโรคลักปิดลักเปิด (Scurvy)"],

  "F-C1": ["เปรียบเทียบการดูดซึม สะสม และพิษของวิตามินละลายไขมัน พร้อมจำสาเหตุหลักของ Steatorrhea"],
  "F-C2": ["ติดตามการเปลี่ยนรูปของวิตามิน A ใน visual cycle และผลของการกลายพันธุ์ RPE65"],
  "F-C3": ["เชื่อมการส่งสัญญาณ Retinoic acid (RAR/RXR) กับภาวะ squamous metaplasia (Bitot's spot) และกลไกพิษต่อทารกของ Isotretinoin"],
  "F-C4": ["ไล่ 2 ขั้นตอนการกระตุ้นวิตามิน D ที่ตับและไต และผลที่เกิดเมื่อสูญเสียไตทั้งสองข้าง"],
  "F-C5": ["ทบทวนบทบาทต้าน lipid peroxidation ของวิตามิน E และกลไกที่ Warfarin ขัดขวางวงจรวิตามิน K"],

  "O-C1": ["ไล่การสลับเชื้อเพลิงของตับ ไขมัน กล้ามเนื้อ และสมองตั้งแต่หลังอาหารจนถึงอดอาหารเกิน 3 วัน", "ลองปรับชั่วโมงอดอาหารหรือเลือกเคสในแผนผังโต้ตอบด้านล่าง"],
  "O-C2": ["จับคู่ระยะเวลาการออกกำลังกายกับแหล่งพลังงานหลักของกล้ามเนื้อ และเทียบ DM Type 1 กับ Type 2"],
  "O-C3": ["เชื่อมหน้าที่ของ Peroxisome, Organic acidemias (VOMIT) และภาวะดูดซึมไขมันไม่ได้จากนิ่ว/ตับอ่อนอักเสบ"],
  "O-C4": ["อธิบายผลพวงทั้ง 4 ของการขาด G6Pase ใน Von Gierke disease และหลักการเลือกอาหารรักษา"],
  "O-C5": ["ทำนายผลตรวจเลือดและปัสสาวะในทารกที่เป็น OTCD พร้อมเหตุผลของ orotic acid สูงและ pH ต่ำ"],
  "O-C6": ["อธิบายกลไก Methyl-folate trap ที่ทำให้ผู้ป่วยขาด B12 ยังมี THF ต่ำแม้ได้รับกรดโฟลิกเสริม"]
};

window.THAI_Q = {
  /* ---------- I ---------- */
  "I1": ["<b>ตอบ E</b>: Enzyme ลดเฉพาะ activation energy (ΔG‡) เพื่อเร่งอัตราเร็ว แต่ไม่เปลี่ยน state functions (ΔG, ΔH, ΔS)", "ช้อยส์ A–C ผิดเพราะค่า ΔH, ΔG, ΔS เท่าเดิม · ช้อยส์ D ผิดเพราะเอนไซม์ลด activation energy"],
  "I2": ["<b>ตอบ A</b>: A → B มี ΔG &lt; 0 แปลว่าย้อนกลับ B → A มี ΔG &gt; 0 (endergonic) จึงต้องจับคู่กับปฏิกิริยา <b>exergonic</b> (ΔG &lt; 0)", "Exothermic (ΔH &lt; 0) อย่างเดียวบอกไม่ได้ว่าเกิดเองได้หรือไม่เพราะยังไม่ได้คิด −TΔS"],
  "I3": ["เซลล์รักษา [NAD⁺]/[NADH] สูงเพื่อให้พร้อมรับอิเล็กตรอนในฝั่งสลาย (catabolism) และรักษา [NADP⁺]/[NADPH] ต่ำ (NADPH สูง) เพื่อให้พร้อมจ่ายอิเล็กตรอนในฝั่งสร้าง (anabolism)", "หมู่ฟอสเฟตเพิ่มบน NADPH แค่แยกเอนไซม์ที่จับ ไม่ได้เปลี่ยนศักย์รีดอกซ์"],
  "I4": ["<b>True</b>: ATP → AMP + PPi แล้ว pyrophosphatase สลาย PPi → 2 Pi ทันที ให้พลังงานรวมราว −100 kJ/mol ดันการสร้างนิวคลีโอไทด์/พอลิเมอร์ไปข้างหน้าแบบไม่ย้อนกลับ"],
  "I5": ["<b>False</b>: TCA cycle ไม่ได้ใช้ O₂ เป็นสารตั้งต้นโดยตรง แต่หยุดทำงานเมื่อขาด O₂ เพราะ ETC ไม่สามารถคืน NADH/FADH₂ กลับเป็น NAD⁺/FAD ได้"],
  "I6": ["Complex II (succinate dehydrogenase) ส่งอิเล็กตรอนจาก succinate → FADH₂ → ubiquinone โดยไม่ปั๊ม H⁺", "Cardiolipin บนเยื่อชั้นในไมโทคอนเดรียช่วยประกอบ Complex I, III, IV เป็น supercomplex"],
  "I7": ["<b>ตอบ A</b>: Uncoupler (DNP, FCCP, thermogenin) ทำลายความต่างศักย์โปรตอน (proton gradient) ระหว่าง intermembrane space กับ matrix", "ผลคือ ETC ยังเดินและใช้ O₂ มากขึ้น แต่ไม่เกิด chemiosmosis สร้าง ATP พลังงานจึงออกเป็นความร้อน"],
  "I8": ["<b>ตอบ E (ตามเฉลย PS81)</b>: Cyanide ยับยั้ง Complex IV ทำให้การส่ง 4 e⁻ ให้ O₂ เสียการควบคุม เกิดการสะสมของ ROS ทำลายเยื่อหุ้มเซลล์", "หมายเหตุ: ทางชีวเคมี ช้อยส์ A (O₂ consumption ลดลง) และ B (glycolysis เพิ่มชดเชย) ก็เกิดขึ้นจริงในพิษไซยาไนด์เช่นกัน"],
  "I9": ["Oligomycin อุดช่องโปรตอน F₀ ของ ATP synthase ทำให้สร้าง ATP ไม่ได้และกดการใช้ O₂ ตามไปด้วย (จนกว่าจะเติม uncoupler)", "Rotenone บล็อก I · Antimycin A บล็อก III · DNP เป็น uncoupler"],
  "I10": ["<b>ตอบ A (Decrease temperature)</b>: จาก ΔG = ΔH − TΔS เมื่อทั้ง ΔH &lt; 0 และ ΔS &lt; 0 พจน์ −TΔS จะเป็นบวก → ต้อง<b>ลดอุณหภูมิ (T)</b> เพื่อลดพจน์บวกให้ ΔG &lt; 0"],
  "I11": ["<b>ตอบ B (Lactate dehydrogenase)</b>: เม็ดเลือดแดงไม่มีไมโทคอนเดรีย จึงต้องใช้ <b>LDH</b> เปลี่ยน pyruvate + NADH → lactate + NAD⁺ เพื่อคืน NAD⁺ ให้ GAPDH เดิน glycolysis ต่อได้"],

  /* ---------- C ---------- */
  "C1": ["<b>ตอบ A</b>: D-Glucose และ D-Galactose มีสูตรโครงสร้างต่างกันแค่ตำแหน่งคาร์บอนเดียว (C-4) จึงเป็น C-4 epimer กัน", "Anomer ต่างที่ C-1 (α/β) · Enantiomer คือภาพสะท้อนกระจก (D/L)"],
  "C2": ["<b>ตอบ C</b>: Hyaluronate เป็น glycosaminoglycan (GAG) ประกอบด้วยหน่วยซ้ำของน้ำตาล 2 ชนิด (glucuronate + GlcNAc) จึงเป็น heteropolysaccharide", "Glycogen และ amylopectin เป็น homopolysaccharide · Cerebroside (glycolipid) และ digoxin (glycoside) เป็น glycoconjugates"],
  "C3": ["<b>ตอบ D</b>: HbA1c (glycated hemoglobin) สะท้อนน้ำตาลเฉลี่ยย้อนหลัง <b>2–3 เดือน</b> ตามอายุเม็ดเลือดแดง (~120 วัน)", "Glycated albumin สะท้อนแค่ ~2–3 สัปดาห์ · Fasting/serum glucose บอกแค่ ณ เวลาเจาะ"],
  "C4": ["<b>ตอบ B</b>: HbA1c บอกระดับน้ำตาลเฉลี่ยย้อนหลัง 2–3 เดือน (คำว่า 'over the past week' ในโจทย์จำข้อสอบเป็นคำพิมพ์คลาดเคลื่อน)"],
  "C5": ["<b>ตอบ B</b>: Insulin เร่ง glycolysis → <b>PFK-1</b> (ผ่าน F-2,6-BP) · Glucagon เร่ง gluconeogenesis → <b>Fructose 1,6-bisphosphatase</b>", "ช้อยส์ A (PEPCK, PK) และ E (FBPase-2, PFK-2) สลับข้างกัน · Hexokinase คุมด้วย G6P ไม่ใช่ insulin โดยตรง · Pyruvate carboxylase คุมหลักด้วย acetyl-CoA"],
  "C6": ["<b>True</b>: Glucokinase ที่ตับ/β-cell มี Km สูง (~15 mM), ไม่ถูกยับยั้งด้วย G6P และถูกเหนี่ยวนำด้วย insulin"],
  "C7": ["PDHc, α-KGDH และ BCKDH ต่างใช้ coenzyme 5 ตัวเหมือนกันคือ TPP (B1), FAD (B2), NAD⁺ (B3), lipoic acid และ CoA (B5)"],
  "C8": ["<b>ตอบ D</b>: Biotin (B7) เป็น coenzyme ของ <b>Pyruvate carboxylase</b> ซึ่งเปลี่ยน Pyruvate → <b>Oxaloacetate</b> ในขั้นแรกของ gluconeogenesis", "เมื่อเอา biotin ออก การสร้าง oxaloacetate จึงลดลงโดยตรง"],
  "C9": ["<b>True</b>: กล้ามเนื้อไม่มี glucose-6-phosphatase จึงปล่อยกลูโคสออกเลือดไม่ได้ และ acetyl-CoA เสีย 2C เป็น CO₂ ใน TCA จึงสร้างกลูโคสสุทธิไม่ได้"],
  "C10": ["<b>ตอบ B (110)</b>: G1P 30 ตัวเปลี่ยนเป็น G6P โดยข้ามด่าน hexokinase → ได้ anaerobic <b>3 ATP/ตัว</b> (30 × 3 = 90 ATP)", "Free glucose 10 ตัวต้องจ่าย 1 ATP ที่ hexokinase → ได้ <b>2 ATP/ตัว</b> (10 × 2 = 20 ATP) · รวม 90 + 20 = 110 ATP"],
  "C11": ["<b>ตอบ B</b>: Phagocytic respiratory burst เริ่มจากการที่ <b>NADPH oxidase</b> เปลี่ยน O₂ เป็น superoxide (O₂•⁻) เพื่อฆ่าเชื้อโรค", "เมื่อขาด NADPH oxidase จึงติดเชื้อทางเดินหายใจซ้ำตั้งแต่ทารก"],
  "C12": ["RBC ไม่มีไมโทคอนเดรีย ต้องพึ่ง G6PD (PPP) เพียงทางเดียวในการสร้าง NADPH เพื่อคืนรูป reduced GSH มาสลาย H₂O₂"],
  "C13": ["<b>ตอบ A</b>: ทารกท้องเสียหลังกินนมแม่ + hypergalactosemia + galacturia + ตับโต = Classical galactosemia จากการขาด <b>GALT</b>", "ถ้าขาด galactokinase (non-classical) อาการตับโตจะไม่เด่นเท่า classical"],
  "C14": ["<b>ตอบ A</b>: นมแม่มีแลกโตส (กลูโคส + กาแลกโตส) ทารกที่ขาด GALT จึงมีอาการท้องเสียและพิษจาก galactose-1-P และ galactitol"],
  "C15": ["<b>ตอบ A</b>: Fructose ถูกเปลี่ยนเป็น F1P แล้วแตกเป็น DHAP + glyceraldehyde เข้า glycolysis <b>โดยข้าม PFK-1</b> (ด่านควบคุมหลัก)", "เมื่อกินฟรักโทสมากเกิน สารตัวกลางจึงท่วมเกิน aerobic respiration → เปลี่ยนเป็น lactate เกิด lactic acidosis"],
  "C16": ["GLUT2 (Km ~15 mM) อยู่ที่ตับ/β-cell ทำงานเด่นหลังมื้ออาหาร · GLUT4 (Km ~5 mM) อยู่ที่กล้ามเนื้อและไขมัน ตอบสนองต่อ insulin"],
  "C17": ["<b>ตอบ A (Hyaluronic acid)</b>: Hyaluronic acid เป็นคาร์โบไฮเดรตพอลิเมอร์ (GAG) ที่เชื่อมหน่วยน้ำตาลด้วย <b>glycosidic bond</b>", "Phosphatidylserine = ester bond · Insulin = peptide bond · tRNA = phosphodiester backbone"],
  "C18": ["<b>ตอบ A (α-1,6)</b>: Glycogen phosphorylase ตัดสายตรง α-1,4 ส่วน <b>glycogen debranching enzyme</b> ตัดพันธะตรงกิ่ง <b>α-1,6</b> เพื่อปล่อย free glucose"],
  "C19": ["<b>ตอบ C (Facilitated diffusion via GLUT-2)</b>: กลูโคสเข้าฝั่ง apical ผ่าน SGLT1 ร่วมกับ Na⁺ จนในเซลล์สูง แล้วไหลออกฝั่ง basolateral ตามความเข้มข้นแบบ <b>facilitated diffusion (uniport) ผ่าน GLUT2</b>"],

  /* ---------- A ---------- */
  "A1": ["<b>ตอบ B</b>: Histidine สร้างไม่พอในเด็กเพราะ gut microbiota ยังไม่พัฒนาเต็มที่ (ผู้ใหญ่ได้จากจุลินทรีย์ลำไส้)", "Arginine ในผู้ใหญ่สร้างจาก urea cycle (ไม่ใช่ gut microbiota)"],
  "A2": ["<b>ตอบ C</b>: <b>E3 (ubiquitin–protein ligase)</b> เป็นเอนไซม์ที่เลือกจับและแปะ ubiquitin ลงบนโปรตีนเป้าหมายอย่างจำเพาะเพื่อส่งเข้า proteasome"],
  "A3": ["<b>ตอบ D</b>: Methionine เป็น essential AA เพียงตัวเดียวในช้อยส์ ถ้าอาหารขาดจะเกิด negative N-balance และสลายกล้ามเนื้อ"],
  "A4": ["<b>ตอบ A</b>: ลำดับกรดอะมิโน <b>PEST</b> (Pro-Glu-Ser-Thr) ทำให้โปรตีนถูกจับสลายด้วย ubiquitin-proteasome เร็วมาก", "Lys48 อยู่บนตัว ubiquitin เองไม่ใช่โปรตีนเป้า · Met ที่ปลาย N ทำให้สลายช้า"],
  "A5": ["<b>ตอบ D</b>: Transaminase รวมหมู่ NH₂ มาไว้ที่ glutamate ก่อน แล้ว <b>glutamate dehydrogenase (GDH)</b> ถอดเป็น NH₄⁺ อิสระ"],
  "A6": ["<b>ตอบ A</b>: ช่วงขาดพลังงาน กล้ามเนื้อสลาย BCAA แล้วย้ายหมู่ NH₂ ใส่ pyruvate ปล่อย <b>alanine</b> (และ glutamine) ออกมาสูงสุด"],
  "A7": ["<b>True</b>: NH₃ ดึง α-KG กลายเป็น glutamine ทำให้ TCA/ATP ตก และ glutamine ดึงน้ำเข้า astrocyte จนสมองบวม"],
  "A8": ["<b>ตอบ A</b>: <b>Arginase</b> เปลี่ยน Arginine → Urea + Ornithine · ขาดตัวนี้จึงทำให้ plasma arginine คั่งและ hyperammonemia ไม่รุนแรงมาก", "ขาด NAGS, OTC, ASL ทำให้ arginine ลดลง · CPS-II อยู่ใน pyrimidine synthesis"],
  "A9": ["<b>ตอบ B</b>: <b>OTC</b> เป็นเอนไซม์ต้นน้ำของ urea cycle ที่ก่อ hyperammonemia รุนแรงสุดในช้อยส์ (CPS-II ไม่เกี่ยวกับ urea cycle)"],
  "A10": ["<b>ตอบ C</b>: <b>Fumarate</b> ที่ปล่อยจากขั้น ASL เข้าสู่ TCA cycle เปลี่ยนเป็น malate → OAA → aspartate วนกลับ urea cycle"],
  "A11": ["<b>ตอบ D</b>: <b>Leucine</b> เป็น ketogenic AA ล้วน (ได้ acetyl-CoA + acetoacetate) จึงเปลี่ยนเป็น succinyl-CoA ไม่ได้", "Val, Met, Ile, Thr (major) ล้วนสลายเข้า succinyl-CoA ได้ (จำ VOMIT)"],
  "A12": ["<b>ตอบ C</b>: อาการคล้าย pellagra (ขาด B3/niacin) จากการดูดซึมกรดอะมิโนไม่ได้ (Hartnup disease) คือขาด <b>Tryptophan</b> ซึ่งเป็นสารตั้งต้นของ niacin"],
  "A13": ["<b>ตอบ C</b>: เมื่อขาด B6 การสลาย tryptophan จะค้างและเบี่ยงไปสร้าง <b>xanthurenate</b> ขับออกในปัสสาวะ"],
  "A14": ["<b>ตอบ A</b>: <b>Lysine</b> ไม่มี transaminase (รับ NH₃ ไม่ได้) และเป็น ketogenic ล้วน (สร้างกลูโคสไม่ได้) · Leucine ยัง transaminate ได้"],
  "A15": ["<b>ตอบ D</b>: คู่ keto acid ของ Aspartate คือ OAA ซึ่งต้องถูก <b>malate dehydrogenase</b> เปลี่ยนเป็น malate เพื่อส่งออกจากไมโทคอนเดรียไปสร้างกลูโคส", "PK และ PDH ไม่ใช่เอนไซม์ของ gluconeogenesis · PC ใช้เปลี่ยน pyruvate → OAA"],
  "A16": ["<b>ตอบ C</b>: Alkaptonuria ขาด homogentisate oxidase ในทางสลาย <b>Tyrosine</b> → homogentisate ออกซิไดซ์เป็นสีดำเมื่อโดนอากาศและสะสมในข้อ"],
  "A17": ["<b>ตอบ A</b>: ในผู้ป่วย PKU ระดับ phenylalanine ที่สูงมากไปยับยั้งเอนไซม์ <b>tyrosinase</b> แบบแข่งขัน (ร่วมกับขาด tyrosine) → ผิวขาวผมอ่อน", "Biopterin เป็น cofactor ไม่ใช่เอนไซม์"],
  "A18": ["<b>ตอบ B</b>: ผู้ป่วย PKU เปลี่ยน Phe → Tyr ไม่ได้ ดังนั้น <b>Tyrosine</b> จึงกลายเป็นกรดอะมิโนจำเป็นที่ต้องเสริมในอาหาร"],
  "A19": ["<b>ตอบ D</b>: ไม่กินผัก → ขาดโฟเลต (B9) → เปลี่ยน <b>N-formiminoglutamate (FIGLU)</b> จาก histidine เป็น glutamate ไม่ได้ → FIGLU สูง"],
  "A20": ["<b>ตอบ C</b>: Cystathionine β-synthase (homocysteine + serine → cystathionine) ต้องใช้ <b>Vitamin B6 (PLP)</b> เป็น coenzyme", "B9 และ B12 ใช้ในขั้น remethylation (methionine synthase)"],
  "A21": ["<b>ตอบ B</b>: ปัสสาวะกลิ่นหวาน + กรดคั่ง = Maple syrup urine disease (MSUD) จากการขาด <b>Branched-chain α-keto acid dehydrogenase (BCKDH)</b>"],
  "A22": ["<b>ตอบ A</b>: <b>Serine</b> ให้โครงคาร์บอน ส่วน Methionine ให้อะตอมกำมะถันในการสร้าง cysteine"],
  "A23": ["<b>ตอบ B</b>: ตับแทบไม่มี BCAA transaminase → หลังผ่านตับสัดส่วน BCAA (เช่น <b>Isoleucine</b>) จึงพุ่งสูงขึ้น (~20% → 65%)"],
  "A24": ["<b>ตอบ C</b>: ภาวะเลือดเป็นกรดเรื้อรัง ตับลดการสร้าง urea แล้วเพิ่ม <b>glutamine synthesis</b> เพื่อส่งไปให้ไตทำ glutaminolysis สร้าง NH₃ จับ H⁺"],
  "A25": ["<b>ตอบ B</b>: ขาดเม็ดสีเมลานินแต่สุขภาพและสมองปกติ ('otherwise healthy') = ผิวเผือก (albinism) จากการขาด <b>Tyrosinase</b>", "ถ้าขาด PAH จะมีอาการทางระบบประสาทของ PKU ร่วมด้วย"],
  "A26": ["<b>ตอบ C</b>: <b>Tyrosine</b> เป็นกรดอะมิโนตั้งต้นของ melanin (ผ่าน tyrosinase → L-DOPA → melanin)"],
  "A27": ["<b>ตอบ A</b>: Creatine สร้างจาก Glycine + Arginine + Methionine · <b>Lysine</b> ไม่เกี่ยว (Lys + Met ใช้สร้าง carnitine)"],
  "A28": ["<b>ตอบ D (Proteasome)</b>: E1, E2 และ E3 ทำหน้าที่ติดป้าย K48-polyubiquitin ส่วนตัวที่<b>ทำลาย</b>โปรตีนที่ติด polyubiquitin แล้วคือ <b>26S proteasome</b>"],

  /* ---------- N ---------- */
  "N1": ["<b>PRPP amidotransferase</b> คือ committed step ของ purine de novo: ถูกกระตุ้นแบบ feed-forward ด้วย PRPP และยับยั้งแบบ feedback ด้วย IMP, AMP, GMP"],
  "N2": ["<b>True</b>: Cross-regulation ทำให้สร้าง AMP ต้องใช้ GTP และสร้าง GMP ต้องใช้ ATP เพื่อรักษาสมดุลของเบสทั้งสอง"],
  "N3": ["<b>ตอบ C</b>: Lesch-Nyhan syndrome ขาด HGPRT สมบูรณ์ ทำให้ <b>salvage pathway ของ purine</b> เสีย → PRPP คั่งเร่ง de novo จนยูริกสูงมากและทำร้ายตัวเอง"],
  "N4": ["Purine nucleotide cycle ในกล้ามเนื้อเปลี่ยน aspartate → <b>fumarate</b> เติมเข้า TCA cycle · ขาด AMP deaminase จึงอ่อนล้าและเป็นตะคริวหลังออกกำลัง"],
  "N5": ["กิน <b>oral uridine</b> เพื่อเปลี่ยนผ่าน uridine kinase เป็น UMP ข้ามด่าน UMP synthase ที่เสีย และได้ UTP กลับไปยับยั้ง CPS-II"],
  "N6": ["<b>ตอบ B</b>: <b>rNDP reductase</b> ใช้ NADPH เปลี่ยน rNDP เป็น dNDP เช่น <b>ADP → dADP</b>", "dUMP→dTMP = TS · GDP→GTP = NDP kinase · AMP→IMP = AMP deaminase"],
  "N7": ["<b>ตอบ C</b>: <b>Methotrexate</b> เป็น folate analog ที่ยับยั้ง <b>dihydrofolate reductase (DHFR)</b> โดยตรง ทำให้สร้าง THF ไม่ได้"],
  "N8": ["<b>ตอบ B (NOT true)</b>: Allopurinol ยับยั้ง xanthine oxidase → hypoxanthine ↑ → กู้คืนทาง salvage มากขึ้นซึ่ง<b>กิน PRPP ไปใช้</b> ทำให้ <b>PRPP ลดลง</b> ไม่ใช่เพิ่มขึ้น", "A, C, D, E ล้วนเป็นผลจริงของ allopurinol"],
  "N9": ["<b>ตอบ C</b>: <b>β-Aminoisobutyrate</b> เป็นผลผลิตจากการสลาย Thymine (ซึ่งพบเฉพาะใน DNA) จึงใช้วัดอัตรา DNA turnover ได้", "β-Alanine มาจาก Uracil/Cytosine (พบใน RNA ด้วย)"],
  "N10": ["<b>ตอบ B</b>: ขาด <b>Adenosine deaminase (ADA)</b> → สะสม dATP สูงมาก → ปิดสวิตช์ rNDP reductase → lymphocyte แบ่งตัวไม่ได้ → SCID (ไร้ T &amp; B cells)"],
  "N11": ["Acyclovir ต้องอาศัย thymidine kinase ของไวรัส HSV ในการเติมฟอสเฟตตัวแรกก่อน จึงออกฤทธิ์เฉพาะในเซลล์ที่ติดเชื้อ (AZT คือยาต้าน HIV)"],

  /* ---------- L ---------- */
  "L1": ["Amniotic fluid L/S (lecithin/sphingomyelin) ratio &gt; 2 บ่งชี้ว่าปอดทารกสร้าง DPPC surfactant เพียงพอ ลดเสี่ยง NRDS"],
  "L2": ["<b>ตอบ B</b>: Statin (ลดการสร้าง CHO) + Bile acid sequestrant (ลดการดูดกลับน้ำดี ทำให้ตับใช้ CHO สร้างน้ำดีเพิ่ม) → CHO ในตับลด → ตับเพิ่ม <b>LDL receptor</b> ดึง LDL ออกจากเลือด", "Sequestrant กระตุ้น (ไม่ได้ยับยั้ง) CYP7A1 และเมื่อ CHO ในตับลด ACAT จะทำงานลดลง"],
  "L3": ["<b>ตอบ A (incorrect)</b>: มีเพียง Statin เท่านั้นที่ยับยั้ง HMG-CoA reductase · Bile acid sequestrant ออกฤทธิ์ในลำไส้ด้วยการจับน้ำดีไม่ให้ดูดกลับ"],
  "L4": ["Steatorrhea + VLDL/CHO ต่ำ ชี้ภาวะดูดซึมไขมันไม่ได้ (ขาด bile salt หรือ MTP) → ควรลดไขมันสายยาว (LCFA), เสริม MCFA และวิตามิน A/D/E/K · คำแนะนำที่ไม่เหมาะสมคือกินอาหารไขมันสูง"],
  "L5": ["<b>ตอบ A</b>: Familial hypercholesterolemia (LDL receptor บกพร่อง) ทำให้ LDL พุ่งสูงมาก → macrophage กิน ox-LDL กลายเป็น foam cell สะสมเป็น xanthoma ที่เอ็นร้อยหวาย"],
  "L6": ["<b>ตอบ A (ตามสไลด์ &amp; PS82)</b>: Friedewald LDL = 300 − 40 − (250/5) = <b>210 mg/dL</b> + TG 250 + พลาสมาขุ่น = WHO Type IIb (สไลด์หน้า 29 ระบุ Apo B defect)", "ดู Recall note: ทางคลินิกจริง Apo B deficiency ทำให้ LDL ต่ำ ส่วน Type IIb เกิดจาก Apo B overproduction"],
  "L7": ["<b>ตอบ B</b>: โจทย์ถาม <b>enzyme</b> ที่ขาด + พลาสมาขุ่นและมีชั้นครีม (chylomicron คั่ง) = <b>Lipoprotein lipase (LPL)</b> (WHO Type I)", "Apo E เป็น apolipoprotein ไม่ใช่ enzyme · LDL receptor def. พลาสมาจะเหลืองใส"],
  "L8": ["<b>ตอบ D</b>: ตับมี <b>Glycerol kinase</b> เปลี่ยน glycerol → glycerol-3-P ได้โดยตรง (เซลล์ไขมันไม่มี จึงต้องใช้ DHAP ผ่าน glycerol-3-P dehydrogenase)"],
  "L9": ["<b>ตอบ B</b>: ขาด <b>glycerol kinase</b> ที่ตับ → เปลี่ยน glycerol เป็น G3P ไม่ได้ → glycerol คั่งในเลือด (hyperglycerolemia) และรั่วออกปัสสาวะ (glyceroluria)"],
  "L10": ["ACC (biotin) สร้าง malonyl-CoA ในไซโทซอลและสัตว์เลี้ยงลูกด้วยนมเติมพันธะคู่เกิน Δ9 ไม่ได้ ทำให้ linoleic (ω-6) และ α-linolenic (ω-3) เป็นกรดไขมันจำเป็น"],
  "L11": ["<b>ตอบ A</b>: Plasma carnitine ต่ำ + serum FFA สูง = <b>Primary carnitine deficiency</b> (LCFA เข้าไมโทคอนเดรียไม่ได้ → เบตาออกซิเดชันตก)"],
  "L12": ["CPT-II (เยื่อชั้นในไมโทคอนเดรีย) บกพร่อง → สะสม <b>long-chain acylcarnitines</b> ที่เป็นพิษ → ก่อ cardiomyopathy และ <b>sudden cardiac arrest</b> (รักษาด้วยคาร์บฯ สูง + MCFA + ห้ามอดอาหาร)"],
  "L13": ["<b>ตอบ C</b>: อดอาหาร 4 วัน (&gt;2–3 วัน) สมองเปลี่ยนมาใช้ <b>ketone bodies</b> เป็นเชื้อเพลิงหลัก (FFA ผ่าน BBB ไม่ได้)"],
  "L14": ["<b>ตอบ A (NOT a symptom)</b>: ขาด SCOT ทำให้เกิด ketoacidosis แบบ <b>เป็นพัก ๆ (episodic)</b> ตอนอดอาหารหรือติดเชื้อ ไม่ใช่เป็นกรดรุนแรงตลอดเวลา (persistent ketoacidosis)", "ระหว่างช่วงปกติระดับน้ำตาลจะปกติ และมีอาการซึม (lethargy) ตอนกำเริบ"],
  "L15": ["DM Type 1 ขาดอินซูลิน → HSL สลายไขมัน → ตับสร้าง ketone bodies พุ่ง → <b>DKA</b> (เลือดเป็นกรด, ketonuria, ลมหายใจกลิ่นผลไม้จาก acetone, หายใจ Kussmaul)"],
  "L16": ["<b>ตอบ A</b>: Aspirin ยับยั้ง COX (เพื่อลด TXA₂ กัน MI) ทำให้ arachidonic acid ถูกเบี่ยงไปเข้าทาง <b>leukotriene (5-LOX)</b> แทน → หลอดลมหดเกร็งคล้ายหอบหืด"],
  "L17": ["<b>ตอบ A</b>: เอนไซม์ที่เปลี่ยน arachidonic acid ไปสร้าง cysteinyl leukotrienes (LTC₄/D₄/E₄) จนหลอดลมหดตัวโดยตรงคือ <b>5-Lipoxygenase</b>"],
  "L18": ["<b>ตอบ A (Signal induction)</b>: Phosphatidylinositol (PI) ถูกเติมฟอสเฟตเป็น PIP₂ แล้วแตกเป็น IP₃ และ DAG เพื่อทำหน้าที่ <b>cell signaling</b>", "DPPC = lung surfactant · TG = energy storage · Cholesterol = steroid precursor / fluidity"],

  /* ---------- E ---------- */
  "E1": ["Units = 12% × 100 mL ÷ 1,000 = 1.2 units · ร่างกายกำจัด BAC เฉลี่ย ~15 mg%/ชม. (~1 standard drink/ชม.)"],
  "E2": ["<b>ตอบ B</b>: ชาวเอเชียตะวันออกมักมี <b>Aldehyde dehydrogenase (ALDH2*2)</b> บกพร่อง → เปลี่ยน acetaldehyde เป็น acetate ไม่ทัน → หน้าแดง"],
  "E3": ["<b>ตอบ A</b>: สารที่คั่งและทำให้หลอดเลือดขยายจนหน้าแดง (facial flushing) คือ <b>Acetaldehyde</b>"],
  "E4": ["<b>ตอบ A</b>: การดื่มเรื้อรังเหนี่ยวนำ <b>CYP2E1 (MEOS)</b> เพิ่มขึ้น 5–10 เท่า กลายเป็นเอนไซม์หลักในการสลายเอทานอลและสร้าง ROS"],
  "E5": ["<b>True</b>: ในสมอง ~60% ของเอทานอลถูกสลายด้วย catalase (และ CYP2E1) เพราะ ALDH ที่ BBB กัน acetaldehyde จากกระแสเลือดไว้"],
  "E6": ["<b>ตอบ B</b>: NADH:NAD⁺ ที่สูงดัน pyruvate → lactate และ OAA → malate ทำให้ขาดสารตั้งต้นของ <b>Gluconeogenesis</b> → น้ำตาลต่ำ"],
  "E7": ["NADH สูงดัน pyruvate → lactate → ระดับ lactate ในเลือดที่สูงไปแย่งขับกับกรดยูริกที่ตัวขนส่ง <b>URAT1</b> ในท่อไต → ยูริกคั่ง"],
  "E8": ["<b>ตอบ A</b>: ADH เปลี่ยน methanol เป็น <b>Formaldehyde</b> (แล้วต่อเป็น formic acid) ทำให้เลือดเป็นกรดและตาบอด"],

  /* ---------- M ---------- */
  "M1": ["กรด HCl ในกระเพาะช่วยละลายแร่ธาตุให้ดูดซึมง่าย (ร่วมกับ Vit C สำหรับเหล็ก / Vit D สำหรับ Ca) · Phytate, oxalate, polyphenols และแร่ 2+ ส่วนเกินขัดขวางการดูดซึม"],
  "M2": ["<b>ตอบ C (ตามเฉลย PS81)</b>: ผู้ป่วย CKD ขับฟอสเฟตออกทางไตได้น้อยลง ดังนั้นการกินอาหารที่มีฟอสเฟตสูงจึงทำให้ฟอสเฟตในเลือดพุ่งสูงขึ้นชัดเจน", "ช้อยส์ A, B, D, E ล้วนทำให้ฟอสเฟตลดลงหรือไม่สอดคล้องกับ CKD"],
  "M3": ["Alkalosis (H⁺ ต่ำ) เปิดที่ว่างบน albumin ให้ Ca²⁺ เข้าไปจับมากขึ้น → ionized Ca²⁺ อิสระตก → เส้นประสาทไวเกินเกิด tetany"],
  "M4": ["<b>ตอบ A</b>: Na⁺ สูงดึงน้ำคั่งใน ECF และพลาสมา → เพิ่ม cardiac output → ความดันโลหิตสูง", "ช้อยส์ B ผิดเพราะ Na⁺ สูงจะ<b>ยับยั้ง</b>การหลั่ง renin"],
  "M5": ["<b>True</b>: Mg²⁺ ต่ำกดการหลั่ง PTH (ลาก Ca²⁺ และ K⁺ ตกด้วย) · Acidosis ดัน K⁺ ออกนอกเซลล์ทำให้เกิด hyperkalemia"],
  "M6": ["<b>ตอบ A</b>: Hereditary hemochromatosis เกิดจาก <b>hepcidin deficiency</b> → ไม่สามารถทำลาย ferroportin ได้ → ดูดซึมและปล่อยเหล็กเข้าพลาสมาเกิน"],
  "M7": ["<b>ตอบ A</b>: การขาด <b>hepcidin</b> ทำให้ ferroportin เปิดค้าง → ดูดซึมเหล็กมากเกิน → ferritin และ transferrin saturation สูง"],
  "M8": ["<b>ตอบ B</b>: ATP7B ใน Wilson disease เสียการขนส่งแบบ <b>anterograde จาก Golgi ไปเยื่อหุ้มเซลล์ด้าน bile canaliculi</b> เพื่อขับ Cu ออกทางน้ำดี"],
  "M9": ["Se = glutathione peroxidase · I = T3/T4 (cretinism/goiter) · Zn = ADH &amp; insulin crystallization · F = hydroxyfluorapatite"],

  /* ---------- W ---------- */
  "W1": ["<b>EGRA</b> (erythrocyte glutathione reductase) ใช้ตรวจ <b>Vitamin B2 (riboflavin)</b> ไม่ใช่ B3 (B3 ตรวจ N-methylnicotinamide ในปัสสาวะ)"],
  "W2": ["<b>ตอบ C</b>: สับสน, ตากระตุก/ตาเหล่, ปลายประสาทเสื่อม และ mammillary body เสียหาย = Wernicke–Korsakoff จากขาด B1 → ตรวจ <b>Erythrocyte transketolase test</b>"],
  "W3": ["<b>True</b>: Wet beriberi เด่นที่หัวใจล้มเหลวแบบ high-output + บวมกดบุ๋ม · Dry beriberi เด่นที่กล้ามเนื้อลีบ + ชา โดยไม่บวม"],
  "W4": ["<b>ตอบ B</b>: ตาแสบ ลิ้นอักเสบ ปากแตก (ปากนกกระจอก) = ขาด Riboflavin (B2) → ตรวจยืนยันด้วย <b>Erythrocyte glutathione reductase test</b>"],
  "W5": ["<b>ตอบ C</b>: ผิวลอก ท้องเสีย สมองเสื่อม (3Ds) = Pellagra (ขาด B3/niacin) → เสริม <b>Tryptophan</b> ซึ่งเป็นกรดอะมิโนตั้งต้นสร้าง B3"],
  "W6": ["<b>ตอบ C</b>: กินยาวัณโรค (INH) แล้วแสบร้อนเท้า (peripheral neuropathy) เกิดจาก INH จับ pyridoxal → ต้องเสริม <b>Pyridoxine (B6)</b>"],
  "W7": ["<b>True</b>: Biotin พา CO₂ ให้ ACC, PC, PCC และถูก avidin ในไข่ขาวดิบจับแน่นจนขาดได้"],
  "W8": ["<b>ตอบ B (LEAST likely)</b>: MCV 115 + hypersegmented PMN + ↑ Hcy + ↑ MMA = ขาด B12 · B12 มีมากในเนื้อสัตว์ ดังนั้น <b>Meat eater</b> เสี่ยงน้อยที่สุด", "D. latum, bacterial overgrowth, gastric bypass และ pancreatitis ล้วนทำให้ดูดซึม B12 ไม่ได้"],
  "W9": ["<b>ตอบ D</b>: MCV 105 + ↑ Hcy + ↑ FIGLU แต่ <b>MMA ปกติและไม่มีอาการประสาท</b> = ขาด Folate (B9) → บกพร่องใน <b>transfer of the methyl / 1-C group</b> (เช่น dUMP → dTMP)", "ช้อยส์ E (methylmalonyl-CoA → succinyl-CoA) เป็นหน้าที่ของ B12"],
  "W10": ["สเมียร์เลือดพบเม็ดเลือดแดงขนาดใหญ่ (macrocytes) และ <b>hypersegmented neutrophil</b> (≥6 lobes) = megaloblastic anemia (ขาด B9 หรือ B12)", "แยกกันด้วย MMA และอาการระบบประสาทซึ่งพบสูง/ผิดปกติเฉพาะใน B12 deficiency"],
  "W11": ["<b>ตอบ A</b>: ฟกช้ำง่าย เหงือกบวม จุดเลือดออกรอบรูขุมขน แผลไม่หาย (กลุ่มเสี่ยง: สูรา/บุหรี่/สูงอายุ) = Scurvy จากขาด <b>Ascorbic acid (Vit C)</b>"],
  "W12": ["<b>ตอบ A</b>: ขนหยิกงอ (coiled/corkscrew hair), ผิวหนา และเหงือกบวม เป็นความผิดปกติของคอลลาเจนจากขาด <b>Ascorbic acid (Vit C)</b>"],
  "W13": ["<b>ตอบ A (Vitamin B5)</b>: Pantothenic acid (B5) เป็นองค์ประกอบโครงสร้างหลักของ <b>Coenzyme A (acyl-CoA / acetyl-CoA)</b> และ ACP"],
  "W14": ["<b>ตอบ A (Pyruvate → Oxaloacetate)</b>: ไข่ขาวดิบมี <b>avidin</b> จับ <b>biotin (B7)</b> ทำให้ขาด B7 → บล็อก <b>pyruvate carboxylase</b> (Pyruvate → OAA)", "PDH ใช้ B1/B2/B3/B5/lipoate · ALT ใช้ B6 · LDH ใช้ NADH"],
  "W15": ["<b>ตอบ A (Folate / B9)</b>: Megaloblastic anemia + homocysteine สูง แต่ <b>methylmalonic acid (MMA) ปกติ</b> = ขาด <b>Folate (B9)</b> ไม่ใช่ B12", "ดู Recall note: ตาราง AC82 draft พิมพ์เฉลยว่า cobalamin ซึ่งขัดกับผล MMA ปกติ (B12 ต้องทำให้ MMA สูงด้วย)"],
  "W16": ["<b>ตอบ B (Dopamine → adrenaline)</b>: นอกจากไฮดรอกซิเลชันของคอลลาเจนแล้ว วิตามินซียังเป็น hydrogen donor ของ <b>dopamine β-monooxygenase</b> (Dopamine → Noradrenaline → Adrenaline, สไลด์หน้า 78)", "Propionyl-CoA ใช้ B7/B12 · Homocysteine → cysteine ใช้ B6 · Pyruvate → OAA ใช้ B7"],

  /* ---------- F ---------- */
  "F1": ["ผักใบเขียวไม่ก่อ steatorrhea · ส่วน Celiac, Cystic fibrosis, Cholestasis, Orlistat และ Mineral oil ล้วนทำให้ดูดซึมไขมันและวิตามิน A, D, E, K ไม่ได้"],
  "F2": ["<b>ตอบ A</b>: RPE65 เปลี่ยน all-trans retinal กลับเป็น <b>11-cis retinal</b> → ถ้าบกพร่อง 11-cis retinal จะต่ำ (all-trans คั่ง)"],
  "F3": ["<b>ตอบ B</b>: ตาบอดกลางคืนเกิดจากการขาด <b>Retinal</b> (11-cis retinal ใน rhodopsin) · Retinoic acid เปลี่ยนย้อนกลับเป็น retinal ไม่ได้"],
  "F4": ["<b>ตอบ C (ตามเฉลย PS81 &amp; สไลด์)</b>: คราบฟองที่ตาขาวคือ Bitot's spot (squamous metaplasia) ซึ่งสไลด์ระบุว่าเกิดจากการขาด <b>Retinoic acid</b> signaling", "หมายเหตุคลินิก (Recall note): การรักษาจริงทางปากมักใช้ retinol / retinyl palmitate เพื่อให้แก้ได้ทั้งตาบอดกลางคืนและเยื่อบุ"],
  "F5": ["<b>True</b>: Isotretinoin (13-cis RA) กระตุ้น p53/caspase apoptosis ในทั้ง sebocyte (ลดสิว) และ neural crest cell (พิการในครรภ์)"],
  "F6": ["<b>ตอบ A</b>: ไตมีเอนไซม์ 1α-hydroxylase เปลี่ยน 25(OH)D → active <b>calcitriol</b> · การตัดไตทั้งหมดทำให้กระตุ้น calcitriol ไม่ได้ → กระดูกอ่อน/ขาโก่ง"],
  "F7": ["<b>ตอบ E (ควรหลีกเลี่ยง)</b>: แสงแดด UVB ช่วยสังเคราะห์วิตามิน D₃ ที่ผิวหนัง การให้อยู่แต่ในร่มจะทำให้ osteomalacia แย่ลง"],
  "F8": ["<b>ตอบ B</b>: Warfarin ยับยั้ง epoxide reductase ทำให้คืนรูป <b>reduced form of vitamin K (KH₂)</b> ไม่ได้ → clotting factors ไม่ทำงาน → ฟกช้ำง่าย"],
  "F9": ["<b>ตอบ B</b>: บทบาทหลักของ Vitamin E ในเยื่อหุ้มเซลล์คือเป็น antioxidant ที่ยับยั้ง <b>lipid peroxidation</b>"],

  /* ---------- O ---------- */
  "O1": ["<b>ตอบ A</b>: Ketogenic diet ลดคาร์บฯ เลียนแบบภาวะอดอาหาร → ตับเร่ง <b>β-oxidation</b> และ ketogenesis", "ตับขาด SCOT จึงทำ ketolysis ไม่ได้ · Glycolysis, glycogenesis และ TCA ในตับลดลง"],
  "O2": ["<b>ตอบ A</b>: อดอาหาร 1 สัปดาห์ (&gt;3 วัน) ตับสร้าง <b>ketone bodies เพิ่มขึ้นในเลือดเพื่อเลี้ยงสมอง</b>", "ช้อยส์ D ผิดเพราะกล้ามเนื้อทำ GNG ไม่ได้ · ช้อยส์ E ผิดเพราะ glucagon สูงขึ้น"],
  "O3": ["<b>ตอบ A</b>: วิ่ง 100 เมตรใน 12 วินาที เป็นงานหนักระยะสั้นมาก → Stored ATP หมดใน ~2 วินาที แหล่งพลังงานหลักช่วง 2–12 วินาทีคือ <b>Phosphocreatine</b>"],
  "O4": ["<b>ตอบทั้ง A และ B</b>: Type 1 = autoimmune ทำลาย β-cell → มักเกิด DKA · Type 2 = acquired insulin resistance (ผู้ใหญ่อ้วน) → มักเกิด HHS"],
  "O5": ["<b>ตอบ D</b>: VLCFA สูงชี้ความผิดปกติของ <b>Peroxisome</b> (Zellweger) ซึ่งนอกจากสลาย VLCFA แล้วยังสังเคราะห์ <b>bile acids</b> จาก cholesterol ด้วย"],
  "O6": ["<b>ตอบ B (ดู Recall note)</b>: AC80 ไม่มีรูปประกอบ แต่สไลด์ Organ metabolism p.52 เน้น propionic acidemia (<b>Propionyl-CoA → methylmalonyl-CoA</b> ใช้ biotin) และ methylmalonic acidemia (B12)"],
  "O7": ["<b>ตอบ A</b>: ใน Von Gierke (ขาด G6Pase) G6P คั่งแล้วล้นเข้า <b>Pentose phosphate pathway</b> → ↑ ribose-5-P → ↑ PRPP → ↑ purine synthesis &amp; turnover → hyperuricemia"],
  "O8": ["ขาด G6Pase ปิดทางออกของทั้ง glycogenolysis และ GNG → น้ำตาลต่ำตอนอด, G6P ล้นเข้า glycolysis (lactic acidosis) และไขมัน (hyperlipidemia)", "งด sucrose/fructose/galactose เพราะเข้าเป็น G6P แต่ปล่อยกลูโคสไม่ได้ · กินบ่อย + แป้งข้าวโพดดิบเพื่อปล่อยกลูโคสเข้าเลือดต่อเนื่อง"],
  "O9": ["บล็อก OTC (ขั้น 2) → Carbamoyl-P คั่งรั่วเป็น <b>orotic acid สูงมาก</b>, NH₃ &amp; glutamine สูง, ส่วน citrulline &amp; BUN ต่ำลง"],
  "O10": ["Urine pH ต่ำจาก chronic acidosis ร่วมกับ hyperammonemia · ป้องกันด้วยการจำกัดโปรตีนแต่ให้พลังงานพอ, เสริม Arg/citrulline และให้ยาจับไนโตรเจน (benzoate/phenylbutyrate)"],
  "O11": ["<b>Methyl-folate trap</b>: MTHFR เปลี่ยน 5,10-CH₂-THF → 5-methyl-THF แบบผันกลับไม่ได้ · เมื่อขาด B12 เอนไซม์ methionine synthase หยุด → โฟเลตที่กินจึงติดค้างเป็น 5-methyl-THF ทำให้ serum THF ยังต่ำ"],
  "O12": ["<b>ตอบ B (Peroxisome)</b>: ทารกกล้ามเนื้ออ่อนแรง ชัก ใบหน้าผิดรูป + <b>VLCFA สูงมาก</b> = Zellweger syndrome จากความบกพร่องของ <b>Peroxisome</b> (ซึ่งทำหน้าที่ β-oxidation ของ VLCFA &gt; C22)"]
};
