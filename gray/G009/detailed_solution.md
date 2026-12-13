# Detailed solution - G009

### Avalanche correction at low voltage

Let $v=V_{CE}$ and use $V_{CB}\approx v$. Substitute $\alpha_F$ and $M$ into the given current and multiply the numerator and denominator of its avalanche term by $1/M$:

$$
\alpha_F=\frac{\beta_F}{1+\beta_F},\qquad
M^{-1}=1-\left(\frac{v}{BV_{CBO}}\right)^4,\qquad
I_C(v)=I_B\frac{\beta_F(1+v/V_A)}{1-(1+\beta_F)(v/BV_{CBO})^4}.
$$

Let $\delta=(1+\beta_F)(v/BV_{CBO})^4$. Relative to the Early line $I_{C,\mathrm{Early}}=\beta_F I_B(1+v/V_A)$, the fractional increase due to avalanche is

$$
\frac{I_C-I_{C,\mathrm{Early}}}{I_{C,\mathrm{Early}}}=\frac{\delta}{1-\delta}.
$$

At 10 V, $\delta=101(10/120)^4=0.004871$, giving a 0.489% increase. At 5 V the increase is 0.0305%. The common avalanche asymptote is at $BV_{CBO}/(1+\beta_F)^{1/4}\approx37.85\,\mathrm V$, outside this window.

### Early slopes and end points

Dropping the small avalanche correction gives $dI_{C,\mathrm{Early}}/dv=\beta_F I_B/V_A$. Setting $I_{C,\mathrm{Early}}=0$ gives the common extrapolated intercept $v=-V_A=-50\,\mathrm V$. For $I_B=10\,\mu\mathrm A$, the Early slope is $(1.00\,\mathrm{mA})/(50\,\mathrm V)=20\,\mu\mathrm{A/V}$. The full expression gives a 10 V current of $(1.00\,\mathrm{mA})(1.2)/(1-0.004871)=1.2059\,\mathrm{mA}$.

| $I_B$ (µA) | Extrapolated $I_C(0)$ (mA) | 5 V (mA) | 10 V (mA) | Early slope (µA/V) |
|---:|---:|---:|---:|---:|
| 1 | 0.100 | 0.11003 | 0.12059 | 2 |
| 10 | 1.00 | 1.1003 | 1.2059 | 20 |
| 30 | 3.00 | 3.3010 | 3.6176 | 60 |
| 60 | 6.00 | 6.6020 | 7.2352 | 120 |

![Collector characteristics for four base currents](/q/G009/solution-curves.svg)

The plot samples the full expression. Both the positive Early factor and the positive avalanche correction factor $1/(1-\delta)$ increase with voltage. The latter curves upward for positive voltage, giving the traces slight upward curvature. The Early-only rise is 20%, and the full model gives about 20.59% relative to the zero-voltage extrapolation. The dashed low-voltage portions extrapolate the active-region model to zero voltage. The shaded band uses $V_{BE}\approx0.7\,\mathrm V$ as an illustrative boundary. The saturation characteristics depend on base bias and device parameters.
