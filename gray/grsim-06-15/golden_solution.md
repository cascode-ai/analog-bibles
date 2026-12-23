# Golden Solution - grsim-06-15

## Reference answer

Hand-analysis results (square law with $L_{eff} = 0.72\ \mu$m, $\lambda = 0.0556\ \mathrm{V^{-1}}$, $|V_A| = 18$ V; supplies $V_{DD} = +1.5$ V and $V_{SS} = -1.5$ V, labeled $-V_{DD} = -1.5$ V in Fig. 1):
- Bias currents: $|I_{D8}| = 200\ \mu$A. $M_5$ and $M_7$ have the same $V_{SG}$ and $W/L$ as $M_8$, so $|I_{D5}| = |I_{D7}| = 200\ \mu$A. Then $|I_{D1}| = |I_{D2}| = I_{D3} = I_{D4} = 100\ \mu$A and $I_{D6} = 200\ \mu$A (ignoring channel-length-modulation differences of a few percent). The sizes satisfy $(W/L)_3/(W/L)_6 = \tfrac12(W/L)_5/(W/L)_7$, so $M_3$, $M_4$, $M_6$ have equal current densities.
- Overdrives (using effective ratios $150/0.72 = 208.3$, $100/0.72 = 138.9$, $50/0.72 = 69.4$): $|V_{ov1,2}| = \sqrt{2(100\ \mu\mathrm{A})/(64.7\ \mu\mathrm{A/V^2}\cdot 208.3)} = 0.122$ V; since $\mu_n C_{ox}(W/L)_{3,4} \approx \mu_p C_{ox}(W/L)_{1,2}$, $V_{ov3,4} = V_{ov6} = 0.122$ V as well, and $|V_{ov5,7,8}| = 0.172$ V.
- Low-frequency gain: $g_{m1} = g_{m3} = 1.64$ mS, $g_{m6} = 3.28$ mS; $r_{o2} = r_{o4} = 180$ kΩ, $r_{o6} = r_{o7} = 90$ kΩ. With $v_i = v_{g1} - v_{g2}$ as marked in Fig. 1 ($M_1$'s gate is the inverting input as seen at $v_o$), $A_{v1} = g_{m1}(r_{o2}\parallel r_{o4}) = +148$ and $A_{v2} = -g_{m6}(r_{o6}\parallel r_{o7}) = -148$, so $A_v \approx -2.2\times10^4$ (unrounded $-2.18\times10^4$, 87 dB). If the drawn ratios were used as effective $W/L$, $A_v \approx -1.6\times10^4$.
- Input common-mode range (bodies of $M_1$, $M_2$ tied to their common source, so $|V_{t1}| = 0.8$ V with no body effect):
  $$V_{SS} + V_{t3} + V_{ov3} - |V_{t1}| < V_{IC} < V_{DD} - |V_{t1}| - |V_{ov1}| - |V_{ov5}|,$$
  i.e. $-1.58\ \mathrm{V} < V_{IC} < +0.41$ V. Because the lower limit lies below the $-1.5$-V supply, the usable range extends from about the negative rail ($-1.5$ V) to $+0.41$ V.
- Low-frequency supply gains:
  - Positive supply: $A^+ = v_o/v_{dd} \approx 0$. The direct coupling through $r_{o7}$ ($+r_{o6}/(r_{o6}+r_{o7}) = +0.5$) cancels the path through $M_5$ and the matched first stage ($\approx -g_{m6}(r_{o6}\parallel r_{o7})/(2g_{m3}r_{o5}) = -0.5$, since $v_{gs6} = v_y = v_x \approx v_{dd}/(2g_{m3}r_{o5})$ by symmetry), because $|V_{A5}| = |V_{A7}|$ and $V_{ov3} = V_{ov6}$. Exact small-signal analysis leaves a residue of $\approx +3.4\times10^{-3}$, so $PSRR^+$ is very large.
  - Negative supply: $A^- = v_o/v_{ss} \approx r_{o7}/(r_{o6}+r_{o7}) = 0.5$, so $PSRR^- = |A_v|/A^- \approx 4.4\times10^4$ (93 dB). Because $M_3$–$M_4$ are referenced to $v_{ss}$ while the degenerated PMOS pair looks high-impedance ($\approx 2g_{m1}r_{o1}r_{o5}$), the matched first-stage output $v_y = v_x$ tracks $v_{ss}$ almost 1-for-1, making $v_{gs6} = v_y - v_{ss} \approx 0$; together with $v_{sg7} = 0$, $r_{o6}$ and $r_{o7}$ form a simple divider from $v_{ss}$ to ac ground ($V_{DD}$).
- SPICE verification (level-1 ngspice, $L = L_{eff} = 0.72\ \mu$m, $\lambda = 0.0556\ \mathrm{V^{-1}}$): all devices saturated; $|I_{D5}| = 196\ \mu$A, $|I_{D7}| = I_{D6} = 206\ \mu$A, $|I_{D1,2}| = I_{D3,4} = 98.0\ \mu$A; $|A_v| = 2.73\times10^4$ (88.7 dB); input CMR from $-1.5$ V to $\approx +0.42$ V (where $M_5$ reaches saturation boundary); $A^+ = -0.018$, $A^- = +0.505$.

## Grading notes

A correct simulation (any reasonable level-1/square-law model with these parameters) shows:
- all transistors saturated at the quiescent operating point;
- $|I_{D5}| \approx |I_{D7}| \approx 200\ \mu$A and $|I_{D1,2}| \approx I_{D3,4} \approx 100\ \mu$A (within ≈ 10 %, the differences coming from channel-length modulation);
- an open-loop dc gain of order $10^4$ (within about a factor of 2 of $2.2\times10^4$, depending on the model's output conductance and effective length);
- a common-mode range whose upper limit is near $+0.4$ V and which reaches the negative supply;
- a positive-supply gain much smaller than 1 (ideally $\approx 0$; channel-length modulation mismatch or model details may leave $10^{-2}$–$10^{-3}$);
- a negative-supply gain near $+0.5$.

Scoring rubric:
- **+2**: Hand analysis matches the reference (bias currents, gain within $\pm 15\%$, CMR limits within $\pm 0.05$ V, $A^+ \approx 0$ via two-path cancellation, $A^- \approx 0.5$ via $v_{gs6} \approx 0$ as the first-stage output tracks $v_{ss}$) and SPICE simulation results are consistent with it.
- **+1**: One quantity or minor modeling detail is off (e.g. gain computed with drawn $L$, $\approx -1.6\times10^4$; or minor gap in the $A^-$ / SPICE explanation) while all other calculations and simulation checks are right.
- **0**: Bias currents and differential gain are right, but either supply gains or CMR is wrong (or SPICE verification is missing while hand analysis is mostly right).
- **-1**: Bias currents are right, but two or more of {gain, CMR, supply gains, SPICE check} have substantial errors (e.g. wrong CMR and wrong supply gains, or gain off by a factor of 2–4 with incomplete supply/SPICE analysis).
- **-2**: Wrong bias currents (e.g. tail current assumed $100\ \mu$A), gain off by an order of magnitude, or $A^+$ claimed $\approx 0.5$ and $A^- \approx 0$ (supplies swapped) / $A^- \approx +g_{m6}(r_{o6}\parallel r_{o7})$ from claiming $v_{g6}$ stays fixed.
