# 3050108 Medical Biochemistry · Part II Metabolism · Peer support 82 deck

Question-first peer-tutoring material for **3050108 Cell Biology & Medical Biochemistry — Part II: Metabolism** (Year 1, MDCU): all 10 metabolism lectures plus the Metabolism case discussions (Case 3: Von Gierke GSD Ia; Case 4: OTCD & strict vegan B12/methyl-folate trap).

## Open it

| | Link |
|---|---|
| **Student deck** (shown in the video) | https://kaopunnawit.github.io/metabolism-peer-tutoring/student.html |
| **Tutor deck** (second screen: answers, Thai notes, script) | https://kaopunnawit.github.io/metabolism-peer-tutoring/tutor.html |
| **Student handout PDF** | https://kaopunnawit.github.io/metabolism-peer-tutoring/student.pdf?v=34f87c03 |

Open the student and tutor decks in the same browser and tick *Follow student* in the tutor deck: it jumps to whatever card the student deck shows.

**QR codes** for a shared screen or a printed page: the start card of each deck shows QR codes that open the student deck and download the PDF, and the cover of the PDF carries the same two QR codes.

## Sections (66 concepts · 141 questions · 418 cloze blanks · 97 figure uses)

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

The problems come directly from the **past papers** (**AC80 / ACtin80**, **AC81 / ACetaldehyde81** with Peer Support 81/82 answer keys, and the Metabolism items from **AC82 draft / ACetoacetate 82**) plus the official **Case 3** (Von Gierke GSD Ia) and **Case 4** (OTCD & B12/methyl-folate trap) discussion problems. Each question sits right after the concept card it tests and is tagged with its source (`AC82 draft`, `AC81`, `AC80`, `Case 3`, `Case 4` …).

- **Interactive flowcharts (5)**: clickable SVG decision trees and metabolic maps on **A-C4** (Urea cycle block localizer), **L-C4** (WHO hyperlipoproteinemia Type I–V & Friedewald LDL calculator), **E-C4** (High NADH/NAD⁺ → 4 acute alcohol complications), **W-C6** (Vitamin deficiency anemia: MCV → homocysteine → MMA), and **O-C1** (Fed → Fasting → Starvation → DKA fuel switch). Click any box to read why that step matters, load a past-paper or case preset, or enter your own values and press *Next step*. The PDF prints static copies without the interactive controls.
- **Recall notes**: where a recalled answer key disagrees with the lecture or clinical teaching, or where recalled stems/options were incomplete, the item keeps the recalled wording and adds a *Recall note* that teaches the principle.
- **Thai layers**: every concept card has Thai key points (`THAI_CONCEPT`), a 4-line Thai explanation (`THAI_EXPLAIN`, press `L` in the student deck), and Thai tutor notes (`TUTOR_NOTES`); every question has 1–3 Thai explanation bullets (`THAI_Q`).

## Pages

- **`student.html`** (also `index.html`, `dist/deck.html`): Present and Browse modes, *Core only* filter, cloze blanks on every concept card (`Space` = next blank, `Enter` = all, `R` = hide, click a blank to flip it), click an option to check the answer, click a figure to zoom, `L` opens the Thai explanation, `B` toggles Browse. Swipe on phones.
- **`tutor.html`** (also `dist/notes.html`): the same cards with every answer and blank revealed, Thai bullets, a SAY line on each concept card and core question, the 5-video recording plan on the start card, an "Understand it: the 80%" summary on each section card, and Thai tutor notes beyond the slides.
- **`student.pdf`**: A4 portrait handout. Cover with live QR codes and real TOC page numbers; each concept on one page with empty numbered blanks, followed by its two-column quiz (no answers); answer key with Thai explanations, numbered blank answers, and Thai concept summaries at the back.

## Building

```bash
node check.js          # IDs, answer keys, Thai/tutor layers, blanks, figures
node tools/flowtest.js # verify all 5 interactive flowcharts and presets
node build.js all      # student.html, index.html, tutor.html, dist/deck.html, dist/notes.html, dist/img/
tools/pdf.sh           # student.pdf (two headless-Chrome passes for real TOC & cross-reference page numbers)
```

Engine adapted from [rs-peer-tutoring](https://github.com/KAOPUNnawit/rs-peer-tutoring) and [cvs-peer-tutoring](https://github.com/KAOPUNnawit/cvs-peer-tutoring).

## Use

Educational, non-profit peer-tutoring use inside MDCU only. Lecture slide handouts are included in `handouts/`; past-paper PDFs are not committed to this repository.
