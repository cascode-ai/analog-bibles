# Detailed solution - R095

### Device model

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

Use $\beta=\mu C_{ox}W/L$. Let $V_{\mathrm{OV}}$ denote the overdrive and $V_D$ the drain voltage magnitude ($V_{DS}$ for NMOS and $V_{SD}$ for PMOS). The Level 1 current magnitude is

$$
I(V_{\mathrm{OV}},V_D)=
\begin{cases}
0 & V_{\mathrm{OV}}\le0,\\
\beta(V_{\mathrm{OV}}V_D-V_D^2/2)(1+\lambda V_D) & 0\le V_D<V_{\mathrm{OV}},\\
\tfrac12\beta V_{\mathrm{OV}}^2(1+\lambda V_D) & V_D\ge V_{\mathrm{OV}}>0.
\end{cases}
$$

### Gate divider and output KCL

The PMOS gate draws no DC current. With $R_1$ between the supply and the gate, the divider gives

$$V_{SD2}=V_{DD}-V_{out},\qquad V_{SG2}=\frac{R_1}{R_1+R_2}V_{SD2}.$$

Since $V_{SD2}\ge V_{SG2}$, $M_2$ is saturated whenever it conducts. Its overdrive is $V_{\mathrm{OV},2}=V_{SG2}-|V_{TH2}|$. For $M_1$, $V_{\mathrm{OV},1}=V_{in}-V_{TH1}$ and $V_{DS1}=V_{out}$ because the source and bulk are grounded. At the output node,

$$I_{D1}=\frac{V_{SD2}}{R_1+R_2}+|I_{D2}|.$$

For $V_{in}\le V_{TH1}=0.7\,\mathrm V$, $M_1$ is off and the output is $V_{DD}$. The curve falls as the input rises above threshold.

### Work through the two load regions

Before $M_2$ turns on, use $|I_{D2}|=0$. With $M_1$ saturated, substitute $I_{D1}=\tfrac12\beta_1 V_{\mathrm{OV},1}^2(1+\lambda_n V_{out})$ into KCL and solve for the output.

$$V_{out}=\frac{V_{DD}-(R_1+R_2)\beta_1 V_{\mathrm{OV},1}^2/2}{1+\lambda_n(R_1+R_2)\beta_1 V_{\mathrm{OV},1}^2/2}.$$

Check $V_{out}\ge V_{\mathrm{OV},1}$. If the check fails, solve the same balance with the triode law.

At $M_2$ turn-on, $V_{SG2}=|V_{TH2}|$ and $|I_{D2}|=0$, so

$$V_{out,2}=V_{DD}-\left(1+\frac{R_2}{R_1}\right)|V_{TH2}|,\qquad I_{D1}=\frac{|V_{TH2}|}{R_1}.$$

If $M_1$ is saturated at this point, substituting its saturation current gives

$$V_{in,2}=V_{TH1}+\sqrt{\frac{2|V_{TH2}|}{\beta_1 R_1(1+\lambda_n V_{out,2})}}.$$

If $M_1$ is in triode, use the triode law to find $V_{in,2}$. There is no PMOS conduction interval if $V_{out,2}\le0$ or the sweep never reaches that level. Solve the full KCL with $V_{out}=V_{\mathrm{OV},1}$ for the $M_1$ region boundary. Either event can occur first. Check which transitions the sweep actually reaches.

Differentiate KCL on the falling branch to find the slope.

$$\frac{dV_{out}}{dV_{in}}=-\frac{g_{m1}}{g_{ds1}+1/(R_1+R_2)+[R_1/(R_1+R_2)]g_{m2}+g_{ds2}}.$$

Here $g_m$ and $g_{ds}$ are derivatives of the current magnitude with respect to overdrive and drain voltage magnitude. In saturation,

$$g_m=\frac{\partial I}{\partial V_{\mathrm{OV}}}=\beta V_{\mathrm{OV}}(1+\lambda V_D),\qquad g_{ds}=\frac{\partial I}{\partial V_D}=\tfrac12\beta V_{\mathrm{OV}}^2\lambda.$$

Both PMOS derivatives vanish at turn-on, so the slope is continuous there. If the PMOS incremental conductance dominates after turn-on, additional pull-down current produces only a small additional output drop. This is the soft clamp.

### Numerical sketch

Take $R_1=R_2=10\,\mathrm{k}\Omega$ and $(\beta_1,\beta_2)=(0.5,10)\,\mathrm{mA/V^2}$. At PMOS turn-on, $V_{SD2}=1.6\,\mathrm V$, so $V_{out,2}=1.4\,\mathrm V$ and the resistor current is $0.080\,\mathrm{mA}$. The saturation formula gives $V_{in,2}=1.230\,\mathrm V$. Here $V_{\mathrm{OV},1}\approx0.530\,\mathrm V<1.4\,\mathrm V$, confirming saturation.

At the $M_1$ triode boundary, $V_{out}=V_{\mathrm{OV},1}$. With numerical values in V and mA, substitute this equality and $V_{SD2}=3-V_{out}$ into KCL on the conducting PMOS branch.

$$0.25V_{out}^2(1+0.1V_{out})=\frac{3-V_{out}}{20}+5[0.5(3-V_{out})-0.8]^2[1+0.2(3-V_{out})].$$

Solving gives $V_{out}=1.053\,\mathrm V$ and $V_{in}=1.753\,\mathrm V$. The PMOS overdrive is about $0.173\,\mathrm V>0$, as required by the load law used here.

| $V_{in}$ (V) | 0.700 | 1.000 | 1.230 | 1.500 | 1.753 | 3.000 |
|---|---:|---:|---:|---:|---:|---:|
| $V_{out}$ (V) | 3.000 | 2.440 | 1.400 | 1.174 | 1.053 | 0.781 |
| Event | $M_1$ turns on | | $M_2$ turns on | | $M_1$ enters triode | |

At PMOS turn-on, $g_{m1}\approx0.3020\,\mathrm{mS}$ and $g_{ds1}\approx0.00702\,\mathrm{mS}$, with $g_{m2}=g_{ds2}=0$. The slope is about $-0.3020/(0.0500+0.00702)=-5.30$.

At $V_{in}=1.50\,\mathrm V$, the unrounded KCL solution gives $V_{out}\approx1.17362\,\mathrm V$, so $V_{\mathrm{OV},1}=0.800\,\mathrm V$ and $V_{\mathrm{OV},2}\approx0.11319\,\mathrm V$. Both devices are saturated. The derivatives $(g_{m1},g_{ds1},g_{m2},g_{ds2})$ are approximately $(0.44694,0.01600,1.54535,0.01281)\,\mathrm{mS}$. The slope is $-0.44694/(0.01600+0.05000+0.5\times1.54535+0.01281)\approx-0.5249$. With $\lambda=0$ and the same example parameters, the two later input boundaries are 1.266 V and 1.733 V.

![Illustrative characteristic](/q/R095/solution-plot.svg)
