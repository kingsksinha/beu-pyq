# BEU PYQ Vault — Progress Log

Last updated: 2026-12-30

## Current Verified Counts

Run `npm test` (or `node scripts/audit_answers.mjs`) to reproduce:

| Metric | Count | Previous | Delta |
|---|---:|---:|---:|
| Examination papers | 508 | 508 | 0 |
| Subjects | 125 | 125 | 0 |
| Total subquestions | 12,738 | 12,738 | 0 |
| Total `src/data/solutions.json` entries | **1,037** | 1,007 | +30 |
| Referenced MCQ answers | **419** | 391 | +28 |
| Referenced written answers | **583** | 583 | 0 |
| Referenced but ungraded MCQs | **30** | 28 | +2 |
| Unverified study notes | 5 | 5 | 0 |
| Missing question statements | 110 | 110 | 0 |
| Missing solutions | **11,591** | 11,621 | -30 |

Note: Solutions are academically referenced study solutions, not official BEU answer keys.

## Completed Batches

### Batch 1 (`1af79e5` + `cfc405f`) — 46 First-Year MCQs + OpenStax URL Fixes
- **BEE 2026 (`100212`) Q1**: 10 MCQs (`s1`–`s10`).
- **PPS 2026 (`100203`) Q1**: 10 MCQs (`s1`, `s5`, `s8`, `s9` compiled and run with GCC 16.2 `-std=c11`; `s6`, `s7`, `s8` left ungraded with explanations).
- **Engineering Physics 2023–2026**: 26 MCQs across `sem1_phy_2025_20`, `sem1_phy_2025_22`, `sem1_phy_2024_43`, `sem1_phy_2023_44`, `sem1_phy_2026_100201` (2 left ungraded).
- Fixed 4 OpenStax URLs (`4-6-x-ray-diffraction`, `6-4-conductors-in-electrostatic-equilibrium`, `6-2-explaining-gausss-law`, `9-7-semiconductor-devices`) verified HTTP 200.

### Batch 2 (current) — 30 Engineering Mechanics MCQs
- Added all **30** remaining MCQs across `sem1_mechanics_2024_26`, `sem1_mechanics_2023_76`, and `sem1_mechanics_2022_77` (28 graded, 2 left ungraded: `2024_26_q1_s10` truss statements and `2023_76_q1_s4` bicycle stability).
- Every OpenStax University Physics Vol. 1 & 2 URL used in this batch was verified **HTTP 200** prior to writing.
- Mechanics MCQs are now **30/30** complete!

## Citation URL Audit (326 Unique URLs)
A full `HEAD` audit of all 326 unique citation URLs in `src/data/solutions.json` identified **6 legacy 404 PDFs** (affecting 20 older entries):
1. `https://jru.edu.in/studentcorner/lab-manual/diploma/ME/DIPLOMA%20WORKSHOP%20PRACTICE%20I.pdf` (7 entries)
2. `https://sripc.edu.in/data/uploads/auto/Notes/3%20Sem/PT%20NOTES%20OF%20LESSON.pdf` (5 entries)
3. `https://www.vsm.edu.in/pdfs/syllubus/b.teh/R20/1-2/civil/ENG%20CHEMISTRY%20CIVIL%26MECH.pdf` (5 entries)
4. `https://atme.edu.in/wp-content/uploads/2026/01/BEC657C_IOT-Lab-Manual_EVEN_2025-2026.pdf` (1 entry)
5. `https://prathyusha.edu.in/wp-content/uploads/2023/04/DEM-21.pdf` (1 entry)
6. `https://prathyusha.edu.in/wp-content/uploads/2023/04/em1-1.pdf` (1 entry)

## Unresolved Diagram & Stem Issues
- **Missing `100212` (BEE 2026) diagrams**: `Q2(a)` partial (supply voltage missing), `Q4(a)` missing, `Q5(b)` missing, `Q7(b)` missing. No alternate source found online; no values fabricated.
- **Legacy diagram references**: **361** total `images` references across all 508 papers; **305** missing local files under `public/` (mostly `img/beu/diagram/...`).
- **Missing question statements**: **110** empty-text rows, mostly `q9_s1` / `q8_s1` short-note extractor artifacts.

## Recommended Next Steps
1. Replace the **6 legacy 404 PDF citation URLs** (20 entries) with verified HTTP 200 academic sources.
2. Solve **Engineering Mathematics-1** MCQs (61 unsolved).
3. Complete remaining First-Year MCQs (`eng`, `wp`, `che`, `math2`, `eme`, `electronics`, `egd`).
4. Audit/restore the 110 empty `q9_s1`/`q8_s1` short-note stems.
5. Continue recovering or annotating the 305 missing legacy diagram files under `public/img/beu/diagram/`.
