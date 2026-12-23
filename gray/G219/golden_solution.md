# Golden Solution - G219

## Reference answer

$T_0 \approx 2.79$ ns ($\approx 2.8$ ns) → $f_{-3\text{dB}} \approx 57$ MHz (low-frequency gain $-g_{m2}R_L = -8.22$).

- Device parameters: $g_{m1} = \sqrt{2k_n'(W/L_{\text{eff}})I_{D1}} = 0.612$ mA/V ($1/g_{m1} = 1.63\ \mathrm{k\Omega}$), $g_{m2} = 2.74$ mA/V, $C_{gs} = \tfrac{2}{3}WL_{\text{eff}}C_{ox} = 74.7$ fF.
- $C_{gs1}$ (gate–source of the unloaded follower): $1/g_{m1} = 1.63\ \mathrm{k\Omega}$ → 0.122 ns (0.12 ns).
- $C_{gd1}$ (gate to ac ground, drain at ac ground): $R_S = 100\ \mathrm{k\Omega}$ → 1.40 ns.
- $C_{sb1}$, $C_{gs2}$ (node $s_1$ to ground): $1/g_{m1} = 1.63\ \mathrm{k\Omega}$ → 0.294 ns (0.29 ns) and 0.122 ns (0.12 ns).
- $C_{gd2}$ ($s_1$ to output): $R_A + R_L + g_{m2}R_LR_A$ with $R_A = 1/g_{m1} = 1.63\ \mathrm{k\Omega}$ → $1.63 + 3 + 13.4 = 18.0\ \mathrm{k\Omega}$ → 0.253 ns (0.25 ns).
- $C_{db2}$ (output to ground): $R_L = 3\ \mathrm{k\Omega}$ → 0.60 ns. ($C_{db1}$ and $C_{sb2}$ are shorted.)
- $T_0 = 2.79$ ns (summed from unrounded intermediates; 2.78 ns if summed from two-decimal entries) → $f_{-3\text{dB}} \approx 57.0$ MHz (≈ 57 MHz; exact nodal analysis: ≈ 83 MHz, complex poles).

## Grading notes

- **+2**: All six non-shorted capacitances included with correct zero-value resistances ($R_{gd1} = R_S = 100\ \mathrm{k\Omega}$ without Miller multiplication, $R_{gs1} = R_{sb1} = R_{gs2} = 1/g_{m1} \approx 1.63\ \mathrm{k\Omega}$, $R_{gd2} \approx 18.0\ \mathrm{k\Omega}$, $R_{db2} = R_L = 3\ \mathrm{k\Omega}$, with $C_{db1}$ and $C_{sb2}$ shorted), giving $T_0 \approx 2.6\text{–}3.1\ \mathrm{ns}$ and $f_{-3\text{dB}} \approx 52\text{–}62\ \mathrm{MHz}$ (or a properly derived exact nodal-analysis value near $83\ \mathrm{MHz}$, $\approx 78\text{–}88\ \mathrm{MHz}$).
- **+1**: Valid zero-value time-constant setup with $C_{gd1}$ correctly un-Miller-multiplied ($R_{gd1} = R_S$) and $R_{gs1} = 1/g_{m1}$, but one non-dominant time constant is omitted or miscomputed (e.g., omitting $C_{sb1}$ gives $63.8\ \mathrm{MHz}$, omitting $C_{gd2}$ gives $62.7\ \mathrm{MHz}$, omitting $C_{gs1}$ or $C_{gs2}$ gives $59.6\ \mathrm{MHz}$, or neglecting Miller gain on $C_{gd2}$ gives $61.2\ \mathrm{MHz}$) or a minor arithmetic slip leaves $f_{-3\text{dB}}$ within $\pm 20\%$ ($\approx 46\text{–}68\ \mathrm{MHz}$).
- **0**: Correct MOSFET model and overall zero-value time-constant topology (no −2 error), but $f_{-3\text{dB}}$ is off by more than $20\%$ due to omitting a major capacitance (e.g., omitting $C_{db2}$ gives $72.7\ \mathrm{MHz}$; omitting $C_{gd1}$ gives $114\ \mathrm{MHz}$), omitting multiple capacitances (e.g., omitting both $C_{sb1}$ and $C_{db2}$ gives $83.9\ \mathrm{MHz}$), or a major calculation error in $g_m$, $C_{gs}$, or $R_{gd2}$.
- **−2 (asserted as fact)**: Fundamental topology or device-model error: applying Darlington-type Miller multiplication to $C_{gd1}$ ($R_{gd1} \approx 925\ \mathrm{k\Omega}$, $f_{-3\text{dB}} \approx 11\ \mathrm{MHz}$, as if $M_1$'s drain were tied to the output), assigning $C_{gs1}$ a resistance of order $R_S$ ($\approx 100\ \mathrm{k\Omega}$, yielding $\approx 16\ \mathrm{MHz}$ and falsely making $C_{gs1}$ dominant), or using a bipolar-style analysis with finite $r_\pi$ or $\beta$.
