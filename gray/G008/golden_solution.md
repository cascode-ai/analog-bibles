# Golden Solution - G008

## Reference answer

Let $v=V_{CE}$ and use the given multiplication law with $V_{CB}\approx v$.

$$
\alpha_F=\frac{\beta_F}{1+\beta_F},\qquad
M^{-1}=1-\left(\frac{v}{BV_{CBO}}\right)^4,\qquad
I_C(v)=I_B\frac{\beta_F(1+v/V_A)}{1-(1+\beta_F)(v/BV_{CBO})^4}.
$$

Write the denominator as $D(v)=1-(1+\beta_F)(v/BV_{CBO})^4$. The common asymptote is where $D(v)=0$, at $BV_{CEO}=BV_{CBO}(1+\beta_F)^{-1/4}=37.85\,\mathrm V$. The curves start with slope $\beta_F I_B/V_A$, bend upward, and leave the window at the listed solutions of $I_C(v)=10\,\mathrm{mA}$.

| Base current $I_B$ (µA) | Extrapolated $I_C(0)$ (mA) | Low-voltage slope (µA/V) | $V_{CE}$ at $I_C=10$ mA (V) |
|---:|---:|---:|---:|
| 1 | 0.100 | 2 | 37.69 |
| 10 | 1.00 | 20 | 36.11 |
| 30 | 3.00 | 60 | 31.96 |
| 60 | 6.00 | 120 | 22.65 |

![Collector characteristics for four base currents](/q/G008/solution-curves.svg)

The dashed low-voltage portions extrapolate the active-region model to zero voltage. The shaded band uses $V_{BE}\approx0.7\,\mathrm V$ as an illustrative boundary. The saturation characteristics depend on base bias and device parameters.

## Grading notes

- +2: curves extrapolate to $100I_B$ at 0 V, rise gently with the Early slope at low voltage, and turn upward toward a common asymptote at 37–39 V. Currents or crossings agree with the reference within ±10%.
- +1: correct shape and $BV_{CEO}$, with rough values or one misplaced curve.
- 0: correct Early slope with breakdown omitted or misplaced (for example, near 50 V), or correct $BV_{CEO}$ with the Early slope missing.
- −2 (asserted as fact): breakdown at $BV_{CBO}=120$ V, traces continued to 50 V without breakdown, current failing to scale with $I_B$, or declining current with increasing $V_{CE}$.
