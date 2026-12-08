# Detailed solution - R096

### Device model

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

For overdrive $u$, drain-source voltage magnitude $d\ge0$, and $\beta=\mu C_{ox}W/L$, use the Level 1 current magnitude
$$
I(u,d)=
\begin{cases}
0 & u\le0,\\
\beta(ud-d^2/2)(1+\lambda d) & 0\le d<u,\\
\tfrac12\beta u^2(1+\lambda d) & d\ge u>0.
\end{cases}
$$

For the NMOS with a raised source $s=V_{SB}$, use
$$V_{TH}(s)=0.7\,\mathrm V+0.45\,\mathrm{V^{1/2}}\big(\sqrt{0.9\,\mathrm V+s}-\sqrt{0.9\,\mathrm V}\big).$$

### Find the DC operating point

Call the NMOS source voltage $V_S$. Current from the PMOS flows through the NMOS and then through $R_S$ into the input source, so $V_S=V_{in}+IR_S$. The PMOS source and bulk are tied to 3 V and its overdrive is $2.2-V_{b2}$ in volts. For a trial $v=V_{out}$, calculate $I=|I_{D2}(2.2-V_{b2},3-v)|$ first. Compute $V_S$ and $V_{TH}(V_S)$, and adjust $v$ until $I_{D1}(V_{b1}-V_S-V_{TH}(V_S),v-V_S)=I$. On the conducting branch use $V_S\le v\le3$ V.

The NMOS saturation condition is $v\ge V_{b1}-V_{TH}(V_S)$ and the PMOS condition is $v\le V_{b2}+0.8$ V. Solve the current equations with each boundary imposed and retain only the transitions reached. There is a both-saturated interval only if the corresponding inequalities overlap along the actual solution. If the boundaries are reversed along the sweep, the transition can pass through both devices in triode. With an on PMOS and $V_{b1}\le V_{in}+V_{TH}(V_{in})$, the solution is $I=0$, $V_S=V_{in}$, $V_{out}=3$ V. If the PMOS is cut off by its bias, there is no pull-up current. An on NMOS then ties the output to the input at zero current. With both channels off the ideal model leaves the output floating.

### Gain and the ideal limit

In a conducting region, expand the drain current of $M_1$ as

$$\delta I_{D1}=g_{m1}\delta v_{gs1}+g_{mb1}\delta v_{bs1}+g_{ds1}\delta v_{ds1}.$$

The gate and bulk are fixed, so $\delta v_{gs1}=\delta v_{bs1}=-\delta V_S$ and $\delta v_{ds1}=\delta v-\delta V_S$. The source resistor gives $\delta V_S=\delta V_{in}+R_S\delta I$. Substituting and setting $G=g_{m1}+g_{mb1}+g_{ds1}$ gives the first equation below. The PMOS gate and source are fixed, so its current varies with the output through its drain conductance.

$$\delta I=g_{ds1}\delta v-G(\delta V_{in}+R_S\delta I),\qquad \delta I=-g_{ds2}\delta v.$$

Eliminating $\delta I$ gives
$$A_v=\frac{G}{g_{ds1}+(1+R_SG)g_{ds2}}.$$
Here $g_{m1}$ and $g_{mb1}$ are the gate and bulk transconductances, and $g_{ds1},g_{ds2}$ the drain conductances. This gives positive finite gain with $\lambda>0$. In the both-saturated interval $A_v\approx r_{o2}/R_S$ requires both $R_SG\gg1$ and $(1+R_SG)r_{o1}\gg r_{o2}$, with $r_{oj}=1/g_{dsj}$.

For the ideal $\lambda=0$ limit, the PMOS saturation current is $I_2=\beta_2(2.2-V_{b2})^2/2$ for positive overdrive. Equate the saturation currents and take the positive overdrive root.

$$V_{b1}-V_S-V_{TH}(V_S)=\sqrt{2I_2/\beta_1}.$$

The left side decreases strictly with $V_S$, so any physical root is unique. Then $V_S=V_{in}+I_2R_S$ gives $V_{in}^*=V_S-I_2R_S$. If the two saturation boundaries overlap at that input, all outputs between them satisfy the ideal DC equations. The vertical segment represents this family of equilibria.

### Numerical sketch

Take $(V_{b1},V_{b2})=(2.0,1.5)$ V, $(\beta_1,\beta_2)=(2,1)\,\mathrm{mA/V^2}$ and $R_S=1\,\mathrm{k}\Omega$. At the $M_2$ boundary, $v=2.300$ V, so $I=\tfrac12(1)(0.7)^2(1+0.2\times0.7)=0.2793$ mA. Setting the saturated $M_1$ current equal to this gives $V_S=0.6725$ V and $V_{in}=0.3932$ V. The $M_1$ overdrive is $V_{b1}-V_S-V_{TH}(V_S)\approx0.490\,\mathrm V$, below $v-V_S=1.628$ V. At the $M_1$ boundary $V_S=0.6110$ V, and $v=2-V_{TH}(0.6110)=1.174$ V, below the PMOS edge.

| $V_{in}$ (V) | 0 | 0.277 | 0.350 | 0.393 | 0.500 | 1.092–3.000 |
|---|---:|---:|---:|---:|---:|---:|
| $V_{out}$ (V) | 0.602 | 1.174 | 1.880 | 2.300 | 2.584 | 3.000 |

The both-saturated interval is about 0.117 V wide, and $A_v\approx9.69$ at 0.350 V. The adjacent DC laws agree at the two boundaries. With $\lambda=0$ the same example gives $V_{in}^*=0.423$ V and a vertical equilibrium segment from 1.163 to 2.300 V.

![Illustrative characteristic](/q/R096/solution-plot.svg)
