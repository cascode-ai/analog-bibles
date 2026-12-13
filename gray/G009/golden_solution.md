# Golden Solution - G009

## Reference answer

Let $v=V_{CE}$ and use the given multiplication law with $V_{CB}\approx v$.

$$
\alpha_F=\frac{\beta_F}{1+\beta_F},\qquad
M^{-1}=1-\left(\frac{v}{BV_{CBO}}\right)^4,\qquad
I_C(v)=I_B\frac{\beta_F(1+v/V_A)}{1-(1+\beta_F)(v/BV_{CBO})^4}.
$$

At 10 V the denominator correction raises the current by only 0.49% relative to the Early line $\beta_F I_B(1+v/V_A)$. The traces are nearly linear with initial slopes $\beta_F I_B/V_A$. The Early lines extrapolate to $-V_A=-50\,\mathrm V$. The table gives currents from the full expression.

| $I_B$ (µA) | Extrapolated $I_C(0)$ (mA) | 5 V (mA) | 10 V (mA) | Early slope (µA/V) |
|---:|---:|---:|---:|---:|
| 1 | 0.100 | 0.11003 | 0.12059 | 2 |
| 10 | 1.00 | 1.1003 | 1.2059 | 20 |
| 30 | 3.00 | 3.3010 | 3.6176 | 60 |
| 60 | 6.00 | 6.6020 | 7.2352 | 120 |

![Collector characteristics for four base currents](/q/G009/solution-curves.svg)

The dashed low-voltage portions extrapolate the active-region model to zero voltage. The shaded band uses $V_{BE}\approx0.7\,\mathrm V$ as an illustrative boundary. The saturation characteristics depend on base bias and device parameters.

## Grading notes

- +2: nearly straight traces extrapolating to $100I_B$ at 0 V and rising about 20% by 10 V (approximately 0.12, 1.2, 3.6 and 7.2 mA, within ±5%), with avalanche multiplication recognized as negligible at sketch resolution. Identifying the common −50 V intercept of the Early lines is a plus.
- +1: correct traces with a slip in one value.
- 0: generally correct shape with the Early slope missing (flat traces) or values clearly off.
- −2 (asserted as fact): pronounced avalanche upturn within 0–10 V, Early lines converging at a different intercept, or currents failing to scale with $I_B$.
