# Detailed solution - R254

**Approach:** $M_3$ has its channel between the $V_1$ node and X and its gate at Y. Its source is whichever channel terminal is lower, so $M_3$ can sink current from X into $V_1$ (for $V_1 < V_X$) or inject current from $V_1$ into X (for $V_1 > V_X$). On the low-$V_1$ reverse-conducting branch with $V_X<V_{TH0}$, $M_3$ sinks all of $I_{REF}$, $M_2$ and $M_1$ are off, and X sits just above $V_1$. As $V_1$ rises past the threshold region, $M_2$ and $M_1$ take over and Y falls. For large $V_1$ the curves are flat, either with $M_3$ off or with $M_3$ injecting a small, constant current. Follow these regions in order.

### Step 1 — Node equations

Let $\beta=\mu_n C_{ox}(W/L)$ for the three identical NMOS devices, assume an ideal $I_{REF}$ and textbook default $V_{DD}=3\ \mathrm{V}$, and neglect channel-length modulation ($\lambda=0$) throughout the first-order analysis. Let $a=\sqrt{2I_{REF}/\beta}$. At $I_3=0$, $V_{X0}=V_{TH0}+a$ and $V_{Y0}$ is set by the Y load line. If $V_{DD}-R_1I_{REF}\ge a$, $M_1$ is saturated and $V_{Y0}=V_{DD}-R_1I_{REF}$. Otherwise $V_{Y0}$ is the triode root of $(V_{DD}-V_{Y0})/R_1=\beta(aV_{Y0}-V_{Y0}^2/2)$.

With the bulks grounded, $M_3$'s threshold depends on whichever terminal is its source: $V_{TH3}(V_S) = 0.7 + 0.45(\sqrt{0.9 + V_S} - \sqrt{0.9})$. With $I_3$ the current of $M_3$ from the $V_1$ node into X (negative when it flows from X into $V_1$):

Apply KCL at X and Y, taking the lower channel terminal as the source.

$$I_{REF}+I_3=\tfrac{\beta}{2}\max(V_X-V_{TH0},0)^2,\qquad
(V_{DD}-V_Y)/R_1=I_{D1}.$$
$$s=\min(V_1,V_X),\quad d=|V_1-V_X|,\quad u_3=V_Y-s-V_{TH3}(s),\quad
I_3=\operatorname{sgn}(V_1-V_X)F(u_3,d).$$
$$
F(u,d)=
\begin{cases}
0,&u\le0,\\
\beta(ud-d^2/2),&u>0,\ 0\le d<u,\\
\beta u^2/2,&u>0,\ d\ge u .
\end{cases}
\qquad I_{D1}=F(V_X-V_{TH0},V_Y).
$$

For a trial $V_X$, first solve the Y load line for its unique $V_Y$, then solve the X equation for $V_X$. This covers both current directions and cutoff.

### Step 2 — Small $V_1$: $M_3$ sinks $I_{REF}$, $V_X \approx V_1$, $V_Y = V_{DD}$

Suppose $V_X < 0.7$ V. Then $M_2$ and $M_1$ are off, $R_1$ carries no current, and $V_Y = V_{DD} = 3$ V. The only path for $I_{REF}$ is through $M_3$ into the $V_1$ source: its source is the $V_1$ terminal and its gate is at $V_{DD}$, a large gate drive $V_{ov3} = V_{DD} - V_1 - V_{TH3}(V_1)$, so it carries $I_{REF}$ in triode with a small $V_{DS3}$:

$$I_{REF} = \beta\left[V_{ov3}(V_X - V_1) - \tfrac12(V_X - V_1)^2\right] .$$

The smaller (triode) root is

$$V_X = V_1 + V_{ov3} - \sqrt{V_{ov3}^2 - \frac{2I_{REF}}{\beta}} \;\approx\; V_1 + \frac{I_{REF}}{\beta\left[V_{DD} - V_1 - V_{TH3}(V_1)\right]} .$$

$V_X$ tracks $V_1$ with slope ≈ 1, a few tens of millivolts above it. This is consistent ($V_X < 0.7$ V) at $V_1 = 0$ provided $I_{REF}/\beta < 1.365\ \mathrm{V^2}$, as in this example.

### Step 3 — Low-voltage reverse-conducting branch

On the increasing branch shown, $M_2$ and $M_1$ turn on when $V_X$ exceeds $V_{TH0}$. As $M_1$ pulls Y down through $R_1$, the gate drive of $M_3$ falls, leaving more of $I_{REF}$ for $M_2$ and raising $V_X$. This positive feedback can produce a fold in the low-voltage branch for some parameters. Reverse conduction has $I_3<0$, hence $V_X<V_{X0}$ and $V_1<V_X<V_{X0}$.

### Step 4 — Cutoff plateau and current reversal

Define $h(s)=s+V_{TH3}(s)$, which increases strictly with the source voltage. At the zero-current solution $(V_{X0},V_{Y0})$, the source terminal of $M_3$ is at $\min(V_1,V_{X0})$. The cutoff solution exists when
$$h(\min(V_1,V_{X0}))\ge V_{Y0}.$$

Case A ($V_{Y0}\le h(V_{X0})$). If $h(0)<V_{Y0}<h(V_{X0})$, the cutoff solution first exists at $h(V_{1,\mathrm{off}})=V_{Y0}$, with $V_{1,\mathrm{off}}<V_{X0}$. On a continuous, single-valued branch, the reverse current goes smoothly to zero there and the nodes settle at $(V_{X0},V_{Y0})$. If the cutoff solution coexists with a reverse-conducting branch, an increasing sweep following the latter can jump to the plateau at its fold, still below $V_{X0}$. In the equality case the cutoff boundary is $V_1=V_{X0}$ and the channel has zero overdrive there. If $V_{Y0}\le h(0)$, the cutoff solution exists from the lower limit of the sweep.

Case B ($V_{Y0}>h(V_{X0})$). At $V_1=V_X=V_{X0}$ the channel of $M_3$ has positive overdrive, but its terminals are equipotential and $I_3=0$. The current then reverses and is injected from $V_1$ into X, initially in triode. $V_X$ rises slightly and $V_Y$ falls further. For $V_1\ge V_{Yh}-V_{TH3}(V_{Xh})$, $M_3$ is saturated. With $\lambda=0$, its current and the two node voltages reach a plateau:
$$
\frac{\beta}{2}(V_{Xh}-V_{TH0})^2
=I_{REF}+\frac{\beta}{2}[V_{Yh}-V_{Xh}-V_{TH3}(V_{Xh})]^2,\qquad
V_{Yh}=V_{DD}-\frac{\beta R_1}{2}(V_{Xh}-V_{TH0})^2 .
$$
Select the forward-conducting solution with $V_{Yh}>h(V_{Xh})$. Since $h(V_{Xh})>V_{Xh}-V_{TH0}$, $M_1$ is saturated, as assumed by the Y load line.

### Step 5 — Numerical example

Take illustrative parameters $I_{REF} = 100\ \mu$A, $R_1 = 10\ \mathrm{k}\Omega$, and $\beta = 2.68\ \mathrm{mA/V^2}$ (corresponding to $W/L = 10/0.5$ with a standard illustrative $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$):

$$
\begin{aligned}
a &= 0.273\ \mathrm{V}, \quad V_{X0} = 0.973\ \mathrm{V}, \quad V_{Y0} = 3 - 1.0 = 2.0\ \mathrm{V},\\
V_{X0} + V_{TH3}(V_{X0}) &= 0.973 + 0.889 = 1.862\ \mathrm{V} < V_{Y0} \quad\Rightarrow\quad \text{Case B.}
\end{aligned}
$$

At $V_1 = 0$: $V_{ov3} = 3 - 0 - 0.7 = 2.3$ V and $V_X = 2.3 - \sqrt{5.29 - 0.0746} = 0.016$ V.

| $V_1$ (V) | $V_X$ (V) | $V_Y$ (V) |
| --- | --- | --- |
| 0.000 | 0.016 | 3.000 |
| 0.675 | 0.700 | 3.000 |
| 0.900 | 0.923 | 2.335 |
| 0.973 | 0.973 | 2.000 |
| 1.000 | 0.979 | 1.957 |
| 1.049 | 0.981 | 1.939 |
| 3.000 | 0.981 | 1.939 |

For the plotted parameters, setting $V_X=0.70\ \mathrm V$ in the Step 2 equation gives $V_1\simeq0.674700\ \mathrm V$. This example is Case B, so $M_3$ reverses at $V_1=V_{X0}\simeq0.973179\ \mathrm V$.

Eliminate $V_{Yh}$ using the saturated Y load line to get a single equation for $V_{Xh}$:
$$
\frac{\beta}{2}(V_{Xh}-V_{TH0})^2-I_{REF}
-\frac{\beta}{2}
\left[V_{DD}-\frac{\beta R_1}{2}(V_{Xh}-V_{TH0})^2
      -V_{Xh}-V_{TH3}(V_{Xh})\right]^2=0 .
$$
For this example $\beta/2=1.34\ \mathrm{mA/V^2}$, so
$$
V_{Yh}=3.00\ \mathrm V-(13.4\ \mathrm V^{-1})(V_{Xh}-0.70\ \mathrm V)^2 .
$$
The current residual is $-0.00338\ \mathrm{mA}$ at $V_{Xh}=0.980\ \mathrm V$ and $+0.00352\ \mathrm{mA}$ at $0.983\ \mathrm V$. The forward-conducting root is $V_{Xh}\simeq0.98137\ \mathrm V$. The load line gives $V_{Yh}\simeq1.93911\ \mathrm V$, and $V_{TH3}(V_{Xh})\simeq0.89033\ \mathrm V$. Thus the plateau begins at $V_1=V_{Yh}-V_{TH3}(V_{Xh})\simeq1.04878\ \mathrm V$. At this point $V_{Yh}>h(V_{Xh})\simeq1.87170\ \mathrm V$, verifying forward conduction and saturation of $M_1$ as in Step 4. Including Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$) keeps this example in Case B and adds only a millivolt-level residual slope on the high-$V_1$ branch (from $V_1=1.2\ \mathrm{V}$ to $3\ \mathrm{V}$, $V_X$ moves from $0.9638\ \mathrm{V}$ to $0.9640\ \mathrm{V}$ and $V_Y$ from $1.8914\ \mathrm{V}$ to $1.8898\ \mathrm{V}$), so the plateau behavior is essentially preserved.

Other parameters can give multiple dc solutions. For $\beta=1\ \mathrm{mA/V^2}$, $I_{REF}=0.2\ \mathrm{mA}$ and $R_1=10\ \mathrm{k}\Omega$, reverse-side cutoff satisfies $V_1+V_{TH3}(V_1)\ge V_{Y0}=1\ \mathrm{V}$, starting at about $0.245\ \mathrm{V}$. Solving the Step 1 equations for the reverse branch $V_1(V_X)$ gives a local maximum near $0.816\ \mathrm{V}$. Multiple dc equilibria may coexist between these limits. A quasistatic sweep depends on its initial state and the stable branch it follows.

![Piecewise node voltage curves V_X and V_Y](/q/R254/solution-node-voltages.svg)
