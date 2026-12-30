# BEU PYQ Vault — Progress Log

Last updated: 2026-12-30

## Current Verified Counts

Run `npm test` (or `node scripts/audit_answers.mjs`) to reproduce:

| Metric | Count | Previous | Delta |
|---|---:|---:|---:|
| Examination papers | 508 | 508 | 0 |
| Subjects | 125 | 125 | 0 |
| Total subquestions | 12,738 | 12,738 | 0 |
| Total `src/data/solutions.json` entries | **1,138** | 1,097 | +41 |
| Referenced MCQ answers | **510** | 472 | +38 |
| Referenced written answers | **583** | 583 | 0 |
| Referenced but ungraded MCQs | **40** | 37 | +3 |
| Unverified study notes | 5 | 5 | 0 |
| Missing question statements | 110 | 110 | 0 |
| Missing solutions | **11,490** | 11,531 | -41 |

Note: Solutions are academically referenced study solutions, not official BEU answer keys.

## Completed Batches

### Batch 1 (`1af79e5` + `cfc405f`) — 46 First-Year MCQs + OpenStax URL Fixes
- **BEE 2026 (`100212`) Q1**: 10 MCQs (`s1`–`s10`).
- **PPS 2026 (`100203`) Q1**: 10 MCQs (`s1`, `s5`, `s8`, `s9` compiled and run with GCC 16.2 `-std=c11`; `s6`, `s7`, `s8` left ungraded).
- **Engineering Physics 2023–2026**: 26 MCQs across `sem1_phy_2025_20`, `sem1_phy_2025_22`, `sem1_phy_2024_43`, `sem1_phy_2023_44`, `sem1_phy_2026_100201` (2 left ungraded).
- Fixed 4 OpenStax URLs (`4-6-x-ray-diffraction`, `6-4-conductors-in-electrostatic-equilibrium`, `6-2-explaining-gausss-law`, `9-7-semiconductor-devices`) verified HTTP 200.

### Batch 2 (`42633fc`) — 30 Engineering Mechanics MCQs
- Completed all **30/30** MCQs across `sem1_mechanics_2024_26`, `sem1_mechanics_2023_76`, `sem1_mechanics_2022_77` (28 graded, 2 ungraded).
- All OpenStax URLs verified HTTP 200 before writing.

### Batch 3 (current) — 60 Math-1 MCQs + 6 Legacy 404 PDF Replacements
- Replaced all **6 legacy 404 PDF citation URLs** (20 entries across `wp`, `che`, and `bee`) with verified HTTP 200 sources (Wikipedia, SparkFun, AITS, OpenStax).
- Added all **60** non-empty **Engineering Mathematics-1** MCQs across `sem1_math1_2024_29`, `sem1_math1_2024_30`, `sem1_math1_2023_39`, `sem1_math1_2022_40`, `sem1_math1_2021_41`, `sem1_math1_2020_42` (**53 graded**, **7 left ungraded** with explanations due to printing typos, non-eigenvector, duplicate options, or domain ambiguity).
- Every determinant, eigenvalue, dot product, and integral was verified numerically before writing; every new citation URL was verified HTTP 200 before writing.
- Note: `sem1_math1_2024_30_q9_s1` has an empty question stem and remains skipped.

### Batch 4 (current) — 41 IWD & Basic Electronics MCQs
- **Introduction to Web Design 2026 (`100219`)**: Completed all **10/10** MCQs (8 graded, 2 ungraded: `s8` both `let` and `const` are block-scoped; `s9` both `<canvas>` and `<svg>` draw HTML5 graphics). All MDN URLs verified HTTP 200.
- **Basic Electronics (2020–2026)**: Completed all **31/31** remaining MCQs across `sem1_electronics_2025_6`, `sem1_electronics_2024_54`, `sem1_electronics_2020_56`, and `sem1_electronics_2026_100209` (30 graded, 1 ungraded: `2026_100209_q1_s1` half-wave rectifier DC voltage is `6.37 V`, options print truncated `37 V`). All Wikipedia URLs verified HTTP 200.

## Unresolved Diagram & Stem Issues
- **Missing `100212` (BEE 2026) diagrams**: `Q2(a)` partial (supply voltage missing), `Q4(a)` missing, `Q5(b)` missing, `Q7(b)` missing. No alternate source found online; no values fabricated.
- **Legacy diagram references**: **361** total `images` references across all 508 papers; **305** missing local files under `public/` (mostly `img/beu/diagram/...`).
- **Missing question statements**: **110** empty-text rows, mostly `q9_s1` / `q8_s1` short-note extractor artifacts.

## Recommended Next Steps
1. Complete remaining First-Year MCQs (`egd`, `math2`, `che`, `eme`, `wp`, `eng`).
2. Audit/clean/restore the 110 empty `q9_s1`/`q8_s1` short-note stems.
3. Continue recovering or annotating the 305 missing legacy diagram files under `public/img/beu/diagram/`.
4. Move into remaining written/numerical first-year questions and then 2nd–4th year MCQs.
