# Detailed solution - G008

### Model and breakdown

In forward-active operation the base–emitter junction is forward biased and the collector–base junction is reverse biased, so $V_{CB}=V_{CE}-V_{BE}\ge 0$. Starting from the given expression $I_C=\left(1+V_{CE}/V_A\right)\frac{M\alpha_F}{1-M\alpha_F}I_B$ with $\alpha_F=\beta_F/(1+\beta_F)$ and $M^{-1}=1-(V_{CB}/BV_{CBO})^4$, divide the numerator and denominator of the multiplication factor by $M$ and simplify:

$$
\frac{M\alpha_F}{1-M\alpha_F}
=\frac{\alpha_F}{M^{-1}-\alpha_F}
=\frac{\beta_F/(1+\beta_F)}{1/(1+\beta_F)-(V_{CB}/BV_{CBO})^4}
=\frac{\beta_F}{1-(1+\beta_F)(V_{CB}/BV_{CBO})^4}.
$$

For the sketch take the high-voltage approximation $V_{CB}\approx V_{CE}$, giving

$$
I_C(V_{CE})=I_B\frac{\beta_F(1+V_{CE}/V_A)}{1-(1+\beta_F)(V_{CE}/BV_{CBO})^4}.
$$

At the extrapolated point $V_{CE}=0$, $I_C=\beta_F I_B$. The denominator $D(V_{CE})=1-(1+\beta_F)(V_{CE}/BV_{CBO})^4$ stays positive for $0<V_{CE}<BV_{CEO}$. It reaches zero when $M\alpha_F=1$, giving

$$
BV_{CEO}=\frac{BV_{CBO}}{(1+\beta_F)^{1/4}}
=\frac{120\,\mathrm V}{101^{1/4}}=37.85\,\mathrm V .
$$

All four traces approach this vertical asymptote. Past it, the given expression ceases to give a positive active-region current. Retaining $V_{BE}\approx0.7\,\mathrm V$ in $V_{CB}=V_{CE}-V_{BE}$ would place the asymptote at about 38.55 V.

### Slope, curvature and plot limits

Write $A(V_{CE})=1+V_{CE}/V_A$. The slope follows by differentiation:

$$
\frac{dI_C}{dV_{CE}}=\beta_F I_B
\left[\frac{1}{V_A D(V_{CE})}-\frac{A(V_{CE})D'(V_{CE})}{D(V_{CE})^2}\right].
$$

Since $D'(0)=0$ and $D(0)=1$, the low-voltage extrapolation has slope $\beta_F I_B/V_A$. For $V_{CE}>0$ below breakdown, $D'<0$ and $D''<0$, so $1/D$ has positive first and second derivatives. Multiplication by the positive, increasing factor $A$ gives a rising, upward-curving trace that steepens as avalanche multiplication grows. The currents and slopes scale with $I_B$.

For $I_B=30\,\mu\mathrm A$ at $V_{CE}=30\,\mathrm V$, $D=1-101(30/120)^4=0.60547$. Thus $I_C=\beta_F I_B A/D=(3.00\,\mathrm{mA})(1.60)/0.60547=7.93\,\mathrm{mA}$. Solve that same current equation numerically with $I_C=10\,\mathrm{mA}$ for each curve’s exit.

| Base current $I_B$ (µA) | Extrapolated $I_C(0)$ (mA) | Low-voltage slope (µA/V) | $V_{CE}$ at $I_C=10$ mA (V) |
|---:|---:|---:|---:|
| 1 | 0.100 | 2 | 37.69 |
| 10 | 1.00 | 20 | 36.11 |
| 30 | 3.00 | 60 | 31.96 |
| 60 | 6.00 | 120 | 22.65 |

![Collector characteristics for four base currents](/q/G008/solution-curves.svg)

The solid traces end at the 10 mA plot limit. The dashed asymptote marks the modeled breakdown voltage. The dashed low-voltage portions extrapolate the active-region model to zero voltage. The shaded band uses $V_{BE}\approx0.7\,\mathrm V$ as an illustrative boundary. The saturation characteristics depend on base bias and device parameters.
