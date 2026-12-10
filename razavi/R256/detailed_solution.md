# Detailed solution - R256

**Approach:** Write KCL at X and Y with the square-law currents, then follow the circuit through its regions as $I_{REF}$ grows: (i) a self-biased region in which the source follower $M_3$ supplies part of the current, (ii) $M_3$ cut off, so the circuit is a plain mirror with resistor load, and (iii) $M_1$ in triode. A numerical example ($\beta = 2.68\ \mathrm{mA/V^2}$, $R_1 = 10\ \mathrm{k}\Omega$) fixes the shapes.

### Step 1 — Device equations and KCL

Assume identical NMOS devices ($M_1=M_2=M_3$) with $\beta=\mu_n C_{ox}(W/L)$, all bulks grounded, textbook default $V_{DD}=3\ \mathrm{V}$, $I_{REF}\ge0$, and neglect Table 2.1 channel-length modulation ($\lambda=0$ instead of $\lambda=0.1\ \mathrm{V}^{-1}$) for the first-order sketch. $M_3$ (drain at $V_{DD}$, gate at Y, source at X) is a source follower from Y to X that can push extra current into X. Its bulk is grounded, so $V_{SB3} = V_X$ and it suffers from the body effect. With $\lambda = 0$:

$$
\begin{aligned}
I_{D2} &= \frac{\beta}{2}(V_X - V_{TH0})^2 \quad (M_2 \text{ diode-connected and saturated when on}),\\
I_{D1} &= \frac{\beta}{2}(V_X - V_{TH0})^2 \quad \text{while } M_1 \text{ is saturated, i.e. } V_Y \ge V_X - V_{TH0},\\
I_{D3} &= \frac{\beta}{2}\left(V_Y - V_X - V_{TH3}\right)^2 \quad \text{if } V_Y - V_X > V_{TH3}, \text{ else } 0,
\end{aligned}
$$

with

$$
\begin{aligned}
V_{TH3}(x)&=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+x}-\sqrt{2|\phi_F|}\right)\\
&=0.70\ \mathrm V+(0.45\ \mathrm V^{1/2})
   \left(\sqrt{0.90\ \mathrm V+x}-\sqrt{0.90\ \mathrm V}\right).
\end{aligned}
$$

In the current laws, $V_{TH3}$ denotes $V_{TH3}(V_X)$. Write $V_{GS}(I)=V_{TH0}+\sqrt{2I/\beta}$ for the gate-source voltage needed to carry current $I$ in saturation.

When $M_3$ conducts it is saturated: $V_Y \le V_{DD}$ makes $V_{DS3} = V_{DD} - V_X \ge V_Y - V_X - V_{TH3}$.

Conduction of $M_3$ also requires $V_Y>V_X+V_{TH3}(V_X)>V_X-V_{TH0}$. With the source of $M_1$ at ground, this gives $V_{DS1}>V_{OV1}$. Thus $M_1$ stays saturated throughout the $M_3$-on branch.

KCL at X and at Y (the gates draw no current):

$$I_{D2} = I_{REF} + I_{D3}, \tag{1}$$

$$\frac{V_{DD} - V_Y}{R_1} = I_{D1}. \tag{2}$$

While $M_1$ is saturated, $I_{D1} = I_{D2}$; call this common current $I_1$. Then $V_Y = V_{DD} - R_1I_1$ and $V_X = V_{TH0} + \sqrt{2I_1/\beta}$.

### Step 2 — $I_{REF} = 0$: the loop conducts by itself

The circuit conducts even at $I_{REF} = 0$: with no current, $V_Y = V_{DD} = 3$ V and $V_X \le 0.7$ V would give $V_{GS3} \ge 2.3$ V, far above $V_{TH3}$, so $M_3$ would conduct.

With $I_{REF} = 0$, (1) gives $I_{D3} = I_{D2} = I_1 \equiv I_0$: $M_3$ feeds the diode $M_2$, $M_1$ copies the current, and it flows through $R_1$. Around the loop from $V_{DD}$ to ground, $V_Y = V_{GS2} + V_{GS3}$ and $V_Y = V_{DD} - R_1I_0$, so $I_0$ solves

$$V_{DD} - R_1I_0 = \underbrace{V_{TH0} + \sqrt{\frac{2I_0}{\beta}}}_{V_{GS2} = V_X} + \underbrace{V_{TH3}(V_X) + \sqrt{\frac{2I_0}{\beta}}}_{V_{GS3}} .$$

The loop is a negative-feedback loop: a larger $I_0$ lowers $V_Y = V_{DD} - R_1I_0$, hence $V_{GS3}$ and the current $M_3$ delivers into X, so $I_{D2}$ and $I_{D1}$ fall back. The operating point is therefore unique and well defined.

Numbers (illustrative parameters: $W/L = 10/0.5$ with a typical $\mu_n C_{ox} = 134\ \mu\mathrm{A/V^2}$ not listed in the excerpted Table 2.1, so $\beta = 134\ \mu\mathrm{A/V^2}\times(10/0.5) = 2.68\ \mathrm{mA/V^2}$, and $R_1 = 10\ \mathrm{k}\Omega$). Solving numerically gives $I_0 = 89.6\ \mu\mathrm{A}$. Check:

$$
\begin{aligned}
V_{ov} &= \sqrt{2I_0/\beta} = \sqrt{2(89.6\ \mu\mathrm{A})/(2.68\ \mathrm{mA/V^2})} = \sqrt{0.0669}\ \mathrm{V} = 0.259\ \mathrm{V},\\
V_X &= 0.7 + 0.259 = 0.959\ \mathrm{V},\\
V_{TH3}(V_X)&\simeq0.887\ \mathrm V,\qquad
V_{GS3}=V_{TH3}(V_X)+V_{ov}\simeq1.145\ \mathrm V,\\
V_Y &= V_X + V_{GS3} = 0.959 + 1.145 = 2.104\ \mathrm{V},\\
V_{DD} - R_1I_0 &= 3 - (10\ \mathrm{k}\Omega)(89.6\ \mu\mathrm{A}) = 2.104\ \mathrm{V}.
\end{aligned}
$$

$M_1$ is saturated ($V_Y = 2.10$ V $> V_X - 0.7 = 0.26$ V). The body effect raises $V_{TH3}$ by 0.19 V, which lowers the loop current a little.

### Step 3 — Small $I_{REF}$: $M_3$ gives up current

As $I_{REF}$ rises from zero, the loop keeps $I_1$ (hence $V_X$ and $V_Y$) nearly constant, so most of the new $I_{REF}$ replaces current that $M_3$ was supplying. For small changes, with

$$g_m = \beta(V_X - V_{TH0}) \ (M_1, M_2), \qquad g_{m3} = \beta(V_Y - V_X - V_{TH3}), \qquad g_{mb3} = g_{m3}\,\frac{\gamma}{2\sqrt{2|\phi_F| + V_X}},$$

$V_X = V_{TH0} + \sqrt{2I_1/\beta}$ and $V_Y = V_{DD} - R_1I_1$ give

$$dV_X = \frac{dI_1}{g_m}, \qquad dV_Y = -R_1\,dI_1 .$$

The change in $M_3$'s current:

$$
\begin{aligned}
dI_{D3} &= g_{m3}(dV_Y - dV_X) - g_{mb3}\,dV_X\\
&= g_{m3}\left(-R_1\,dI_1 - \frac{dI_1}{g_m}\right) - g_{mb3}\frac{dI_1}{g_m}\\
&= -\,dI_1\left[g_{m3}R_1 + \frac{g_{m3} + g_{mb3}}{g_m}\right].
\end{aligned}
$$

Substituting into (1), $dI_1 = dI_{REF} + dI_{D3}$, and collecting $dI_1$:

$$
\begin{aligned}
dI_1\left[1 + g_{m3}R_1 + \frac{g_{m3} + g_{mb3}}{g_m}\right] &= dI_{REF},\\
\frac{dV_Y}{dI_{REF}} = \frac{-R_1}{1 + g_{m3}R_1 + (g_{m3} + g_{mb3})/g_m}, &\qquad \frac{dV_X}{dI_{REF}} = \frac{1/g_m}{1 + g_{m3}R_1 + (g_{m3} + g_{mb3})/g_m}.
\end{aligned}
$$

Numbers at $I_{REF} = 0$ (all three devices carry 89.6 μA):

$$
\begin{aligned}
g_m = g_{m3} &= \beta V_{ov} = (2.68\ \mathrm{mA/V^2})(0.259\ \mathrm{V}) = 0.693\ \mathrm{mS},\\
g_{mb3} &= 0.693\ \mathrm{mS}\times\frac{0.45}{2(1.363)} = 0.114\ \mathrm{mS},\\
\text{denominator} &= 1 + (0.693\ \mathrm{mS})(10\ \mathrm{k}\Omega) + \frac{0.693 + 0.114}{0.693} = 1 + 6.93 + 1.17 = 9.10,\\
\frac{dV_Y}{dI_{REF}} &= -\frac{10\ \mathrm{k}\Omega}{9.10} = -1.10\ \mathrm{k}\Omega, \qquad \frac{dV_X}{dI_{REF}} = \frac{1.44\ \mathrm{k}\Omega}{9.10} = 0.16\ \mathrm{k}\Omega .
\end{aligned}
$$

So $V_X$ rises very slightly and $V_Y$ decreases slowly. As $I_{D3}$ shrinks, $g_{m3}$ and $g_{mb3}$ go to zero and the slope of $V_Y$ steepens smoothly toward $-R_1$: in this region the $V_Y$ curve bends downward.

### Step 4 — The breakpoint: $M_3$ turns off

At cutoff, $V_Y=V_X+V_{TH3}(V_X)$ and $I_1=I_{REF}^*$. Substitute the two node voltages to get
$$
V_{DD}-R_1I_{REF}^*=V_{GS}(I_{REF}^*)+V_{TH3}\big(V_{GS}(I_{REF}^*)\big).
$$
The left side decreases with $I_{REF}^*$ while the right side increases, so the boundary is unique. For the example, the root is $I_{REF}^*\simeq111.939\ \mu\mathrm A$ and $V_X\simeq0.98903\ \mathrm V$. With $V_{TH3}(V_X)\simeq0.89158\ \mathrm V$, both sides give $V_Y\simeq1.88061\ \mathrm V$.

### Step 5 — $M_3$ off: a plain mirror with a resistor load

For $I_{REF} > I_{REF}^*$, $I_{D3} = 0$ and $I_{D2} = I_{REF}$, which $M_1$ copies while saturated:

$$V_X = 0.7\ \mathrm{V} + \sqrt{\frac{2I_{REF}}{\beta}} \ \ \text{(slow, square-root rise)}, \qquad V_Y = V_{DD} - R_1I_{REF} \ \ \text{(straight line, slope } -R_1).$$

$M_3$ cannot turn back on: $V_Y$ falls and $V_X$ rises, so $V_Y - V_X$ only moves further below $V_{TH3}$. During this region $V_Y$ crosses $V_X$ where $V_{DD}-R_1I_{REF}=V_{GS}(I_{REF})$. Including Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$) produces only mild quantitative shifts (for example, at $I_{REF}=0$, $V_X\approx0.942\ \mathrm{V}$ and $V_Y\approx2.056\ \mathrm{V}$ instead of $0.959\ \mathrm{V}$ and $2.104\ \mathrm{V}$) and makes $V_Y$ curve slightly after $M_3$ cuts off because $I_{D1}=I_{REF}(1+\lambda V_Y)/(1+\lambda V_X)$, leaving the qualitative three-region behavior unchanged.

### Step 6 — $M_1$ enters triode and $V_Y$ approaches zero

With $M_3$ off, let $u=V_X-V_{TH0}=\sqrt{2I_{REF}/\beta}$. At the edge of saturation $V_Y=u_B$. Substitute $I_{REF,B}=\beta u_B^2/2$ into $V_Y=V_{DD}-R_1I_{REF,B}$ to obtain the quadratic and its positive root:
$$
\frac{\beta R_1}{2}u_B^2+u_B-V_{DD}=0,\qquad
u_B=\frac{2V_{DD}}{1+\sqrt{1+2\beta R_1V_{DD}}},\qquad
I_{REF,B}=\frac{\beta}{2}u_B^2 .
$$
In the example $\beta R_1=26.8\ \mathrm V^{-1}$, so $u_B=6.00\ \mathrm V/(1+\sqrt{161.8})\simeq0.43732\ \mathrm V$. This gives $I_{REF,B}\simeq256.268\ \mu\mathrm A$ and $V_X\simeq1.13732\ \mathrm V$.

For $I_{REF}>I_{REF,B}$, $M_3$ stays off and X follows the diode law of $M_2$. The triode load line at Y is
$$
\frac{V_{DD}-V_Y}{R_1}=\beta\left(uV_Y-\frac{V_Y^2}{2}\right),\qquad
u=V_X-V_{TH0}=\sqrt{\frac{2I_{REF}}{\beta}},\qquad 0\le V_Y<u .
$$
Multiplying by $R_1$ and rearranging gives a quadratic. Rationalizing the smaller root gives
$$
\frac{\beta R_1}{2}V_Y^2-(1+\beta R_1u)V_Y+V_{DD}=0,
\qquad
V_Y=\frac{2V_{DD}}{1+\beta R_1u+\sqrt{(1+\beta R_1u)^2-2\beta R_1V_{DD}}}.
$$
On $0\le V_Y\le u$, the resistor current decreases strictly and the device current increases. At $V_Y=0$ the resistor supplies more current, while at $V_Y=u$ the device draws more. The smaller root is the unique physical root in the interval. Differentiate the load line with $du/dI_{REF}=1/(\beta u)$ to get
$$
\frac{dV_Y}{dI_{REF}}
=-\frac{\beta R_1 V_Y}{1+\beta R_1(u-V_Y)}\frac{du}{dI_{REF}}
=-\frac{R_1 V_Y}{u[1+\beta R_1(u-V_Y)]}.
$$
At the boundary $V_Y=u_B$, the slope equals $-R_1$, matching the saturation slope. Both expressions give $V_Y=u_B$ at the boundary. In the ideal model the smaller root tends to zero as $I_{REF}$ rises, and $I_{D1}$ tends to $V_{DD}/R_1$. If the extrapolation takes $V_X>V_{DD}$, the lower channel terminal of $M_3$ becomes $V_{DD}$. Since $V_Y\le V_{DD}$, $M_3$ stays off. The physical reference source's compliance is unspecified.

### Step 7 — Table of values for the sketch

For $I_{REF}=1.00\ \mathrm{mA}$, the smaller root in Step 6 uses $1+\beta R_1u\simeq24.15167$ and $2\beta R_1V_{DD}=160.8$. Substituting gives
$$
u=\sqrt{\frac{2(1.00\ \mathrm{mA})}{2.68\ \mathrm{mA/V^2}}}\simeq0.86387\ \mathrm V,\qquad
V_Y\simeq\frac{6.00\ \mathrm V}{24.15167+\sqrt{24.15167^2-160.8}}\simeq0.13421\ \mathrm V .
$$
Thus $V_X=V_{TH0}+u\simeq1.56387\ \mathrm V$, and $V_Y<u$ verifies triode operation. Substituting these voltages in the resistor current and the triode law gives about $0.28658\ \mathrm{mA}$ in both branches.

Full square-law solution of (1)–(2) with body effect, $\beta = 2.68\ \mathrm{mA/V^2}$, $R_1 = 10\ \mathrm{k}\Omega$:

| $I_{REF}$ (μA) | $V_X$ (V) | $V_Y$ (V) |
| --- | --- | --- |
| 0.000 | 0.959 | 2.104 |
| 50.000 | 0.968 | 2.041 |
| 100.000 | 0.981 | 1.939 |
| 111.939 | 0.989 | 1.881 |
| 256.268 | 1.137 | 0.437 |
| 1000.000 | 1.564 | 0.134 |
| 2000.000 | 1.922 | 0.092 |

![Piecewise node voltage curves V_X and V_Y](/q/R256/solution-node-voltages.svg)
