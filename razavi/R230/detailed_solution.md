# Detailed solution - R230

### Fixed gate bias and branch equations

Let $\beta_i=(\mu C_{ox})_i(W/L)_i$, using the coefficient for the corresponding device type, and assume $I_{REF}>0$. Use standard CMOS bulk connections: NMOS sources and bulks at ground ($V_{SB1}=V_{SB2}=0$, $V_{THN}=0.7\ \mathrm{V}$) and PMOS sources and bulks at $V_{DD}$ ($V_{BS3}=V_{BS4}=0$, $|V_{THP}|=0.8\ \mathrm{V}$). Start with the first-order square-law model ($\lambda=0$) for the closed-form baseline, then include Table 2.1 channel-length modulation ($\lambda_n=0.1\ \mathrm{V}^{-1}$, $\lambda_p=0.2\ \mathrm{V}^{-1}$).

The ideal source forces $I_{D1}=I_{REF}$ even when the supply is below the gate voltage of $M_1$. Because $M_1$ is diode-connected, the $\lambda=0$ square law sets $V_{GS1}=V_{THN}+u$ with $u=\sqrt{2I_{REF}/\beta_1}$, which is also the overdrive of $M_2$.

Call the common drain of $M_2$ and the diode-connected $M_3$ node A, as marked in the equivalent circuit below. Since the source of $M_2$ is grounded, $x=V_A=V_{DS2}$. Let $I=I_{D2}=|I_{D3}|$. Then $V_{SG3}=V_{DD}-x$. The output terminal of $M_4$ is open to an unspecified load in Fig. 5.7; to evaluate the output current of the mirror, assume the external load holds $V_{out}\le V_{DD}-|V_{ov3}|$ whenever $M_4$ conducts (for example, $V_{out}=0$, where $V_{SD4}=V_{DD}\ge V_{DD}-x-|V_{THP}|$). This guarantees that $M_4$ operates in saturation, so $I_{out}=(\beta_4/\beta_3)I$ under $\lambda=0$. If a resistive or active load raises $V_{out}$ above $V_{DD}-|V_{ov3}|$, $M_4$ enters triode and $I_{out}$ is reduced accordingly.

### Cutoff, rise, and saturation ($\lambda=0$ baseline)

For $V_{DD}\le |V_{THP}|=0.8\ \mathrm{V}$, $V_{SG3}$ cannot exceed the PMOS threshold since $x\ge0$. Both PMOS devices are off and $x=0$ follows from zero current in the biased $M_2$ channel. Just above $0.8\ \mathrm{V}$, $M_3$ conducts and is saturated by its diode connection. With $0<x<u$, $M_2$ is in triode. Combining the NMOS triode law with the PMOS saturation law gives a parametric rising segment:
$$I(x)=\beta_2(ux-x^2/2),\qquad
V_{DD}=|V_{THP}|+x+\sqrt{2I(x)/\beta_3},\qquad I_{out}=\frac{\beta_4}{\beta_3}I(x).$$

<!-- diagram: diagram-01.cir -->

Just above onset, $x\ll u$, so the $x^2/2$ term in the $M_2$ triode law is negligible compared with $ux$. Thus $I\simeq\beta_2ux$ and $M_2$ acts as the resistance $R_{\mathrm{on}2}=1/(\beta_2u)$ shown between A and ground. It follows that $x\simeq I R_{\mathrm{on}2}$.

The supply increment $V_{DD}-|V_{THP}|$ is the sum of $x$ and the PMOS overdrive $\sqrt{2I/\beta_3}$. Their ratio $x/\sqrt{2I/\beta_3}\simeq R_{\mathrm{on}2}\sqrt{\beta_3 I/2}$ tends to zero as $I\to0^+$. Keeping the leading term gives $I\simeq \tfrac12\beta_3(V_{DD}-|V_{THP}|)^2$ near onset.

Inside the segment, differentiation of $V_{DD}=x+V_{SG3}$ gives
$$
\frac{dI}{dV_{DD}}=\frac{1}{1/g_{ds2}+1/g_{m3}},\qquad
g_{ds2}=\beta_2(u-x),\qquad g_{m3}=\sqrt{2\beta_3 I}.
$$
At onset $g_{m3}\to0$. As $x\to u$, $g_{ds2}\to0$. Thus the rise is continuous with zero slope where it leaves zero and where it meets the plateau.

The breakpoint and saturated current follow by setting $x=u$:
$$u=\sqrt{2I_{REF}/\beta_1},\qquad I_S=\tfrac12\beta_2u^2,\qquad
V_{DD,1}=|V_{THP}|+u+\sqrt{2I_S/\beta_3}.$$
Beyond $V_{DD,1}$, increasing $V_{DD}$ increases $x$ while $I=I_S$ stays fixed for $\lambda=0$. The output plateau is $(\beta_4/\beta_3)(\beta_2/\beta_1)I_{REF}$. If $V_{DD,1}>3\ \mathrm{V}$, the $0\text{–}3\ \mathrm{V}$ sweep ends on the rising branch.

### Effect of channel-length modulation (Table 2.1 $\lambda\ne0$)

In the Level 1 SPICE model with Table 2.1 parameters ($\lambda_n=0.1\ \mathrm{V}^{-1}$, $\lambda_p=0.2\ \mathrm{V}^{-1}$), each device current carries a $(1+\lambda V_{DS})$ (or $(1+\lambda_p V_{SD})$) factor:
$$
I_{D1}=\frac{\beta_1}{2}u^2(1+\lambda_n V_{GS1})=I_{REF},\qquad
I_{D2,\mathrm{sat}}=\frac{\beta_2}{2}u^2(1+\lambda_n x),\qquad
I_{out}=\frac{\beta_4}{\beta_3}I\frac{1+\lambda_p(V_{DD}-V_{out})}{1+\lambda_p(V_{DD}-x)}.
$$
The cutoff boundary $V_{DD}=0.8\ \mathrm{V}$ is unchanged. For $V_{DD}>V_{DD,1}$, however, both $x=V_{DS2}=V_{DD}-V_{SG3}$ and $V_{SD4}=V_{DD}-V_{out}$ increase nearly linearly with $V_{DD}$ while $V_{SD3}=V_{SG3}$ changes very little. Consequently, both the NMOS mirror ratio $(1+\lambda_n x)/(1+\lambda_n V_{GS1})$ and the PMOS mirror ratio $[1+\lambda_p(V_{DD}-V_{out})]/[1+\lambda_p V_{SG3}]$ grow with $V_{DD}$, giving $I_{out}$ a significant positive slope above $V_{DD,1}$ rather than a flat plateau.

### Plot example

Because device sizes and $I_{REF}$ are unspecified, take illustrative values $\beta_1=\beta_2=2.68\ \mathrm{mA/V^2}$ and $\beta_3=\beta_4=1.92\ \mathrm{mA/V^2}$ with $I_{REF}=0.10\ \mathrm{mA}$ (unity mirror ratios) and $V_{out}=0$.

For the $\lambda=0$ baseline, $I_S=0.10\ \mathrm{mA}$ and
$$
u=\sqrt{\frac{2(0.10\ \mathrm{mA})}{2.68\ \mathrm{mA/V^2}}}=0.273179\ \mathrm{V},\qquad
V_{DD,1}=0.8\ \mathrm{V}+u+\sqrt{\frac{2(0.10\ \mathrm{mA})}{1.92\ \mathrm{mA/V^2}}}=1.395928\ \mathrm{V}.
$$
At $V_{DD}=1.10\ \mathrm{V}$, $x=0.076279\ \mathrm{V}<u$ and $I_{out}=48.05\ \mu\mathrm{A}$; above $1.396\ \mathrm{V}$, the $\lambda=0$ output is flat at $100\ \mu\mathrm{A}$.

With Table 2.1 $\lambda_n=0.1\ \mathrm{V}^{-1}$ and $\lambda_p=0.2\ \mathrm{V}^{-1}$ ($V_{out}=0$), solving the diode equation for $M_1$ gives $V_{GS1}=0.9609\ \mathrm{V}$ ($u=0.2609\ \mathrm{V}$) and $M_2$ saturates at $V_{DD,1}=1.344\ \mathrm{V}$. Above saturation, $I_{out}$ rises steadily:

| $V_{DD}$ (V) | $I_{out}$, $\lambda=0$ ($\mu\mathrm{A}$) | $I_{out}$, Table 2.1 $\lambda$ ($\mu\mathrm{A}$) |
|---|---:|---:|
| 0.80 | 0.00 | 0.00 |
| 1.10 | 48.05 | 52.50 |
| 1.50 | 100.00 | 101.49 |
| 2.00 | 100.00 | 114.36 |
| 2.50 | 100.00 | 127.94 |
| 3.00 | 100.00 | 142.23 |

Between $1.5\ \mathrm{V}$ and $3.0\ \mathrm{V}$, channel-length modulation raises $I_{out}$ by about $40\%$. Both curves are plotted below.

![Formula-based output current curves from 0 to 3 V](/q/R230/solution-iout.svg)
