# Detailed solution - R022

**Approach:** Identify the lower-potential channel terminal, apply output KCL, and find where the source–body junction reaches zero bias.

### Model and terminal voltages

For a symmetric NMOS, the lower-potential channel terminal acts as the source. In the channel-only range the resistor keeps $V_{out}<2\,\mathrm V$, so $V_G=V_D=2\,\mathrm V$, $V_S=V_{out}$, and $V_B=V_{in}$. The body-effect equation with $\gamma=0.45\,\mathrm{V^{1/2}}$ is

$$V_{TH}(V_{SB})=0.7\,\mathrm V+\gamma\left[\sqrt{0.9\,\mathrm V+V_{SB}}-\sqrt{0.9\,\mathrm V}\right],\qquad V_{SB}=V_{out}-V_{in}.$$

Let $u=V_{GS}-V_{TH}$. For $u>0$ and $V_{SB}\ge0$, the channel is saturated because $V_{DS}=V_{GS}\ge u$. Use $\beta=\mu_nC_{ox}W/L$ in $\mathrm{A/V^2}$ and the Table 2.1 value $\lambda=0.1\,\mathrm{V^{-1}}$.

### KCL and numerical levels

Equate the saturation current $\beta u^2(1+\lambda V_{DS})/2$ to the load current $V_{out}/R_1$. Taking the positive square root gives the equation to solve at each input.

$$V_{out}+V_{TH}(V_{out}-V_{in})+h(V_{out})=2\,\mathrm V,\qquad h(v)=\sqrt{\frac{2v}{\beta R_1[1+\lambda(2\,\mathrm V-v)]}}.$$

For example, at $V_{in}=0$ and $\beta R_1=10\,\mathrm{V^{-1}}$, solving gives $V_{out}=0.77354\,\mathrm V$. Then $V_{TH}=0.85524\,\mathrm V$ and $h(V_{out})=0.37122\,\mathrm V$. Their sum with $V_{out}$ is 2 V and the overdrive is positive. The light-load curve is the limit $\beta R_1\to\infty$ of these channel-only solutions, so set $h=0$ there.

### Slope and junction limit

At a finite load, define $g_m=\beta u(1+\lambda V_{DS})$, $g_{ds}=\lambda\beta u^2/2$, and $g_{mb}=\eta g_m$ with $\eta=\gamma/[2\sqrt{0.9\,\mathrm V+V_{SB}}]$. A change in $V_{out}$ reduces both $V_{GS}$ and $V_{DS}$, and changes $V_{BS}$ by $dV_{in}-dV_{out}$. The incremental channel current into the output equals the incremental resistor current.

$g_{mb}\,dV_{in}-(g_m+g_{mb}+g_{ds})\,dV_{out}=\frac{dV_{out}}{R_1}.$

Rearranging gives

$$\frac{dV_{out}}{dV_{in}}=\frac{g_{mb}}{g_m+g_{mb}+g_{ds}+1/R_1}.$$

The slope is positive and less than 1. It also increases on the plotted branches. In the root equation the slope is $\eta/(1+\eta+h')$. As $V_{in}$ rises, $V_{SB}$ falls and $\eta$ rises. For the finite loads, $h'(v)$ is proportional to $[v(1+\lambda(2\,\mathrm V-v))^3]^{-1/2}$ and decreases over the plotted voltages. In the light-load limit $h'=0$.

At $V_{in}=V_{out}$, $V_{SB}=0$ and $V_{TH}=0.7\,\mathrm V$. Solve the same equation with this threshold to find each endpoint.

| $\beta R_1$ ($\mathrm{V^{-1}}$) | $V_{out}$ at $V_{in}=0$ (V) | Input at source–body zero bias (V) |
| --- | --- | --- |
| 10 | 0.77354 | 0.89783 |
| 100 | 0.97720 | 1.15412 |
| Light-load limit | 1.09181 | 1.30000 |

Once $V_{in}>V_{out}$, the p-body to n+ output junction is forward-biased. It injects current into $R_1$ and pushes $V_{out}$ higher. If $V_{out}$ rises above 2 V, the fixed terminal becomes the effective source and $V_{GS}=0$, so the enhancement channel is off in the channel model. For $V_{in}>2\,\mathrm V$, the body junction to that terminal is also forward-biased and draws current from the input. The quantitative continuation depends on the junction parameters and load. In this regime, output KCL must include the current from the body junction into the output in addition to any channel current.

### Result

The saturated-channel branches rise to their load-dependent zero-bias endpoints. The horizontal axis covers the full 0–3 V sweep. Beyond each endpoint, the junction parameters are needed for the quantitative curve.

![Answer plot: transfer characteristic](/q/R022/solution-transfer.svg)
