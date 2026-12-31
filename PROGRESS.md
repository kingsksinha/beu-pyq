# BEU PYQ Vault — Progress Log

Last updated: 2026-12-31

## Current Verified Counts

Run `npm test` (or `node scripts/audit_answers.mjs`) to reproduce:

| Metric | Count | Previous | Delta |
|---|---:|---:|---:|
| Examination papers | 508 | 508 | 0 |
| Subjects | 125 | 125 | 0 |
| Total subquestions | 12,738 | 12,738 | 0 |
| Total `src/data/solutions.json` entries | **6,994** | 6,658 | +336 |
| Referenced MCQ answers | **3,731** | 3,731 | 0 |
| Referenced written answers | **3,056** | 2,720 | +336 |
| Referenced but ungraded MCQs | **207** | 207 | 0 |
| Unverified study notes | **0** | 0 | 0 |
| Missing question statements | 110 | 110 | 0 |
| Missing solutions | **5,634** | 5,970 | -336 |

Note: Solutions are academically referenced study solutions, not official BEU answer keys.

## Completed Batches

### Diagram Recovery & UI Polish (current)
- **Recovered `ECE_104402_2024_9B.jpeg`** from `Beuconnect/Beu-pyq-image` for **`sem2_anacom_2024_1_q9_s2`** (Analog Communication, code `104402`, 2024 — cascaded noise networks `NF1=4 dB, G1=15 dB, NF2=6 dB, G2=15 dB`), visually verified pixels, updated `public/data/papers/sem2_anacom_2024_1.json`, and added Node-verified Friis solution (`F = 2.61`, `NF = 4.16 dB`, HTTP-200 Wikipedia citation).
- **`QuestionItem.tsx` (`bfc8e81`):** Replaced blank empty lines for the 110 missing question stems with an honest italic fallback note (zero fabricated text).
- **Verified code collisions NOT wrongly linked:** `CE_101503_2024_7A.jpeg` / `CE_101503_2025_6A.jpeg` (Estimation drawings, not Geotech `101503`), and 4 PDF code collisions in `Beuconnect/beu-pyq-pdfs` (`100201`, `100104`, `100102`, `100105`). `CE_101604_2023_4A.jpeg` was already present locally.

### Parallel Batches 138–141 (`0f36657`) — +335 Verified Year-2 Solutions Across 4 Complete Subjects!
- **Batch 138** (+114): **`sem2_be`** (5/5 papers: `2020_17`, `2020_18`, `2020_19`, `2020_20`, `2021_16`). 48 HTTP-200 citations; Node-verified Gray code, K-map (`F = B' + AC' + A'CD`), RC phase-shift oscillators, carrier densities, Zener `Rmax = 2.5 kΩ`, BJT biasing, cascaded amp, and 3-bit inc/dec XNOR logic. 22 missing-figure prompts (`img/beu/diagram/2nd3rd/*.jpg`) flagged honestly with general methods; 5 source typos noted.
- **Batch 139** (+80): **`sem2_dbms`** (5/5 papers: `2017_67`, `2019_66`, `2020_65`, `2022_64`, `2026_105404`). 44 HTTP-200 citations; Node-verified FD closures, minimal covers, candidate keys, normal forms, conflict-serializability precedence graphs, and B+ tree insertions (`n = 4, 6, 8`). Source typos/schema notes documented cleanly.
- **Batch 140** (+75): **`sem2_cd`** (5/5 papers: `2017_29`, `2018_28`, `2019_27`, `2022_26`, `2023_25`). 36 HTTP-200 citations; left recursion elimination, FIRST/FOLLOW, LL(1)/LR(1) parsing, syntax-directed translation, TAC, and code optimization. 2 missing-content prompts (`2017_29_q8_s1`, `2019_27_q9_s2`) flagged honestly.
- **Batch 141** (+66): **`sem2_ai`** (4/4 papers: `2019_10`, `2020_8`, `2020_9`, `2022_7`). 44 HTTP-200 citations; Node-verified `SEND + MORE = MONEY` (`9567 + 1085 = 10652`), Water Jug `(2, 0)`, primes in `[1, 25]`, resolution/FOL, alpha-beta pruning, and Prolog. Flagged missing premise in `2020_8_q8_s2` and minor prompt typos.
- **MILESTONE:** **11 core Year-2 subjects now 100% done** (`sem2_cn`, `sem2_de`, `sem2_discrete`, `sem2_coa`, `sem2_daa`, `sem2_cpp`, `sem2_analog`, `sem2_be`, `sem2_dbms`, `sem2_cd`, `sem2_ai`)! **6,993 total solutions (3,055 written answers)!**

### Written Batch 137 (`998466b`) — 57 Analog Electronics (`sem2_analog`, 2020 & 2022) Solutions (100% of `sem2_analog`!)
- **Batch 137** (+57): **`sem2_analog_2022_14`** (25/25) & **`sem2_analog_2020_15`** (32/32). Avalanche/Zener breakdown, series reverse-biased diode numerical (90 V & 110 V with/without 10 MΩ shunts), ripple/TUF/PIV/efficiency, HWR capacitor filter, Ebers–Moll model, hybrid-$\pi$ ($f_T = 100\text{ MHz}, r_{b'e} = 500\,\Omega, r_{bb'} = 100\,\Omega$), inverting/non-inverting amp design, fixed-bias stability factors, Miller's theorem, voltage-divider bias Q-point (flagged printed `R1=39k, R2=82k` saturates BJT: `I_C,sat ≈ 4.14 mA, V_CE ≈ 0.2 V, S = 22.51`!), op-amp GBP (`30 kHz, 75`), 3-op-amp instrumentation amp derivation, JFET Shockley (`V_GS = -1.90 V, g_m = 2.31 mS`), CC emitter follower, cascaded gain (`8000 / 78.06 dB`), high-freq emitter follower, $f_T$ numerical (`50 MHz, 250, 5, 0.5`), phase-shift oscillator (`64.97 Hz`), negative feedback (`A_f = 8, 13.98 dB, T = 4`), and bandwidth extension proof. 4 missing-figure prompts (`2022_14 q4_s2, q5_s2, q7_s1, q8_s1`) flagged honestly with exact general formulas.
- **MILESTONE:** **100% completion of `sem2_analog`** (`0` remaining across all 6 papers) — **7th core Year-2 subject done (`sem2_cn`, `sem2_de`, `sem2_discrete`, `sem2_coa`, `sem2_daa`, `sem2_cpp`, `sem2_analog`)!** **6,658 total solutions — crossed `< 6,000` missing solutions (`5,970` left)!**

### Written Batches 135–136 (`2ce7f6a`) — 67 Analog Electronics (`sem2_analog`, 2023–2024) Solutions
- **Batch 135** (+34): **`sem2_analog_2024_100302`** (18/18) & **`sem2_analog_2024_11`** (16/16). BJT differential amplifier, Wien bridge oscillator, 5.1 V Zener regulator design, Schmitt trigger, clamping circuit, MOSFET CLM, triangular wave generator, first-order Butterworth LPF, FWR ripple/PIV, BJT biasing comparison, current mirror, MOSFET $g_m$, Zener/avalanche breakdown, hybrid-$\pi$ model, 30-0-30 V FWR numerical (`24.55 V, 6.03 W, 8.18 W, 73.69%, 10%`), CE characteristics, exact voltage-divider bias, ideal op-amp, R–2R ladder DAC, SAR ADC, JFET, Colpitts & RC phase-shift oscillators, D-MOSFET, Class-A/B power amplifiers (`25%/50%/78.5%`). 3 missing-figure prompts (`q2_s2`, `q4_s2`, `q6_s2`) flagged honestly with general methods.
- **Batch 136** (+33): **`sem2_analog_2023_12`** (25/25) & **`sem2_analog_2023_13`** (8/8). FWR advantages, diode equation, CB/CE/CC configs, stability factor, MOSFET classification, pinch-off, slew rate, instrumentation amplifier, p–n junction depletion layer, HWR, BJT $\alpha/\beta$ numerical (`6.38 mA, 0.9969, 319`), CE hybrid model, E-MOSFET, FET small-signal model, oscillator frequency stability, differential amplifier configs, active LPF design, MOS switch, op-amp block diagram, series clipper, BJT vs FET, ZCD & precision rectifier, Hartley oscillator, voltage-series/shunt/current-series feedback, current mirror transfer ratio, and multistage bandwidth.
- **Remaining in `sem2_analog`:** `sem2_analog_2022_14` (25) & `sem2_analog_2020_15` (32) = 57 remaining!

### Written Batches 132–134 (`c979d95`) — 97 Object-Oriented Programming / C++ (`sem2_cpp`, 2013–2024) Solutions (100% of `sem2_cpp`!)
- **Batch 132** (+30): **`sem2_cpp_2024_100313`** (16/16) & **`sem2_cpp_2022_55`** (14/14). OOP vs procedural, loop comparisons & Fibonacci, overloaded `area()`, `std::string` operations, `struct` vs `class`, constructors/destructors (`Account`), operator overloading (`Complex` `+`/`-`, unary `-`), function template `maximum()`, virtual base class (diamond problem), single/multiple inheritance, abstract class & pure virtual functions (`BEU Patna`), `void*`, pointer-to-member-function, array/pointer arithmetic, exception handling & stack unwinding, downcasting safety, access modifiers, friend functions, dangling pointers, and base-member hiding.
- **Batch 133** (+26): **`sem2_cpp_2020_56`** (26/26). File input (`ifstream::open`), derived classes, access protection, abstract class vs interface, `catch`, multiple outputs via reference, mutators, default constructor, multiple inheritance, compile-time vs run-time polymorphism, name reversal, 4-function calculator, duplicate-filtering array, file character count, dynamic binding, `Circle` & `BankAccount` (10 customers), dynamic init, overloaded `==`, `protected` vs `private`, hierarchical inheritance, `maxOfThree` template, class templates + inheritance, and exception restrictions (`throw(...)` vs `noexcept`).
- **Batch 134** (+41): **`sem2_cpp_2020_57`** (26/26) & **`sem2_cpp_2013_58`** (15/15). `void*` vs typed pointers, operator precedence, avoiding `goto`, `::` scope resolution, multilevel inheritance, currency converter, CLI factorial, `zeroSmaller`, word replacement, `new/delete` vs `malloc/free`, series `∑(1/k)^k ≈ 1.29128583`, validated `Rectangle`, base ctor initializer list, why `operator=` cannot be friend, `minVal` template, C-string vs `std::string`, char frequency, STL & `std::count`, sync vs async exceptions, multiple `catch`, streams (`put`/`get`/`width`/`getline`/`fill`), array of pointers sum, `this` pointer, virtual functions, friend function, and type conversions.
- **MILESTONE:** **100% completion of `sem2_cpp`** (`0` remaining across all 5 papers) — **6th core Year-2 subject done (`sem2_cn`, `sem2_de`, `sem2_discrete`, `sem2_coa`, `sem2_daa`, `sem2_cpp`)!** **6,534 total solutions (2,596 written answers)!**

### Written Batches 130–131 (`e8733de`) — 89 Design & Analysis of Algorithms (`sem2_daa`, 2018–2026) Solutions (100% of `sem2_daa`!)
- **Batch 130** (+36): **`sem2_daa_2026_105403`** (18/18) & **`sem2_daa_2025_105402`** (18/18). Recursion tree (`Θ(n log n)`), asymptotic notations, Merge vs Quick Sort, bottom-up max-heap (`[33,28,25,15,7,12,18]`), fractional knapsack (`240` & `260`), job sequencing (`[J3,J1,J5], 142`), LCS (`ABCBDAB, BDCABA` → `4`), bin-packing, BFS/DFS, Bellman–Ford (`S:0,A:4,B:2,C:5` & matrix from 3: `6,7,0,5,3`), Matrix Chain (`2,173, ((F1(F2(F3F4)))F5)`), 5-city Held–Karp TSP (`85, 1→2→4→5→3→1`), Master theorem (`Θ(n^{log_2 3})`), Kruskal, Dijkstra, DP Fibonacci, P/NP/NPC/Cook–Levin, and Huffman/heuristics.
- **Batch 131** (+53): **`sem2_daa_2023_59`** (16/16), **`sem2_daa_2022_60`** (9/9), **`sem2_daa_2020_61`** (7/7), **`sem2_daa_2019_62`** (10/10), **`sem2_daa_2018_63`** (11/11). Huffman tree (`WPL = 778 bits`, avg `3.05`), `T(n)=2T(√n)+log n = Θ(log n log log n)`, MCM (`2,200` & `2,060`), job seq (`23`), KMP, N-Queens, Max-Flow Min-Cut, `T(n)=√n T(√n)+n = Θ(n log log n)`, activity selection proof, Strassen (`Θ(n^{log_2 7})`), Order-Statistic BST (17th smallest `38`, rank of `28` = `14`), shifted Counting Sort, DAG shortest path `O(V+E)`, and Held–Karp vs Greedy TSP. Missing graph figures flagged honestly.
- **MILESTONE:** **100% completion of `sem2_daa`** (`0` remaining across all 7 papers) — **5th core Year-2 subject done (`sem2_cn`, `sem2_de`, `sem2_discrete`, `sem2_coa`, `sem2_daa`)!** **6,437 total solutions (2,499 written answers)!**

### Written Batches 127–129 (`a1462c0`) — 105 Computer Organization & Architecture (`sem2_coa`, 2017–2026) Solutions (100% of `sem2_coa`!)
- **Batch 127** (+34): **`sem2_coa_2026_105401`** (18/18) & **`sem2_coa_2025_105401`** (16/16). Functional blocks, RTL execution, signed representations, Booth `(+5)×(-3) = 11110001 (-15)`, restoring division `1101÷0011 = 0100 R 0001`, RCA vs CLA, hardwired vs microprogrammed CU, I/O modes & DMA, privileged ops, pipelining/hazards, cache coherency (MESI), direct-mapped cache addr `37` (`Line 1, Word Offset 1, Tag 1`), addressing modes, IEEE 754, x86, SRAM vs DRAM, USB, superscalar, and memory interleaving.
- **Batch 128** (+38): **`sem2_coa_2024_46`** (12/12), **`sem2_coa_2023_47`** (14/14), **`sem2_coa_2022_48`** (12/12). Pipeline speedup (`4.76`), 4-way set-associative cache (`TAG 20, SET 7, Offset 5`), direct-mapped cache final state (`L0:24..L7:63`), Booth `20×(-19) = 111010000100 (-380)`, stage-delay throughput (`+33.33%`), 10's complement `72530-13250 = 59280`, x86 DAA, MIPS/speedup (`625 / 2000 MIPS, 3.20×`), RISC register windows, 20-bit control word, and Amdahl effective MIPS derivation.
- **Batch 129** (+33): **`sem2_coa_2019_49`** (16/16) & **`sem2_coa_2017_50`** (17/17). CPU perf equation, paging/TLB, daisy-chaining vs polling vs independent arbitration, autoincrement/autodecrement, 32 × 16:1 MUX bus (4 select lines), IEEE 754 `+46.25 = 0x42390000`, SIMD array processors, DMA cycle-stealing slowdown (`0.12%`), von Neumann bottleneck, page faults, and ROM expansion (flagged omitted chip size cleanly).
- **MILESTONE:** **100% completion of `sem2_coa`** (`0` remaining across all 7 papers) — **4th core Year-2 subject done (`sem2_cn`, `sem2_de`, `sem2_discrete`, `sem2_coa`)!** **6,348 total solutions (2,410 written answers)!**

### Written Batches 124–126 (`cb9c019`) — 119 Discrete Mathematics (`sem2_discrete`, 2015–2025) Solutions (100% of `sem2_discrete`!)
- **Batch 124** (+34): **`sem2_discrete_2025_105304`** (18/18) & **`sem2_discrete_2024_77`** (16/16). Induction telescoping sum, recurrence (`-(5/3)2^n + (3/2)3^n + (1/6)5^n`, verified!), lattice LUB/GLB, Lagrange's theorem & `A4` counterexample, abelian group `(R*, ab/2)`, max edges `(n-k)(n-k+1)/2`, Euler graph iff, dual poset, `(gof)^-1`, quantifiers, relation inverse/complement, Euclidean GCD (`30, 2`), non-planarity of `K5`, and `(xy)^2 = x^2y^2` commutativity (unital). Flagged non-tautology typo on `2025_105304 q6_s2` with exact counterexample `(T,F,F)`.
- **Batch 125** (+46): **`sem2_discrete_2023_78`** (11/11), **`sem2_discrete_2022_79`** (19/19), **`sem2_discrete_2019_80`** (16/16). Cantor diagonal argument, division algorithm, sum of cubes, pie-throwing induction, Bernoulli inequality, baseball & Erdős–Szekeres Pigeonhole proofs, minimax pseudocode, spanning-tree basis exchange, PDNF/PCNF (`Σm(0,7)` / `ΠM(1..6)`), 7 Boolean relation matrices (all verified in Node!), Hasse diagram of `P({a,b,c})`, order-3 cyclic groups, subgroup test, `Z[√2]` integral domain, and tree `n-1` edges. Flagged `2^n` typo (true count `n^2`) on `2019_80 q3_s2`!
- **Batch 126** (+39): **`sem2_discrete_2018_81`** (14/14), **`sem2_discrete_2016_82`** (15/15), **`sem2_discrete_2015_83`** (10/10). Function commutativity, concentric-circle equivalence classes, logical equivalence tautology, non-standard ring `(Z, ∘, *)`, cyclic groups mod 5 & 7, relation compositions (verified in Node!), inclusion–exclusion (`34` no-fault cars, `106` none / `60` CS-only), Whitney inequality, radical ideal `√I` (flagged commutative ring & `rn→r^n`), Boolean ring `P(X)`, binary tree `n0 = n2 + 1`, and odd-degree connectivity. Missing graph figures flagged honestly.
- **MILESTONE:** **100% completion of `sem2_discrete`** (`0` remaining across all 8 papers) — **3rd core Year-2 subject done (`sem2_cn`, `sem2_de`, `sem2_discrete`)!** **6,243 total solutions (2,305 written answers)!**

### Written Batches 121–123 (`f1e5844`) — 116 Digital Electronics (`sem2_de`, 2020–2026) Solutions (100% of `sem2_de`!)
- **Batch 121** (+36): **`sem2_de_2026_103401`** (18/18) & **`sem2_de_2025_100403`** (18/18). K-map & Quine–McCluskey (`B'C' + CD' + A'BD`), self-starting T-FF counters (`0→2→3→6→5→0` and `0→1→3→7→6→4→0`, all states verified in Node!), Hamming `1011011 → 1011010 (1010)`, dual-slope ADC proof, universal gates, PAL fuse map, CAM, 8-bit 1's/2's complement (`45-29 = 16`, `29-45 = -16`), 8:1/4:1 MUX, TTL Schottky NAND, race-around/master-slave, PLA, CMOS, 3×8 adder, BCD→Excess-3, and weighted-resistor DAC.
- **Batch 122** (+42): **`sem2_de_2024_72`** (24/24) & **`sem2_de_2023_73`** (18/18). `2ABC + 98F2 = C3AE`, 255 2:1 MUXes, 2's comp `0100101`, XNOR via 5 NANDs, 8:3 encoder, PISO shift register, R–2R ladder DAC, 3-bit flash ADC, 5-variable K-map (`D'E' + C'E' + ABC' + B'CDE`, verified across all 32 rows!), 10-bit ADC `9.78 mV`, `F52F → F530`, BCD→7-segment, `f(P,Q,R,S) = P'R' + QR' + P'QS`, and Mod-6 counter.
- **Batch 123** (+38): **`sem2_de_2023_74`** (22/22) & **`sem2_de_2020_75`** (16/16). `108.025 → 1101100.0000(0110)_2`, `F = A' + BC` (2-NAND), Mod-9 sync T-FF counter (`T3=Q3+Q2Q1Q0, T2=Q1Q0, T1=Q3'Q0, T0=Q3'`, verified!), `16×8` CAM from `8×2` chips (8 chips), 6-bit DAC step `158.7 mV`, static CMOS networks, and flagged invalid octal `(168.16)_8` plus missing waveform/diagram items honestly.
- **MILESTONE:** **100% completion of `sem2_de`** (`0` remaining across all 6 papers)! **6,124 total solutions (2,186 written answers)!**

### Written Batches 118–120 (`fda9661`) — 128 Computer Networks (`sem2_cn`, 2015–2026) Solutions (Crossed 6,000!)
- **Batch 118** (+37): **`sem2_cn_2026_105406`** (18/18) & **`sem2_cn_2023_40`** (19/19). OSI 7 layers, star/mesh, impairments, PCM/DM, coaxial cable, circuit vs packet, flow/error control, FDMA/TDMA/CDMA, IPv4 header, ARP, TCP 3-way handshake, QoS, DNS, SMTP/POP3, Slotted ALOHA (`5p(1-p)^4`), Selective Repeat (`W_S = 17`), Link-State & DV count-to-infinity, VLSM (`80.70.56.0/21` → 320 unallocated), IPv4 fragmentation (`1480/1480/1040`, offsets `0/185/370`), leaky vs token bucket, HTTP vs FTP, Hamming, DHCP, Telnet.
- **Batch 119** (+50): **`sem2_cn_2019_41`** (12/12), **`sem2_cn_2018_42`** (15/15), **`sem2_cn_2017_43`** (23/23). IP vs MAC, end-to-end error control, 4-link delay (`0.8 s`), 32-bit Hamming (`r = 6`, 38-bit), exponential backoff, AIMD, classful IPv4, P2P, OSPF, IMAP vs POP3, fiber modes, Go-Back-N, 2D parity (`4×7` exact), Fast Ethernet, ICMP, L2 switching, bridges, BGP.
- **Batch 120** (+41): **`sem2_cn_2016_44`** (16/16) & **`sem2_cn_2015_45`** (25/25). Stop-and-Wait (`320 B`), TCP AIMD (`6 / 7 MSS`), Class B subnetting (`64 / 62, 1022 hosts`), L3/L2 visits (`4 / 6`), IPv4 frag offset/bytes (`2400–2759`, frag 3 `1444 B, offset 370`), async vs sync rates (`800 / 1090.91 bps`), token bucket burst (`1.6 s`), RIP fixes, FTP 2-connections, STP, Gigabit Ethernet, IPv4 header checksum, OSPF link types, and TCP 32-bit wrap time (`2,147.48 s` / `35.79 min`).
- **MAJOR MILESTONE:** Crossed **6,008 total verified solutions** (**2,070 written answers**) and **100% completion of `sem2_cn`** (first core Year-2 subject done!)!

### Written Batches 115–117 (`6b98931`) — 186 Engineering Chemistry (2020–2026) Solutions (100% of `che` & **100% of ALL Year 1!**)
- **Batch 115** (+48): **`sem1_che_2025_9`** (6/6), **`sem1_che_2025_16`** (15/15), **`sem1_che_2024_23`** (13/13), **`sem1_che_2024_34`** (14/14). VSEPR & Bent's rule, metal carbonyls (`Ni(CO)4`), Beer–Lambert & NMR, boiler troubles/internal treatment, silicones/Buna-S/epoxy/Bakelite, Diels–Alder & aspirin, MOT (`N2`/`O2`), CFT octahedral/tetrahedral, IR/fluorescence, van der Waals, HSAB, epoxide ring opening, `T > 254.34 K`, water hardness (`7 / 12 / 19 ppm`), lime–soda (`2.413 / 2.434 kg`).
- **Batch 116** (+60): **`sem1_che_2026_100215`** (18/18), **`sem1_che_2024_59`** (20/20), **`sem1_che_2022_60`** (22/22). Photoelectric/uncertainty, corrosion, fuel cells, UV–Vis solvent shift, EDTA (`184.59 / 147.67 / 36.92 ppm`), HF vibration (flagged `-14` exponent typo), NaCl (`μ = 2.305e-26, I = 1.284e-45`), CO force constant (`1858 N/m`), NMR shifts (`90 / 600 Hz`), NH3 vdW (`945.95 kPa`), adiabatic compression (`520.82 K, +19.26 kJ`), and back-titration hardness (`150 ppm`).
- **Batch 117** (+78): **`sem1_che_2021_61`** (23/23), **`sem1_che_2021_62`** (25/25), **`sem1_che_2020_63`** (30/30). `BF3`/`ClF3`/`NF3`, `Cr3+`/`Cu+`/`Mn2+`, `B2`/`NO`/`O2±`, O–H IR (`3723.6 cm^-1`), HCl bond length (`128.9 pm`), lime–soda (`346.21 / 212.00 kg`), EDTA (`312.5 / 208.33 / 104.17 ppm`), Clausius–Clapeyron (`90.0°C`), entropy of mixing (`3.13 J/K`), van't Hoff (`-71.07 kJ/mol, -22.44 kJ/mol, -52.58 J/K·mol`), uncertainty mass (`1.01e-6 kg`), electron KE (`652.8 eV`), and racemic resolution. Missing OCR sub-item lists explicitly flagged without fabricating prompts.
- **HISTORIC MILESTONE:** **100% of ALL 106 First-Year B.Tech (`sem1_*`) papers across ALL 14 subjects (`iwd`, `pp`, `pps`, `math1`, `math2`, `phy`, `bee`, `electronics`, `egd`, `eme`, `eng`, `mechanics`, `wp`, `che`) are now completely solved — `0` remaining non-empty questions!** **5,880 total solutions (1,942 written answers)!**

### Written Batches 111–114 (`a9733f9`) — 174 Workshop & Manufacturing Practices (2019–2026) Solutions (100% of `wp`!)
- **Batch 111** (+36): **`sem1_wp_2025_5`** (2/2), **`sem1_wp_2025_7`** (5/5), **`sem1_wp_2025_18`** (16/16), **`sem1_wp_2024_28`** (13/13). Hexagonal box & funnel sheet-metal layouts, workshop safety, joining classification, eye-nail casting, hot vs cold working, forging vs extrusion, rolling, AM vs CNC, carpentry joints/seasoning, injection moulding, glass cutting, arc vs gas welding, brazing vs soldering, flux/HAZ, patterns, moulding sands, and fitting files.
- **Batch 112** (+54): **`sem1_wp_2024_38`** (18/18), **`sem1_wp_2026_100206`** (18/18), **`sem1_wp_2026_100211`** (18/18). Casting vs machining/forming, FSW, mortise & tenon, thermoplastics vs thermosets, vernier/micrometer/SWG, shop safety suites, wood lathe, oxy-acetylene flames, match-plate/gated patterns, and foundry tools.
- **Batch 113** (+49): **`sem1_wp_2023_80`** (14/14), **`sem1_wp_2022_81`** (17/17), **`sem1_wp_2021_82`** (18/18). Plant/foundry shop layout, pattern allowances, casting & forging & welding defects, centre lathe, quick-return shaper mechanism, spring hammer, hem vs seam, FDM 3D printing, 3-jaw vs 4-jaw chuck, DCEN/DCEP polarity, steel/alloy classification, and glass moulding.
- **Batch 114** (+35): **`sem1_wp_2019_83`** (17/17), **`sem1_wp_2019_84`** (18/18). Jack plane, spokeshave, router plane, hand taps (taper/plug/bottoming), sine bar ($\sin\theta = h/L$), minimum flange length, sheet-metal seams, runner/riser/gating, machine vs machine tool, and welding positions. All Wikipedia URLs verified HTTP 200.
- **MILESTONE:** **100%** of all non-empty questions across **13 first-year subjects: `iwd`, `pp`, `pps`, `math1`, `math2`, `phy`, `bee`, `electronics`, `egd`, `eme`, `eng`, `mechanics`, and `wp`!** **5,694 total solutions (1,756 written answers)! Only `che` (186 remaining) left in Year 1!**

### Written Batches 108–110 (`8290682`) — 107 Engineering Mechanics (2020–2024) Solutions (100% of `mechanics`!)
- **Batch 108** (+39): **`sem1_mechanics_2024_26`** (11/11) & **`sem1_mechanics_2024_36`** (28/28). Virtual work, resolved parts, race-car acceleration (`6.61 s`), cone+hemisphere upright limit (`h = √3 r`), hollow sphere MOI, rolling disc proof, conservative/polar/Euler laws, effective potential orbits, orbital speed change (`-2.41%`), disc `L = 2.5`, torque `-2.5 N·m`, SSB SFD/BMD (`R_A = 6.67, R_B = 3.33, M_max = 13.33 kN·m`), shaft torsion (`35.37 MPa, 1.69°`), generalized Hooke's law, Coriolis, Foucault, strain hardening, and Castigliano. Explicitly flagged missing figures (`2024_26 q2_s1`, `q3_s1`) and missing rod length (`2024_36 q6_s2`).
- **Batch 109** (+25): **`sem1_mechanics_2023_76`** (15/15) & **`sem1_mechanics_2022_77`** (10/10). Rotation matrices, rotating-frame Coriolis derivation, equipotential perpendicularity, path independence & `W = +8`, damped/forced oscillators & resonance, MOI tensor & principal axes, Euler's equations, CM angular momentum decomposition, freight cars (`F/3, 2F/3`), and Node-verified cross products (`|L| = 389.40`, `|τ| = 259.60`). Flagged omitted `ω0` symbol (`2023_76 q7_s2`) and unit typo (`2022_77 q2_s1`).
- **Batch 110** (+43): **`sem1_mechanics_2021_78`** (23/23) & **`sem1_mechanics_2020_79`** (20/20). Euler angles, virial theorem, Foucault at equator/pole, RLC oscillatory check (`R_crit = 894.43 Ω`), pendulum (`1.42 s`), radial vanishing (`β = ±ω`), swinging truck door (`ω = √(3A/w)`), cylindrical/spherical elements, Kepler→Newton, flying saucer stability, rolling hoop (`√2 Ω`), log decrement (`4.7124`), LC freq (`355.88 Hz`), Stokes' theorem, spherical shell potential, zero-potential sphere (`x²+y²+z² = 36`), and turntable rod SHM. All numericals Node-verified; all Wikipedia URLs HTTP 200.
- **MILESTONE:** **100%** of all non-empty questions across **12 first-year subjects: `iwd`, `pp`, `pps`, `math1`, `math2`, `phy`, `bee`, `electronics`, `egd`, `eme`, `eng`, and `mechanics`!** **5,520 total solutions (1,582 written answers)!**

### Written Batches 106–107 (`b5c4ce`) — 97 Communicative English (2021–2026) Solutions (100% of `eng`!)
- **Batch 106** (+46): **`sem1_eng_2025_10`** (9/9), **`sem1_eng_2025_19`** (11/11), **`sem1_eng_2024_24`** (14/14), **`sem1_eng_2024_35`** (12/12). Articles (AI in campus learning, sustainable engineering), MoM, LinkedIn post, analytical essays (engineering ethics, time management, renewable energy), Francis Bacon (*Of Studies*), O. Henry (*The Last Leaf*), John Donne (*The Sun Rising*), cover letters/resumes/complaint & apology letters, MTI/IPA, GD & interview prep, Hackathon & industrial visit reports, 7 Cs, coherence vs cohesion, Indianisms/redundancies, soft skills, and email etiquette. Flagged missing final instruction lines on `2024_24 q2_s1`, `q3_s1`, `q5_s1` honestly while providing exam-standard drafts.
- **Batch 107** (+51): **`sem1_eng_2026_100216`** (14/14), **`sem1_eng_2023_66`** (8/8), **`sem1_eng_2022_67`** (7/7), **`sem1_eng_2022_68`** (8/8), **`sem1_eng_2021_69`** (7/7), **`sem1_eng_2021_70`** (7/7). Cover vs job application letter, ATS resume, Zero Plastic Campus report, National Innovation Scholarship letter, phonetics vs phonology & IPA, EQ leadership, TALL/CALL, paralinguistics, GD vs debate, blended learning, effective vs ineffective feedback, cheque stop-payment & purchase-order letters, letters to editor, and short notes. All new citation URLs verified HTTP 200.
- **MILESTONE:** **100%** of all non-empty questions across **11 first-year subjects: `iwd`, `pp`, `pps`, `math1`, `math2`, `phy`, `bee`, `electronics`, `egd`, `eme`, and `eng`!** **5,413 total solutions (1,475 written answers)!**

### Lint Cleanup (`32c8426`) — 0 Warnings, 0 Errors
- Fixed all 14 pre-existing `oxlint` warnings across `scripts/audit_math_formatting.cjs`, `scripts/extract_data.cjs`, `scripts/verify_app.cjs`, `src/utils/formatters.ts`, `src/context/ThemeContext.tsx`, `src/pages/BookmarksPage.tsx`, `src/pages/HistoryPage.tsx`, `src/pages/PracticeModePage.tsx`, and `src/components/search/SearchModal.tsx`.

### Written Batch 105 (current) — 54 Elements of Mechanical Engineering (2014–2015) Solutions (100% of `eme`!)
- **`sem1_eme_2014_93`** (18/18), **`sem1_eme_2015_91`** (18/18), **`sem1_eme_2015_92`** (18/18): Polytropic compression (`n = 1.337`, `W = -11.88 kJ`), 4-cyl 2-stroke engine bore/stroke (`62.04 mm / 93.05 mm`; flagged missing CV), constant-volume air heating (`Q = 323.55 kJ`, `P2 = 428.84 kPa`), steam heating (~`120 kJ/kg`), Janata biogas plant, wind turbines, impulse & compounded steam turbines, Bell–Coleman & VAR cycles, economiser, blast furnace vs cupola, Fe–Fe₃C diagram, hydel surge tank & draft tube, moderator & control rods, and TR/COP. Flagged missing `v2` on `2015_91 q3_s1` honestly without fabricating.
- **MILESTONE:** **100%** of all non-empty questions across **10 first-year subjects: `iwd`, `pp`, `pps`, `math1`, `math2`, `phy`, `bee`, `electronics`, `egd`, and `eme`!** **5,316 total solutions (1,378 written answers)!**

### Written Batch 104 (`359e255`) — 39 Elements of Mechanical Engineering (2016, 2025, 2026) Solutions
- **`sem1_eme_2026_100204`** (17/17), **`sem1_eme_2025_4`** (2/2), **`sem1_eme_2016_90`** (20/20): Renewable/non-renewable & biomass, thermodynamic system/equilibrium, isothermal + isobaric compression work (`-6.24 - 4.50 = -10.74 kJ`), boilers (fire/water tube, mountings vs accessories, IBR, circulation, water-level indicator), VCR vs VAR, air-conditioning, closed-cycle gas turbine, Otto cycle efficiency derivation, 2-stroke vs 4-stroke, nuclear/thermal/hydro power plants, ferrous vs non-ferrous, carbon steels, hardness/strength/toughness/resilience, annealing/quenching/tempering, and case-hardening. All 28 Wikipedia citation URLs verified HTTP 200.

### Written Batch 103 (`aac9b9a`) — 51 Engineering Graphics & Design (2019–2022) Solutions (100% of `egd`!)
- **`sem1_egd_2019_75`** (8/8), **`sem1_egd_2020_74`** (18/18), **`sem1_egd_2021_73`** (8/8), **`sem1_egd_2022_71`** (9/9), **`sem1_egd_2022_72`** (8/8): Point/line projections (`d=50 mm`, `x=y=z=34.64 mm`, `TL=84.85 mm`), rhombus square tilt (`53.13°`), cube diagonal, hexagonal prism cross hole, sectioned cone, Catmull–Rom surface of revolution (`(3.0625, 1.0313, 1.7862)`), ISI sheet sizes, lettering/dimensioning, comparative miles/km scale (`16 cm / 14.92 cm`), ellipse directrix-focus & arcs-of-circles, tilted cycloids, square pyramid frustum (`154.11 / 77.06 mm`), transition piece triangulation, and isometric cones/frusta. Missing-figure items explicitly noted without fabricating dimensions.
- **MILESTONE:** **100%** of all non-empty questions across **9 first-year subjects: `iwd`, `pp`, `pps`, `math1`, `math2`, `phy`, `bee`, `electronics`, and `egd`!** **5,223 total solutions (1,285 written answers)!**

### Written Batch 102 (`387f272`) — 32 Engineering Graphics & Design (2024–2026) Solutions
- **`sem1_egd_2026_100217`** (9/9), **`sem1_egd_2025_15`** (4/4), **`sem1_egd_2025_11`** (2/2), **`sem1_egd_2024_33`** (7/7), **`sem1_egd_2024_25`** (10/10): Diagonal scales (`127 mm` for 5 yd, `125 mm` for 500 m), ellipse foci (`42.43 mm`), hypocycloids (`72°`, `102.86°`), line projections (`TL = 76.16 mm`, `θ = 38.0°`, `φ = 31.4°`), profile-plane line, hexagonal/pentagonal planes & solids, cone development (`141.81°`), regular heptagon (`s = 52.07 mm`), AutoCAD command sequence, CAD layers, and planar projection theory. Missing-figure items explicitly note the missing reference figure and provide exact construction steps without fabricating dimensions. All 12 Wikipedia URLs verified HTTP 200.

### Written Batch 101 (`463222d`) — 47 Basic Electronics (`2020_57` & `2020_58`) Solutions (100% of `electronics`!)
- **`sem1_electronics_2020_57`** (24/24) & **`sem1_electronics_2020_58`** (23/23): CB/JFET/CE fundamentals, Wien bridge & Colpitts oscillators, Zener regulator range (`I_L = 8–40 mA`, `R_L = 250 Ω–1.25 kΩ`, `P_Zmax = 320 mW`), dual clippers, SCR power control, 3-stage cascaded feedback amp (`A_fb = 9.90`, `BW_fb = 51.49 MHz`), sweep generator, voltage-shunt/follower/adder op-amps, Barkhausen criteria, cell splitting, Gray code (`101001010`), Zener currents (`I_L = 4.17 mA`, `I_Z = 10.83 mA`), K-map minimization (`B' + AC' + A'CD`, verified across all 16 truth-table rows in Node!), IC 555 Schmitt trigger, RC phase-shift oscillator (`2.41 kHz`), X–Y to J–K flip-flop (`J = X'`, `K = Y'`), race-around condition, priority encoder, and microcontroller block diagram. Missing-diagram items (`57_q4_s1`, `57_q4_s2`, `58_q1_s10`, `58_q3_s2`) explicitly noted without fabricating values.
- **MILESTONE:** **100%** of all non-empty questions across **8 first-year subjects: `iwd`, `pp`, `pps`, `math1`, `math2`, `phy`, `bee`, and `electronics`!** **5,140 total solutions (1,202 written answers)!**

### Written Batch 100 (`a0df188`) — 42 Basic Electronics (`2020_55` & `2020_56`) Solutions
- **`sem1_electronics_2020_55`** (26/26) & **`sem1_electronics_2020_56`** (16/16): Filter/regulator basics, Zener & avalanche breakdown, LED, CB derivation (`I_C = 3.992 mA`), stability factor derivation for voltage-divider bias, FET, h-parameter model, CE amplifier, coupling/bypass caps, RC phase-shift & LC oscillators, voltage-series feedback, integrator, diff amp, CMRR/SR/virtual ground, p-Si minority density (`32 electrons / 5×10^9 holes`), bridge rectifier (`V_dc = 63.66 V`), Zener `R_max = 2.5 kΩ`, `α = 0.9958 / β = 239`, e-MOSFET Q-point (`4.97 mA, 5.99 V`), collector-to-base bias (`1.99 kΩ, 129 kΩ`), feedback `β = 1/300`, photodiode, and SCR. All numericals verified in Node; all new URLs verified HTTP 200.

### Written Batch 99 (`930d80d`) — 31 Basic Electronics (2024–2026) Solutions
- **`sem1_electronics_2026_100209`** (18/18) & **`sem1_electronics_2024_54`** (13/13): Enhancement MOSFET, op-amp integrator & non-inverting amp & zero-crossing detector, base conversions (`(1230)_4 = 108`, `(12.0625)_10 = 1100.0001_2`, `(0.513)_10 = 0.406517_8`), JFET `V_GS = -2 V` & Shockley equation, 1's/2's complement subtraction (`4929`, `-980`), intrinsic vs extrinsic, Zener vs avalanche breakdown, clampers, Zener regulator, CB/CE/CC comparison, Q-point/load line, center-tapped full-wave rectifier, capacitor filter, LED/photodiode/solar cell, universal gates & 4-NAND XOR, drift & diffusion currents. Missing-diagram questions (`2024_54 q5_s2`, `q7_s2`) explicitly noted without fabricating values. All 18 Wikipedia citation URLs verified HTTP 200.

### Written Batches 97–98 (`5e39d3d`) — 62 Engineering Mathematics-1 (2020–2023) Solutions (100% of `math1` & Crossed 5,000 Total!)
- **`sem1_math1_2023_39`** (16/16), **`sem1_math1_2022_40`** (16/16), **`sem1_math1_2021_41`** (15/15), **`sem1_math1_2020_42`** (15/15): Beta/Gamma integrals (`1/15015`, `π ln 2`, `π/(2√ab)`, `π/(8√2)`), Rolle/MVT (`b=-5, c=8`), Taylor expansions & remainder bounds, Fourier series ($\pi^2/6$ deduction), linear systems, Cayley–Hamilton reductions (`598A - 188I`, `A + 5I`, and Node-verified 3×3 `A^3 - 5A^2 + 6A - 5I = 0` & `A^3 + (a^2+c^2-b^2)A - 2abc I = 0`), eigenvalues/eigenvectors (`5,-3,-3` and `8,2,2`), tangent planes, and Lagrange optimization (`2/(3√3)`). Flagged OCR/printed anomalies (`2022_40 q2_s2`, `q8_s2`, `q9_s2(ii)`).
- **MAJOR MILESTONE:** **5,020 total solutions** (**1,082 written**, **3,731 graded MCQs**, **207 ungraded MCQs**) and **100% completion across 7 first-year subjects: `iwd`, `pp`, `pps`, `math1`, `math2`, `phy`, and `bee`!**

### Written Batch 96 (`21f9394`) — 28 Engineering Mathematics-1 (`2024_32`) Solutions (Crossed 1,000 Written!)
- **`sem1_math1_2024_32`** (28/28): Continuity of $\sin^2 x$, Rolle's theorem cusp check (`q1_s2`), comparison test, $\Gamma(-5/2)=-8\sqrt{\pi}/15$, period $2L/|n|$, linear independence (`det = 2`, verified), spectral radius (`1`), orthogonal $\det=\pm 1$, MVT (`2 ± 2/√3`), extrema (`-26, -8, -10`), parabola evolute (`27ay^2 = 4(x-2a)^3`), $\int_0^{\pi/2}\sqrt{\tan\theta}\,d\theta = \pi/\sqrt{2}$, radius of convergence (`1`), Taylor expansion about `x=2`, half-range sine series of $\pi-x$, Cramer's rule (`1, -1, 2`), singular matrix check (`R3 = R1 + R2`, `det = 0`, no inverse!), subspace dimension/basis, nullity (`1`), eigenvectors, and 3×3 diagonalization (`5, -3, -3`). All matrix calculations verified in Node.
- **Milestone:** **1,020 referenced written answers** (up from 547)!

### Written Batch 95 (`98f7b14`) — 28 Engineering Mathematics-1 (2024) Solutions
- **`sem1_math1_2024_29`** (14/14) & **`sem1_math1_2024_30`** (14/14): Vector space vs subspace, rank/row/column space, Cayley–Hamilton, Jacobian, Gauss–Jordan inverse, Hermitian/Skew-Hermitian/Unitary, Rank–Nullity proof, eigenvalues/eigenvectors, Rolle's theorem, Beta–Gamma relation, two-variable Taylor series, double/polar integrals, $\Gamma(n+1)=n!$, solid of revolution, $\int_0^\infty e^{-ax}\sin bx\,dx = b/(a^2+b^2)$, L'Hôpital limit (`1/3`), absolute extrema (`25` / `5`), Alternating Series Test (conditional convergence), Maclaurin series, Fourier sine series, 3×3 matrix inverse (`det = 1`, verified in Node), symmetric diagonalization, saddle point `(0,0)`, Lagrange constraint note (literal `x^2 - 9 = 0` unbounded vs circular `±3√5`), and Integral Test (`p > 1`). All 17 new Wikipedia citation URLs verified HTTP 200.

### Written Batch 94 (`9c2df9d`) — 38 Basic Electrical Engineering (2021) Solutions (100% of `bee`!)
- **`sem1_bee_2021_88`** (23/23) & **`sem1_bee_2021_89`** (15/15): Self-inductance (`55.13 mH`), complex impedance/power (`13.70-j3.20 Ω`, `2250 W`), Q-factor, 3-phase star/delta (`1.458 A / 127.62 W` and `4.375 A / 382.87 W`), admittance conversion (`12+j16 Ω` series, `33.33 / 25 Ω` parallel), transformer core loss scaling (`1300 / 1400 / 2700 W`), primary induced emf (`965.21 V`), 6-pole IM efficiency (`83.76%`), magnetic ring flux (`0.314 mWb`), force on conductor (`0.625 N`), shunt resistor (`6 Ω`), 4-pole lap DC motor torque/power (`1909.86 N·m`, `116.23 kW`), 4-pole IM output & rotor loss (`30.16 kW`, `1350.88 W`), synchronous vs induction comparison, CCA, earthing, and DC series motor no-load runaway. Flagged inconsistent printed data on `88_q3_s1`, missing stator loss on `89_q7_s1`, and missing circuit figures on `89_q2_s1/s3`.
- **Milestone:** **100%** of all non-empty questions across **`iwd`, `pp`, `pps`, `math2`, `phy`, and `bee`** are now solved! **4,902 total solutions!**

### Written Batch 93 (`7fd1e3e`) — 39 Basic Electrical Engineering (2022–2023) Solutions
- **`sem1_bee_2023_85`** (17/17), **`sem1_bee_2022_86`** (10/10), **`sem1_bee_2022_87`** (12/12): KCL/KVL, superposition, MPT derivation, series RLC numericals, Q-factor (`80`), RL circuit, resonance (`C=25.33 nF`, `E_max=132.25 J`), transformer OC/nameplate/no-load, electric vs magnetic circuits, DC machine parts/commutator, fuses vs circuit breakers, sinusoidal RMS/max (`19.98 / 14.13 V`), bulb power (`75 W`), 6-pole/4-pole IM slip & speed (`0.04`, `1440 rpm`), and mutually coupled coils (`M=67.5 H`, `k=0.4108`, `37.5%`). Flagged physically inconsistent printed SC-test data on `sem1_bee_2022_86_q5_s2` (`P_sc = 5.21 kW > S_sc = 2.82 kVA`) honestly without fabricating. All numericals verified in Node.

### Written Batch 92 (`0baf946`) — 34 Basic Electrical Engineering (2024–2026) Solutions
- **`sem1_bee_2024_27`** (1/1), **`sem1_bee_2024_31`** (2/2), **`sem1_bee_2025_14`** (6/6), **`sem1_bee_2025_8`** (7/7), **`sem1_bee_2026_100212`** (18/18): Plate/pipe earthing, residential/commercial wiring & safety rules, cable sizing, ELCB/RCCB, soldering/desoldering, hysteresis & eddy current losses, PF improvement, power triangle, DC generator EMF & motor torque derivations, 3-phase star load (`I_L = 2.25 A`, `pf = 0.4686 lag`, `P = 756.52 W`), 8-pole lap generator speed (`1250 rpm`), 3-phase induction motor RMF, single-phase transformer, MPT, Norton's theorem, and sinusoidal average/RMS. All missing-diagram circuit questions (including `2026_100212` Q2a, Q4a, Q5b, Q7b) explicitly explain the missing figure and give the exact method without fabricating values. All 19 Wikipedia citation URLs verified HTTP 200.

### Written Batch 91 (`2093ec2`) — 38 Engineering Physics (2022) Solutions (100% of `phy`!)
- **`sem1_phy_2022_46`** (23/23) & **`sem1_phy_2022_47`** (15/15): Electric polarization, Laplace's equation, displacement current, bound charges, diamagnetism, VSWR, skin effect, motional/transformer emf, conduction vs convection current, retarded potential, charged ring axial field, normal-incidence EM transmission coefficient, grounded sphere image charge, Faraday cage, continuity equation, Poynting theorem, dielectric/conductor boundary conditions, spherical cloud field/potential, finite solenoid $|H|$ ($69.64$ / $36.77\text{ A/m}$), Laplace tests, hollow cylinder $H(r)$, mobility units, direct bandgap examples, expectation value, uncertainty principle ($5.27 \times 10^{-31}\text{ kg}\cdot\text{m/s}$), carrier diffusion, Si equilibrium $n_0$ ($1.80 \times 10^{15}\text{ cm}^{-3}$), Kronig–Penney, PIN/APD, non-radiative recombination (SRH, Auger, surface), effective mass, and LEDs. All numericals verified in Node; all 8 new Wikipedia citation URLs verified HTTP 200.
- **Milestone:** **100%** of all non-empty questions across **`iwd`, `pp`, `pps`, `math2`, and `phy`** are now solved!

### Written Batch 90 (`121de90`) — 51 Engineering Physics (2023–2024) Solutions
- **`sem1_phy_2024_43`** (13/13), **`sem1_phy_2023_44`** (18/18), **`sem1_phy_2023_45`** (20/20): Fermi energy, Fraunhofer single-slit & grating, SHM ellipse, Ampère's law & displacement current, damped oscillator, Coriolis effect, 1D box normalization & $\langle x \rangle = a/2$, Biot–Savart circular coil, dia/para/ferro, Poynting theorem, Faraday/Lenz laws, electrostatics & conductor boundary conditions, dipole field/potential, vector potential curl $\vec{B}(-1,2,3)=3\hat{i}+6\hat{j}+3\hat{k}$, magnetic energy density, plane wave relations, method of images, string wave frequency ($4.77\text{ Hz}$), Newton's rings wavelength ($5880\text{ Å}$), Einstein A & B coefficients, Fresnel equations, Bloch's theorem, and Kronig–Penney model. All numericals verified in Node; all 9 new Wikipedia citation URLs verified HTTP 200.

### Written Batch 89 (`4838e99`) — 30 Engineering Physics (2025) Solutions
- **`sem1_phy_2025_20`** (15/15) & **`sem1_phy_2025_22`** (15/15): Phonons, indirect bandgap semiconductors, Potassium Fermi velocity ($8.59 \times 10^5\text{ m/s}$), wave function conditions, mobility, Sodium $f(E)=0.50 \Rightarrow E=E_F=3.13\text{ eV}$ (flagged printed `k_B` vs "Planck's constant" typo), effective mass derivation & negative effective mass, solar cells, photodetectors, conduction-band electron density $n_0 = N_c e^{-(E_c-E_F)/k_BT}$, LEDs, PIN & APD photodiodes, metastable state, Bragg's law, string wave speed ($89.44\text{ m/s}$), interference ratio ($9:4$), damped oscillator, SHM elliptical phase portrait, Newton's rings & liquid factor $1/\sqrt{\mu}$, single-slit & grating Fraunhofer diffraction, quantum tunneling & alpha decay, Michelson interferometer, Bloch's theorem, and Fermi energy concentration dependence. All numericals verified in Node; all 14 new Wikipedia citation URLs verified HTTP 200.

### Written Batch 88 (`b75f8fa`) — 18 Engineering Physics (2026) Solutions
- **`sem1_phy_2026_100201`** (18/18): He–Ne laser with schematic energy-level diagram, Coriolis effect, damped harmonic oscillator derivation & regimes, diffraction grating intensity derivation, Michelson interferometer, Kronig–Penney model, Bloch's theorem, torque on magnetic dipole, dia/para/ferro comparison, Poynting theorem derivation, Maxwell's four equations, 1D infinite potential well eigenvalues ($n^2h^2/8ma^2$), Einstein photoelectric equation, resonance, dielectric polarization mechanisms, Compton scattering, and Newton's rings. All 17 Wikipedia citation URLs verified HTTP 200.

### Written Batch 87 (`23f3756`) — 25 Engineering Mathematics-2 (2019) Solutions (100% of `math2`!)
- **`sem1_math2_2019_65`** (25/25): Directional derivative ($37/3$), $\nabla\cdot[r\nabla(r^{-3})]=3/r^4$, ODE order/degree, exact ODE, residue/Cauchy integrals, pole definition, Möbius map $w=-1/z$, $\int_a^b |(x-a)+(x-b)|\,dx=(b-a)^2/2$, change of order integral ($1$), ellipse quadrant mass ($ka^2b^2/8$), line integrals ($5$ and $13/3$), homogeneous-group exact ODE, Clairaut reduction, Rodrigues' formula proof, Bessel recurrence, Frobenius series ($(\sin x, \cos x)/x^3$), sufficient analyticity proof, Milne–Thomson reconstruction, $(1-\cosh z)/z^3$ simple pole ($-1/2$), conformal image ($|w-1|>2/r$), ellipse contour integral ($2\pi i\sin^2 1/7$), and indented semicircle integral ($\frac{\pi}{2a^2}(1-e^{-ma})$). Flagged OCR/limit-order issue on `q2_s1` honestly without fabricating.
- **Milestone:** **100%** of all non-empty questions across **`iwd`, `pp`, `pps`, and `math2`** are now solved!

### Written Batch 86 (`e09e40e`) — 12 Engineering Mathematics-2 (2021) Solutions
- **`sem1_math2_2021_64`** (12/12): Bernoulli reduction, variation of parameters ($y''-2y'+y=e^x\ln x$), Frobenius series around $x=1$, Bessel $\int J_3(x)\,dx$, Legendre integral $\int_{-1}^{1} x^2 P_{n+1}P_{n-1}\,dx$, Lagrange & Charpit PDEs, repeated-factor PDE proof, RK4 ($y(0.6) \approx 0.6841$, matching $\tan 0.6 = 0.684137$). Explicitly flagged OCR/missing-condition issues on `q2_s2`, `q6_s2`, and `q8_s1` without fabricating unverified expressions.

### Written Batch 85 (`6a99f26`) — 15 Engineering Mathematics-2 (2025) Solutions
- **`sem1_math2_2025_21`** (15/15): Clairaut-reducible ODEs, Cauchy–Euler IVP, Legendre orthogonality proof, Lagrange & Charpit PDEs, non-analyticity of $\sqrt{|xy|}$, Taylor series of $\sin z$, Cauchy Integral Formula double pole ($-2\pi i/9$), contour integration of $(\cos ax - \cos bx)/x^2$, bisection convergence rate, Newton forward interpolation ($-\frac{1}{2}x^3 + \frac{3}{2}x^2 - x + 1$), Simpson's 1/3 & 3/8 rules (evaluating both literal printed `[4, 5/2]` and textbook `[4, 5.2]`), and Modified Euler method ($y(0.6) \approx 1.8863$). All numericals verified in Node; all Wikipedia citation URLs verified HTTP 200.

### Written Batch 84 (`438775c`) — 18 Engineering Mathematics-2 (2026) Solutions
- **`sem1_math2_2026_100202`** (18/18): Analyticity of $z^3$, harmonic conjugate of $e^x(x\cos y - y\sin y)$, Cauchy Integral Formula, Laurent series on $0<|z|<1$, residue integration $\int_0^{2\pi} d\theta/(5+4\cos\theta)=2\pi/3$, repeated-root ODE, Cauchy–Euler ODE, variation of parameters, Ratio & Raabe's tests, inverse Laplace transform, Laplace IVP, Fourier series of $x$, half-range sine series of $x(\pi-x)$, and short notes (C–R equations, Laurent series, Convolution theorem, Parseval's theorem). All numerical/ODE/partial-fraction results verified in Node; all Wikipedia citation URLs verified HTTP 200.

### Written Batches 82–83 (`30bf7db`) — 42 PPS Written Solutions (100% of `pps`)
- **`sem1_pps_2026_100203`** (18/18): OS/compiler, algorithms & flowcharts, tail-recursive Fibonacci, nested `if-else`/ternary max, `GFEDCBA..A` pattern, `while` vs `do-while`, `switch` vs `else-if` + digits-to-words, palindrome string, call by value/reference, 1D/2D memory layout + matrix multiplication, `struct` vs `union`, selection sort pass-by-pass (`[17, 7, 4, 9, 11, 3, 15]`), 50-employee struct filter, file word/line/char counter, precedence/associativity, bitwise operators, pointer to array, binary search. Core C11 programs compiled and verified with GCC 16.2 (`-std=c11 -Wall -Wextra`, 0 warnings).
- **`sem1_pps_2024_48`** (24/24): Objective Q1 items (4 items with missing options explicitly noted without guessing; 6 direct answers provided) + all descriptive/program Q2–Q8 answers (C structure, data types, flowchart, even/odd, operators, functions, arrays vs strings, structs vs unions, pointers, text vs binary files).
- All cppreference and Wikipedia citation URLs verified HTTP 200 before writing.

### Written Batch 81 (`856a406`) — 19 First-Year Written Solutions (100% of `iwd` & `pp`)
- **Introduction to Web Design (`sem1_iwd_2026_100219`)**: Completed all **18/18** remaining written questions (Internet/client-server/3-tier, URL/HTTP/MIME/hosting, HTML5 structure/tables/forms/canvas/media, CSS/box model, JS types/control flow/objects/events/validation/scope, XHTML). All MDN citation URLs verified HTTP 200.
- **Python Programming (`sem1_pp_2025_12_q8_s1`)**: Completed the final remaining question explaining nested loops with a note that the target pattern image/text is missing from the digitized source (without fabricating an unverified pattern). Python docs citation verified HTTP 200.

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

### Batch 5 (current) — Deep Audit & Zero Unverified Study Notes
- Fixed **2 stray `<p>` HTML tags** in non-HTML papers (`sem2_cd_2017_29_q8_s1`, `sem2_cpp_2022_55_q1_s5`).
- Added verified **HTTP 200** citations to all **5 remaining unverified study notes** (`sem1_bee_2022_87_q2_s2`, `sem1_bee_2022_87_q3_s1`, `sem1_bee_2021_88_q1_s10`, `sem2_ai_2022_7_q1_s4`, `sem2_ai_2022_7_q1_s5`), bringing **unverified study notes to 0**.
- Confirmed `stats.json` matches all 508 paper JSON files (`0` catalog mismatches, `0` empty papers, `0` duplicate titles, `0` invalid `index` values, `0` unbalanced LaTeX delimiters).
- Confirmed `QuestionDiagram.tsx` renders a clean fallback card for missing legacy `img/beu/diagram/...` files (no broken `<img>` icons).

### Batch 6 (current) — Restored 8 Truncated MCQs from Original BEU Connect PDFs
Downloaded and visually read 7 original PDFs from `Beuconnect/beu-pyq-pdfs` (`101403__Geotechnical Engineering-I__2026.pdf` is 0 bytes in the upstream repo). Restored exact printed options for:
- `sem1_pps_2026_100203_q1_s8`: `["3.16", "3.15", "3.15529", "Compilation error"]` — **now graded: index 0 (`3.16`)**, GCC 16.2 verified
- `sem1_electronics_2026_100209_q1_s1`: `["6.37 V", "9 V", "12.74 V", "20 V"]` — **now graded: index 0 (`6.37 V`)**
- `sem3_image-and-video-processing_2025_153603_q1_s5`: `["9.55x10^(-34)", "8.55x10^(-34)", "7.55x10^(-34)", "6.55x10^(-34)"]`
- `sem2_ath_2026_102401_q1_s6`: `["5", "6", "3.5", "2.5"]`
- `sem2_ath_2026_102401_q1_s8`: `["0.5", "1.0", "2.0", "zero"]`
- `sem3_heat_2021_102502_q1_s4`: `["0.1 m", "0.2 m", "1.0 m", "2.0 m"]`
- `sem3_lint_2025_104504_q1_s5`: `["2.5V", "5V", "6V", "7.5V"]`
- `sem3_adcom_2024_110501_q1_s4`: `["1", "5", "2", "0.2"]`

### Batch 7 (current) — 54 EGD & Math-2 MCQs (Phase 1)
- **Engineering Graphics & Design (`egd`)**: Completed all **24/24** remaining MCQs (21 graded, 3 ungraded: `2025_15_q7_s1` descriptive toolbar question extracted as options, `2024_25_q1_s5` trace of a plane is a straight line not listed, `2024_25_q1_s6` inclined lettering says "left" instead of "right").
- **Engineering Mathematics-2 (`math2`)**: Completed all **30/30** remaining MCQs across `2025_21`, `2021_64`, and `2026_100202` (26 graded, 4 ungraded: `2021_64_q1_s6` PDE type depends on sign of `x`, `2021_64_q1_s7` singular boundary condition `u(0,y)`, `2021_64_q1_s9` pole `z=-1` lies on `|z|=1`, `2021_64_q1_s10` erroneous leading `Δ` in all options).
- All 33 Wikipedia/OpenStax URLs verified HTTP 200 before writing.

### Batch 8 (current) — 88 Chemistry & EME MCQs (Phase 1)
- **Engineering Chemistry (`che`)**: Completed all **43/43** remaining MCQs across `2025_16`, `2024_23`, `2024_34`, `2024_59`, and `2026_100215` (40 graded, 3 ungraded: `2025_16_q1_s8` Mg(OH)₂ solubility ambiguity, `2024_59_q1_s6` NMR peak pairs distorted as decimals, `2026_100215_q1_s2` both `Fe(CO)₅` and `Ni(CO)₄` obey the 18-electron rule).
- **Elements of Mechanical Engineering (`eme`)**: Completed all **45/45** remaining MCQs across `2016_90`, `2015_91`, `2015_92`, `2014_93`, and `2026_100204` (44 graded, 1 ungraded: `2015_92_q1_s4` U-235 "fusion" typo & coal-grade ambiguity).
- All 77 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 9 (current) — 73 Workshop + Workshop Practices MCQs (Phase 1)
- **Workshop + Workshop Practices (`wp`)**: Completed all **73/73** remaining MCQs across `2025_7`, `2025_18`, `2024_28`, `2024_38`, `2023_80`, `2022_81`, `2019_83`, `2026_100206`, and `2026_100211` (70 graded, 3 ungraded: `2024_28_q1_s1` all four materials are sheet metals, `2024_28_q1_s3` missing syllabus reference, `2024_38_q1_s7` ambiguous wood frame joint options).
- All 46 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 10 (current) — 86 Communicative English Items (**Phase 1 COMPLETE!**)
- **Communicative English (`eng`)**: Completed all **86/86** remaining items across `2025_19`, `2024_24`, `2024_35`, `2023_66`, `2022_67`, `2022_68`, `2021_69`, `2021_70`, and `2026_100216`:
  - **50 graded MCQs** (`2025_19`, `2024_24`, `2024_35`, `2023_66`, `2026_100216`).
  - **36 written exercises** (`2022_67`, `2022_68`, `2021_69`, `2021_70`) whose sub-items were stored inside `options[]` — left ungraded with complete answers for every sub-item in `body`.
- All 31 Wikipedia citation URLs verified HTTP 200 before writing.
- **Milestone:** 100% of non-empty First-Year MCQs across all 15 subjects are now covered!

### Batch 11 (current) — 65 AI & DSA MCQs (Phase 3 Start)
- **Artificial Intelligence (`ai`)**: Completed all **11/11** remaining MCQs across `2020_8` and `2025_105501` (11 graded).
- **Data Structures & Algorithms (`dsa`)**: Completed all **54/54** remaining MCQs across `2023_6`, `2020_8`, `2020_9`, `2019_10`, `2025_105302`, and `2024_100304` (50 graded, 4 ungraded: `2023_6_q1_s1` missing code snippet, `2023_6_q1_s3` reversed `FRONT`/`REAR` condition typo, `2020_9_q1_s9` missing Quicksort option, `2025_105302_q1_s8` B+-tree internal vs leaf ambiguity).
- All 36 Wikipedia citation URLs verified HTTP 200 before writing.

### Bug Fixes (`c51c4cd` & `21cf333`)
- Fixed 1-year `immutable` `Cache-Control` on `/data/*` and `index.html` in `vercel.json` (switched to `public, max-age=0, must-revalidate`) so returning tabs revalidate updated paper JSONs/solutions instead of showing stale `Ungraded` keys.
- Locked MCQ option selection after first click in `PracticeModePage.tsx` (`disabled={hasAnswered}`, `cursor-default`) so scores cannot be changed after seeing the answer.

### Batch 12 (current) — 64 OS & DBMS MCQs (Phase 3)
- **Operating Systems (`os`)**: Completed all **26/26** remaining MCQs across `2024_24`, `2025_105403`, and `2025_105305` (all 26 graded).
- **Database Management Systems (`dbms`)**: Completed all **38/38** remaining MCQs across `2020_65`, `2019_66`, `2026_105404`, and `2025_105502` (36 graded, 2 ungraded: `2019_66_q1_s6` and `s7` missing relation instance tables).
- All 42 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 13 (current) — 86 C++ & Software Engineering MCQs (Phase 3)
- **C++ (`cpp`)**: Completed all **30/30** remaining MCQs across `2022_55`, `2013_58`, and `2024_100313` (**all 30 graded**; 6 code snippets compiled & verified with **`g++ -std=c++17`**).
- **Software Engineering (`se`)**: Completed all **56/56** remaining MCQs across `2022_55`, `2021_56`, `2020_57`, `2019_58`, `2018_59`, and `2025_105504` (55 graded, 1 ungraded: `2018_59_q1_s7` static verification option missing). COCOMO calculation numerically verified (`2.8 * 40^1.20 = 234.22`).
- All 45 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 14 (current) — 57 Java MCQs (Phase 3 · **Crossed 1,000+ Referenced MCQs!**)
- **Java Programming (`java`)**: Completed all **57/57** remaining MCQs across `2018_84`, `2017_85`, `2016_86`, `2025_105303`, `2026_105606`, and `2023_105606` (55 graded, 2 ungraded: `2018_84_q1_s4` two valid declarations, `2023_105606_q1_s2` two valid array declarations).
- All 28 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 15 (current) — 65 DAA MCQs (Phase 3)
- **Design & Analysis of Algorithms (`daa`)**: Completed all **65/65** remaining MCQs across `2023_59`, `2022_60`, `2020_61`, `2019_62`, `2018_63`, `2026_105403`, and `2025_105402` (64 graded, 1 ungraded: `2018_63_q1_s6` sorted-list insertion sort takes `n - 1` comparisons, not listed).
- Verified max-heap insertion (`10, 8, 7, 3, 2, 1, 5`), expected triangles (`7`), and optimal Huffman average length (`2.16`) numerically.
- All 41 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 16 (`900055d`) — 70 Compiler Design MCQs (Phase 3)
- **Compiler Design (`cd`)**: Completed all **70/70** remaining MCQs (**66 graded**, **4 ungraded** due to ambiguous/defective options).
- Verified `ababab` parse tree count (`5`) via dynamic programming.
- All 33 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 17 & 18 (`d10e65a`) — 140 CN & COA MCQs (**Core CS/IT MCQs COMPLETE!**)
- **Computer Networks (`cn`)**: Completed all **70/70** remaining MCQs (**69 graded**, **1 ungraded**: `sem3_cn_2022_100602_q1_s7` ambiguous wording between application-to-application and process-to-process).
- **Computer Organization & Architecture (`coa`)**: Completed all **70/70** remaining MCQs (**69 graded**, **1 ungraded**: `sem2_coa_2023_47_q1_s4` cache lookup model not specified, both 190 ns and 200 ns listed).
- Verified all numerical calculations in Node (`0.0032 ms`, `12,000 B`, `16 kbps`, `28 links`, `1024 chips`, `19 ns`, `208 ns`, `30 ns`, `24 cycles`).
- All 86 Wikipedia citation URLs verified HTTP 200 before writing.
- **Milestone:** 100% of Core CS/IT MCQs (`ai`, `dsa`, `os`, `dbms`, `cpp`, `se`, `java`, `daa`, `cd`, `cn`, `coa`) are now complete!

### Batch 19 & 20 (`e801506`) — 160 Biology & Discrete Math MCQs (**Crossed 2,100+ Total Solutions!**)
- **Biology for Engineers (`bio`)**: Completed all **80/80** remaining MCQs (**75 graded**, **5 ungraded** due to multiple valid answers: hereditary disease, antibiotic-producing microbes, DNA vs RNA bases ×2, protein hormone).
- **Discrete Mathematics (`discrete`)**: Completed all **80/80** remaining MCQs (**74 graded**, **6 ungraded** due to ring-theory MSQ, composition sign typo, missing symbolic option, glb/lub typo, contradictory degree sum, two non-congruent mod 7 pairs).
- All 107 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 21 (`47a53bb`) — 68 Formal Languages & Automata Theory MCQs (**Crossed 1,500+ Referenced MCQs!**)
- **Formal Languages & Automata Theory (`formal`)**: Completed all **68/68** remaining MCQs (**65 graded**, **3 ungraded**: `2019_58_q1_s3` two equivalent regex pairs, `2019_58_q1_s7` contradictory recursive/RE typo, `2021_56_q1_s1` malformed option array).
- All 37 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 22 (`d4898aa`) — 75 Engineering Mathematics-3 MCQs
- **Engineering Mathematics-3 (`math3`)**: Completed all **75/75** remaining MCQs (**66 graded**, **9 ungraded** due to printed typos, missing decimals, all-four-true dispersion options, missing degree `3`, missing curl value, missing separable ODE solution, corrupted Legendre symbols, open-vs-closed bracket).
- All 46 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 23 & 24 (`ecb319d`) — 150 Fluid Mechanics & Engineering Geology MCQs (**Crossed 2,400+ Total Solutions!**)
- **Fluid Mechanics (`fluid`)**: Completed all **80/80** remaining MCQs (**77 graded**, **3 ungraded**: `2015_53_q1_s9` lift depends on shape/size/density, `2017_51_q1_s7` Fanning `16/Re` vs Darcy `64/Re` convention, `2022_49_q1_s6` `kN` vs `N` unit error).
- **Engineering Geology (`geology`)**: Completed all **70/70** remaining MCQs (**69 graded**, **1 ungraded**: `2026_101406_q1_s3` missing decimal point in hydraulic gradient options).
- Verified all numericals in Node (`6 units`, `7.2 g/cm³`, `0.0252 N·s/m²`, `80%`, `0.2`).
- All 96 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 25 & 26 (`6aaa886`) — 140 Hydraulic Engineering & Hydrology MCQs (**Crossed 2,500+ Total Solutions!**)
- **Hydraulic Engineering (`hydraulic`)**: Completed all **70/70** remaining MCQs (**68 graded**, **2 ungraded**: `2026_101404_q1_s4` missing decimal points in specific energy options, `2021_76_q1_s8` missing discharge/velocity).
- **Hydrology (`hydro`)**: Completed all **70/70** remaining MCQs (**67 graded**, **3 ungraded**: `2022_79_q1_s6` and `2023_78_q1_s3` runoff exponent typo, `2023_78_q1_s6` `46.86%` not listed).
- Verified all numericals in Node (`10.83 m³/s`, `1.66 m`, `0.8 m`, `1.087 m`, `1.65 m`, `2.32 m`, `2.95 m`, `100 cm`, `56 cm`, `50 h`, `46.86%`).
- All 53 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 27 & 28 (`ff24e1a`) — 120 Engineering Mechanics & Geotechnical Eng-1 MCQs (**Missing < 10,000!**)
- **Engineering Mechanics (`em`)**: Completed all **60/60** remaining MCQs (**58 graded**, **2 ungraded**: `2024_100310_q1_s3` identical options mid-span / point of load application, `2021_24_q1_s3` missing Lami's theorem figure).
- **Geotechnical Engineering-1 (`geotech1`)**: Completed all **60/60** remaining MCQs (**56 graded**, **4 ungraded**: `2026_101403_q1_s3/s9/s10` truncated options, `2021_68_q1_s7` missing `15×10⁻⁶ m/s`).
- Verified all numericals in Node (`62.5 m`, `s=9 m / a=2`, `η=62.5%`, `5 m`, `S=55.67%`, `ρ_d=2.0`, `i_c=1.0`, `47.83 kPa`, `1.5 m`, `n=21.26%`).
- All 62 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 29 & 30 (`b1c5843`) — 120 Structural Analysis & Env-1 MCQs + Leak Cleanup (**Crossed 2,000+ Referenced MCQs!**)
- **Bug fix in `public/data/papers/sem3_env1_2025_101502.json`**: stripped leaked `\nCorrect answer:...`, `\nAnswer:...`, and `✓` checkmarks across all 28 subquestions, and restored truncated fluoride option `5 mg/l` → `1.5 mg/l` on `q1_s5`.
- **Structural Analysis (`structure`)**: Completed all **60/60** remaining MCQs (**58 graded**, **2 ungraded**: `2025_70_q1_s3` missing end condition & `-M2` typo, `2025_70_q1_s7` false premise on Maxwell's theorem).
- **Environmental Engineering-1 (`env1`)**: Completed all **60/60** remaining MCQs (**56 graded**, **4 ungraded**: `2023_101502_q1_s2` missing units/rate, `q1_s5` duplicate alum formula options, `q1_s6` corrupted ranges, `2024_101502_q1_s8` exact `1.4 kg` CO not listed).
- All 57 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 31 & 32 (`72432c3`) — 102 DoME & Solid Mechanics MCQs (**Crossed 2,900+ Total Solutions!**)
- **Design of Machine Elements (`dome`)**: Completed all **52/52** remaining MCQs (**50 graded**, **2 ungraded**: `2019_90_q1_s9` two true brass properties, `2024_88_q1_s3` malformed gearbox stem).
- **Solid Mechanics (`solid`)**: Completed all **50/50** remaining MCQs (**48 graded**, **2 ungraded**: `2017_64_q1_s10` duplicate strain-energy options, `2022_61_q1_s9` "Strain resetters" typo).
- All 58 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 33 & 34 (`c7e1b5d`) — 100 DOSS & Env-2 MCQs (**Crossed 3,000+ Total Solutions!**)
- **Design of Steel Structures (`doss`)**: Completed all **50/50** remaining MCQs (**all 50 graded**).
- **Environmental Engineering-2 (`env2`)**: Completed all **50/50** remaining MCQs (**all 50 graded**).
- All 43 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 35 & 36 (`c55775c`) — 100 Fluid Machinery & SOM MCQs
- **Fluid Machinery (`flmach`)**: Completed all **50/50** remaining MCQs (**49 graded**, **1 ungraded**: `2020_45_q1_s5` rotary pump has 0 valves, missing from options).
- **Strength of Materials (`som`)**: Completed all **50/50** remaining MCQs (**all 50 graded**).
- Verified all numericals in Node (`2000 N`, `500 rpm`, `24 kW`, `2 mm`, `90 kNm`, `2.5 cm`, `45 mm`, `50.56 N/mm²`).
- All 42 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 37 & 38 (`6c49461`) — 90 Thermodynamics & Impact of Civil Eng MCQs (**Crossed 3,200+ Total Solutions!**)
- **Thermodynamics (`thermo`)**: Completed all **50/50** remaining MCQs (**49 graded**, **1 ungraded**: `2020_81_q1_s9` duplicate availability options).
- **Impact of Civil Engineering (`impact`)**: Completed all **40/40** remaining MCQs (**all 40 graded**).
- Verified all numericals in Node (`+3000 kJ`, `0.45`, `650 K`, `0.505 kW`, `1.0 kJ/K`, `300 J/kg`, `-23°C`, `75%`, `100°C`).
- All 57 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 39–43 (`2c9b763`) — 196 MOM, PE, Power Systems-1, Electrical Machines-2 & Power Systems-2 MCQs (**Crossed 3,400+ Total Solutions!**)
- **Mechanics of Materials (`mom`)**: Completed all **40/40** remaining MCQs (**38 graded**, **2 ungraded**: `2022_20_q1_s5` thick-cylinder two true options, `2022_20_q1_s10` missing beam figure).
- **Power Electronics (`pe`)**: Completed all **40/40** remaining MCQs (**all 40 graded**).
- **Power Systems-1 (`power1`)**: Completed all **40/40** remaining MCQs (**39 graded**, **1 ungraded**: `2014_39_q1_s5` dimensionally incorrect `D^2` option vs `D^2/r'`).
- **Electrical Machines-2 (`emachines2`)**: Completed all **38/38** remaining MCQs (**37 graded**, **1 ungraded**: `2022_18_q1_s4` two true pulsating-MMF options).
- **Power Systems-2 (`power2`)**: Completed all **38/38** remaining MCQs (**37 graded**, **1 ungraded**: `2024_103601_q1_s1` ambiguous isolated vs synchronized inertia frequency drop).
- Verified all numericals in Node (`19.0%`, `30°`, `0.866`, `0.955`, `600 rpm`, `0.002 pu`, `0.000000`, `8 MJ/MVA`, `37.5 MW`, `1+j2 A`).
- All Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 44–46 (`4e4dcb0`) — 104 MTE, Signals & Systems & ECA MCQs (**Crossed 3,500+ Total Solutions!**)
- **Materials Testing & Engineering (`mte`)**: Completed all **38/38** remaining MCQs (**36 graded**, **2 ungraded**: `2022_79_q1_s6` compacting factor `0.88` boundary, `2024_77_q1_s5` aluminium soldering ambiguity).
- **Signals & Systems (`signals`)**: Completed all **31/31** remaining MCQs (**27 graded**, **4 ungraded**: `2023_51_q1_s4` missing `π/2`, `2023_51_q1_s6` spurious `t` in denominator, `2024_50_q1_s3` missing `2.0 s`, `2024_50_q1_s4` causal and time-invariant both true).
- **Electrical Circuit Analysis (`eca`)**: Completed all **35/35** remaining MCQs (**33 graded**, **2 ungraded**: `2020_15_q1_s1` & `s6` missing figures).
- Verified all numericals in Node (`G = 48 kN/mm²`, `|Z| = 20 Ω`, `R = 14.14 Ω`, `C = 225.2 μF`, `k = 0.4`, `I = 80 A`).
- All 66 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 47–51 (`765555d`) — 157 Concrete Structures, DE, Analog, CS & Web Tech MCQs (**Missing < 9,000!**)
- **Design of Concrete Structures (`cons`)**: Completed all **37/37** remaining MCQs (**34 graded**, **3 ungraded**: `2020_54_q1_s8` IS 456:2000 cover mismatch, `2020_54_q1_s9` missing pedestal figure, `2023_51_q1_s3` missing `12` threshold).
- **Digital Electronics (`de`)**: Completed all **30/30** remaining MCQs (**29 graded**, **1 ungraded**: `2025_100403_q1_s8` missing `C'`).
- **Analog Circuits (`analog`)**: Completed all **30/30** remaining MCQs (**25 graded**, **5 ungraded**: `2023_13_q1_s4/s6/s7`, `2024_100302_q1_s8` self-contradictory, `s10` CC = Emitter Follower).
- **Control Systems (`cs`)**: Completed all **30/30** remaining MCQs (**26 graded**, **4 ungraded**: `2024_100502_q1_s2/s3/s8/s9` lag/eigenvalues/`k=5`/breakaway `-0.465`).
- **Web & Internet Technology (`web-and-internet-technology`)**: Completed all **30/30** remaining MCQs (**all 30 graded**).
- Verified all numericals in Node (`144 mm`, `1125 mm`, `13.33`, `9.77 mV`, `19.53 mV`, `31.36 mA`, `193.4 mS`, `52.9 mA`, `1.125 mA`, `36.87°`, `k=5`, `-0.465`).
- All 91 Wikipedia/MDN citation URLs verified HTTP 200 before writing.

### Batch 52–55 (`12d54c1`) — 119 Humanities, Estimation, Materials Science & ML MCQs (**Crossed 3,000+ Referenced MCQs!**)
- **Humanities / OB & HRM (`human`)**: Completed all **30/30** remaining MCQs (**29 graded**, **1 ungraded**: `2024_70_q1_s9` duplicate options).
- **Estimation & Engineering Economics (`estimation`)**: Completed all **30/30** remaining MCQs (**all 30 graded**).
- **Materials Science (`mats`)**: Completed all **30/30** remaining MCQs (**29 graded**, **1 ungraded**: `2017_13_q1_s10` fiber/matrix failure order depends on relative strains).
- **Machine Learning (`ml`)**: Completed all **29/29** remaining MCQs (**28 graded**, **1 ungraded**: `2022_105602_q1_s10` missing dataset).
- Verified numericals in Node (`6.51 m³` sand, `6.34` ≈ `6 bags` cement).
- All 88 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 56–59 (`a04eaa3`) — 97 EMFT, Surveying, Analog Comm & Applied Thermo MCQs (**Crossed 3,880+ Total Solutions!**)
- **Electromagnetic Field Theory (`emft`)**: Completed all **29/29** remaining MCQs (**28 graded**, **1 ungraded**: `2020_29_q1_s5` two identical flux-density options).
- **Surveying (`survey`)**: Completed all **28/28** remaining MCQs (**27 graded**, **1 ungraded**: `2023_74_q1_s1` Bowditch `√L` vs `L`).
- **Analog Communication (`anacom`)**: Completed all **20/20** remaining MCQs (**18 graded**, **2 ungraded**: `2023_2_q1_s1` NBFM `β << 1`, `s2` AM max efficiency `33.33%` missing).
- **Applied Thermodynamics (`ath`)**: Completed all **20/20** remaining MCQs (**19 graded**, **1 ungraded**: `2022_5_q1_s9` regenerator both (a) & (b) true).
- Verified numericals in Node (`2`, `3.645 W`, `205°`, `335°`, `4.33×10⁻⁴`, `17.24`, `COP=5`).
- All 62 Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 60–69 (`8042500`) — 200 CEM, CNS, Digicom, ETC, Mech, Trans, Adcom, DSP, Geotech-2 & Heat Transfer MCQs (**Crossed 4,000+ Total Solutions!**)
- **Construction Eng & Mgmt (`cem`)**: 20/20 (19 graded, 1 ungraded: `2022_31_q1_s9` misprinted "None of the above").
- **Computer Network Security (`cns`)**: 20/20 (all graded).
- **Digital Communication (`digicom`)**: 20/20 (all graded).
- **Effective Technical Comm (`etc`)**: 20/20 (all graded).
- **Mechanical Thermodynamics (`mech`)**: 20/20 (19 graded, 1 ungraded: `2022_36_q1_s9` missing `T` factor in `dU ≤ TdS - pdV`).
- **Transportation Engineering (`trans`)**: 20/20 (16 graded, 4 ungraded: outdated NH length, missing decimals `0.5` & `3.92`, Enoscope & Radar both true).
- **Advanced Communication (`adcom`)**: 20/20 (all graded).
- **Digital Signal Processing (`dsp`)**: 20/20 (all graded).
- **Geotechnical Engineering-2 (`geotech2`)**: 20/20 (all graded).
- **Heat Transfer (`heat`)**: 20/20 (all graded).
- Verified all numericals in Node (`3.5`, `25/36`, `3480`, `64.94`, `90 kJ`, `650 K`, `1 in 60`, `100 kN/m²`, `2`, `0.1 m`).
- All Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 70–77 (`dfe425f`) — 154 CMOS VLSI, MAINS, Micro/8051, Cloud, Cyber, Mantech, LCS & KOM MCQs (**Only 285 MCQs Left!**)
- **Digital CMOS VLSI (`digital-cmos-vlsi-design`)**: 20/20 (19 graded, 1 ungraded: `2026_104606_q1_s4` missing `0.` in `0.69RC`).
- **Measurement & Instrumentation (`mains`)**: 20/20 (19 graded, 1 ungraded: `2024_9_q1_s4` mean `7` missing).
- **Microprocessors & 8051 (`micro`)**: 20/20 (all graded).
- **Cloud Computing (`cloud-computing`)**: 20/20 (all graded).
- **Cyber Security (`cyber-security`)**: 20/20 (all graded).
- **Manufacturing Tech (`mantech`)**: 20/20 (19 graded, 1 ungraded: `2022_8_q1_s7` EBM pulse-time range ambiguity).
- **Linear Control System (`linear-control-system`)**: 19/19 (all graded).
- **Kinematics of Machines (`kom`)**: 15/15 (13 graded, 2 ungraded: `2013_88_q1_s8` spur & double-helical both true, `2018_87_q1_s6` missing rotor figure).
- Verified numericals in Node (`80 GB`, `50 ms`, `-1`, `40`, `-3.01 dB`, `5`).
- All Wikipedia citation URLs verified HTTP 200 before writing.

### Batch 78–82 (current) — FINAL 285 MCQs across 30 Subjects (**100% OF ALL NON-EMPTY MCQs COMPLETE!**)
- **Group A (50 MCQs)**: `analog-electronics` (10: 9 graded, 1 ungraded), `be` (10/10), `building-planning-and-computer-aided-civil-engineering-drawing` (10/10), `universal-human-value` (10/10), `ad-hoc-sensor-networks` (10: 8 graded, 2 ungraded: ALOHA missing decimal, battery `6.94` vs `69.4` days).
- **Group B (60 MCQs)**: `ai-ethics` (10/10), `automan` (10/10), `cryptography-and-network-security` (10/10, RSA `5^7 mod 33 = 14`), `eim` (10/10), `emachines1` (10/10, `40 A`, `204 V`), `emth` (10: 9 graded, 1 ungraded).
- **Group C (60 MCQs)**: `image-and-video-processing` (10: 8 graded, 2 ungraded), `instrumentation` (10/10), `introduction-to-industry-40` (10/10), `lint` (10/10), `mam` (10/10), `psd` (10/10).
- **Group D (70 MCQs)**: `application-of-iot-in-robotics` (10/10), `automobile-engineering` (10/10), `bitcoin-and-crypto-currencies` (10/10), `cyber-law-and-ethics` (10/10), `data-mining` (10: 9 graded, 1 ungraded), `data-science` (10/10), `deep-learning` (10/10).
- **Final (45 MCQs)**: `electromagnetic-waves` (10/10), `embedded-systems` (10/10), `soft-skills-and-interpersonal-communication` (10/10), `big-data-analytics` (9/9), `disaster` (5/5), `sustainable-development` (1/1).
- Verified remaining unsolved non-empty MCQs across all 508 papers = **0**.
- All Wikipedia citation URLs verified HTTP 200 before writing.

## Unresolved Diagram & Stem Issues
- **Missing `100212` (BEE 2026) diagrams**: `Q2(a)` partial (supply voltage missing), `Q4(a)` missing, `Q5(b)` missing, `Q7(b)` missing. No alternate source found online; no values fabricated.
- **Legacy diagram references**: **361** total `images` references across all 508 papers; **305** missing local files under `public/` (mostly `img/beu/diagram/...`).
- **Missing question statements**: **110** empty-text rows, mostly `q9_s1` / `q8_s1` short-note extractor artifacts.

## Recommended Next Steps
1. **Phase 3 (Core Engineering MCQs)**: `mom` (40), `pe` (40), `power1` (40), `emachines2` (38), `mte` (38), `power2` (38).
2. **Phase 2**: Audit remaining BEU Connect PDFs for truncated options & recover the **110 empty `q9_s1`/`q8_s1` short-note stems**.
2. Audit/clean/restore the 110 empty `q9_s1`/`q8_s1` short-note stems.
3. Continue recovering or annotating the 305 missing legacy diagram files under `public/img/beu/diagram/`.
4. Move into remaining written/numerical first-year questions and then 2nd–4th year MCQs.
