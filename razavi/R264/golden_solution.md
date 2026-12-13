# Golden Solution - R264

## Reference answer

Both sources are grounded. Use the square-law model with $V_T=0.7\,\mathrm V$, $\beta=\mu_n C_{\rm ox}(W/L)$, and negligible channel-length modulation and subthreshold current.

- If $V_0\le V_T$, both devices are off. The two traces are flat at $V_X=V_0$ and $V_Y=V_{DD}$.
- If $V_0>V_T$, the diode-connected $M_2$ discharges $C_1$ from $V_0$ toward $V_T$. With $C_1\,dV_X/dt=-\beta(V_X-V_T)^2/2$,

$$
V_X(t)=V_T+\frac{V_0-V_T}{1+t/\tau},\qquad
\tau=\frac{2C_1}{\beta(V_0-V_T)}.
$$

- Let $u=V_X-V_T$. In saturation, $V_Y=Y_{\rm sat}=V_{DD}-R_1\beta u^2/2$, valid for $Y_{\rm sat}\ge u$. Otherwise solve $(V_{DD}-V_Y)/R_1=\beta(uV_Y-V_Y^2/2)$. Its physical root is

$$
V_Y=\frac{2V_{DD}}{1+au+\sqrt{(1+au)^2-2aV_{DD}}},\qquad a=R_1\beta.
$$

In the triode branch $Y_{\rm sat}<V_Y<u$. The branches join at $V_{DD}=u+R_1\beta u^2/2$. In either conducting case $V_Y$ rises toward $V_{DD}$.

![Time plots of V_X and V_Y, including cutoff](/q/R264/solution-waveforms.svg)

## Grading notes

- +2: shows $V_X$ decreasing toward $V_T$ for $V_0>V_T$, and $V_Y$ rising from the appropriate load-line value to $V_{DD}$. Either an explicit initial-on assumption or the flat cutoff case earns credit.
- +1: correct trends with one starting level omitted, an imprecise final $V_X$, or an exponential description of the square-law decay.
- 0: correct $V_X$ with an incorrect $V_Y$ trend.
- −2: draws $V_X$ decaying to ground, holds $V_X$ constant despite $V_0>V_T$, or draws $V_Y$ falling in the conducting case.
