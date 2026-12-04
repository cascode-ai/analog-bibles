# Detailed solution - R249

### Determine the device regions

$M_2$ is diode-connected at X, and $M_1$ has the same gate and grounded source. The gate of $M_3$ is at Y, its source is at X and its bulk is grounded. In the DC solution the nodes are within the supply rails. Take $I_{D3}$ as current from $V_{DD}$ into X and write KCL:
$$\frac{V_{DD}-V_X}{R_1}+I_{D3}=I_{D2},\qquad
\frac{V_{DD}-V_Y}{R_1}=I_{D1}.$$

If $M_3$ were on, the positive threshold including body effect would require $V_Y-V_X>V_{TH3}(V_X)>0$. Then $V_Y>V_X>V_X-V_{TH0}$, so $M_1$ is saturated whenever the input mirror conducts. In either saturation or mirror cutoff, $I_{D1}=I_{D2}$; the equations then require $I_{D3}=(V_X-V_Y)/R_1<0$. Therefore $M_3$ is off.

With $I_{D3}=0$, a triode $M_1$ would require $V_Y<V_X-V_{TH0}$ and $I_{D1}<I_{D2}$. Yet $V_Y<V_X$ would make the right resistor deliver more current than the left, the opposite of that inequality. Thus the two branch currents are equal and $V_X=V_Y$.

### Solve the coincident curves

Below $V_{TH0}$ both mirror devices are off, and each resistor has zero drop, giving $V_X=V_Y=V_{DD}$. Above threshold, substitute $I_{D2}=\beta(V_X-V_{TH0})^2/2$ into the left node equation:
$$V_{DD}-V_{TH0}=u+\tfrac12\beta R_1u^2,\qquad u=V_X-V_{TH0}\ge0.$$
The positive solution is $u=(\sqrt{1+2\beta R_1(V_{DD}-V_{TH0})}-1)/(\beta R_1)$. This satisfies $V_Y=V_X\ge V_X-V_{TH0}$ for $M_1$, while $V_{GS3}=0$ confirms cutoff. Differentiating gives $dV_X/dV_{DD}=1/(1+\beta R_1u)$, which is one at threshold and decreases above it. The voltage and slope both match at the boundary.

For the illustrated $\beta R_1=10\ \mathrm{V^{-1}}$, $V_{DD}=1.50\ \mathrm{V}$ gives $u=(\sqrt{17}-1)/(10\ \mathrm{V^{-1}})=0.3123\ \mathrm{V}$ and $V_X=V_Y=1.0123\ \mathrm{V}$. At $3.0\ \mathrm{V}$ both nodes reach $1.2856\ \mathrm{V}$.

![Two coincident traces from the piecewise solution](/q/R249/solution-voltages.svg)
