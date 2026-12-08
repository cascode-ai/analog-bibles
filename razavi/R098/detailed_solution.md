# Detailed solution - R098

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

### Write the two node balances

$M_1$ is the common-source input, $M_2$ is the cascode, and $M_3$ is the PMOS load. Let $v=V_{out}$ and $X$ be the voltage at the drain of $M_1$. The NMOS bulks are grounded and the source and bulk of $M_3$ are at 3 V. In volts the overdrive and drain-voltage arguments are
$$M_1:(V_{in}-0.7,X),\qquad M_2:(V_{b1}-X-V_{TH}(X),v-X),\qquad M_3:(2.2-V_{b2},3-v).$$
At a conducting point, choose each law using these arguments and solve $I_{D1}(X)=I_{D2}(v,X)=|I_{D3}(v)|$. For a trial $v$, find $0\le X\le v$ by balancing currents at $X$. Then adjust $v$ to balance the pull-up and pull-down currents. When $V_{in}\le0.7$ V, the stack draws zero current. An on PMOS therefore pins $v$ to 3 V. If $V_{b2}\ge2.2$ V, a conducting NMOS stack pulls the output to zero. The model permits floating states if both paths are off. With $V_{b1}\le0.7$ V the NMOS stack cannot pull down.

### Find the actual boundaries

For each on device, set its drain voltage magnitude equal to its overdrive and solve with KCL. In the order shown in the figure, this gives $v=V_{b2}+0.8$ V ($M_3$ enters saturation), $v=V_{b1}-V_{TH}(X)$ ($M_2$ enters triode), and $X=V_{in}-0.7$ V ($M_1$ enters triode). This order requires $M_2$ to have positive overdrive, $X\ge V_{in}-0.7$ V and $V_{b1}-V_{TH}(X)\le v\le V_{b2}+0.8$ V within the three-saturation interval. Recheck the inequalities if the biases change.

To estimate the transition with $\lambda=0$, first set $I_{30}=\beta_3(2.2-V_{b2})^2/2$ for an on load. Equating $\beta_1(V_{in}-0.7)^2/2$ to $I_{30}$ gives $V_{in}^*=0.7+\sqrt{2I_{30}/\beta_1}$. If the saturation inequalities overlap at this match, the ideal model permits a vertical set of equilibria. With finite $\lambda$ the actual equal-current conditions involve both node voltages, so the three boundaries must be located from those equations.

With all three transistors saturated, let $\delta x$ be the signal voltage at $X$ and $\delta i$ the current flowing from the output into the cascode. Let $g_m$, $g_{mb}$ and $r_o$ denote the gate transconductance, bulk transconductance and output resistance. Hold both NMOS gates at AC ground and apply a test voltage $\delta v$ at the drain of $M_2$. KCL at $X$ gives

$$\delta i=\frac{\delta x}{r_{o1}}=\frac{\delta v-\delta x}{r_{o2}}-(g_{m2}+g_{mb2})\delta x.$$

Substituting $\delta x=r_{o1}\delta i$ gives

$$R_{down}=\frac{\delta v}{\delta i}=r_{o1}+r_{o2}+(g_{m2}+g_{mb2})r_{o1}r_{o2}.$$

To find the effective transconductance $G_m$, set the drain signal voltage $\delta v=0$ and drive the gate of $M_1$. The balance at $X$ now gives $\delta i=g_{m1}\delta V_{in}+\delta x/r_{o1}$, with the same expression for the $M_2$ current. Eliminating $\delta x$ gives

$$G_m=\left.\frac{\delta i}{\delta V_{in}}\right|_{\delta v=0}=g_{m1}\left(1-\frac{r_{o2}}{R_{down}}\right).$$

Thus $A_v=-G_m(R_{down}\parallel r_{o3})$, with $G_m\approx g_{m1}$ when $R_{down}\gg r_{o2}$. The transfer flattens as the NMOS triode conductances grow. The final operating point still follows the equal-current equations.

### Numerical sketch

Take $(V_{b1},V_{b2})=(2.0,1.5)$ V and $(\beta_1,\beta_2,\beta_3)=(2,2,1)\,\mathrm{mA/V^2}$. The $\lambda=0$ match is at 1.195 V with $I_{30}=0.245$ mA. For the actual $M_3$ boundary, $v=2.300$ V, so the PMOS current is $0.245(1+0.2\times0.7)=0.2793$ mA. Balancing the two NMOS currents at this output gives $X=0.673$ V and $V_{in}=1.212$ V. At the $M_2$ boundary $X=0.611$ V, giving $V_{TH}(X)\approx0.826$ V and $v=1.174$ V.

At the $M_1$ boundary set $X=V_{in}-0.7\,\mathrm V$. With numerical values in V and mA, equating the $M_1$ current to the saturated $M_3$ current gives

$$X^2(1+0.1X)=0.245[1+0.2(3-v)].$$

Use this equation to express $v$ in terms of $X$, then substitute into the $M_2$ triode current balance

$$2\big[(2-X-V_{TH}(X))(v-X)-(v-X)^2/2\big][1+0.1(v-X)]=X^2(1+0.1X).$$

The solution is $X=0.5706\,\mathrm V$ and $v=0.9761\,\mathrm V$, so $V_{in}=1.2706\,\mathrm V$ and the branch current is about $0.3442\,\mathrm{mA}$. The $M_2$ drain-source voltage is about $0.4055\,\mathrm V$, below its $0.6106\,\mathrm V$ overdrive. The $M_3$ source-drain voltage is about $2.024\,\mathrm V$, above its $0.700\,\mathrm V$ overdrive.

| $V_{in}$ (V) | 0–0.700 | 1.000 | 1.212 | 1.250 | 1.261 | 1.271 | 3.000 |
|---|---:|---:|---:|---:|---:|---:|---:|
| $V_{out}$ (V) | 3.000 | 2.848 | 2.300 | 1.440 | 1.174 | 0.976 | 0.251 |
| Event | $M_1$ initially off | | $M_3$ saturates | | $M_2$ enters triode | $M_1$ enters triode | |

At 1.250 V the slope is about $-23$. Each transition joins continuously because the two adjacent current laws coincide there.

![Illustrative characteristic](/q/R098/solution-transfer.svg)
