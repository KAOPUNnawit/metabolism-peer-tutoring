/* Interactive metabolic flowcharts on concept cards.
   Placed via @flow:lipid (L-C4), @flow:anemia (W-C6), @flow:fuel (O-C1), @flow:urea (A-C4), @flow:etoh (E-C4).
   Click any box to read why that step exists; load a case (or enter your own numbers) and press Next step.
   print.js calls FLOWS.printHtml(name) for a static copy of each chart. */
(function () {
  var F = window.FLOWS = {};
  var ST = {};
  function r1(x) { return Math.round(x * 10) / 10; }
  function ul(a) { return '<ul>' + a.map(function (x) { return CVS.li(x); }).join('') + '</ul>'; }

  /* ---------- SVG drawing ---------- */
  function wrapText(x, y, lines, cls, lh) {
    return lines.map(function (t, i) { return '<text class="' + cls + '" x="' + x + '" y="' + (y + i * lh) + '" text-anchor="middle">' + t + '</text>'; }).join('');
  }
  function drawNode(n, st) {
    var cls = 'fx-node k-' + n.k + (st.on[n.id] ? ' on' : '') + (st.cur === n.id ? ' cur' : '') + (st.sel === n.id ? ' sel' : '') + (st.dim && !st.on[n.id] ? ' dim' : '');
    var cx = n.x + n.w / 2, t = n.t, s = n.s || [];
    var top = n.ty ? n.y + n.ty : n.y + n.h / 2 - ((t.length - 1) * 18 + (s.length ? 6 + s.length * 15 : 0)) / 2 + 6;
    var h = '<g class="' + cls + '" data-n="' + n.id + '" tabindex="0" role="button" aria-label="' + (t.join(' ') + ' ' + s.join(' ')).replace(/<[^>]+>/g, '') + '">';
    h += '<rect x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="' + (n.k === 'q' ? 6 : 12) + '"/>';
    h += wrapText(cx, top, t, 'fx-t', 18) + wrapText(cx, top + (t.length - 1) * 18 + 19, s, 'fx-s', 15);
    var v = st.val[n.id];
    if (v) {
      var w = Math.max(52, v.replace(/&[a-z#0-9]+;/gi, 'x').length * 7.2 + 16), px = n.x + n.w - w - 6, py = n.y - 11;
      h += '<g class="fx-pill"><rect x="' + px + '" y="' + py + '" width="' + w + '" height="20" rx="10"/><text x="' + (px + w / 2) + '" y="' + (py + 14.5) + '" text-anchor="middle">' + v + '</text></g>';
    }
    return h + '</g>';
  }
  function drawEdge(e, st) {
    var key = e.f + '>' + e.to, on = st.onE[key];
    var d = 'M' + e.p.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L');
    var h = '<g class="fx-edge' + (on ? ' on' : '') + (st.dim && !on ? ' dim' : '') + (e.dash ? ' dash' : '') + '"><path d="' + d + '" marker-end="url(#fxa-' + st.name + (on ? '-on' : '') + ')"/>';
    if (e.l) h += '<text x="' + e.l[0] + '" y="' + e.l[1] + '" text-anchor="middle">' + e.l[2] + '</text>';
    return h + '</g>';
  }
  function svg(def, st) {
    var h = '<svg class="fx-svg" viewBox="0 0 ' + def.W + ' ' + def.H + '" role="img" aria-label="' + def.label + '"><defs>' +
      ['', '-on'].map(function (sfx) { return '<marker id="fxa-' + st.name + sfx + '" class="fx-mk' + sfx + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z"/></marker>'; }).join('') + '</defs>';
    def.E.forEach(function (e) { h += drawEdge(e, st); });
    def.N.forEach(function (n) { h += drawNode(n, st); });
    return h + '</svg>';
  }

  /* ================= 1. LIPID: Friedewald & WHO Hyperlipoproteinemia (L-C4) ================= */
  var LIPID = { name: 'lipid', W: 960, H: 470, label: 'WHO hyperlipoproteinemia & Friedewald LDL flowchart (Lipid slides p.28–29)',
    N: [
      { id: 'f1', k: 'q', x: 280, y: 12, w: 400, h: 60, t: ['① Check TG &amp; standing plasma'], s: ['normal TG 45–150, CHO 120–200, LDL 60–130 mg/dL'] },
      { id: 'f2', k: 'q', x: 50, y: 126, w: 320, h: 64, t: ['② Extreme TG (&gt; 500) + creamy layer?'], s: ['chylomicrons float to the top'] },
      { id: 'f3', k: 'q', x: 520, y: 126, w: 380, h: 64, t: ['② Friedewald LDL = TC − HDL − TG/5'], s: ['is calculated LDL &gt; 130 mg/dL?'] },
      { id: 't1', k: 'leaf', x: 14, y: 256, w: 196, h: 80, t: ['WHO Type I'], s: ['↑↑↑ CM (LPL / Apo C-II)', 'Rx: low LCFA + MCFA'] },
      { id: 't5', k: 'leaf', x: 226, y: 256, w: 196, h: 80, t: ['WHO Type V'], s: ['↑ VLDL + CM', 'turbid + creamy top'] },
      { id: 'q2', k: 'q', x: 458, y: 256, w: 230, h: 68, t: ['③ TG also &gt; 150?'], s: ['clear vs turbid plasma'] },
      { id: 'q4', k: 'q', x: 716, y: 256, w: 230, h: 68, t: ['③ TG &gt; 150 (VLDL)?'], s: ['LDL normal (&lt; 130)'] },
      { id: 't2a', k: 'leaf', x: 350, y: 380, w: 190, h: 76, t: ['WHO Type IIa (FH)'], s: ['↑↑ LDL (LDL-R defect)', 'clear yellow, xanthoma'] },
      { id: 't2b', k: 'leaf', x: 556, y: 380, w: 190, h: 76, t: ['WHO Type IIb'], s: ['↑ LDL + VLDL (Apo B)', 'turbid plasma'] },
      { id: 't4', k: 'leaf', x: 762, y: 380, w: 184, h: 76, t: ['WHO Type IV / Norm'], s: ['↑ VLDL (turbid) or normal'] }
    ],
    E: [
      { f: 'f1', to: 'f2', p: [[360, 72], [360, 98], [210, 98], [210, 126]], l: [285, 92, 'TG ≥ 500'] },
      { f: 'f1', to: 'f3', p: [[600, 72], [600, 98], [710, 98], [710, 126]], l: [655, 92, 'TG &lt; 500'] },
      { f: 'f2', to: 't1', p: [[140, 190], [140, 222], [112, 222], [112, 256]], l: [90, 218, 'Clear below'] },
      { f: 'f2', to: 't5', p: [[280, 190], [280, 222], [324, 222], [324, 256]], l: [338, 218, 'Turbid below'] },
      { f: 'f3', to: 'q2', p: [[620, 190], [620, 222], [573, 222], [573, 256]], l: [548, 218, 'LDL &gt; 130'] },
      { f: 'f3', to: 'q4', p: [[790, 190], [790, 222], [831, 222], [831, 256]], l: [850, 218, 'LDL ≤ 130'] },
      { f: 'q2', to: 't2a', p: [[516, 324], [516, 352], [445, 352], [445, 380]], l: [458, 346, 'No (TG ≤ 150)'] },
      { f: 'q2', to: 't2b', p: [[624, 324], [624, 352], [651, 352], [651, 380]], l: [664, 346, 'Yes (TG &gt; 150)'] },
      { f: 'q4', to: 't4', p: [[831, 324], [831, 380]], l: [876, 354, 'Check TG'] }
    ]
  };
  var LIPID_CASES = [
    { k: 'ac81', b: 'AC81 L6 (Type IIb)', src: 'AC81 Ch V Q2 · turbid plasma, father MI at 40', v: { tc: 300, tg: 250, hdl: 40 } },
    { k: 'fh', b: 'Type IIa (FH)', src: 'Lipid slide p.29 & 31 · Achilles xanthoma', v: { tc: 340, tg: 110, hdl: 45 } },
    { k: 'lpl', b: 'AC80 L7 (Type I)', src: 'AC80 Ch V Q8 · creamy layer, LPL deficiency', v: { tc: 210, tg: 1200, hdl: 35 } },
    { k: 't4', b: 'Type IV (VLDL)', src: 'Lipid slide p.29 · hypertriglyceridemia', v: { tc: 205, tg: 350, hdl: 38 } },
    { k: 'norm', b: 'Normal panel', src: 'Lipid slide p.29 reference ranges', v: { tc: 175, tg: 100, hdl: 55 } }
  ];
  var LIPID_FIELDS = [['tc', 'Total CHO (mg/dL)'], ['tg', 'TG (mg/dL)'], ['hdl', 'HDL (mg/dL)']];
  function lipidPath(v) {
    var has = function (k) { return typeof v[k] === 'number' && !isNaN(v[k]); };
    if (!has('tc') || !has('tg') || !has('hdl')) return { steps: [], err: 'Enter Total CHO, TG, and HDL (mg/dL).' };
    var P = [], dx = [];
    if (v.tg >= 500) {
      P.push({ n: 'f1', e: 'f2', val: 'TG ' + v.tg, why: 'TG = <b>' + v.tg + ' mg/dL</b> (≥ 500; Friedewald invalid above 400) → massive chylomicronemia check.' });
      var isT5 = v.tc >= 280;
      P.push({ n: 'f2', e: isT5 ? 't5' : 't1', val: isT5 ? 'CM + VLDL' : 'CM only', why: isT5 ? 'Both TG and CHO markedly elevated → turbid infranatant + creamy top → <b>WHO Type V</b> (↑ VLDL + CM).' : 'Extreme TG with clear plasma under creamy top layer → <b>WHO Type I</b> (↑↑↑ CM).' });
      P.push({ n: isT5 ? 't5' : 't1', why: isT5 ? '<b>WHO Type V</b>: ↑ VLDL + CM; manage with low-fat/low-carb diet and statin/fibrate.' : '<b>WHO Type I</b>: LPL or Apo C-II deficiency → avoid LCFA, supplement <b>MCFA</b>.' });
      dx.push(isT5 ? 'WHO Type V (↑ VLDL + CM)' : 'WHO Type I (LPL / Apo C-II deficiency)');
      return { steps: P, dx: dx };
    }
    var ldl = r1(v.tc - v.hdl - v.tg / 5);
    P.push({ n: 'f1', e: 'f3', val: 'TG ' + v.tg, why: 'TG = <b>' + v.tg + ' mg/dL</b> (&lt; 500) → calculate LDL by Friedewald formula.' });
    var hiLdl = ldl > 130;
    P.push({ n: 'f3', e: hiLdl ? 'q2' : 'q4', val: 'LDL ' + ldl, why: 'LDL = ' + v.tc + ' − ' + v.hdl + ' − (' + v.tg + '/5) = <b>' + ldl + ' mg/dL</b> → ' + (hiLdl ? '&gt; 130 (high LDL).' : '≤ 130 (normal LDL).') });
    if (hiLdl) {
      var hiTg = v.tg > 150;
      P.push({ n: 'q2', e: hiTg ? 't2b' : 't2a', val: hiTg ? 'TG ↑' : 'TG norm', why: 'TG = <b>' + v.tg + ' mg/dL</b> → ' + (hiTg ? '&gt; 150 (high VLDL + LDL, turbid plasma).' : '≤ 150 (isolated high LDL, clear yellow plasma).') });
      P.push({ n: hiTg ? 't2b' : 't2a', why: hiTg ? '<b>WHO Type IIb</b>: ↑ LDL &amp; ↑ VLDL, turbid plasma (Lipid slide p.29: Apo B defect).' : '<b>WHO Type IIa</b>: Familial hypercholesterolemia (LDL receptor defect) → tendon xanthomas; Rx: statins + bile acid sequestrants.' });
      dx.push(hiTg ? 'WHO Type IIb (LDL ' + ldl + ' + TG ' + v.tg + ')' : 'WHO Type IIa / FH (LDL ' + ldl + ')');
    } else {
      var hiTg2 = v.tg > 150;
      P.push({ n: 'q4', e: 't4', val: hiTg2 ? 'TG ↑' : 'Normal', why: hiTg2 ? 'LDL normal (' + ldl + ') but TG &gt; 150 → elevated VLDL.' : 'LDL (' + ldl + ') and TG (' + v.tg + ') are both within reference range.' });
      P.push({ n: 't4', why: hiTg2 ? '<b>WHO Type IV</b>: ↑ VLDL, turbid plasma (familial hypertriglyceridemia).' : '<b>Normal lipid panel</b> (TC 120–200, TG 45–150, LDL 60–130, HDL 35–75).' });
      dx.push(hiTg2 ? 'WHO Type IV (↑ VLDL)' : 'Normal lipid profile');
    }
    return { steps: P, dx: dx };
  }
  var LIPID_TXT = {
    f1: { h: '① Reference ranges &amp; plasma check', b: ['Normal (mg/dL):\n- TC 120–200\n- TG 45–150\n- LDL 60–130\n- HDL 35–75', 'Creamy top layer = chylomicrons (CM)', 'turbid plasma = VLDL/IDL'], th: '\n- ชั้นครีมลอยบน = chylomicron\n- พลาสมาขุ่น = VLDL/IDL' },
    f2: { h: '② Extreme hypertriglyceridemia (CM)', b: ['Chylomicrons carry dietary TG and float as a creamy top layer on standing plasma', 'Clear underneath = Type I (CM only)', 'turbid underneath = Type V (CM + VLDL)'], th: 'TG สูงมาก + ชั้นครีม = CM คั่ง (Type I หรือ V)' },
    f3: { h: '② Friedewald formula', b: ['VLDL has CHO:TG = 1:5 → VLDL-CHO = TG ÷ 5', '<b>LDL = Total CHO − HDL − TG/5</b> (valid when TG &lt; 400 mg/dL)'], th: 'สูตร Friedewald: LDL = TC − HDL − TG/5' },
    q2: { h: '③ High LDL: check TG', b: ['Isolated ↑ LDL + clear yellow plasma → Type IIa (FH)', '↑ LDL + ↑ TG + turbid plasma → Type IIb (familial combined)'], th: '\n- LDL สูงอย่างเดียว = IIa\n- สูงทั้ง LDL และ TG (ขุ่น) = IIb' },
    q4: { h: '③ Normal LDL: check TG', b: ['Normal LDL + high TG + turbid plasma → Type IV (↑ VLDL)', 'Both normal → normal panel'], th: 'LDL ปกติแต่ TG สูง = Type IV (VLDL สูง)' },
    t1: { h: 'WHO Type I', b: ['LPL or Apo C-II deficiency → ↑↑↑ chylomicrons', 'Avoid dietary LCFA; supplement <b>MCFA</b> (bound to albumin, bypasses CM)'], th: 'ขาด LPL หรือ Apo C-II → กิน MCFA แทน LCFA' },
    t5: { h: 'WHO Type V', b: ['↑ VLDL + ↑ CM → turbid plasma with creamy layer', 'Low-fat/low-carb diet + lifestyle + statins'], th: 'สูงทั้ง VLDL และ CM → ขุ่น + มีชั้นครีม' },
    t2a: { h: 'WHO Type IIa (Familial Hypercholesterolemia)', b: ['LDL receptor defect → ↑↑ LDL → foam cells → Achilles tendon xanthomas', 'Rx: low-CHO diet, <b>statins</b> + <b>bile acid sequestrants</b>'], th: 'LDL receptor เสีย → LDL สูงมาก เกิด xanthoma ที่เอ็นร้อยหวาย' },
    t2b: { h: 'WHO Type IIb', b: ['↑↑ LDL + ↑↑ TG (↑ VLDL), turbid plasma', 'Lipid slide p.29 lists Apo B defect (AC81 L6)'], th: 'สูงทั้ง LDL และ VLDL พลาสมาขุ่น (สไลด์ระบุ Apo B defect)' },
    t4: { h: 'WHO Type IV / Normal', b: ['Type IV: ↑ VLDL, turbid plasma; Rx: low-fat/low-carb diet', 'Note: Type III (Apo E defect) elevates IDL with turbid + lightly creamy plasma'], th: 'Type IV = VLDL สูง พลาสมาขุ่น' }
  };

  /* ================= 2. ANEMIA: B12 vs B9 vs B6 Workup (W-C6) ================= */
  var ANEMIA = { name: 'anemia', W: 960, H: 440, label: 'B-vitamin anemia workup flowchart (Water-soluble vit slides p.62–73 & Case 4)',
    N: [
      { id: 'mcv', k: 'q', x: 310, y: 10, w: 340, h: 60, t: ['① Check MCV (normal 80–100 fL)'], s: ['microcytic (&lt; 80) vs macrocytic (&gt; 100)'] },
      { id: 'b6', k: 'leaf', x: 24, y: 130, w: 260, h: 86, t: ['Microcytic Anemia (B6 / Fe)'], s: ['B6 (PLP) → ALA synthase (heme)', 'sideroblastic (normal/high Fe)', 'TB/INH → neuropathy + anemia'] },
      { id: 'hcy', k: 'q', x: 420, y: 130, w: 380, h: 66, t: ['② Macrocytic + hypersegmented PMNs'], s: ['Check plasma Homocysteine (&gt; 15 μmol/L) &amp; FIGLU'] },
      { id: 'mma', k: 'q', x: 420, y: 248, w: 380, h: 66, t: ['③ Check Methylmalonic Acid (MMA)'], s: ['&gt; 400 nmol/L? (requires adenosyl-B12 only)'] },
      { id: 'b12', k: 'leaf', x: 250, y: 356, w: 310, h: 76, t: ['Vitamin B12 Deficiency'], s: ['↑ MMA + ↑ Hcy + neurologic symptoms', 'folate trap if given B9 alone'] },
      { id: 'b9', k: 'leaf', x: 610, y: 356, w: 310, h: 76, t: ['Folate (B9) Deficiency'], s: ['normal MMA + ↑ Hcy + ↑ FIGLU', 'NO neurologic symptoms'] }
    ],
    E: [
      { f: 'mcv', to: 'b6', p: [[380, 70], [380, 100], [154, 100], [154, 130]], l: [255, 94, 'MCV &lt; 80 fL'] },
      { f: 'mcv', to: 'hcy', p: [[580, 70], [580, 100], [610, 100], [610, 130]], l: [648, 94, 'MCV &gt; 100 fL'] },
      { f: 'hcy', to: 'mma', p: [[610, 196], [610, 248]], l: [662, 224, '↑ Hcy (B9 or B12)'] },
      { f: 'mma', to: 'b12', p: [[510, 314], [510, 336], [405, 336], [405, 356]], l: [448, 330, '↑ MMA (Yes)'] },
      { f: 'mma', to: 'b9', p: [[700, 314], [700, 336], [765, 336], [765, 356]], l: [754, 330, 'Normal MMA (No)'] }
    ]
  };
  var ANEMIA_CASES = [
    { k: 'ac81', b: 'AC81 W8 (B12)', src: 'AC81 Ch VIII Q1 · MCV 115, ↑ Hcy, ↑ MMA', v: { mcv: 115, hcy: 32, mma: 950 } },
    { k: 'ac80', b: 'AC80 W9 (B9)', src: 'AC80 Ch VIII Q2 · MCV 105, ↑ Hcy, normal MMA, no neuro', v: { mcv: 105, hcy: 28, mma: 210 } },
    { k: 'case4', b: 'Case 4 Jacob (Vegan)', src: 'Case 4.2 · 10-yr vegan, pancytopenia, folate trap', v: { mcv: 118, hcy: 40, mma: 1100 } },
    { k: 'inh', b: 'AC81 W6 (B6/INH)', src: 'Water-soluble vit p.46–47 · TB patient on INH', v: { mcv: 72, hcy: 11, mma: 180 } }
  ];
  var ANEMIA_FIELDS = [['mcv', 'MCV (fL)'], ['hcy', 'Homocysteine (μmol/L)'], ['mma', 'MMA (nmol/L)']];
  function anemiaPath(v) {
    var has = function (k) { return typeof v[k] === 'number' && !isNaN(v[k]); };
    if (!has('mcv')) return { steps: [], err: 'Enter at least MCV (fL).' };
    var P = [], dx = [];
    if (v.mcv < 80) {
      P.push({ n: 'mcv', e: 'b6', val: v.mcv + ' fL', why: 'MCV <b>' + v.mcv + ' fL</b> &lt; 80 → <b>microcytic hypochromic</b> anemia (heme defect, not DNA).' });
      P.push({ n: 'b6', why: 'Check <b>Vitamin B6 (PLP)</b> (sideroblastic, normal/high Fe; think INH/TB) vs Iron deficiency (low ferritin).' });
      dx.push('Microcytic anemia (B6 sideroblastic vs Iron deficiency)');
      return { steps: P, dx: dx };
    }
    P.push({ n: 'mcv', e: 'hcy', val: v.mcv + ' fL', why: 'MCV <b>' + v.mcv + ' fL</b> &gt; 100 → <b>macrocytic megaloblastic</b> anemia (impaired DNA synthesis).' });
    P.push({ n: 'hcy', e: 'mma', val: has('hcy') ? 'Hcy ' + v.hcy : 'Check Hcy', why: 'Both B9 and B12 are needed by methionine synthase → homocysteine ' + (has('hcy') ? '<b>' + v.hcy + ' μmol/L</b> (&gt;15 elevated)' : 'rises') + ' (and FIGLU rises in both!). Separate them with MMA.' });
    if (!has('mma')) { P.push({ n: 'mma', why: 'Enter MMA (nmol/L) to separate B12 (&gt; 400) from B9 (normal).' }); return { steps: P, dx: ['Megaloblastic anemia (check MMA)'] }; }
    var hiMma = v.mma > 400;
    P.push({ n: 'mma', e: hiMma ? 'b12' : 'b9', val: 'MMA ' + v.mma, why: 'MMA = <b>' + v.mma + ' nmol/L</b> → ' + (hiMma ? '&gt; 400 → methylmalonyl-CoA mutase blocked → <b>Vitamin B12 deficiency</b>.' : 'normal (≤ 400) → B12 intact → <b>Folate (B9) deficiency</b>.') });
    P.push({ n: hiMma ? 'b12' : 'b9', why: hiMma ? '<b>Vitamin B12 deficiency</b>: causes subacute combined degeneration / neuropathy; giving folate alone traps THF (methyl-folate trap) without fixing nerves.' : '<b>Folate (B9) deficiency</b>: no neurologic sequelae; defective methyl/1-C group transfer for dUMP → dTMP.' });
    dx.push(hiMma ? 'Vitamin B12 deficiency' : 'Folate (B9) deficiency');
    return { steps: P, dx: dx };
  }
  var ANEMIA_TXT = {
    mcv: { h: '① MCV splits heme vs DNA defects', b: ['MCV &lt; 80 fL = microcytic (heme synthesis: Fe or B6)', 'MCV &gt; 100 fL = macrocytic megaloblastic (DNA synthesis: B9 or B12)'], th: '\n- MCV &lt; 80 = ขาด heme (Fe/B6)\n- MCV &gt; 100 = ขาด DNA (B9/B12)' },
    b6: { h: 'Vitamin B6 (Pyridoxine)', b: ['PLP is cofactor for ALA synthase (first step of heme synthesis)', 'Sideroblastic microcytic anemia with normal/high serum Fe; triggered by INH (TB drug)'], th: 'B6 เป็น cofactor ของ ALA synthase → ขาดแล้วซีดเม็ดเล็กแต่เหล็กปกติ/สูง' },
    hcy: { h: '② Homocysteine &amp; FIGLU', b: ['Methionine synthase needs BOTH 5-methyl-THF (B9) and methyl-B12 → Hcy ↑ in BOTH', 'Histidine loading (FIGLU) also rises in BOTH (due to methyl-folate trap in B12 def.)'], th: 'Homocysteine และ FIGLU สูงได้ทั้ง B9 และ B12 จึงแยกกันไม่ได้' },
    mma: { h: '③ Methylmalonic acid (MMA)', b: ['Methylmalonyl-CoA → succinyl-CoA requires adenosyl-B12 ONLY (no folate)', 'Elevated MMA + neurologic symptoms = B12 deficiency'], th: 'MMA สูงเฉพาะขาด B12 เพราะต้องใช้ adenosyl-B12 เปลี่ยนเป็น succinyl-CoA' },
    b12: { h: 'Vitamin B12 Deficiency', b: ['Sources: animal foods only', 'Causes: vegan, pernicious anemia, gastrectomy, pancreatitis, D. latum, Crohn ileum', 'High MMA + neuropathies + methyl-folate trap'], th: 'ขาด B12: MMA สูง + มีอาการระบบประสาท + เกิด methyl-folate trap' },
    b9: { h: 'Folate (B9) Deficiency', b: ['Normal MMA, NO neurologic symptoms, ↑ Hcy, ↑ FIGLU', 'Defective 1-carbon / methyl transfer → impaired dUMP → dTMP'], th: 'ขาด B9: MMA ปกติ ไม่มีอาการประสาท เสียการส่งหมู่เมทิล/1-C' }
  };

  /* ================= 3. FUEL: Fed → Fasting → Starvation Switch (O-C1) ================= */
  var FUEL = { name: 'fuel', W: 960, H: 400, label: 'Fed to prolonged starvation metabolic fuel switch (Organ metabolism slides p.39–48)',
    N: [
      { id: 'ins', k: 'q', x: 310, y: 10, w: 340, h: 58, t: ['① Insulin / Glucagon ratio'], s: ['hours since last meal (or T1DM insulin loss)'] },
      { id: 'fed', k: 'leaf', x: 14, y: 120, w: 206, h: 124, t: ['Fed State (0–3 h)'], s: ['↑ Insulin, ↓ Glucagon', 'Liver: glycogenesis, FA/TG', 'Adipose: LPL ↑, GLUT4 ↑', 'Brain: glucose'] },
      { id: 'fast', k: 'leaf', x: 244, y: 120, w: 214, h: 124, t: ['Fasting (4–24 h)'], s: ['↓ Insulin, ↑ Glucagon', 'Liver: glycogenolysis + GNG', 'Adipose: HSL ↑ → FFA', 'Brain: glucose'] },
      { id: 's13', k: 'leaf', x: 482, y: 120, w: 214, h: 124, t: ['Starvation (1–3 d)'], s: ['Glycogen depleted (~24 h)', 'Liver + Kidney GNG ↑↑', 'Muscle shifts to FFA', 'Ketogenesis ramping up'] },
      { id: 's3p', k: 'leaf', x: 720, y: 120, w: 226, h: 124, t: ['Starvation (&gt; 3 d) / Keto'], s: ['↑↑ β-ox &amp; Ketogenesis', 'Brain switches to KETONES', 'GNG &amp; proteolysis ↓', 'RBCs still need glucose'] },
      { id: 'dka', k: 'cause', x: 260, y: 292, w: 440, h: 92, t: ['T1DM / DKA (uncontrolled fasting mimic)'], s: ['Absent insulin → HSL ↑↑, β-ox ↑↑, ketogenesis ↑↑ despite hyperglycemia', 'Fruity acetone breath, ketonemia, ketonuria, Kussmaul breathing'] }
    ],
    E: [
      { f: 'ins', to: 'fed', p: [[360, 68], [360, 92], [117, 92], [117, 120]], l: [210, 86, '0–3 h (High I/G)'] },
      { f: 'ins', to: 'fast', p: [[430, 68], [430, 92], [351, 92], [351, 120]], l: [386, 86, '4–24 h'] },
      { f: 'ins', to: 's13', p: [[530, 68], [530, 92], [589, 92], [589, 120]], l: [565, 86, '24–72 h'] },
      { f: 'ins', to: 's3p', p: [[600, 68], [600, 92], [833, 92], [833, 120]], l: [745, 86, '&gt; 72 h / Keto'] },
      { f: 's3p', to: 'dka', p: [[833, 244], [833, 338], [700, 338]], dash: true, l: [770, 326, 'No insulin'] }
    ]
  };
  var FUEL_CASES = [
    { k: 'fed', b: 'Post-meal (1 h)', src: 'Organ metab p.42 & 48', v: { hrs: 1 } },
    { k: 'on', b: 'Overnight (12 h)', src: 'Organ metab p.44 & 48', v: { hrs: 12 } },
    { k: 'd2', b: '2-day fast (48 h)', src: 'Organ metab p.48', v: { hrs: 48 } },
    { k: 'd4', b: 'AC80 4-day fast', src: 'AC80 L13 & O2 · 96 h / 1 week', v: { hrs: 96 } },
    { k: 'dka', b: 'AC80 T1DM DKA', src: 'Lipid p.66 & AC80 L15', v: { hrs: 999 } }
  ];
  var FUEL_FIELDS = [['hrs', 'Hours fasted (enter 999 for T1DM/DKA)']];
  function fuelPath(v) {
    if (typeof v.hrs !== 'number' || isNaN(v.hrs)) return { steps: [], err: 'Enter hours fasted (0–200, or 999 for DKA).' };
    var P = [], h = v.hrs;
    if (h >= 999) {
      P.push({ n: 'ins', e: 's3p', val: 'No insulin', why: 'T1DM: absolute <b>insulin deficiency</b> with high glucagon locks tissues in extreme catabolism.' });
      P.push({ n: 's3p', e: 'dka', val: 'Ketones ↑↑↑', why: 'Unchecked adipose HSL floods liver with FFAs → massive β-oxidation and ketogenesis.' });
      P.push({ n: 'dka', why: '<b>Diabetic ketoacidosis (DKA)</b>: hyperglycemia + ketonemia/ketonuria + fruity breath + metabolic acidosis.' });
      return { steps: P, dx: ['Diabetic ketoacidosis (DKA)'] };
    }
    if (h <= 3) {
      P.push({ n: 'ins', e: 'fed', val: h + ' h', why: '<b>' + h + ' h</b> after eating → high insulin/glucagon ratio promotes fuel storage.' });
      P.push({ n: 'fed', why: '<b>Fed state</b>: GLUT4 &amp; LPL ON; glycogenesis, glycolysis, PPP, FA/TG synthesis ON; GNG &amp; HSL OFF.' });
      return { steps: P, dx: ['Fed state (storage)'] };
    }
    if (h <= 24) {
      P.push({ n: 'ins', e: 'fast', val: h + ' h', why: '<b>' + h + ' h</b> fasted → insulin falls, glucagon rises.' });
      P.push({ n: 'fast', why: '<b>Fasting state</b>: hepatic glycogenolysis + early gluconeogenesis keep blood glucose steady for brain/RBCs; adipose HSL releases FFAs.' });
      return { steps: P, dx: ['Fasting (glycogenolysis + early GNG)'] };
    }
    if (h <= 72) {
      P.push({ n: 'ins', e: 's13', val: h + ' h', why: '<b>' + h + ' h</b> fasted (days 1–3) → hepatic glycogen is depleted after ~24 h.' });
      P.push({ n: 's13', why: '<b>Early starvation</b>: hepatic + renal GNG (from lactate, alanine, glycerol) sustains brain; muscle shifts to FFAs.' });
      return { steps: P, dx: ['Starvation days 1–3 (GNG peak)'] };
    }
    P.push({ n: 'ins', e: 's3p', val: h + ' h', why: '<b>' + h + ' h</b> (&gt; 3 days) → prolonged starvation / ketogenic adaptation.' });
    P.push({ n: 's3p', why: '<b>Prolonged starvation</b>: liver β-oxidation &amp; ketogenesis surge → <b>brain switches to ketone bodies</b>, lowering GNG and sparing muscle protein. (RBCs have no mitochondria → still require glucose.)' });
    return { steps: P, dx: ['Prolonged starvation (brain uses ketone bodies)'] };
  }
  var FUEL_TXT = {
    ins: { h: '① Insulin / Glucagon switch', b: ['High I/G → storage (LPL, ACC, glycogen synthase, PFK-1 ON)', 'Low I/G → mobilization (HSL, CPT-I, glycogen phosphorylase, FBPase-1 ON)'], th: '\n- Insulin สูง = เก็บสะสม\n- Glucagon สูง = สลายมาใช้' },
    fed: { h: 'Fed state (0–3 h)', b: ['Exogenous glucose fuels all organs; excess stored as liver/muscle glycogen and adipose TG'], th: 'หลังอาหาร: เก็บไกลโคเจน + สร้างกรดไขมัน/TG' },
    fast: { h: 'Fasting (4–24 h)', b: ['Liver glycogenolysis maintains blood glucose; adipose HSL releases FFA (for muscle/liver) and glycerol (for GNG)'], th: 'อดอาหารระยะสั้น: สลายไกลโคเจนตับ + เริ่ม GNG + HSL ปล่อย FFA' },
    s13: { h: 'Starvation days 1–3', b: ['Liver glycogen exhausted after ~1 day; hepatic + renal GNG peaks using lactate, alanine (Cahill cycle), and glycerol'], th: 'อด 1–3 วัน: ไกลโคเจนหมด ต้องพึ่ง GNG จากตับและไต' },
    s3p: { h: 'Starvation &gt; 3 days / Ketogenic diet', b: ['Liver lacks SCOT (cannot burn ketones); exports ketones so brain cuts glucose demand and spares muscle protein'], th: 'อด &gt; 3 วัน: สมองเปลี่ยนมาใช้ ketone bodies ช่วยประหยัดกล้ามเนื้อ' },
    dka: { h: 'Diabetic ketoacidosis (DKA)', b: ['Insulin absence prevents glucose uptake while triggering maximal lipolysis &amp; ketogenesis'], th: 'DKA: ขาดอินซูลิน → สร้าง ketone มหาศาลแม้เลือดหวานจัด' }
  };

  /* ---------- Route-based interactive maps (urea & etoh) ---------- */
  var ROUTES = {};
  function addRouteMap(name, o) {
    ROUTES[name] = o.R;
    F.add(name, {
      def: o.def,
      cases: Object.keys(o.R).map(function (k) { return { k: k, b: o.R[k].b, src: o.src, v: { r: k } }; }),
      fields: [],
      path: function (v) {
        var r = o.R[v.r];
        if (!r) return { steps: [], err: 'Pick a route.' };
        return { steps: r.s.map(function (x) { return { n: x[0], e: x[1] || undefined, val: x[3] || undefined, why: x[2] }; }), dx: r.dx };
      },
      txt: o.txt, title: o.title, hint: o.hint, idle: o.idle, dxLabel: o.dxLabel || 'Result'
    });
  }

  /* ================= 4. UREA: Urea Cycle Defects & Lab Predictor (A-C4) ================= */
  var DEFS = {
    lipid: { def: LIPID, cases: LIPID_CASES, fields: LIPID_FIELDS, path: lipidPath, txt: LIPID_TXT, title: 'Friedewald LDL &amp; WHO Hyperlipoproteinemia', hint: 'Click any box, load an AC case, or enter your own TC/TG/HDL.', dxLabel: 'Classification', idle: 'Check TG first (≥ 500 = chylomicronemia), otherwise compute LDL = TC − HDL − TG/5 and classify Types IIa, IIb, or IV.' },
    anemia: { def: ANEMIA, cases: ANEMIA_CASES, fields: ANEMIA_FIELDS, path: anemiaPath, txt: ANEMIA_TXT, title: 'B-Vitamin Anemia Workup (B12 vs B9 vs B6)', hint: 'Click any box, load an AC/Case preset, or type MCV/Hcy/MMA.', dxLabel: 'Diagnosis', idle: 'MCV separates microcytic (B6/Fe) from macrocytic (B9/B12). Homocysteine &amp; FIGLU rise in both B9 and B12; elevated MMA pins down B12.' },
    fuel: { def: FUEL, cases: FUEL_CASES, fields: FUEL_FIELDS, path: fuelPath, txt: FUEL_TXT, title: 'Fed → Fasting → Starvation Fuel Switch', hint: 'Click a state, load a preset, or type hours fasted.', dxLabel: 'State', idle: 'Follow insulin/glucagon across hours of fasting: storage → glycogenolysis → GNG → ketone bodies for the brain.' }
  };
  F.add = function (name, d) { DEFS[name] = d; };

  addRouteMap('urea', {
    title: 'Urea Cycle Defects &amp; Lab Predictor', src: 'Amino p.42–44 · Case 4.1 · AC81 A8',
    hint: 'Click a box, or pick an enzyme deficiency to trace its lab signature.',
    idle: 'Mitochondrial steps (CPS-I, OTC) sit at top; cytosolic steps (ASS, ASL, Arginase) at bottom. Only OTC deficiency diverts excess carbamoyl-P into orotic acid!',
    dxLabel: 'Lab signature',
    def: { name: 'urea', W: 960, H: 410, label: 'Urea cycle defect and lab signature map',
      N: [
        { id: 'nh3', k: 'st', x: 16, y: 20, w: 170, h: 58, t: ['NH₄⁺ + HCO₃⁻'], s: ['matrix; +2 ATP'] },
        { id: 'cpsi', k: 'q', x: 224, y: 20, w: 190, h: 58, t: ['① CPS-I'], s: ['needs N-acetylglutamate'] },
        { id: 'cp', k: 'st', x: 452, y: 20, w: 176, h: 58, t: ['Carbamoyl-P'], s: ['mitochondria'] },
        { id: 'otc', k: 'q', x: 666, y: 20, w: 160, h: 58, t: ['② OTC'], s: ['X-linked; + ornithine'] },
        { id: 'oro', k: 'cause', x: 452, y: 136, w: 176, h: 64, t: ['Orotic Acid ↑↑'], s: ['leaks to cytosol', 'pyrimidine pathway'] },
        { id: 'cit', k: 'st', x: 666, y: 136, w: 160, h: 64, t: ['Citrulline'], s: ['exits to cytosol'] },
        { id: 'ass', k: 'q', x: 666, y: 248, w: 160, h: 58, t: ['③ ASS (+ Asp)'], s: ['→ argininosuccinate'] },
        { id: 'asl', k: 'q', x: 452, y: 248, w: 176, h: 58, t: ['④ ASL'], s: ['releases fumarate → TCA'] },
        { id: 'arg', k: 'st', x: 224, y: 248, w: 190, h: 58, t: ['Arginine'], s: ['activates NAGS'] },
        { id: 'argn', k: 'q', x: 16, y: 248, w: 170, h: 58, t: ['⑤ Arginase'], s: ['→ Urea + Ornithine'] },
        { id: 'urea', k: 'leaf', x: 16, y: 344, w: 170, h: 54, t: ['Urea (BUN)'], s: ['excreted in urine'] }
      ],
      E: [
        { f: 'nh3', to: 'cpsi', p: [[186, 49], [224, 49]] },
        { f: 'cpsi', to: 'cp', p: [[414, 49], [452, 49]] },
        { f: 'cp', to: 'otc', p: [[628, 49], [666, 49]] },
        { f: 'cp', to: 'oro', p: [[540, 78], [540, 136]], dash: true, l: [586, 112, 'if OTC cut'] },
        { f: 'otc', to: 'cit', p: [[746, 78], [746, 136]] },
        { f: 'cit', to: 'ass', p: [[746, 200], [746, 248]] },
        { f: 'ass', to: 'asl', p: [[666, 277], [628, 277]] },
        { f: 'asl', to: 'arg', p: [[452, 277], [414, 277]] },
        { f: 'arg', to: 'argn', p: [[224, 277], [186, 277]] },
        { f: 'argn', to: 'urea', p: [[101, 306], [101, 344]] }
      ]
    },
    txt: {
      nh3: { h: 'Free NH₄⁺ + HCO₃⁻', b: ['From hepatic glutamate dehydrogenase (GDH); toxic to brain if urea cycle blocks'], th: 'แอมโมเนียอิสระจาก GDH → เป็นพิษต่อสมองหากเข้า urea cycle ไม่ได้' },
      cpsi: { h: '① CPS-I (mitochondria)', b: ['Rate-limiting step; requires allosteric activator N-acetylglutamate (from NAGS)', 'Deficiency: severe ↑ NH₃, ↓ citrulline, NO orotic acid'], th: 'CPS-I:\n- ต้องใช้ N-acetylglutamate กระตุ้น\n- ขาดแล้วไม่มี orotic acid สูง' },
      cp: { h: 'Carbamoyl phosphate', b: ['Made in mitochondria by CPS-I; backs up only when OTC is blocked'], th: 'คั่งเมื่อขาด OTC เท่านั้น' },
      otc: { h: '② Ornithine transcarbamoylase (OTC)', b: ['Most common urea cycle defect (X-linked); joins carbamoyl-P + ornithine → citrulline'], th: 'ขาด OTC พบบ่อยสุด (X-linked) → carbamoyl-P รั่วไปสร้าง orotic acid' },
      oro: { h: 'Orotic acid ↑↑', b: ['Mitochondrial carbamoyl-P leaks into cytosol and enters pyrimidine synthesis → ↑ orotic acid in blood/urine'], th: 'แยก OTCD จาก CPS-I def. ด้วย orotic acid ที่สูงมาก' },
      cit: { h: 'Citrulline', b: ['Low in CPS-I / NAGS / OTC defects; high in ASS defect (citrullinemia)'], th: 'Citrulline:\n- ต่ำใน CPS-I/OTC\n- สูงใน ASS def.' },
      ass: { h: '③ Argininosuccinate synthetase (ASS)', b: ['Adds 2nd nitrogen from aspartate (costs ATP → AMP + PPi)'], th: 'รับไนโตรเจนตัวที่ 2 จาก aspartate' },
      asl: { h: '④ Argininosuccinate lyase (ASL)', b: ['Cleaves to arginine + fumarate (links urea cycle to TCA cycle)'], th: 'ปล่อย fumarate เชื่อมเข้า TCA cycle' },
      arg: { h: 'Arginine', b: ['Accumulates ONLY in arginase deficiency; normally activates NAGS'], th: 'Arginine สูงเฉพาะขาด arginase' },
      argn: { h: '⑤ Arginase', b: ['Cleaves arginine + H₂O → urea + ornithine; high Km protects basal arginine'], th: 'ขาด arginase → hyperammonemia ไม่รุนแรงมาก + arginine คั่งในพลาสมา' },
      urea: { h: 'Urea (BUN)', b: ['Non-toxic nitrogen waste excreted by kidneys; falls in urea cycle defects'], th: 'BUN ลดต่ำลงเมื่อ urea cycle บกพร่อง' }
    },
    R: {
      otcd: { b: 'OTC def. (Case 4)', dx: ['↑↑ NH₃ &amp; Gln', '↑↑ Orotic acid', '↓ Citrulline &amp; BUN'], s: [
        ['nh3', 'cpsi', 'NH₄⁺ enters mitochondria; CPS-I still works normally.', '↑↑ NH₃'],
        ['cpsi', 'cp', 'CPS-I produces abundant carbamoyl phosphate.', 'Active'],
        ['cp', 'oro', 'OTC (step 2) is BLOCKED → carbamoyl-P accumulates and leaks to cytosol → pyrimidine pathway.', '↑↑ CP'],
        ['oro', '', '<b>Plasma/urine orotic acid ↑↑</b>; downstream citrulline &amp; BUN ↓↓; glutamine ↑; urine pH low.', 'Key marker']
      ] },
      cpsi: { b: 'CPS-I / NAGS def.', dx: ['↑↑ NH₃ &amp; Gln', 'Normal/↓ Orotic acid', '↓ Citrulline &amp; BUN'], s: [
        ['nh3', 'cpsi', 'NH₄⁺ backs up before step 1 → severe neonatal hyperammonemia.', '↑↑ NH₃'],
        ['cpsi', '', 'CPS-I (or its activator NAGS) is BLOCKED → <b>no carbamoyl-P made → NO orotic acid elevation</b> (distinguishes from OTCD).', 'BLOCKED']
      ] },
      argn: { b: 'Arginase def. (AC81 A8)', dx: ['Mild ↑ NH₃', '↑↑ Plasma Arginine', '↓ Urea'], s: [
        ['arg', 'argn', 'All upstream steps run until arginine builds up.', '↑↑ Arg'],
        ['argn', 'urea', 'Arginase (step 5) is BLOCKED → <b>plasma arginine accumulates</b> with relatively <b>mild hyperammonemia</b> (AC81 A8).', 'BLOCKED'],
        ['urea', '', 'Urea (BUN) production falls.', '↓ BUN']
      ] },
      asl: { b: 'ASL def. (TCA link)', dx: ['↑ NH₃', '↓ Arginine', 'No fumarate shunt'], s: [
        ['ass', 'asl', 'Citrulline + Asp form argininosuccinate normally.', '↑ AS'],
        ['asl', '', 'ASL is BLOCKED → argininosuccinate accumulates, <b>arginine falls</b>, and fumarate link to TCA cycle is lost.', 'BLOCKED']
      ] }
    }
  });

  /* ================= 5. ETOH: Alcohol High NADH/NAD+ Cascade (E-C4) ================= */
  addRouteMap('etoh', {
    title: 'Alcohol High NADH/NAD⁺ Metabolic Cascade', src: 'Alcohol p.17, 24–30 · AC80 E6',
    hint: 'Click a box, or pick one of the 4 acute consequences to trace it from ethanol.',
    idle: 'ADH (cytosol) and ALDH2 (mitochondria) both flood hepatocytes with NADH. Follow how high NADH/NAD⁺ hijacks four pathways at once.',
    dxLabel: 'Clinical consequence',
    def: { name: 'etoh', W: 960, H: 400, label: 'Acute metabolic effects of elevated NADH/NAD+ from ethanol',
      N: [
        { id: 'eth', k: 'st', x: 340, y: 10, w: 280, h: 56, t: ['Ethanol → Acetaldehyde → Acetate'], s: ['ADH + ALDH2 both convert NAD⁺ → NADH'] },
        { id: 'nadh', k: 'q', x: 340, y: 100, w: 280, h: 56, t: ['↑↑ NADH / NAD⁺ Ratio'], s: ['redox shift in cytosol &amp; matrix'] },
        { id: 'gng', k: 'q', x: 14, y: 204, w: 214, h: 66, t: ['Pyruvate → Lactate', 'OAA → Malate'], s: ['GNG substrates stolen'] },
        { id: 'lac', k: 'q', x: 254, y: 204, w: 214, h: 66, t: ['Blood Lactate ↑↑'], s: ['competes at renal URAT1'] },
        { id: 'fat', k: 'q', x: 494, y: 204, w: 214, h: 66, t: ['DHAP → G3P ↑', 'β-Oxidation ↓'], s: ['fatty acyl-CoA + G3P → TG'] },
        { id: 'tca', k: 'q', x: 734, y: 204, w: 212, h: 66, t: ['TCA Cycle Stalls'], s: ['OAA depleted', 'ATP high'] },
        { id: 'hypo', k: 'leaf', x: 14, y: 318, w: 214, h: 66, t: ['Hypoglycemia'], s: ['gluconeogenesis blocked', '(AC80 E6)'] },
        { id: 'gout', k: 'leaf', x: 254, y: 318, w: 214, h: 66, t: ['Lactic Acidosis', '&amp; Hyperuricemia'], s: ['↓ urate excretion → gout'] },
        { id: 'fliv', k: 'leaf', x: 494, y: 318, w: 214, h: 66, t: ['Fatty Liver', '&amp; Hyperlipidemia'], s: ['hepatic TG &amp; VLDL ↑'] },
        { id: 'aka', k: 'leaf', x: 734, y: 318, w: 212, h: 66, t: ['Alcoholic Ketoacidosis'], s: ['acetyl-CoA → β-OHB ↑'] }
      ],
      E: [
        { f: 'eth', to: 'nadh', p: [[480, 66], [480, 100]] },
        { f: 'nadh', to: 'gng', p: [[380, 156], [380, 180], [121, 180], [121, 204]] },
        { f: 'nadh', to: 'lac', p: [[440, 156], [440, 180], [361, 180], [361, 204]] },
        { f: 'nadh', to: 'fat', p: [[520, 156], [520, 180], [601, 180], [601, 204]] },
        { f: 'nadh', to: 'tca', p: [[580, 156], [580, 180], [840, 180], [840, 204]] },
        { f: 'gng', to: 'hypo', p: [[121, 270], [121, 318]] },
        { f: 'lac', to: 'gout', p: [[361, 270], [361, 318]] },
        { f: 'fat', to: 'fliv', p: [[601, 270], [601, 318]] },
        { f: 'tca', to: 'aka', p: [[840, 270], [840, 318]] }
      ]
    },
    txt: {
      eth: { h: 'Ethanol oxidation', b: ['Ethanol → acetaldehyde (cytosolic ADH) → acetate (mitochondrial ALDH2); both generate NADH'], th: 'ADH และ ALDH2 สร้าง NADH ทั้งสองขั้น' },
      nadh: { h: 'Elevated NADH / NAD⁺', b: ['Massive reducing equivalents force reversible dehydrogenases toward reduced products'], th: 'NADH/NAD⁺ สูง ดันปฏิกิริยาไปฝั่งรีดักชันทั้งหมด' },
      gng: { h: 'Pyruvate &amp; OAA diverted', b: ['Pyruvate → lactate (LDH) and OAA → malate (MDH), starving gluconeogenesis'], th: 'ดึง pyruvate เป็น lactate และ OAA เป็น malate → ขาดสารตั้งต้น GNG' },
      lac: { h: 'Lactate competes at URAT1', b: ['Elevated blood lactate exchanges/competes with urate at renal transporter URAT1'], th: 'Lactate แย่งขับที่ท่อไต (URAT1) ทำให้กรดยูริกคั่ง' },
      fat: { h: 'G3P ↑ + β-oxidation ↓', b: ['DHAP → glycerol-3-P rises while fatty acid β-oxidation is inhibited → esterified to TG'], th: 'ได้ G3P เพิ่ม + เผาผลาญไขมันลดลง → สะสม TG ในตับ' },
      tca: { h: 'TCA stalls', b: ['High NADH/ATP inhibits TCA dehydrogenases and depletes OAA → excess acetyl-CoA'], th: 'TCA ชะงักจาก NADH สูงและ OAA ถูกดึงไปเป็น malate' },
      hypo: { h: 'Hypoglycemia (AC80 E6)', b: ['Especially dangerous in fasting alcoholics whose liver glycogen is already depleted'], th: 'น้ำตาลต่ำในคนดื่มเหล้าขณะท้องว่างเพราะสร้างกลูโคสใหม่ไม่ได้' },
      gout: { h: 'Lactic acidosis &amp; hyperuricemia', b: ['Decreased renal uric acid excretion can trigger an acute gout flare'], th: 'กรดแลกติกสูง + ยูริกสูง กระตุ้นเกาต์กำเริบ' },
      fliv: { h: 'Fatty liver &amp; hyperlipidemia', b: ['Hepatic TG accumulation causes steatosis (fatty liver) and elevated VLDL'], th: 'ไขมันพอกตับและไขมันในเลือดสูง' },
      aka: { h: 'Alcoholic ketoacidosis', b: ['Excess acetyl-CoA shunts to ketone bodies, predominantly β-hydroxybutyrate (high NADH)'], th: 'Acetyl-CoA ล้นไปสร้าง ketone (เด่นที่ β-hydroxybutyrate)' }
    },
    R: {
      hypo: { b: 'Hypoglycemia (AC80 E6)', dx: ['↑ NADH/NAD⁺', 'Pyruvate/OAA diverted', 'Gluconeogenesis ↓ → Hypoglycemia'], s: [
        ['eth', 'nadh', 'ADH and ALDH2 rapidly oxidize ethanol and flood the liver with NADH.'],
        ['nadh', 'gng', 'High NADH/NAD⁺ shifts LDH (pyruvate → lactate) and MDH (OAA → malate).'],
        ['gng', 'hypo', 'Without pyruvate or OAA, hepatic <b>gluconeogenesis is inhibited</b> (AC80 E6).'],
        ['hypo', '', 'In a fasting drinker (glycogen empty), blood glucose falls → <b>alcohol-related hypoglycemia</b>.']
      ] },
      gout: { b: 'Lactic acidosis &amp; Gout', dx: ['↑ NADH/NAD⁺', 'Lactate ↑↑', 'URAT1 blocked → Hyperuricemia'], s: [
        ['eth', 'nadh', 'Ethanol oxidation drives up cytosolic NADH.'],
        ['nadh', 'lac', 'Pyruvate is pushed into lactate → <b>lactic acidosis</b>.'],
        ['lac', 'gout', 'High blood lactate competes with urate at renal <b>URAT1</b>, blocking urate excretion.'],
        ['gout', '', 'Serum uric acid rises → <b>hyperuricemia / gout flare</b>.']
      ] },
      fliv: { b: 'Fatty liver', dx: ['↑ NADH/NAD⁺', 'G3P ↑ &amp; β-ox ↓', 'Hepatic TG ↑ → Fatty liver'], s: [
        ['eth', 'nadh', 'Ethanol generates excess NADH and acetyl-CoA.'],
        ['nadh', 'fat', 'High NADH drives DHAP → glycerol-3-P and inhibits fatty acid β-oxidation.'],
        ['fat', 'fliv', 'Accumulated fatty acyl-CoA + G3P esterify into triacylglycerol in hepatocyte ER.'],
        ['fliv', '', 'TG builds up in hepatocytes → <b>fatty liver (steatosis) &amp; hyperlipidemia</b>.']
      ] },
      aka: { b: 'Ketoacidosis', dx: ['↑ NADH/NAD⁺', 'TCA stalled', 'Acetyl-CoA → β-OHB ↑'], s: [
        ['eth', 'nadh', 'Ethanol oxidation generates abundant NADH and acetate → acetyl-CoA.'],
        ['nadh', 'tca', 'High NADH/ATP inhibits TCA cycle and shifts OAA → malate.'],
        ['tca', 'aka', 'Acetyl-CoA cannot enter TCA and diverts into ketogenesis; high NADH favors <b>β-hydroxybutyrate</b>.'],
        ['aka', '', '<b>Alcoholic ketoacidosis</b> develops in fasting heavy drinkers.']
      ] }
    }
  });

  /* ================= widget ================= */
  function state(name) {
    return ST[name] || (ST[name] = { name: name, caseK: null, v: null, res: null, step: 0, sel: null, form: false });
  }
  function view(name, st) {
    var steps = st.res ? st.res.steps : [], shown = steps.slice(0, st.step);
    var vs = { name: name, on: {}, onE: {}, val: {}, cur: null, sel: st.sel, dim: !!st.res && steps.length > 0 };
    shown.forEach(function (s, i) {
      vs.on[s.n] = true; if (s.val) vs.val[s.n] = s.val;
      if (i < shown.length - 1 || st.step >= steps.length) { if (s.e) vs.onE[s.n + '>' + s.e] = true; (s.e2 || []).forEach(function (e) { vs.onE[s.n + '>' + e] = true; }); }
    });
    if (shown.length) vs.cur = shown[shown.length - 1].n;
    return vs;
  }
  function render(el) {
    var name = el.getAttribute('data-flow'), D = DEFS[name]; if (!D) return;
    var st = state(name), vs = view(name, st), steps = st.res ? st.res.steps : [];
    var h = '<div class="fx-head"><b>' + D.title + '</b><span>' + D.hint + '</span></div>';
    h += '<div class="fx-cases" role="group" aria-label="Load a case">' + D.cases.map(function (c) { return '<button type="button" class="fx-btn' + (st.caseK === c.k ? ' on' : '') + '" data-a="case" data-k="' + c.k + '">' + c.b + '</button>'; }).join('') +
      (D.fields && D.fields.length ? '<button type="button" class="fx-btn ghost' + (st.form ? ' on' : '') + '" data-a="form">Your numbers</button>' : '') + '</div>';
    if (st.form) {
      var cur = st.v || {};
      h += '<div class="fx-form">' + D.fields.map(function (f) { return '<label><span>' + f[1] + '</span><input type="number" step="any" inputmode="decimal" data-f="' + f[0] + '" value="' + (typeof cur[f[0]] === 'number' ? cur[f[0]] : '') + '"></label>'; }).join('') +
        '<button type="button" class="fx-btn go" data-a="run">Walk it</button></div>';
    }
    if (st.res) {
      var c = D.cases.filter(function (x) { return x.k === st.caseK; })[0];
      h += '<div class="fx-case"><span class="fx-src">' + (c ? c.src : 'Your numbers') + '</span>' + (D.fields || []).filter(function (f) { return typeof st.v[f[0]] === 'number'; }).map(function (f) { return '<span class="fx-chip">' + f[1].replace(/ \(.*\)/, '') + ' <b>' + st.v[f[0]] + '</b></span>'; }).join('') + '</div>';
    }
    h += '<div class="fx-scroll">' + svg(D.def, vs) + '</div>';
    if (st.res && steps.length) {
      h += '<div class="fx-ctl"><button type="button" class="fx-btn" data-a="back"' + (st.step <= 1 ? ' disabled' : '') + '>◀ Back</button><span class="fx-pos">Step ' + st.step + ' of ' + steps.length + '</span>' +
        '<button type="button" class="fx-btn go" data-a="next"' + (st.step >= steps.length ? ' disabled' : '') + '>Next step ▶</button><button type="button" class="fx-btn ghost" data-a="all"' + (st.step >= steps.length ? ' disabled' : '') + '>Whole path</button><button type="button" class="fx-btn ghost" data-a="clear">Clear</button></div>';
    }
    if (st.res && st.res.err) h += '<p class="fx-err">' + st.res.err + '</p>';
    h += '<div class="fx-panel">' + panel(name, st, vs) + '</div>';
    el.innerHTML = h;
  }
  function panel(name, st, vs) {
    var D = DEFS[name], steps = st.res ? st.res.steps : [], h = '';
    if (st.res && steps.length && st.step) {
      h += '<ol class="fx-trail">' + steps.slice(0, st.step).map(function (s, i) { return '<li' + (i === st.step - 1 ? ' class="now"' : '') + '>' + CVS.sub(s.why) + '</li>'; }).join('') + '</ol>';
      if (st.step >= steps.length && st.res.dx && st.res.dx.length) {
        h += '<p class="fx-dx"><span>' + (D.dxLabel || 'Result') + '</span>' + st.res.dx.join(' → ') + '</p>';
      }
    }
    var key = st.sel || vs.cur, t = key && D.txt[key];
    if (t) {
      h += '<div class="fx-explain"><h4>' + t.h + '</h4>' + ul(t.b) + (t.th ? '<div class="fx-th">' + CVS.sub(t.th) + '</div>' : '') + '</div>';
    } else if (!st.res) {
      h += '<p class="fx-idle">' + (D.idle || 'Click any box to read what it means, or load a case.') + '</p>';
    }
    return h;
  }
  function act(el, a, btn) {
    var name = el.getAttribute('data-flow'), D = DEFS[name], st = state(name);
    if (a === 'case') {
      var c = D.cases.filter(function (x) { return x.k === btn.getAttribute('data-k'); })[0];
      st.caseK = c.k; st.v = JSON.parse(JSON.stringify(c.v)); st.res = D.path(st.v); st.step = 1; st.sel = null;
    } else if (a === 'form') { st.form = !st.form; }
    else if (a === 'run') {
      var v = {}, ins = el.querySelectorAll('input[data-f]');
      for (var i = 0; i < ins.length; i++) { var x = parseFloat(ins[i].value); if (!isNaN(x)) v[ins[i].getAttribute('data-f')] = x; }
      st.caseK = null; st.v = v; st.res = D.path(v); st.step = st.res.steps.length ? 1 : 0; st.sel = null;
    }
    else if (a === 'next') { if (st.res) st.step = Math.min(st.res.steps.length, st.step + 1); st.sel = null; }
    else if (a === 'back') { st.step = Math.max(1, st.step - 1); st.sel = null; }
    else if (a === 'all') { if (st.res) st.step = st.res.steps.length; st.sel = null; }
    else if (a === 'clear') { st.caseK = null; st.v = null; st.res = null; st.step = 0; st.sel = null; }
    render(el);
    var again = el.querySelector('[data-a="' + a + '"]' + (a === 'case' ? '[data-k="' + st.caseK + '"]' : ''));
    if (again && !again.disabled) try { again.focus({ preventScroll: true }); } catch (e) { }
  }
  function pick(el, n) {
    var st = state(el.getAttribute('data-flow'));
    st.sel = st.sel === n ? null : n;
    render(el);
    var g = el.querySelector('.fx-node[data-n="' + n + '"]'); if (g) try { g.focus({ preventScroll: true }); } catch (e) { }
  }

  F.paths = { lipid: lipidPath, lipidCases: LIPID_CASES, anemia: anemiaPath, anemiaCases: ANEMIA_CASES, fuel: fuelPath, fuelCases: FUEL_CASES };
  F.routes = ROUTES;
  F.defs = DEFS;
  F.mount = function (root) {
    var els = (root || document).querySelectorAll('.flowx');
    for (var i = 0; i < els.length; i++) if (!els[i].getAttribute('data-on')) { els[i].setAttribute('data-on', '1'); render(els[i]); }
  };
  F.printHtml = function (name) {
    var D = DEFS[name], vs = { name: name + 'p', on: {}, onE: {}, val: {}, cur: null, sel: null, dim: false };
    return '<div class="fx fx-print"><div class="fx-scroll">' + svg(D.def, vs) + '</div></div>';
  };

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target : null; if (!t) return;
      var el = t.closest('.flowx'); if (!el) return;
      var b = t.closest('[data-a]'); if (b && !b.disabled) { act(el, b.getAttribute('data-a'), b); return; }
      var g = t.closest('.fx-node'); if (g) pick(el, g.getAttribute('data-n'));
    });
    document.addEventListener('keydown', function (e) {
      var t = e.target; if (!t || !t.closest) return;
      var el = t.closest('.flowx'); if (!el) return;
      if ((e.key === 'Enter' || e.key === ' ') && t.classList && t.classList.contains('fx-node')) { e.preventDefault(); pick(el, t.getAttribute('data-n')); }
      if (e.key === 'Enter' && t.tagName === 'INPUT') { e.preventDefault(); act(el, 'run', null); }
    });
    var go = function () { F.mount(document); };
    if (document.body) { go(); try { new MutationObserver(go).observe(document.body, { childList: true, subtree: true }); } catch (e) { } }
    else document.addEventListener('DOMContentLoaded', function () { go(); try { new MutationObserver(go).observe(document.body, { childList: true, subtree: true }); } catch (e) { } });
  }
})();
