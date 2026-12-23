# Golden Solution - A069

## Reference answer

| $V_S$ | $R$ |
|---|---|
| 1.0 V | ≈ 1.46 kΩ |
| 3.0 V | ≈ 5.25 kΩ |
| 5.0 V | ∞ (switch off) |

- With $I = 0$ both channel terminals sit at $V_S$, so $V_{DS} = 0$, $V_{GS} = 5 - V_S$ and $V_{SB} = V_S$.
- $r_{ON} = \dfrac{1}{\partial i_D/\partial v_{DS}}\Big|_{v_{DS}=0} = \dfrac{1}{K'(W/L)(V_{GS} - V_T)}$, with $K'W/L = 220\ \mu\mathrm{A/V^2}$.
- $V_S = 1$ V: $V_T = 0.7 + 0.4(\sqrt{1.7} - \sqrt{0.7}) \approx 0.887$ V, $V_{GS} - V_T \approx 3.113$ V, $r_{ON} = 1/(220\ \mu\mathrm{A/V^2} \times 3.113\ \mathrm{V}) \approx 1460\ \Omega$.
- $V_S = 3$ V: $V_T = 0.7 + 0.4(\sqrt{3.7} - \sqrt{0.7}) \approx 1.135$ V, $V_{GS} - V_T \approx 0.865$ V, $r_{ON} \approx 5253\ \Omega$ (using unrounded $V_{GS} - V_T = 0.86525$ V).
- $V_S = 5$ V: $V_{GS} = 0 < V_T$ ($V_T \approx 1.320$ V), the transistor is off: $R \to \infty$ (only leakage).

## Grading notes

+2: all three entries right: ≈ 1.46 kΩ and ≈ 5.25 kΩ (±3%) with the body effect included ($V_{SB} = V_S$), and an open switch (infinite resistance) at $V_S = 5$ V. +1: correct method including the body effect and cutoff at $V_S = 5$ V, with one of the two ON values (1.0 V or 3.0 V) off by a minor arithmetic slip and the other right. 0: body effect ignored (giving ≈ 1.38 kΩ at 1.0 V, ≈ 3.50 kΩ at 3.0 V, and $\infty$ at 5.0 V) with otherwise correct method; or only two of the three entries completed/right (one entry omitted, or one ON entry wrong by a non-arithmetic slip such as applying the body effect to only one case) without asserting a finite resistance at $V_S = 5$ V. −2 (asserted as fact): a finite resistance at $V_S = 5$ V (including evaluating $r_{ON}$ with $V_{GS} - V_T < 0$), the saturation-region formula used for the ON resistance, $V_{GS}$ taken as 5 V for every $V_S$, or the factor $(V_{GS} - V_T)$ replaced by $V_{GS}$.
