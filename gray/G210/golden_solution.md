# Golden Solution - G210

## Reference answer

$T_0 \approx 2.9\ \mu$s → $f_{-3\text{dB}} \approx 55$ kHz (low-frequency gain −69.5).

- $\tau_F = 256$ ps; $C_{\pi1} = 256\ \mathrm{ps}\times1.92\ \mathrm{mA/V} + 2\ \mathrm{pF} = 2.49$ pF; $C_{\pi2} = 11.84$ pF; $r_{\pi1} = 52\ \mathrm{k\Omega}$; $R_{E1} \equiv r_{\pi2}\parallel R_B = 2.22\ \mathrm{k\Omega}$; $R_i = r_{\pi1} + (\beta+1)R_{E1} = 275.8\ \mathrm{k\Omega}$; $i_o/i_{b1} = \beta\bigl[1 + (\beta+1)R_B/(R_B+r_{\pi2})\bigr] = 8708$.
- $C_{\pi1}$: $r_{\pi1}\parallel\dfrac{R_S + R_{E1}}{1 + g_{m1}R_{E1}} = 14.1\ \mathrm{k\Omega}$ → 35.2 ns.
- $C_{\mu1}$ (base of $Q_1$ to output): $R_A = R_S\parallel R_i = 100\ \mathrm{k\Omega}\parallel 275.8\ \mathrm{k\Omega} = 73.4\ \mathrm{k\Omega}$, $G_m = 8708/R_i = 31.6$ mA/V → $R_{\mu1} = R_A + R_L + G_m R_L R_A = 7.03$ MΩ → 2.81 µs (2811 ns).
- $C_{\pi2}$: $r_{\pi2}\parallel R_B\parallel\dfrac{R_S + r_{\pi1}}{\beta+1} = 896\ \Omega$ → 10.6 ns; $C_{\mu2}$: $105.5\ \mathrm{k\Omega}$ (≈ 106 kΩ) → 42.2 ns; $C_{cs1}$, $C_{cs2}$: $R_L = 3\ \mathrm{k\Omega}$ → 3 ns each.
- $T_0 = 2905$ ns → $f_{-3\text{dB}} = 54.8$ kHz (exact nodal analysis: 54.8 kHz). The bleed resistor raises the low-frequency gain (−69.5 vs. −49.1) and increases the Miller effect on $C_{\mu1}$, so the bandwidth is lower than without the bleed resistor (≈ 73 kHz).

## Grading notes

+2: $f_{-3\text{dB}}$ ≈ 50–60 kHz (reference 54.8 kHz) with $R_B$ included in the small-signal circuit ($R_{E1} = r_{\pi2}\parallel R_B$), $r_{\pi1} = 52\ \mathrm{k\Omega}$ and $C_{\pi1} \approx 2.49$ pF evaluated at $I_{C1} = 50\ \mu$A, and $C_{\mu1}$ identified as dominant ($R_{\mu1} \approx 7.0$ MΩ). (Omitting $Q_1$'s collector current $i_{c1}$ gives 55.4 kHz and still qualifies if the rest of the ZVTC derivation is sound.) +1: correct ZVTC setup with $R_B$ included in the small-signal circuit, but one or more non-dominant time constants wrong/omitted (e.g., $C_{\pi1}$ taken as $C_{je} = 2$ pF, or $R_{\pi2}$/$R_{\mu2}$/$C_{cs1}$ slightly off) or a minor arithmetic/rounding slip keeping $f_{-3\text{dB}}$ within ±15% (≈ 47–63 kHz). 0: correct ZVTC method with $R_B$ included, but the dominant resistance $R_{\mu1}$ or final $f_{-3\text{dB}}$ is off by > 15% (e.g., using $|A_{v0}| = 69.5$ instead of $G_m R_L = 94.7$ in $R_{\mu1}$, giving $R_{\mu1} \approx 5.18$ MΩ and $f_{-3\text{dB}} \approx 73.5$ kHz, or a unit/summation slip in $T_0$). −2 (asserted as fact): $C_{\mu1}$ not Miller-multiplied (giving a bandwidth near or above 1 MHz), bleed resistor $R_B$ ignored in the small-signal circuit (omitting $R_B \parallel r_{\pi2}$, giving ≈ 51.7 kHz at $I_{C1} = 50\ \mu$A or ≈ 73 kHz if the no-$R_B$ bias is also kept), or a claim that the bleed resistor raises the Darlington bandwidth by a large factor.
