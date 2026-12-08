# Golden Solution - R126

## Reference answer

With body effect, $V_b\approx1.705$ V using the DC square-law hand approximation ($\lambda=0$). The target is $V_X-V_{ov1}=50$ mV. At 0.5 mA, $V_{ov1}=0.273$ V, $V_X=0.323$ V, $V_{TH2}=0.771$ V and $V_{ov2}=0.611$ V, so $V_b=V_X+V_{TH2}+V_{ov2}$. Both devices are saturated.

Using the same saturation law with $(1+\lambda V_{DS})$ for both devices gives $V_X=0.319$ V and $V_b\approx1.642$ V. $M_2$ remains saturated.

## Grading notes

- +2 — Apply the 50-mV margin to $M_1$ and include $M_2$ body effect. Accept either model with its consistent calculation.
- +1 — Correct method with a numerical slip or with body effect omitted (about 1.63 V under the hand approximation).
- 0 — Correct gate-voltage relation with an incorrect $V_X$.
- −2 — Apply the 50-mV margin to $M_2$, use $V_{GS1}$ in place of $V_{ov1}$, or use the width of $M_1$ to compute $V_{GS2}$.
