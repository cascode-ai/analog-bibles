# Detailed solution - R100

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

### Separate the two nodes

Let $D$ be the drain voltage of $M_2$ and $v=V_{out}$ its source voltage. The two NMOS bulks are grounded. $M_3$ has both source and bulk at 3 V. With voltages in volts, the overdrive and drain-voltage magnitude pairs are
$$M_1:(V_{b2}-0.7,v),\qquad M_2:(V_{b1}-v-V_{TH}(v),D-v),\qquad M_3:(2.2-V_{in},3-D).$$
Solve $I_{D1}=I_{D2}$ at $v$ for a trial $D$, then adjust $D$ until the common current equals $|I_{D3}|$. For the conducting branch use $0\le v\le D\le3$ V.

### Explain the slope and find the boundaries

With low input and sufficient bias, $M_3$ in deep triode keeps $D$ near the supply and both NMOS devices can saturate. Since $V_{b1}$ and $V_{b2}$ are fixed, small-signal current balance at the output node $v$ ($\delta i_{d2}=\delta i_{d1}$) gives
$$g_{ds2}(\delta D-\delta v)-(g_{m2}+g_{mb2})\delta v=g_{ds1}\delta v,$$
which yields the local sensitivity
$$\frac{dv}{dD}=\frac{g_{ds2}}{g_{m2}+g_{mb2}+g_{ds2}+g_{ds1}}.$$
At node $D$, equating the small-signal PMOS current $\delta|i_{d3}|=-g_{m3}\delta V_{in}-g_{ds3}\delta D$ to $\delta i_{d2}=\delta i_{d1}=g_{ds1}\delta v=g_{ds1}(dv/dD)\delta D$ gives
$$\frac{dD}{dV_{in}}=-\frac{g_{m3}}{g_{ds3}+g_{ds1}(dv/dD)},\qquad \frac{dv}{dV_{in}}=\frac{dv}{dD}\cdot\frac{dD}{dV_{in}}=-\frac{g_{m3}}{g_{ds3}+g_{ds1}(dv/dD)}\cdot\frac{dv}{dD}.$$
While $M_2$ is saturated, $g_{ds2}\ll g_{m2}+g_{mb2}$, so $dv/dD\ll1$ shields the output and keeps $dv/dV_{in}$ very small even when $M_3$ is saturated and $|dD/dV_{in}|$ is large. Once $M_2$ enters triode, $g_{ds2}$ grows, $dv/dD$ approaches unity while $M_1$ and $M_3$ remain saturated, and $v$ drops steeply with $D$.

Impose each region equality in the KCL and check the other devices' regions. For the illustrative bias, first $M_3$ reaches $D=V_{in}+0.8$ V, then $M_2$ reaches $D=V_{b1}-V_{TH}(v)$ and later $M_1$ reaches $v=V_{b2}-0.7$ V. The output levels are continuous. Some boundaries and the plateau can disappear if headroom is insufficient. At $V_{in}\ge2.2$ V, $M_3$ is off. If $V_{b2}>0.7$ V, zero drain current of $M_1$ requires $v=0$. If $V_{b2}\le0.7$ V there is no pull-down. In the ideal model the output can float. If $V_{b1}\le0.7$ V and only $M_1$ can conduct, $M_1$ holds the output at zero.

### Numerical sketch and ideal limit

Take $(V_{b1},V_{b2})=(2.0,1.0)$ V and $(\beta_1,\beta_2,\beta_3)=(2,2,1)\,\mathrm{mA/V^2}$. For example, at the $M_1$ boundary $v=0.300$ V, its current is $0.090(1+0.1\times0.3)=0.0927$ mA. The $M_2$ triode equation at this current gives $D=0.351$ V, below its saturation boundary. Equating the saturated PMOS current to 0.0927 mA gives $V_{in}=1.852$ V.

| $V_{in}$ (V) | 0 | 1.776 | 1.800 | 1.823 | 1.840 | 1.852 | 2.000 | 2.200–3.000 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| $D$ (V) | 2.956 | 2.576 | 1.904 | 1.135 | 0.657 | 0.351 | 0.071 | — |
| $v$ (V) | 0.848 | 0.844 | 0.837 | 0.828 | 0.574 | 0.300 | 0.058 | 0 |
| Event | | $M_3$ saturates | | $M_2$ enters triode | | $M_1$ enters triode | | $M_3$ off |

At $1.840$ V, $M_2$ is in triode while $M_1$ and $M_3$ remain saturated, giving $dv/dD\approx0.836$, $dD/dV_{in}\approx-25.8$, and $dv/dV_{in}\approx-22$ (whereas at $1.800$ V with all three devices saturated, $dv/dD\approx0.011$, $dD/dV_{in}\approx-30$, and $dv/dV_{in}\approx-0.34$). With $\lambda=0$, a flat section occurs while both NMOS devices are saturated and the PMOS can supply $I_{10}=\beta_1(V_{b2}-0.7)^2/2$. Its value solves $v=V_{b1}-V_{TH}(v)-\sqrt{2I_{10}/\beta_2}$. A vertical family of equilibrium points at $V_{in}^*=2.2-\sqrt{2I_{10}/\beta_3}$ occurs if the solution immediately before the match still exceeds $V_{b2}-0.7$ V and the match falls in the sweep. Otherwise the jump has no nonzero height. Here the ideal plateau is 0.834 V and the match is at 1.776 V. At the lower end of the ideal vertical segment, $v=0.300$ V and $D\approx0.349$ V.

![Illustrative characteristic](/q/R100/solution-transfer.svg)
