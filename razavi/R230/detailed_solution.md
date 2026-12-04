# Detailed solution - R230

### Fixed gate bias and branch equations

Let $\beta_i=(\mu C_{ox})_i(W/L)_i$, using the coefficient for the corresponding device type, and assume $I_{REF}>0$. The ideal source forces $I_{D1}=I_{REF}$ even when the supply is below the gate voltage of $M_1$. The latter is diode-connected, so in the square-law model it sets $V_{GS1}=V_{THN}+u$ with $u=\sqrt{2I_{REF}/\beta_1}$. This is also the overdrive of $M_2$.

Call the common drain of $M_2$ and the diode-connected $M_3$ node A, as marked in the equivalent circuit below. Since the source of $M_2$ is grounded, $x=V_A=V_{DS2}$. Let $I=I_{D2}=I_{D3}$. Then $V_{SG3}=V_{DD}-x$. The gate of $M_4$ is at the same voltage as that of $M_3$. Its drain is grounded, so $V_{SD4}=V_{DD}\ge V_{DD}-x-|V_{THP}|$, which ensures saturation whenever it conducts. Therefore $I_{out}=(\beta_4/\beta_3)I$.

### Cutoff, rise, and saturation

For $V_{DD}\le |V_{THP}|$, $V_{SG3}$ cannot exceed the PMOS threshold since $x\ge0$. The PMOS devices are off and $x=0$ follows from zero current in the biased $M_2$ channel. Just above this threshold, $M_3$ conducts and is saturated by its diode connection. With $0<x<u$, $M_2$ is in triode. Combining the NMOS triode law with the PMOS saturation law gives a parametric rising segment:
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
Beyond $V_{DD,1}$, increasing $V_{DD}$ increases $x$ while $I=I_S$ stays fixed. The output plateau is $(\beta_4/\beta_3)(\beta_2/\beta_1)I_{REF}$. If $V_{DD,1}>3\ \mathrm{V}$, the sweep ends on the rising branch.

### Plot example

Use the illustrative coefficients $\beta_1=\beta_2=2.68\ \mathrm{mA/V^2}$ and $\beta_3=\beta_4=1.92\ \mathrm{mA/V^2}$ with $I_{REF}=0.10\ \mathrm{mA}$. The ratios are unity, so $I_S=0.10\ \mathrm{mA}$ and
$$
u=\sqrt{\frac{2(0.10\ \mathrm{mA})}{2.68\ \mathrm{mA/V^2}}}=0.273179\ \mathrm{V},\qquad
V_{DD,1}=0.8\ \mathrm{V}+u+\sqrt{\frac{2(0.10\ \mathrm{mA})}{1.92\ \mathrm{mA/V^2}}}=1.395928\ \mathrm{V}.
$$
At $V_{DD}=1.10\ \mathrm{V}$, solving the parametric relation gives $x=0.076279\ \mathrm{V}<u$ and $I_{out}=48.05\ \mu\mathrm{A}$. The plateau is $100\ \mu\mathrm{A}$. The plot uses the full parametric curve between the exact boundaries.

![Formula-based output current curve from 0 to 3 V](/q/R230/solution-iout.svg)
