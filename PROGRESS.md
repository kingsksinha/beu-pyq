# BEU PYQ Vault — Progress Log

Last updated: 2026-12-30

## Current Verified Counts

Run `npm test` (or `node scripts/audit_answers.mjs`) to reproduce:

| Metric | Count | Previous | Delta |
|---|---:|---:|---:|
| Examination papers | 508 | 508 | 0 |
| Subjects | 125 | 125 | 0 |
| Total subquestions | 12,738 | 12,738 | 0 |
| Total `src/data/solutions.json` entries | **1,007** | 905 | +102 |
| Referenced MCQ answers | **391** | 331 | +60 |
| Referenced written answers | **583** | 547 | +36 |
| Referenced but ungraded MCQs | **28** | 22 | +6 |
| Unverified study notes | 5 | 5 | 0 |
| Missing question statements | 110 | 110 | 0 |
| Missing solutions | **11,621** | 11,723 | -102 |

Note: Solutions are academically referenced study solutions, not official BEU answer keys.

## Completed in This Batch

### 1. Basic Electrical Engineering — 2026 (`100212`) Q1 (10 MCQs)
- Added 10 verified, cited MCQ solutions for `sem1_bee_2026_100212_q1_s1` through `s10`.
- Sources: OpenStax University Physics Vol. 2, All About Circuits, Electronics Tutorials, University of Colorado soldering guide, Annamacharya University DC machines notes.

### 2. Programming for Problem Solving — 2026 (`100203`) Q1 (10 MCQs, GCC 16.2 verified)
- Compiled and executed `s1`, `s5`, `s8`, `s9` using `gcc -std=c11` (GCC 16.2.0):
  - `s1`: output `Welcome` (option a)
  - `s5`: output `1,0` (option c)
  - `s8`: output `  3.16` — **left ungraded** (printed options `16`, `15`, `15529`, `Compilation error` omit `3.16`)
  - `s9`: output `24` (option b)
- Left `s6` (pointer size: architecture-dependent 4 vs 8 bytes) and `s7` (number of `return` statements: multiple valid options) **ungraded** with explanations.
- Graded `s2` (`"r+"` mode), `s3` (`<<`), `s4` (union shared storage), `s10` (array decays to base address).
- Source: WG14 C11 committee draft N1570.

### 3. Engineering Physics — 2023–2026 (26 MCQs)
- Covered remaining MCQs in `sem1_phy_2025_20`, `sem1_phy_2025_22`, `sem1_phy_2024_43`, `sem1_phy_2023_44`, and `sem1_phy_2026_100201`.
- Left `sem1_phy_2025_20_q1_s1` (typo: option d prints `Both (i) & (ii)` instead of LED & LASER) and `sem1_phy_2023_44_q1_s2` (imprecise wording on Faraday cage shielding vs grounding) **ungraded** with explanations.
- Source: OpenStax University Physics Vols. 1–3.

### 4. Python Programming — 2026 (`100218` and `155612`, 56 entries)
- Added in the working tree concurrently (`sem1_pp_2026_100218` and `sem3_pp_2026_155612`), plus indentation fix in `public/data/papers/sem3_pp_2026_155612.json` (`q1_s4`).
- All 1,007 entries pass `scripts/audit_answers.mjs` with zero stem/option mismatches.

## Audit Findings & Unresolved Issues

### Missing `100212` (BEE 2026) Diagrams
- Web searches for `"100212" "2026" "Basic Electrical Engineering"` and `site:akubihar.com` returned no alternate copy containing the missing circuit diagrams.
- Status unchanged (no values fabricated):
  - `sem1_bee_2026_100212_q2_s1` — partial (supply voltage missing)
  - `sem1_bee_2026_100212_q4_s1` — missing (Thevenin source network)
  - `sem1_bee_2026_100212_q5_s2` — missing (A–B equivalent resistance network)
  - `sem1_bee_2026_100212_q7_s2` — missing (source transformation network)

### Legacy Diagram Reference Audit
- Total `images` references across all 508 papers: **361**
- References missing local files under `public/`: **305** (predominantly legacy `img/beu/diagram/...` paths such as `25bee2a.png`, `25egd8.png`, `24em2a.png`).

### Missing Question Statements Audit
- Total subquestions with empty `text`: **110**
- Pattern: Almost all are `q9_s1` or `q8_s1` rows under *"Write short notes on any two of the following:"* headers created by the original extractor.

## Verification Status (Latest Run)
- `npm.cmd test`: PASS (20/20 academic integrity tests + `audit_answers.mjs` clean)
- `npm.cmd run build`: PASS (`tsc -b && vite build`)
- `npm.cmd run verify`: PASS
- `npm.cmd run lint`: PASS (0 errors, 14 pre-existing warnings)
- `git diff --check`: PASS

## Recommended Next Steps
1. Verify and push the current working tree (confirm concurrent Python Programming additions are complete before committing).
2. Solve First-Year **Engineering Mathematics-1** MCQs (61 unsolved) and **Engineering Mechanics** MCQs (30 unsolved).
3. Complete remaining First-Year MCQs (`eng`, `wp`, `che`, `math2`, `eme`, `electronics`, `egd`).
4. Audit and clean/restore the 110 empty `q9_s1`/`q8_s1` short-note stems.
5. Continue recovering or annotating the 305 missing legacy diagram files under `public/img/beu/diagram/`.
