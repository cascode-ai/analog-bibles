# Golden Solution - G312

## Reference answer

Open-loop gain ≈ 3.9 × 10⁴ (≈ 92 dB); unity-gain bandwidth ≈ 3.3 × 10⁸ rad/s ≈ 52 MHz; slew rate = 40 V/μs.

- $L_{\text{eff}} = 1 - 0.18 - 0.1 = 0.72$ μm; $\lambda_n = 0.02/0.72 = 0.0278\ \mathrm{V^{-1}}$, $\lambda_p = 0.04/0.72 = 0.0556\ \mathrm{V^{-1}}$.
- Currents: $M_5$ and $M_7$ mirror $M_8$ (same size): 200 μA each; $M_1$, $M_2$, $M_3$, $M_4$: 100 μA each; $M_6$ (100/1, twice $M_3$ and $M_4$) carries 200 μA, matching $M_7$.
- $g_{m1} = \sqrt{2k'_p(W/L_{\text{eff}})_1 I_{D1}} = \sqrt{2 \times 64.7\ \mu\mathrm{A/V}^2 \times 208.3 \times 100\ \mu\mathrm{A}} = 1.642\ \mathrm{mA/V}$ ($|V_{ov1}| = 0.122\ \mathrm{V}$).
- $R_1 = r_{o2}\|r_{o4} = 180\ \mathrm{k\Omega}\|360\ \mathrm{k\Omega} = 120\ \mathrm{k\Omega}$; first-stage gain $a_1 = g_{m1}R_1 = 197$.
- $g_{m6} = \sqrt{2k'_n(W/L_{\text{eff}})_6 I_{D6}} = \sqrt{2 \times 194\ \mu\mathrm{A/V}^2 \times 138.9 \times 200\ \mu\mathrm{A}} = 3.283\ \mathrm{mA/V}$; $R_2 = r_{o6}\|r_{o7} = 180\ \mathrm{k\Omega}\|90\ \mathrm{k\Omega} = 60\ \mathrm{k\Omega}$; second-stage gain $a_2 = g_{m6}R_2 = 197$.
- $|a_0| = 197 \times 197 \approx 38{,}800$ (91.8 dB). (Only the magnitude is asked; from the input marked + in the figure, which drives $M_1$ on the diode side of the mirror, the first stage is non-inverting and $M_6$ inverts, so the overall gain from that input is negative.)
- With the zero cancelled ($R_z = 1/g_{m6}$), unity-gain bandwidth $\omega_u = g_{m1}/C_c = 1.642\ \mathrm{mA/V}/5\ \mathrm{pF} = 3.28 \times 10^8\ \mathrm{rad/s} \to f_u = 52.3\ \mathrm{MHz}$ ($\approx 52$ MHz).
- Slew rate $SR = I_{D5}/C_c = 200\ \mu\mathrm{A}/5\ \mathrm{pF} = 40\ \mathrm{V/\mu s}$.

## Grading notes

+2: gain ≈ 3.9 × 10⁴ (accept 3.3–4.5 × 10⁴, e.g. with $(1+\lambda V_{DS})$ in $r_o$ or slightly different $L_{\text{eff}}$, and up to ~4.7 × 10⁴ if $(1+\lambda V_{DS})$ is kept consistently in both $g_m$ and $r_o$), unity-gain bandwidth ≈ 52 MHz (±10%; 3.3 × 10⁸ rad/s), slew rate 40 V/μs. +1: two of the three right and the third off by a slip, or values in rad/s vs Hz mislabelled once. 0: correct method but $\lambda$ wrong (e.g. $\lambda$ taken as $dX_d/dV_{DS}$ itself), changing the gain substantially with bandwidth and slew rate right; or $L_{\text{eff}}$ miscomputed/omitted (e.g. using drawn $L = 1$ μm everywhere), changing the gain (and bandwidth if propagated into $g_{m1}$) with the method and slew rate right. −2 (asserted as fact): slew rate from the 100-μA branch current (20 V/μs), bandwidth $g_{m6}/C_c$, wrong current distribution (e.g. $M_6$ at 100 μA), or the gain computed as a single stage. Side remarks that leave the three values unchanged, such as the 40 V/μs attributed to the output-stage current instead of the tail current $I_{D5}$ (both 200 μA here) or a wrong overall sign of the gain, are minor false claims: with all three values right such an answer is +1, and answers that make the same remarks get the same score.
