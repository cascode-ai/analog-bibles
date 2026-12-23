# Golden Solution - G189

## Reference answer

Each transistor (biased in saturation): $I_D = I_{SS}/2 = 0.5$ mA, $W/L_{\text{eff}} = 62.5$, $g_m = \sqrt{2k_n'(W/L_{\text{eff}})I_D} = 1.94$ mA/V ($1.936$ mA/V unrounded), $C_{gs} = \tfrac{2}{3}WL_{\text{eff}}C_{ox} = 74.7$ fF ($74.67$ fF), $C_{gd} = 14$ fF.

- DM gain: $A_{dm}(s) \approx \dfrac{-g_mR_L}{1 + s/\omega_{p,dm}}$, with low-frequency gain $A_{dm}(0) = -g_mR_L = -5.81$ ($15.3$ dB) and Miller input pole $\omega_{p,dm} = 1/\{R_S[C_{gs} + C_{gd}(1 + g_mR_L)]\} = 1/(5\ \mathrm{k\Omega}\times170\ \mathrm{fF}) = 1.18\times10^9$ rad/s ($f_{p,dm} \approx 187$ MHz; exact dominant pole / $-3$ dB frequency $\approx 182$ MHz). Thus $|A_{dm}|$ is flat at $15.3$ dB over $10$ kHz–$20$ MHz ($15.2$ dB, i.e., $-0.05$ dB drop, at $20$ MHz).
- CM gain: With tail impedance $Z_T = R_T \parallel (1/sC_T) = R_T/(1 + sR_TC_T)$, the CM half-circuit has source impedance $2Z_T = 2R_T \parallel \bigl(1/(sC_T/2)\bigr) = 2R_T/(1 + sR_TC_T)$:
  $$A_{cm}(s) \approx -\frac{g_mR_L}{1 + 2g_mZ_T} = -\frac{g_mR_L(1 + sR_TC_T)}{1 + 2g_mR_T + sR_TC_T} \approx -\frac{R_L}{2Z_T} = -\frac{R_L}{2R_T}(1 + sR_TC_T),$$
  valid over $10$ kHz–$20$ MHz because $2g_m|Z_T| \ge 15.4 \gg 1$. Low-frequency value $-R_L/(2R_T) = -0.0050$ ($-46.0$ dB); zero at $f_z = 1/(2\pi R_TC_T) = 265$ kHz, above which $|A_{cm}|$ rises at $+20$ dB/decade: $\approx 0.019$ ($-34.3$ dB) at $1$ MHz, $\approx 0.19$ ($-14.6$ dB) at $10$ MHz, $\approx 0.37$ ($-8.6$ dB) at $20$ MHz. (The remaining high-frequency poles lie above $200$ MHz; $C_{gd}$ feedthrough shifts the zero negligibly, to $\approx 269$ kHz.)
- CMRR: $\mathrm{CMRR}(j\omega) = |A_{dm}/A_{cm}| \approx \left|1 + \dfrac{2g_mR_T}{1 + j\omega R_TC_T}\right| \approx \dfrac{2g_mR_T}{|1 + j\omega R_TC_T|}$: $1162$ ($61.3$ dB; exact $1163$) at low frequency, falling at $-20$ dB/decade above $265$ kHz: $\approx 302$ ($49.6$ dB) at $1$ MHz, $\approx 31.2$ ($29.9$ dB) at $10$ MHz, $\approx 15.5$ ($23.8$ dB) at $20$ MHz.

![Magnitudes in dB versus log frequency from 10 kHz to 20 MHz: flat 15.3-dB differential gain, common-mode gain rising from −46.0 dB above the 265-kHz zero, and CMRR falling from 61.3 dB](/q/G189/solution-curves.svg)

## Grading notes

Three quantities, equal weight. +2: $A_{dm} \approx -5.8$ (15.3 dB) flat over the band (its pole near 180–190 MHz), $|A_{cm}| \approx 0.005$ (−46 dB) rising at +20 dB/dec above ≈ 265 kHz to ≈ −8.5 dB at 20 MHz, and CMRR ≈ 61 dB falling at −20 dB/dec above ≈ 265 kHz to ≈ 24 dB at 20 MHz; values within ±1.5 dB. +1: all shapes and break frequencies right with one level off by a slip, or the CM zero off by a factor of 2 (wrong halving/doubling of $R_T$ or $C_T$) with everything else right. 0: two of the three quantities right. −2 (asserted as fact): the CM gain decreasing with frequency or flat, CMRR increasing with frequency, or a DM pole placed inside the band through a modeling error (e.g., $C_T$ or $R_T$ included in the DM half-circuit, Miller multiplication applied to $C_{gs}$, or $g_m$ wrong by 10× from a wrong formula). If the DM transfer function is set up correctly and only an arithmetic slip in one coefficient puts the pole inside the band (making the DM gain and CMRR curves wrong), score it as a computational slip, not −2: 0 when the setup and the CM gain are right.
