# Golden Solution - R619

## Reference answer

About 0.17 V peak differential for the 2-mV design, versus about 0.43 V for the 5-mV design: 2.5 times smaller. Lower offset requires larger devices, which lowers the overdrive at a given current and narrows the linear input range (offset–linearity trade-off).
- 2 mV: $W = 40.5\ \mu$m, $W/L = 81$, $V_{ov} = \sqrt{1\ \mathrm{mA}/(134\ \mu\mathrm{A/V^2}\times81)} = 0.304$ V; HD3 ≈ $V_m^2/(32V_{ov}^2) = 0.01$ → $V_m = 0.566\times0.304 = 0.172$ V (0.167 V with the exact square-law characteristic).
- 5 mV: $W = 6.48\ \mu$m, $V_{ov} = 0.759$ V → $V_m$ ≈ 0.43 V (0.418 V exact).
- Since $V_{OS} \propto 1/\sqrt{W}$ and $V_{ov} \propto 1/\sqrt{W}$, the 1%-THD swing scales in proportion to the allowed offset ($V_m/V_{OS}$ ≈ 86 in both designs).

## Grading notes

+2: ≈ 0.17 V peak differential for the 2-mV design (accept 0.16–0.18 V peak, or 0.32–0.36 V peak-to-peak when labelled) and the comparison with ≈ 0.42–0.43 V for the 5-mV design (accept 0.40–0.45 V peak, or 0.80–0.90 V peak-to-peak when labelled; 2.5× smaller for the 2-mV design), with the explanation that lower offset requires larger devices and hence a lower overdrive at fixed tail current. +1: 2-mV swing correct with the 5-mV comparison only qualitative, or both numerical values and the 2.5× ratio correct without the overdrive/device-size explanation, or right method with a small arithmetic/rounding slip putting a result outside the +2 range while staying within ±10% (about 0.15–0.19 V for 2 mV; 0.38–0.47 V for 5 mV). 0: right method with an arithmetic slip (other than the conceptual or formula errors under -2) moving the result by more than 10%, or one of the two designs right and the other wrong (without the errors under -2). -2 (asserted as fact): the swing claimed to grow with the tighter offset, a wrong distortion formula (such as $\mathrm{HD_3} = V_m^2/(8V_{ov}^2)$), or a second harmonic used for the symmetric pair.
