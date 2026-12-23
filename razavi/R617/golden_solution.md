# Golden Solution - R617

## Reference answer

About 0.42–0.43 V peak differential (≈ 0.85 V peak-to-peak).
- Width: $\sqrt{WL} \ge 9/5 = 1.8\ \mu$m → $W = 3.24/0.5 = 6.48\ \mu$m, $W/L = 12.96$.
- Equilibrium overdrive ($I_D$ = 0.5 mA each): $V_{GS}-V_{TH} = \sqrt{2(0.5\ \mathrm{mA})/(134\ \mu\mathrm{A/V^2}\times12.96)} = 0.759$ V.
- For a symmetric pair the third harmonic dominates: THD ≈ HD3 ≈ $V_m^2/[32(V_{GS}-V_{TH})^2] = 0.01$ → $V_m = \sqrt{0.32}\times0.759 = 0.43$ V. Including the compression of the fundamental and the higher harmonics of the exact square-law characteristic gives 0.418 V. (The pair's full input range, $\sqrt2V_{ov}$ ≈ 1.07 V, is not reached.)

## Grading notes

+2: $V_m \approx 0.42\text{–}0.43$ V peak (accept 0.40–0.45 V peak, or 0.80–0.90 V peak-to-peak if clearly labelled), from $W \approx 6.5\ \mu$m, $V_{ov} \approx 0.76$ V, and either $\mathrm{HD_3} \approx V_m^2/(32V_{ov}^2)$ ($\approx 0.429$ V) or exact square-law harmonic analysis ($\approx 0.418$ V). +1: correct method with $W$ or $V_{ov}$ slightly off so that $V_m$ falls outside 0.40–0.45 V while staying within ±10% (about 0.38–0.47 V peak). 0: right method with an arithmetic slip (other than the formula or unit-interpretation errors under -2) that moves the result by more than 10%, or THD taken as a power ratio (giving ≈ 1.36 V) when the question defines it as an amplitude ratio, with otherwise sound work. -2 (asserted as fact): a second harmonic used for the symmetric pair, $\mathrm{HD_3} = V_m^2/(8V_{ov}^2)$ or another wrong formula, or the width taken from a different units reading (e.g., $W \approx 0.065\ \mu$m, overdrive of several volts) and the resulting swing presented as the answer.
