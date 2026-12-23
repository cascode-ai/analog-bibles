# Golden Solution - G375

## Reference answer

$\overline{i_i^2} \approx 1.31\times10^{-18}\ \mathrm{A^2}$, i.e., $i_{i,\mathrm{rms}} \approx 1.14\ \mathrm{nA}$; about 87% comes from flicker noise (86% from $M_1$ alone, plus ≈ 1% from $M_2$, via $\overline{v_{ia}^2}/R_F^2$), and almost all of the rest (≈ 13%) from the 10-kΩ feedback resistor. (If all resistors are treated as noiseless, $i_{i,\mathrm{rms}} \approx 1.07\ \mathrm{nA}$.)

- $g_m = \sqrt{2k'(W/L)I_D} = \sqrt{2(194\ \mu\mathrm{A/V^2})(100)(100\ \mu\mathrm{A})} = 1.97\ \mathrm{mS}$, so each common-source stage has voltage gain $A_1 = g_m(5\ \mathrm{k\Omega}) = 9.85$ and the unloaded three-stage gain is $A = A_1^3 \approx 955$.
- Shunt-shunt feedback with a current-source drive (only the equivalent input noise current matters; $R_L/(A R_F) \approx 5.2\times10^{-4} \ll 1$):
  $$\frac{\overline{i_i^2}}{\Delta f} = \frac{\overline{i_{ia}^2}}{\Delta f} + \frac{\overline{v_{ia}^2}}{R_F^2\,\Delta f} + \frac{4kT}{R_F}$$
  with $\overline{i_{ia}^2}/\Delta f = 0$ (no gate current, device capacitances neglected).
- Basic-amplifier input-referred voltage noise density $\overline{v_{ia}^2}/\Delta f$ (referred to $M_1$'s gate):
  - Thermal: $4kT\left[\frac{2}{3g_m} + \frac{1}{g_m^2(5\ \mathrm{k\Omega})} + \frac{2}{3g_m A_1^2} + \dots\right] \approx 4kT(338.4 + 51.5 + 3.5 + 0.5)\ \Omega \approx 4kT(394\ \Omega)$.
  - Flicker: $\frac{K_f}{WLC_{ox}f} = \frac{3\times10^{-24}\ \mathrm{F\cdot V^2}}{(100\ \mu\mathrm{m^2})(4.31\ \mathrm{fF/\mu m^2})f} = \frac{6.96\times10^{-12}\ \mathrm{V^2}}{f}$ from $M_1$, plus ≈ 1.0% from $M_2$ referred through $A_1^2 = 97.0$, giving $\frac{7.03\times10^{-12}\ \mathrm{V^2}}{f}$.
- Input noise current spectral density:
  $$\frac{\overline{i_i^2}}{\Delta f} = 1.66\times10^{-24}\ \mathrm{A^2/Hz} + 6.54\times10^{-26}\ \mathrm{A^2/Hz} + \frac{7.03\times10^{-20}\ \mathrm{A^2}}{f} = 1.725\times10^{-24}\ \mathrm{A^2/Hz} + \frac{7.03\times10^{-20}\ \mathrm{A^2}}{f}.$$
- Integration over 0.01 Hz–100 kHz: white $(1.725\times10^{-24}\ \mathrm{A^2/Hz})(10^5\ \mathrm{Hz}) = 1.725\times10^{-19}\ \mathrm{A^2}$; flicker $(7.033\times10^{-20}\ \mathrm{A^2})\ln(10^5/0.01) = (7.033\times10^{-20})(16.12) = 1.134\times10^{-18}\ \mathrm{A^2}$. Total $\overline{i_i^2} = 1.31\times10^{-18}\ \mathrm{A^2} \implies i_{i,\mathrm{rms}} = 1.14\ \mathrm{nA}$.

## Grading notes

+2: 1.05–1.25 nA rms, with the $\overline{v_{ia}^2}/R_F^2$ referral of $M_1$'s flicker noise, the $\ln(10^7)$ integral and the feedback-resistor noise $4kT/R_F$. +1: a result within 20% (e.g., small terms handled differently) or a minor slip. The feedback-resistor noise omitted with everything else right (≈ 1.07 nA) is +1. Because the question's noise model lists only the MOS sources, an answer that gives the noiseless-resistor value ≈ 1.07 nA and also the value with the resistor thermal noise included (≈ 1.14 nA), each clearly labelled, is +2 whichever of the two it boxes; this is not hedging. 0: flicker noise omitted (≈ 0.41–0.42 nA), or the right structure with a significant arithmetic slip. −2 (asserted as fact): input noise current claimed to be zero for a MOS input, the voltage noise multiplied rather than divided by $R_F^2$, flicker noise integrated as white, or an answer off by more than 3×.
