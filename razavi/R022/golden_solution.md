# Golden Solution - R022

## Reference answer

With negligible junction currents the output is below 2 V, so the output terminal is the operating source. The gate and drain are both at 2 V. Set $\lambda=0.1\,\mathrm{V^{-1}}$, $\beta=\mu_nC_{ox}W/L$, and $V_{SB}=V_{out}-V_{in}$.

$$V_{TH}=0.7\,\mathrm V+(0.45\,\mathrm{V^{1/2}})\left[\sqrt{0.9\,\mathrm V+V_{SB}}-\sqrt{0.9\,\mathrm V}\right].$$

Use the positive-overdrive solution of the saturated-channel KCL, since $V_{DS}=V_{GS}=2\,\mathrm V-V_{out}$.

$$\frac{V_{out}}{R_1}=\frac{\beta}{2}(2\,\mathrm V-V_{out}-V_{TH})^2\left[1+\lambda(2\,\mathrm V-V_{out})\right].$$

The incremental gate, bulk, and drain coefficients give a positive slope $g_{mb}/(g_m+g_{mb}+g_{ds}+1/R_1)<1$.

Beyond $V_{in}=V_{out}$, the forward-biased body junction feeds $R_1$ and raises $V_{out}$. If $V_{out}>2\,\mathrm V$, the effective source is the fixed terminal, with $V_{GS}=0$ and the channel off in the enhancement model. For $V_{in}>2\,\mathrm V$, the other body junction also draws current from the input. A quantitative continuation requires junction parameters.

![Answer plot: transfer characteristic](/q/R022/solution-transfer.svg)

## Grading notes

+2: Identify the operating source, use saturated-channel KCL with body effect, and sketch the rising, load-dependent response with its junction limit. Accept a stated load example or the light-load limit. A consistent hand sketch with $\lambda=0$ explicitly stated earns full credit.

+1: Give the rising response but omit a required equation, sketch, or model limit.

0: Use an internally inconsistent model or combine channel-off and follower behavior without explaining the operating conditions.

−2: Rule out channel conduction solely because the marked source is tied to 2 V, or predict a decreasing output in the valid channel region. The undetermined junction-region continuation carries no penalty.
