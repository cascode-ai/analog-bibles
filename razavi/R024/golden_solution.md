# Golden Solution - R024

## Reference answer

The gate and drain are tied to $V_X$, and the source is grounded. Thus $V_{GS}=V_{DS}=V_X$ and the device remains saturated while $V_X>0.7\,\mathrm V$. Use $\lambda=0.1\,\mathrm{V^{-1}}$ and $\beta=\mu_n C_{ox}W/L$ in $\mathrm{A/V^2}$.

$$C_1\frac{dV_X}{dt}=-I_X,\qquad I_X=\frac{\beta}{2}(V_X-0.7\,\mathrm V)^2(1+\lambda V_X).$$

From $V_X(0)=3\,\mathrm V$, $I_X(0)/\beta=3.4385\,\mathrm V^2$. Both waveforms decrease. In the ideal model $V_X-0.7\,\mathrm V$ decays as $1/t$ and $I_X$ as $1/t^2$ at late times. The voltage approaches 0.7 V and the current approaches zero. The normalized time is $t/T$, where $T=2C_1/[\beta(2.3\,\mathrm V)]$. Subthreshold conduction and leakage are outside the model.

![Answer plot: voltage](/q/R024/solution-voltage.svg)

![Answer plot: current](/q/R024/solution-current.svg)

## Grading notes

+2: Identify diode-connected saturation, use the Table 2.1 current law, and draw both curves with units, the initial current, and the ideal limiting values. Give the late-time behavior of the voltage above threshold and of the current.

+1: Give the correct shapes but omit a requested quantity or a key feature such as the initial current, the late-time behavior, or the channel-length modulation correction.

−2: Claim a transition to triode or a zero-voltage limit in the ideal strong-inversion model.
