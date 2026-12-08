# Golden Solution - R139

## Reference answer

If the DC $V_{in}\le V_{TH}$ or $V_b\le V_{TH}$, the branch is off and the gain is zero. For conduction write $A=V_{in}-V_{TH}>0$, $x=V_X$, $y=V_{out}$, and $\beta_i=\mu_nC_{ox}(W/L)_i$.

$$I_{D1}=I_{D2},\qquad y=V_{DD}-I_DR_D,\qquad
A_v=-R_D\frac{g_{m1}(g_{m2}+g_{ds2})}
{g_{m2}+g_{ds2}+g_{ds1}(1+R_Dg_{ds2})}.$$

Just above threshold, $M_2$ is saturated and $M_1$ is in deep triode. The inverting gain magnitude begins to grow from zero. Set $I_1=\beta_1 A^2/2$ and $Y=V_{DD}-I_1 R_D$. Reaching a plateau requires $Y>A$ and that $M_2$ be able to pass at least $I_1$ at $x=A$, $y=Y$, and $V_b=V_{DD}$. Once $M_1$ reaches saturation, $A_v=-\beta_1 A R_D$ regardless of the region of $M_2$. Equality at the sweep limit gives only the start of the plateau. If the condition fails, there is no saturation plateau in the sweep.

The plotted examples use $V_{in}=1.2\ \mathrm V$ and $\beta_1=\beta_2=2\ \mathrm{mA/V^2}$. With $R_D=4\ \mathrm{k\Omega}$, $M_2$ is still saturated when $M_1$ reaches its boundary and the −4 V/V plateau starts at 1.700 V. With $R_D=9\ \mathrm{k\Omega}$, $M_2$ is in triode at the onset of the −9 V/V plateau at 1.825 V. With $R_D=11\ \mathrm{k\Omega}$, $M_1$ stays out of saturation throughout the sweep.

![Signed cascode gain versus Vb](/q/R139/solution-01.svg)

## Grading notes

- +2 for a full sweep with cutoff, inverting gain in conduction and regime changes consistent with the stated parameters. A reachable plateau is at $-g_{m1}R_D$. A sketch without one should explain the reachability condition.
- +1 for the main trends with one missing condition or boundary explanation.
- 0 for the plateau value alone or the cutoff portion alone.
- −2 for nonzero gain in cutoff or requiring a saturation plateau for every bias and load.
