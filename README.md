# 3050108 Medical Biochemistry · Part II Metabolism · Peer support 82 deck

Question-first peer-tutoring material for **3050108 Cell Biology & Medical Biochemistry — Part II: Metabolism** (Year 1, MDCU): all 10 metabolism lectures plus the Metabolism case discussions (Case 3: Von Gierke GSD Ia; Case 4: OTCD & strict vegan B12/methyl-folate trap).

## Open it

| | Link |
|---|---|
| **Student deck** (shown in the video) | https://kaopunnawit.github.io/metabolism-peer-tutoring/student.html |
| **Tutor deck** (second screen: answers, Thai notes, script) | https://kaopunnawit.github.io/metabolism-peer-tutoring/tutor.html |
| **AC-based learning PDF** (blanks empty, answers at the back) | https://kaopunnawit.github.io/metabolism-peer-tutoring/metabolism-part2-ac-based-learning.pdf?v=352e9ef9 |
| **Tutor PDF** (every blank, answer, SAY line and tutor note revealed) | https://kaopunnawit.github.io/metabolism-peer-tutoring/metabolism-part2-tutor.pdf?v=e937313b |

Open the student and tutor decks in the same browser and tick *Follow student* in the tutor deck: it jumps to whatever card the student deck shows.

**QR codes** for a shared screen or a printed page: the start card of the student deck shows QR codes that open the deck and download the AC-based learning PDF, and the cover of that PDF carries the same two. The Tutor PDF cover links `tutor.html` and the Tutor PDF itself.

## Sections (66 concepts · 289 questions · 92 core · 418 cloze blanks · 97 figure uses)

| ID | Section | Source handout |
|---|---|---|
| I | Introduction to Metabolism, Bioenergetics & Oxidative Phosphorylation | Introduction to metabolism (50 slides) |
| C | Carbohydrate Metabolism | Carbohydrate Metabolism (70 slides) |
| A | Amino Acid Metabolism | Amino acid metabolism (118 slides) |
| N | Nucleotide Metabolism | Nucleotide Metabolism (92 slides) |
| L | Lipid Metabolism | Lipid Metabolism (79 slides) |
| E | Alcohol Metabolism | Alcohol metabolism (44 slides) |
| M | Mineral Metabolism | Mineral Metabolism (75 slides) |
| W | Water-Soluble Vitamins | Water soluble vitamin (84 slides) |
| F | Fat-Soluble Vitamins | Fat Soluble Vitamin (39 slides) |
| O | Clinical Correlation of Organ Metabolism & Case Discussions | Clinical correlation organ metabolism (54 slides) + Case 3 & Case 4 |

## Where the questions come from

The problems come from the **past papers**, treated as one exam pool: **AC75–79** (MDCU 75–79 recall, Metabolism, with its answer key), **AC80 / ACtin80**, **AC81 / ACetaldehyde81** with Peer Support 81/82 answer keys, and the Metabolism items from **AC82 draft / ACetoacetate 82**, plus the official **Case 3** (Von Gierke GSD Ia) and **Case 4** (OTCD & B12/methyl-folate trap) discussion problems. Only AC75–79 items whose topic the current Part II lectures teach are included.

- **Grouped across years**: a question that came up in several years is one item tagged with every year, e.g. `AC76 · AC78 · AC79 · AC80` or `AC78 · AC82 draft`; variant wording or rotating distractors are noted in its explanation. Each question sits right after the concept card it tests.
- **Interactive flowcharts (5)**: clickable SVG decision trees and metabolic maps on **A-C4** (Urea cycle block localizer), **L-C4** (WHO hyperlipoproteinemia Type I–V & Friedewald LDL calculator), **E-C4** (High NADH/NAD⁺ → 4 acute alcohol complications), **W-C6** (Vitamin deficiency anemia: MCV → homocysteine → MMA), and **O-C1** (Fed → Fasting → Starvation → DKA fuel switch). Click any box to read why that step matters, load a past-paper or case preset, or enter your own values and press *Next step*. The PDF prints static copies without the interactive controls.
- **Recall notes**: where a recalled answer key disagrees with the lecture or clinical teaching (e.g., AC75–79 O19 brain vs heart fuel, W25 B6 deficiency, N20 acyclovir), or where recalled stems/options were incomplete, the item keeps the recalled wording and adds a *Recall note* that teaches the principle.
- **Thai layers**: every concept card has Thai key points (`THAI_CONCEPT`), a 4-line Thai explanation (`THAI_EXPLAIN`, press `L` in the student deck), and Thai tutor notes (`TUTOR_NOTES`); every question has 1–3 Thai explanation bullets (`THAI_Q`).

## Pages

- **`student.html`** (also `index.html`, `dist/deck.html`): Present and Browse modes, *Core only* filter, cloze blanks on every concept card (`Space` = next blank, `Enter` = all, `R` = hide, click a blank to flip it), click an option to check the answer, click a figure to zoom, `L` opens the Thai explanation, `B` toggles Browse. Swipe on phones.
- **`tutor.html`** (also `dist/notes.html`): the same cards with every answer and blank revealed, Thai bullets, a SAY line on each concept card and core question, the 5-video recording plan on the start card, an "Understand it: the 80%" summary on each section card, and Thai tutor notes beyond the slides.
- **`metabolism-part2-ac-based-learning.pdf`** (AC-based learning): A4 portrait. Cover with live QR codes, a Thai how-to note and real TOC page numbers; each concept on one page with empty numbered blanks and every lecture slide shown open (even those that give the blanks away), followed by its two-column quiz (no answers); answer key with Thai explanations, numbered blank answers, and Thai concept summaries at the back. Both decks show the PDF page of each card (*PDF p. N*).
- **`metabolism-part2-tutor.pdf`** (Tutor guide, `node print.js --tutor`): cover with the video plan, a section intro page (Thai big picture, opening SAY, exam traps, the 80%), then every concept with its blanks filled in, Thai key points, SAY line and tutor notes, and its quiz with the answers, Thai bullets and SAY lines in place.
- **Figures** are whole handout slides rendered at 2× (`tools/slides.py`), never crops: open them full size by clicking in the decks, or pinch-zoom in the PDFs (embedded at full pixel size). In the PDFs every slide stays at least 80 mm wide.
- **Reset progress** (student deck bar): revealed blanks, answers and your place are kept in the browser; this button clears them all.

## Building

```bash
node check.js          # IDs, answer keys, Thai/tutor layers, blanks, figures
node tools/flowtest.js # verify all 5 interactive flowcharts and presets
node build.js all      # student.html, index.html, tutor.html, dist/deck.html, dist/notes.html, dist/img/
tools/pdf.sh           # both PDFs: headless Chrome until page numbers settle; checks fonts, 80 mm slides, full-size images;
                       # writes src/pdf-pages.js and the README ?v= tags (then run node build.js all again)

node tools/figlist.js > figs.jsonl && python tools/slides.py figs.jsonl   # re-render whole slides from handouts/ (2x)
node tools/dims.js     # data/figs.js: pixel size of every img/*.jpg
python tools/qr.py img/qr-site.svg https://kaopunnawit.github.io/metabolism-peer-tutoring/ ...   # QR codes, decoded back
```

`tools/pdf.sh` runs in Git Bash on Windows as well as on macOS and Linux: it needs node, Chrome and Python with PyMuPDF (`tools/pdftool.py`); `tools/slides.py` and `tools/qr.py` also need Pillow, numpy and segno.

Engine adapted from [rs-peer-tutoring](https://github.com/KAOPUNnawit/rs-peer-tutoring) and [cvs-peer-tutoring](https://github.com/KAOPUNnawit/cvs-peer-tutoring).

## Use

Educational, non-profit peer-tutoring use inside MDCU only. Lecture slide handouts are included in `handouts/`; past-paper PDFs are not committed to this repository.
