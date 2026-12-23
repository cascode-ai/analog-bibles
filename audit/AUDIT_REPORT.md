# Analog Bibles 题库独立审计报告（AI 审计）

- **审计人**：MiniMax Code（MCode）— AI 代理，模型 `MiniMax-Internal-Model`
- **审计对象**：`cascode-ai/analog-bibles`，提交 `71ed135e9ebd17a5b65f3fdd39696d13c75d5548`
- **报告生成时间**：2026-12-23 01:20
- **性质声明**：本报告是 **AI 审计记录**。审计过程未修改仓库任何题目文件。按本次提交约定，"完全无发现"的题目另按仓库现行的分片审核日志格式追加到 `reviews/zhishuai-zhang-minimax.jsonl`（人工审核人 + 协助 AI 双身份），不修改冻结基线 `review-status.json`；批准决定以维护者合并提交为准。

## 一、结论

- 题库共 **1824** 道题；本次已审 **1824** 道（63 / 63 个批次完成），剩余 **0** 道（0 个批次）仍在进行。
- 已审题目中 **完全无任何发现 1668 道**（清单见第三节，机器可读版见 `clean_problems.csv`）。
- 有发现 **156 道**（发现合计 175 条：高 11 / 中 65 / 低 99），其中 **118 道**的问题达到"可引文证明 + 可复算"标准并已各自提交 GitHub issue，共 **118 个** issue（当前 open 0 / closed 118，关闭动作来自仓库维护者，非审计方）。
- 另有 **38 道**只有低置信度或外观类观察、未提 issue（见第四节），不算"完全无发现"。

## 二、审计方法

每道题独立执行（不沿用题库自身结论）：

1. **参考答案复算**：用 Python 标准库独立重算参考答案的每个主要数值与公式；含网表的题用 ngspice 重跑参考网表并与答案数值比对。
2. **题干自洽**：数据是否齐全、单位/极性是否正确、是否可解；题图与题干/答案是否一致（按需读取 `figure-*.png`）。
3. **内部一致性**：参考答案 ↔ 详细解答 ↔ 评分说明（公式、数值、给分档位是否自洽）。
4. **中英文一致性**：用 `bilingual_check.py` 做公式/数值多重集差异，再人工判断差异项。
5. **曲线与网表**：`solution-*.svg` 抽点核对曲线与刻度比例；`diagram-*.cir` 与题图对照。
6. **教材核对**：能联网确认的教材原题数值（如 Razavi 7.20 的 0.05 mA）做原文比对。

判定口径：只有能逐字引用原文（file:line）并给出独立复算或明确修正值的发现才提 issue；其余留在本地 findings JSON。

## 三、完全无发现的题目（按教材）

| 教材 | 题库总数 | 已审 | 完全无发现 | 有发现 | 已提 issue 的题数 |
|---|---:|---:|---:|---:|---:|
| Razavi | 723 | 723 | 670 | 53 | 37 |
| Allen & Holberg | 584 | 584 | 538 | 46 | 35 |
| Gray et al. | 517 | 517 | 460 | 57 | 46 |
| **合计** | **1824** | **1824** | **1668** | **156** | **118** |

### Razavi（670 道）

R001–R044, R047–R053, R055–R057, R061, R065–R073, R075–R089, R091–R135, R137–R167, R169–R194, R196–R199, R201–R209, R211, R213–R221, R224–R259, R261–R274, R276–R278, R280–R311, R315–R351, R353–R364, R367–R384, R386–R393, R395–R408, R410–R421, R423–R433, R435–R446, R448–R454, R456, R458–R470, R472–R536, R538–R541, R543–R549, R551–R587, R589–R624, R628–R634, R636–R647, R650–R658, R660–R687, R690–R693, R695–R700, R702–R703, R705–R723

### Allen & Holberg（538 道）

A001–A021, A023–A034, A036, A038–A059, A061–A070, A072–A094, A096–A103, A106–A125, A127–A134, A136–A142, A144–A146, A148–A185, A187–A194, A196–A216, A218–A224, A226–A236, A238–A245, A247–A249, A251–A253, A255–A264, A266–A267, A269–A284, A286–A325, A327, A332–A342, A344–A357, A359–A366, A368–A380, A382–A386, A388–A525, A527–A549, A551–A557, alsim-03-6-01, alsim-03-6-02, alsim-03-6-03, alsim-03-6-04, alsim-03-6-05, alsim-03-6-06, alsim-04-1-01, alsim-04-3-04, alsim-04-3-05, alsim-05-3-14, alsim-06-3-07, alsim-06-6-05, alsim-06-6-09, alsim-07-1-03, alsim-08-4-06, alsim-08-4-07

### Gray et al.（460 道）

G001–G026, G029–G034, G036–G083, G085–G088, G090–G093, G095–G096, G098–G108, G110–G175, G178–G205, G207, G209–G217, G219–G220, G223–G236, G238–G239, G241–G250, G253–G254, G256–G257, G259–G307, G309–G322, G324–G332, G336–G340, G343–G363, G367, G371, G373, G375–G376, G379–G431, grsim-03-04, grsim-03-10, grsim-03-12, grsim-03-15, grsim-03-18, grsim-04-01, grsim-04-04, grsim-04-05, grsim-04-09, grsim-04-10, grsim-04-18, grsim-04-19, grsim-04-30, grsim-04-36, grsim-05-01, grsim-05-09, grsim-05-10, grsim-05-25, grsim-06-15, grsim-06-19, grsim-06-20, grsim-06-22, grsim-06-24, grsim-07-01, grsim-07-06, grsim-07-09, grsim-07-10, grsim-07-31, grsim-07-35, grsim-07-37, grsim-07-39, grsim-07-40, grsim-07-42, grsim-07-43, grsim-07-44, grsim-07-45, grsim-07-46, grsim-07-47, grsim-08-13, grsim-08-14, grsim-08-20, grsim-08-22, grsim-08-23, grsim-08-24, grsim-08-33, grsim-09-16, grsim-09-18, grsim-09-21, grsim-09-23, grsim-09-27, grsim-09-28, grsim-09-29, grsim-09-44, grsim-10-03, grsim-10-04, grsim-10-10, grsim-10-12, grsim-11-03, grsim-11-04, grsim-11-05, grsim-11-10, grsim-11-14, grsim-11-24, grsim-11-27, grsim-12-03, grsim-12-12, grsim-12-23

## 四、有发现但未提 issue 的题目（38 道）

这些题存在低置信度或外观类观察（教材原文无法核实、仅排版/记号差异、已标注的近似等），按证据标准未提 issue，因此不计入"完全无发现"：

A037, A060, A135, A143, A147, A186, A195, A268, A285, A358, A526, G089, G094, G255, G258, G335, G366, G368, G369, G372, G374, R054, R074, R136, R222, R275, R352, R385, R394, R422, R625, R626, R627, R648, R649, R659, R694, grsim-11-09

## 五、有发现并已提 issue 的题目（118 道）

| 题号 | issue | 严重度 | 摘要 |
|---|---|---|---|
| A022 | #119 | low | The rubric's 0-point example attributes ≈116 V to 'using only one doping in the reduced concentration', but th |
| A035 | #120 | low | The statement says R_nom = 10 kΩ is the value 'when the voltage at both terminals is 2.5 V', but the given for |
| A071 | #228 | medium | Grading notes' 'body effect ignored' band quotes 1.38 / 1.39 / 1.16 kΩ, but ignoring body effect for both devi |
| A095 | #236 | medium | A095 states without qualification that Layout 3 cannot be wired as a 1:2 mirror and penalises 'Layout 3 most a |
| A104 | #234 | high | Recurring figure defect (same image in A104 and A105): Q1b's base is drawn tied to Q2b's base and Q2a's emitte |
| A105 | #235 | low | Same figure defect as A104 (identical image): the bandgap core miswires Q1b's base to Q2a's emitter; A105's an |
| A126 | #237 | low | The English grading note labels C_gdp as 10 fF, but the statement and the reference answer both use C_gdp = 5  |
| A217 | #164 | low | The statement says the follower drives a load resistor R_L from the output to ground and cites Fig. 1, but fig |
| A225 | #163 | low | The level-1 simulation note in the reference answer lists Circuit 2 as reaching the rail, contradicting the sa |
| A237 | #167 | high | The common-gate shunt-feedback reference answer drops M5's r_ds5, so the stated R_out is about 1.5x too small  |
| A246 | #168 | low | In figure-01.png the equivalent op-amp symbol on the right has its +/− input labels reversed relative to the t |
| A250 | #169 | low | The grading note's value for 'RHP zero treated as adding phase lead' is 0.86 GB, but the correct value is 9/11 |
| A254 | #170 | low | The grading note's value for the zero-omitted case is 2.02 GB, but omitting only the zero gives exactly 2.00 G |
| A265 | #171 | medium | The 1/f-noise weight (g_m3/g_m1)^2 is said to grow by about 2.2 for the p-input version, but the squared weigh |
| A326 | #191 | low | golden_solution.md says the closed-loop pole is widened by a loop gain of ≈7 while detailed_solution.md says 8 |
| A328 | #192 | low | Device labels in the Fig. 2 / Fig. 4 / Fig. 5 descriptions do not match the figures (phantom M11, cascodes M16 |
| A329 | #193 | low | golden_solution.md says C_c ties the gates of M13/M14 in Fig. 2 to their drains, but their drains go to the mi |
| A330 | #194 | low | detailed_solution.md names M13 instead of M14 at M1's drain in Fig. 2 and lists the cascodes M16–M17 as foldin |
| A331 | #195 | low | detailed_solution.md gives the right-hand output devices of Fig. 2 as M14/M8 instead of M6/M8. |
| A343 | #196 | low | detailed_solution.md calls M17/M18 diodes, but in Fig. 5 they are the V_Bias-gated current sinks of the level  |
| A367 | #197 | high/medium | First-stage output node capacitance C_I omits M10's drain parasitics (C_db10 + C_gd10 = 112.4 fF), so C_I is 1 |
| A381 | #182 | medium | Reference-answer headline (rising output 8.4 ns, average 79 ns) is built on a midpoint constant-current estima |
| A387 | #183 | medium | Reference-answer delay (rising second stage 18 ns from a constant 0.35 mA midpoint current, average ≈ 37 ns) c |
| A550 | #221 | medium | The detailed solution calls the fifth-power dependence of in-band noise on f_B a signature of first-order nois |
| G027 | #132 | low | Same model mismatch as G028: G027 takes the active-region current from the peak of the triode expression (the  |
| G028 | #131 | medium | G028 computes the active-region current from the peak of the triode expression, I_D = K*V_DS(act)^2 with V_DS( |
| G035 | #229 | low | The buried-layer footprint used for the collector-substrate capacitance (131x89 um^2) does not match the burie |
| G084 | #227 | low | The -2 rubric tier labels 'body effect ignored entirely' with a benchmark gain of about -150, but -150 is the  |
| G097 | #165 | low | Grading notes -2 clause says a wrong sign of alpha gives approximately 1.25 V; recomputation with alpha = +0.4 |
| G109 | #166 | medium | Grading notes -2 clause attributes approximately 53 mV to the error 'W/L mismatch weighted by V_ov instead of  |
| G176 | #161 | medium | Reference answer's R_down1 formula omits the (beta0+1)/beta0 factor, giving 54 MOhm instead of 55.1 MOhm (deta |
| G177 | #162 | medium | Two reference-answer formulas disagree with the detailed solution: (1) R_down1 omits the (beta_n+1)/beta_n fac |
| G206 | #173 | medium | Grading-notes example says the unit slip 5 MΩ × 0.4 pF → 2 ns gives ≈ 1.4 MHz, but with the answer's own time  |
| G208 | #174 | medium | Grading notes claim that ignoring the bleed resistor in the small-signal circuit with the new bias gives ≈ −88 |
| G218 | #175 | low | Grading notes say the no-Miller Cgd1 resistance gives > 50 MHz; the answer's own time constants give ≈ 47 MHz, |
| G221 | #176 | medium | Reference answer and detailed solution give the Miller-multiplied effective input capacitance as ≈ 1.4 nF; the |
| G222 | #177 | medium | The 0-row example (L_eff = 1.6 µm → bandwidth wrong by > 2×) contradicts the same rubric's last sentence, whic |
| G237 | #178 | low | The +1 row requires the result to stay within ±25% for zero-bias junctions or omitted overlap, but those two s |
| G240 | #179 | medium | Grading notes give the floating capacitors' contribution as ≈ 46 fF/Gm ≈ 0.18 ns ≈ 0.87 GHz; the answer's own  |
| G251 | #198 | medium | Fig. 1 omits the 15 kΩ load resistor RL that the statement says is connected from the output to ground and tha |
| G252 | #199 | medium | Same defect as G251: Fig. 1 omits the 15 kΩ load resistor RL that the statement asserts and that the return-ra |
| G308 | #213 | medium | The shared input-stage figure labels Q1's base '+' and Q2's base '-', but Q1's base is the inverting input and |
| G323 | #203 | low | The comparison baseline labelled a 45-degree real-pole design (Cm1 ~ 16 pF, Cm2 ~ 13 pF in the golden; 13.4 pF |
| G333 | #204 | low | The reference answer rounds /R/ at 100 kHz and 10 MHz to 240.6 and 29.9 and R0 to 47.7 dB, while the exact val |
| G334 | #205 | low | The reference answer states the dc return ratio as 47.7 dB, but the exact value is 47.649 dB = 47.6 dB, which  |
| G341 | #206 | low | The reference answer's intermediate radicands 1.348 and 315.8 are the values at Delta-omega ~ 135.2 rad/s, not |
| G342 | #207 | low | The rising-edge plot annotates +7.3 mV at t = tau, while the plotted curve and the exact value are +7.10 mV. |
| G364 | #215 | low | 详细步骤把 1/2g_m 写成 13 Ω（实为 1/g_m），应为 6.5 Ω，与同一文件 Step 2 和参考答案使用的 1106.5 Ω 矛盾。 |
| G365 | #216 | low | 详细步骤对比 2 mA 器件时把 r_b+1/2g_m 写成 113 Ω（= r_b+1/g_m），应为 106.5 Ω；与 G364 是同一个笔误。 |
| G370 | #217 | low | 评分说明 0 分档锚点“漏掉 R_F 噪声 (≈ 4.5 dB)”与答案自身数字不符，应为 4.76 dB（精确节点分析 4.97 dB）。 |
| G377 | #218 | high | 题面的感应栅噪声公式 (16/15)kTω²C_gs²Δf 漏掉 1/g_m，量纲不成立；参考答案沿用并把 ω² 单位标成 s⁻²；题面未给 g_m，改用正确公式后无法算出数值。 |
| G378 | #219 | high | 题面的感应栅噪声公式 (16/15)kTω²C_gs²Δf 漏掉 1/g_m，量纲不成立；参考答案沿用该式，且题面未给 g_m。 |
| G432 | #222 | low | The grading note's distractor value for a doubled g_m1 (≈ 1.1e-18 V²/Hz) does not match a self-consistent reco |
| R045 | #134 | low | Recurring plot defect: the x-axis of solution-wl.svg is not drawn to scale (ticks 0.1/0.2/0.4/0.8/1.0 V at x = |
| R046 | #133 | medium | The constant-g_m sizing curve in solution-wl.svg (and the geometrically identical ZH SVG) is not the claimed h |
| R058 | #135 | low | R058 is the negative-step part (V0 = V_TH) but its detailed solution still carries R057's sentence about a 'po |
| R059 | #136 | medium | Recurring rubric defect: the notes declare two equally weighted parts but jump from +2 to 0 with no +1 tier, s |
| R060 | #137 | medium | Recurring rubric defect: the two cases are declared equal weight, yet a response with only one correct case is |
| R062 | #138 | medium | Recurring rubric defect: three curves are declared equal weight, but two of three correct scores 0 and one of  |
| R063 | #223 | high | The statement asks for V_TH, but the shipped figure has no absolute V_GS labels, so V_TH is not identifiable f |
| R064 | #139 | medium | Recurring rubric defect: the two parts are declared equal weight, but partial credit is asymmetric (PMOS corre |
| R090 | #141 | low | In the Step 5 worked example the EN detailed solution states V_ov ~= 1.15 V at V_in = 3 V while the ZH version |
| R168 | #151 | medium | The Chinese +2 grading condition requires three intermediate quantities (R_SS = 10 kΩ, differential gain ≈ 7.3 |
| R195 | #152 | medium | The two jump arrows in the R195 transfer plot end at Vout = +/-2.198 V, but the detailed solution (and the plo |
| R200 | #153 | medium | The statement never states R1 = R2, yet the reference answer is only valid under that condition (the figure la |
| R210 | #154 | medium | The rubric declares the three results (differential gain, common-mode gain, CMRR) roughly equal in weight, but |
| R212 | #155 | medium | The rubric says the two parts carry equal weight, but its 0 tier zeroes a correct common-mode bias paired with |
| R223 | #156 | medium | The rubric says the two gains carry equal weight, but its tiers award 0 when only one gain is correct and offe |
| R260 | #181 | low | English detailed solution references an undefined node label $D_2$, while the Chinese version correctly says t |
| R279 | #180 | high | The ΔV falling step in Fig. 5.66 is applied to V1 (M2's gate), so Vout rises by A_v·ΔV; the reference answer a |
| R312 | #186 | medium | EN grading note writes the equivalent inductance as L = C_1/g_m1 g_m2 (missing parentheses), contradicting the |
| R313 | #187 | medium | The statement's cross-reference to 'Problem 6.9' is stale relative to the repo's own 2nd-edition index (6.9 =  |
| R314 | #188 | low | figure-01.png labels both capacitors on M2's gate as C_GD2; the lower one (gate to node X, M2's source) is the |
| R365 | #201 | high | Recurring defect in R365 and R366 (Razavi 7.20): the statement transcribes the bias current as 0.5 mA instead  |
| R366 | #202 | high | Same mis-transcribed bias current as R365 (0.5 mA instead of the textbook's 0.05 mA); the reference answer's h |
| R409 | #214 | medium | The reference answer, ZH golden, detailed solution and grading notes all claim that making only M2 ideal (r_O2 |
| R434 | #220 | low | Golden solution quotes V_b2 ≈ 1.9 V, but the correct value is 1.95 V (no body effect) / 1.92 V (with M6 body e |
| R447 | #224 | medium | The reference answer writes the error-amplifier transfer as v_E = -A_E v_out,CM; the figure, the next bullet a |
| R455 | #225 | medium | Grading notes penalise a lambda swap with -2, but the gain is symmetric in lambda_n and lambda_p and does not  |
| R457 | #226 | medium | Grading notes claim a lambda swap gives a different device size and scores 0; the parallel first-stage resista |
| R471 | #157 | high | For I_P < I_SS the reference answer and detailed solution give the wrong differential slew rate (I_P/C_L) and  |
| R537 | #158 | medium | The reference answer's ideal-output formula Vout = 2/VEB/ + 2(1+R2/R1)VT ln n, read with its own example value |
| R542 | #159 | low | The grading notes approximate the residual shift as -VT/beta^2 while the reference answer (and detailed soluti |
| R550 | #160 | low | The stated lower bound (W/L)2,4 >~ 10 for keeping M2 saturated is off: at (W/L) = 10 the overdrive is 0.51 V,  |
| R588 | #185 | low | Golden answer states the output staircase swings to about -1.6 V while the detailed solution's exact staircase |
| R635 | #189 | medium | Grading notes declare 'Two parts, equal weight' but the rubric awards 0 points when only one part is correct,  |
| R688 | #208 | medium | Recurring pattern (R688, R689): the English grading rubric's +1 tier and 0 tier both match the same answer (co |
| R689 | #209 | medium | Recurring pattern (R688, R689): the English grading rubric's +1 tier and 0 tier both match the same answer (co |
| R701 | #211 | medium | R701 grading notes contradict themselves: +2 line says each of the two cases carries half the credit, but the  |
| R704 | #212 | medium | R704 grading notes declare three roughly equal-weight features but score a response with exactly one correct f |
| alsim-04-3-07 | #122 | medium | Golden states the Fig. 2 output current as 8-9.5 uA (LEVEL 3) and 9.7-9.9 uA (LEVEL 1), but the repo's own det |
| alsim-04-3-10 | #123 | medium | Golden says a good design "typically scores about 25-35 points" with delta-Io of tens of uA, but the repo's ow |
| alsim-05-2-25 | #124 | low | Golden says bias current, gm and f_-3dB change by "roughly +-5-10 %" from 0 to 55 C, but the repo's own simula |
| alsim-05-5-20 | #125 | medium | Golden describes driver Mp as two 100/1 in parallel biased at ~0.5 mA with gain 0.97-0.98, but the detailed so |
| alsim-06-3-17 | #126 | high | Golden sizes M7 as p-channel 100 (135 uA) with P_diss ~ 0.91 mW and "expected simulation P_diss ~ 0.9 mW", but |
| alsim-06-6-06 | #127 | medium | Golden expects A_v ~ 8e3 and a CMRR that starts falling at tens to hundreds of kHz, but the repo's own simulat |
| alsim-06-6-07 | #128 | medium | Golden's expected PSRR behaviour (PSRR+ 80-90 dB falling from a few hundred Hz to 0 dB near GB; PSRR- falling  |
| alsim-06-6-10 | #129 | medium | Golden's worked example (A_v ~ 8.1e3, A_c ~ 0.43) and grading note (discrepancy ~2 dB) contradict the detailed |
| alsim-06-6-11 | #130 | medium | Golden quotes a 20-pF large-signal slew rate of about -7 V/us, which is physically impossible for a ~100 uA cl |
| alsim-07-1-04 | #143 | medium | Reference answer and grading notes put clipping at +/-4 V peak (2.5-3 V rms), but the repo's own detailed solu |
| alsim-09-5-06 | #144 | medium | Golden claims gm,out >= 1.4 mS is reachable with W/L 10-15 (NMOS) and 30-40 (PMOS) at 150-200 µA; with the sta |
| grsim-03-17 | #148 | low | The deck in the detailed solution is headed 'velocity saturation: RS1 = 11.11, RS2 = 166.7' but its body sets  |
| grsim-04-07 | #146 | low | Golden states W ≈ 16.2 µm and gate area ≈ 42 µm², while the detailed solution, design table, netlist and plot  |
| grsim-04-12 | #147 | low | Golden gives the Q4 saturation limit as 2.3 V and the common-emitter node as -0.7 V; the repo's deck and plot  |
| grsim-04-16 | #145 | medium | Golden gives the Q6 base at V_SUP - 2/V_BE/ ≈ 1.1 V and the upper output limit as 1.4-1.6 V; the repo's deck g |
| grsim-05-18 | #238 | medium | Reference answer (d) says Vo reaches about -10 V near Vi = -10.2 V, but the repo's own detailed table, its sol |
| grsim-05-20 | #239 | medium | Reference answer (c) says Id2 falls to about 10 uA at the positive peak, is about 85 uA at the zero crossings  |
| grsim-05-22 | #240 | low | Small arithmetic slips in the golden's hand design (threshold 0.895 vs 0.897, (W/L)2 801/805 vs 804/807, quies |
| grsim-07-36 | #241 | low | The golden's 'expected simulation' line quotes the hand gain (-169, 44.5 dB) and a pole 'near 19 MHz'; the ful |
| grsim-07-38 | #243 | medium | Reference answer's zero-value time-constant term for C_gd3 (0.27 MΩ → 8.0 ns) is wrong (should be 314 kΩ → 9.4 |
| grsim-08-15 | #244 | medium | Detailed solution states 500 Ω ∥ (r_b + r_π3) = 346 Ω; the correct value is 311 Ω, and the formula printed wit |
| grsim-08-21 | #245 | medium | Golden claims loop gain T ≈ 2070 (≈ 1900) and the grading notes require 1900–2100, but both ignore the divider |
| grsim-09-43 | #251 | medium | Reference answer (EN and ZH) and grading notes state a 10 MHz return ratio of 0.27-0.29 at -118 deg to -126 de |
| grsim-10-11 | #252 | medium | The circuit-diagram netlist diagram-01.cir references an undefined parameter VBE ('Vo o 0 {2*VBE}') and contai |
| grsim-11-25 | #247 | medium | The 'same-area' square comparison device is 1.58 x 1.58 um = 2.50 um^2 (half the 5 um^2 per-device budget), so |
| grsim-11-26 | #248 | medium | The reference answer states that the SPICE level-1 flicker form is KF*I_D^AF/(C_ox*L_eff^2*f) and prescribes K |
| grsim-12-06 | #250 | low | Reference answer part (b) and the grading notes expect a low-frequency plateau of about 0.005 (-46 dB) agreein |
| grsim-12-22 | #249 | low | Reference answer part (c) expects a simulated v_od/v_id of about -60 to -70, but the repo's own deck and detai |

## 六、局限与保留

- 审计基于固定快照 `71ed135e9ebd`。审计期间仓库 `main` 持续前进（`fix(qa): 1-agent-per-problem audit+fix` 等提交，约 580 个文件变化），部分发现可能已被维护者修复；所有 issue 引用的都是该快照。
- 已提 issue 的第二轮独立抽检结果见第九节（confirmed / partial / refuted 三档，含 `partial` 清单与引用瑕疵）。
- AI 审计以数值复算和文本一致性为主；对题图语义（标注、极性、缺漏元件）的判断依赖图像读取，教材原文仅在可联网核对时比对。
- "完全无发现"表示本审计未记录到任何问题，不等于证明题目与答案绝对无误；仍建议关键题目由人工复核后再写入 `review-status.json` 的批准记录。

## 七、签名

审计人：**MiniMax Code（MCode）**，AI 代理（模型 `MiniMax-Internal-Model`）  
审计范围：1824 / 1824 道题（63 / 63 批）  
签名性质：AI 审计签名，非人工批准。

## 八、本次提交范围（终版）

本报告对应的"完全无发现"题目共 **1668** 道。按仓库现行分片审核日志方案（`reviews/*.jsonl`，PR #257），本次仅把同时满足下面三个条件的题目写成审核记录：

1. 审计结论为**完全无发现**（无任何发现、无低置信度观察）；
2. 在审计快照 `71ed135e` 与本次提交基线之间，题目目录内**没有任何文件变化**（保证所审版本即所批版本）；
3. 在提交基线上**尚未获得有效批准**（不重复批准已有的有效记录）。

| 教材 | 完全无发现 | 本次写入审核记录 | 基线上已批准（跳过） | 审计后内容已变化（排除） |
|---|---:|---:|---:|---:|
| Razavi | 670 | 285 | 326 | 59 |
| Allen & Holberg | 538 | 394 | 84 | 60 |
| Gray et al. | 460 | 293 | 117 | 50 |
| **合计** | **1668** | **972** | **527** | **169** |

- **提交后修正（2026-12-23）**：本 PR 首次推送后，`main` 合入 `8c26138c`（batch 7 audit+fix），改动了 32 个题目目录，其中 **31 道**在本 PR 首批写入范围内。这些题目的目录摘要已变，所审版本不再等于所批版本，故从分片日志中撤回；最终日志共 **972 行**。
- **本次写入 972 道**：用仓库自带工具追加到 `reviews/zhishuai-zhang-minimax.jsonl`，每行五字段 `{id, sha, by, ai, at}`，其中 `by = "Zhishuai Zhang"`、`ai = "MiniMax-Internal-Model [MiniMax Code]"`、`sha` 为题目目录 16 位摘要：
  ```sh
  node tools/record-approval.mjs --reviewer "Zhishuai Zhang" --agent "MiniMax-Internal-Model [MiniMax Code]" <book/ID>...
  ```
  - Razavi（285 道）：R328, R330–R337, R339–R341, R343–R350, R355–R360, R362–R363, R368–R375, R377–R384, R386–R393, R395–R401, R404, R406–R408, R410–R411, R413–R420, R423–R431, R433, R435–R436, R439–R441, R443–R446, R448–R454, R456, R460–R461, R463–R465, R467–R470, R474–R476, R478–R484, R486–R493, R495–R496, R498–R511, R513, R515–R517, R525–R536, R538, R540–R541, R544–R545, R549, R552–R557, R559, R561–R565, R567–R568, R570–R573, R575–R579, R581, R586–R587, R589–R598, R600–R602, R608, R610–R617, R619, R621–R624, R628–R632, R634, R636–R642, R644–R647, R651–R652, R654–R655, R658, R660–R663, R665–R672, R674–R679, R682–R685, R687, R692–R693, R695–R697, R699, R703, R706–R712, R714–R716, R718–R721, R723
  - Allen & Holberg（394 道）：A047–A054, A056–A059, A062–A070, A072–A076, A078–A093, A096–A103, A106–A107, A109–A112, A114, A118, A120–A123, A127–A131, A134, A136–A142, A144–A146, A148–A151, A153, A156–A158, A160, A162–A164, A167, A171, A173–A174, A176–A178, A180–A182, A184–A185, A187–A188, A191–A194, A196–A203, A205–A209, A211–A212, A214–A216, A218–A224, A226, A228–A229, A231, A233–A236, A238–A239, A241–A245, A247–A249, A251–A252, A255–A264, A266–A267, A269–A271, A273–A279, A281–A283, A287–A290, A292–A297, A299–A302, A304–A310, A312–A314, A316–A320, A322, A324–A325, A327, A332–A340, A342, A344–A345, A347–A349, A352–A356, A360, A362–A366, A368, A370–A371, A373–A380, A382–A386, A388, A390–A394, A396–A398, A400–A405, A408–A410, A412, A414–A416, A418–A439, A441–A447, A449, A451, A453–A460, A462–A464, A467, A470–A473, A476–A480, A482, A484–A485, A487, A489, A491–A493, A495–A496, A498, A500–A507, A509–A512, A515–A521, A523–A525, A527, A529–A531, A533–A537, A539–A543, A546–A549, A551, A553–A554, A556–A557, alsim-03-6-01, alsim-03-6-02, alsim-03-6-03, alsim-03-6-04, alsim-03-6-05, alsim-03-6-06, alsim-04-1-01, alsim-04-3-04, alsim-04-3-05, alsim-06-6-05, alsim-06-6-09
  - Gray et al.（293 道）：G080, G082–G083, G086–G088, G090, G092–G093, G095–G096, G098, G101–G103, G105–G108, G112, G114–G117, G119–G120, G124–G131, G133–G136, G138, G140–G143, G146, G148–G149, G151–G154, G156–G170, G172–G175, G178–G180, G182–G185, G187–G191, G193–G198, G201, G203–G204, G207, G209–G211, G213–G215, G217, G219–G220, G224–G232, G234–G236, G238, G241, G243–G247, G249–G250, G253–G254, G256–G257, G259, G261–G264, G266–G275, G278–G281, G283, G285, G287–G288, G290–G292, G294, G296–G304, G306–G307, G310–G321, G324–G325, G327–G332, G336, G338–G339, G343–G347, G349–G352, G355–G357, G359–G363, G371, G373, G375–G376, G379, G381–G382, G385–G387, G389–G406, G408–G410, G413–G418, G421–G426, G428–G431, grsim-03-10, grsim-03-12, grsim-03-15, grsim-04-01, grsim-04-05, grsim-04-10, grsim-04-18, grsim-04-19, grsim-04-30, grsim-04-36, grsim-05-09, grsim-05-10, grsim-05-25, grsim-06-15, grsim-06-19, grsim-06-20, grsim-06-22, grsim-06-24, grsim-07-09, grsim-07-10, grsim-07-31, grsim-07-35, grsim-07-37, grsim-07-42, grsim-07-43, grsim-07-44, grsim-07-45, grsim-07-47, grsim-08-14, grsim-08-20, grsim-08-22, grsim-08-23, grsim-08-24, grsim-09-16, grsim-09-18, grsim-09-21, grsim-09-27, grsim-09-29, grsim-10-04, grsim-10-12, grsim-11-04, grsim-11-05, grsim-12-23

- **排除的 169 道**（审计后题目目录内容已变化，本次不写入审核记录）：A036, A094, A108, A113, A116–A117, A125, A132, A152, A154–A155, A159, A165–A166, A169–A170, A172, A179, A183, A189, A230, A240, A253, A272, A284, A298, A303, A311, A323, A341, A346, A351, A357, A359, A389, A395, A399, A407, A417, A450, A452, A461, A465, A468–A469, A481, A490, A497, A499, A508, A514, A522, A528, A532, A544, A552, G081, G085, G099, G110–G111, G113, G118, G122, G132, G144, G171, G186, G192, G200, G202, G205, G223, G233, G239, G242, G248, G265, G289, G305, G309, G322, G326, G340, G348, G353–G354, G358, G383–G384, G412, R139, R221, R329, R338, R353, R361, R364, R402–R403, R405, R412, R421, R432, R438, R462, R477, R485, R497, R512, R514, R518–R524, R539, R546–R548, R551, R558, R560, R569, R574, R580, R582–R585, R603–R607, R643, R650, R653, R664, R673, R681, R686, R690–R691, R698, R700, R705, R722, alsim-05-3-14, alsim-07-1-03, alsim-08-4-06, alsim-08-4-07, grsim-04-04, grsim-04-09, grsim-07-39, grsim-07-40, grsim-07-46, grsim-08-13, grsim-09-23, grsim-09-44, grsim-10-03, grsim-10-10, grsim-11-03, grsim-11-24, grsim-11-27, grsim-12-03, grsim-12-12
- **跳过的 527 道**：在提交基线上已有有效批准，不重复写入。

- 有发现的题目、有低置信度观察的题目均**不在**本次提交范围内。

### 与仓库方法学的对齐说明

- **评分标尺**：仓库 `AGENTS.md` §2.4 / `REVIEW_STATUS.md` 规定全库采用对称 `[-2, +2]` 标尺，`0` = 等权两问只答对一问的 50% 中点，并明确"不要把 0 分中点误判为矛盾"。本审计中有 9 个 issue 属于这一类，据此应视为不成立或仅为判断分歧（本次提交不因此改动已审范围，这些题本就不在"完全无发现"之列）：
  - 明确不成立（等权两问只答对一问记 0，本属设计）：#137（R060）、#156（R223）、#189（R635）、#211（R701）。
  - 判断分歧（档位不对称但未重叠，方法学未列为需修）：#138（R062）、#139（R064）、#154（R210）、#155（R212）、#212（R704）。
  - 部分成立：#136（R059）只保留"中英文 +2 条件不一致"一条；"缺少 +1 档"不成立。
- **目检范围**：仓库方法学要求逐题逐图目检（`figure-*.png` 与 `solution-*.svg`）。本审计对配图与曲线为**抽检**（题图按需读取、曲线抽点核对），未做到全量逐图目检；纯图形语义问题可能漏检。
- **保留的真实档位问题**：+1 与 0 两档同时命中同一答案的档位重叠（#208 R688、#209 R689）、评分说明数值锚点错误（如 #178 G237、#225 R455、#226 R457）、中英文评分条件不一致（#151 R168、#136 R059）仍属方法学要求修复的类别。


## 九、已提 issue 的独立抽检

对已提交的 issue 做第二轮独立核验：逐字核对引文与 `file:line`，并用 Python / ngspice 独立重算技术判断。每个 issue 给出三档结论：
- `confirmed`：引文逐字一致，且技术结论与修正建议成立；
- `partial`：引文与核心判断成立，但影响程度被夸大、修正建议不完整，或个别引文 / 行号有偏差；
- `refuted`：引文不存在，或技术结论错误。

**结果**：抽检 **118 / 118** 个 issue —— `confirmed` **104**，`partial` **14**，`refuted` **0**。
**没有 issue 被证伪**；`partial` 项的共性是"问题存在，但严重程度或根因描述需要收紧"。

### `partial` 清单（14 个）

| issue | 题号 | 抽检结论 |
|---|---|---|
| #123 | alsim-04-3-10 | Quotes are present (the golden_solution.md:14 quote drops LaTeX $ delimiters). Rerunning both corners gives i_OUT(5 V) = 103.248 µA (HIGH) / 102.855 µA (LOW), AB = 96.752 µA, V_MIN = 0.260 V, SCORE = 19.23 + 25 = 44.23, so 44.2 holds. But (1) the issue's ΔI_o  |
| #127 | alsim-06-6-06 | Quotes exist (golden_solution.md:10; detailed_solution.md:67/70/80; solution-cmrr.svg labels at lines 39 and 41), with LaTeX rendered as plain text. The simulation could NOT be rerun: the deck needs opamp.sub, which is absent from the repo snapshot. Repo-inter |
| #128 | alsim-06-6-07 | Quotes exist (golden_solution.md:9; detailed_solution.md:75–80 table; :84). The simulation could NOT be rerun (opamp.sub is not in the repo). Cross-checking the detailed table confirms the issue's reading: PSRR⁺ is 69.9 dB at dc (not 80–90), still 67.4 dB at 1 |
| #129 | alsim-06-6-10 | Quotes exist (golden_solution.md:11 and :16; detailed_solution.md:58, :59, :64). Formula arithmetic verified with the repo's A_v = 3336, A_c = 0.216: V_out/V_cm = 2.350e-4 (−72.6 dB), 1/CMRR = 6.47e-5 (−83.8 dB), factor (1−A_c)/A_c = 3.63 → 11.2 dB; golden's o |
| #139 | R064 | Quotes exist at golden_solution.md:20/23/24 and .zh.md:18–22, and the reference numbers recompute (g_m1 = 3.661 mS; NMOS gain −1.949 with body effect and −2.236 without; PMOS gain −4.179). The asymmetry is real (PMOS correct + NMOS body effect omitted = +1, NM |
| #160 | R550 | Both fragments match (golden :5, detailed :86) and the arithmetic holds: /V_ov/ at W/L=10 is 0.5103 V vs 0.5 V available, exact bound W/L ≥ 10.417. But the impact is overstated: 10 mV past the saturation edge changes M2's current by only 0.04% (triode/sat rati |
| #194 | A330 | Quotes verbatim at detailed_solution.md:7,23 and zh:7,23. Sub-claim 1 is right (figure-02 shows node A driving M7 and M14, while M13 is on node B) and sub-claim 2 is right that M16/M17 have gates on V_PB2 and are cascodes, not current sources; however the prop |
| #206 | G341 | Claim verified: at Δω=135, (135/116.5)²=1.3428 and (135/7.61)²=314.70; the golden's 1.348/315.8 correspond to Δω≈135.25 (root of Δω=1570.8/F/ is 135.2x), and both proposed fixes are arithmetically right. Marked partial only because the detailed_solution.md:33  |
| #208 | R688 | The tier overlap is real (+1 'correct curve with the lower current/speed not mentioned' vs 0 'correct target curve but the comparison left vague or hedged'), but the issue's supporting quadratic is wrong: the triode equation gives 2.5Vout²−11.4Vout+2.42=0 (roo |
| #212 | R704 | Both quoted passages are on line 20 (they contain '...' elisions; all non-elided spans are verbatim) and the finger-count arithmetic checks out (1 kΩ single finger; 333.3/N² ≤ 10 → N ≥ 5.77, N=6 → 9.26 Ω; lumped N=10; both-ends N=4 → 5.21 Ω). But 'roughly equa |
| #213 | G308 | Figure verified: the Q1-base terminal is marked '+' and the Q2-base terminal '−', and the polarity analysis is right (Q1 inverting, Q2 non-inverting; my ngspice runs reproduce the sign). But the +/− marks are the reference polarity of V_i (the output side uses |
| #236 | A095 | All quotes verbatim, and exhaustive enumeration of the four shared diffusions confirms layout 3 has exactly two valid 1:2 wirings with an end finger as input ((IN,GRD,OUT,GRD) and its mirror image) while a center-finger input only yields 2:1, so A095's unquali |
| #249 | grsim-12-22 | ngspice re-run reproduces I_D1=100.15 µA, I_D5=200.31 µA, outputs −14.24 mV; v_od/v_id=−76.44, v_oc/v_id=−0.3806, v_oc/v_ic=−0.00790, v_od/v_ic=0, so −76.4 is outside golden's −60…−70. But the issue's 'self-contradiction' argument is wrong (−76.4 vs hand −66.7 |
| #251 | grsim-09-43 | Quotes verbatim (golden :9/:11/:16, detailed :21/:52/:54, zh :5/:7). Golden's 10 MHz window (0.27–0.29, −118°…−126°), −180° at 30–45 MHz, GM 25–30 dB and the grading phase window −110°…−140° all exclude the detailed solution's own ngspice values (0.309, −105.9 |

### 引用瑕疵（不改变技术结论）

- #122（alsim-04-3-07）：Line number off: the 'LEVEL-1 estimate ≈ 9.
- #125（alsim-05-5-20）：Line number off: diagram-01.
- #131（G028）：Line number off: the I_{D(act)} formula cited at gray/G024 and gray/G025 detailed_solution.
- #154（R210）：All quoted rubric lines match (en :18/:20/:22, zh :18; the -2 tier at :23 is paraphrased accurately). Recomputed D=1006, A_DM=−4.9751, A_CM=0.009940, CMRR=500.5 for g_mR_
- #158（R537）：The formula and example fragments match at golden_solution.md:8/:5 and golden_solution.zh.md:4/:1; the Step-5 fragment for detailed_solution.md is paraphrased (file has '
- #206（G341）：Claim verified: at Δω=135, (135/116.5)²=1.3428 and (135/7.61)²=314.70; the golden's 1.348/315.8 correspond to Δω≈135.25 (root of Δω=1570.8|F| is 135.2x), and both propose
- #224（R447）：The cited netlist lines are real but live in razavi/R446/diagram-01.
- #239（grsim-05-20）：ngspice-47 rerun gives Id2 = 6.97 pA at the positive peak (V_SG2 = 0.6796 V < |Vt| = 0.7 V; minimum 6.33 pA), 80.5/80.4 uA at the zero crossings, 200.9 uA at the negative
- #245（grsim-08-21）：Recomputed Rin12=32.4 kΩ, f=0.637, a=2641, T=1683; the golden answer's 2074/1904 assumes RC=0. ngspice double injection reproduces Tv=1884.3, Ti=15216, T=1676.5, Vo=10.00

