# Detailed solution - R255

**Approach:** Write KCL at nodes X and Y with the square-law transistor currents. Solve it at $I_{REF} = 0$, differentiate it to find how $V_X$ and $V_Y$ move as $I_{REF}$ grows, locate the point where the two curves cross, and follow $M_1$ into the triode region at large $I_{REF}$. A numerical example makes the sketch concrete.

### Step 1 — The KCL equations

Use the textbook defaults $V_{DD} = 3$ V and $V_{TH} = 0.7$ V from Table 2.1. For the first-order sketch, adopt the standard Chapter 5 modeling assumptions: identical NMOS devices ($M_1 = M_2$) with $\beta = \mu_nC_{ox}(W/L)$, grounded bulks (no body effect), $I_{REF} \ge 0$, and $\lambda = 0$ (neglecting Table 2.1 $\lambda = 0.1\ \mathrm{V}^{-1}$). $M_2$ is diode-connected, so it is always saturated, and both transistors have $V_{GS} = V_X$. Thus while $M_1$ is also saturated,

$$I_{D1} = I_{D2} = \frac{\beta}{2}(V_X - V_{TH})^2 .$$

KCL at X and at Y:

$$I_{REF} + \frac{V_Y - V_X}{R_2} = I_{D2}, \tag{1}$$

$$\frac{V_{DD} - V_Y}{R_1} = I_{D1} + \frac{V_Y - V_X}{R_2}. \tag{2}$$

With $I_{D1} = I_{D2}$, replacing $I_{D1}$ in (2) by the left-hand side of (1) gives

$$\frac{V_{DD} - V_Y}{R_1} = I_{REF} + \frac{2(V_Y - V_X)}{R_2}. \tag{3}$$

Including Table 2.1 channel-length modulation ($\lambda = 0.1\ \mathrm{V}^{-1}$) or unequal sizing ($\beta_1 = k\beta_2$) produces only mild quantitative shifts (for example, at $I_{REF}=0$ in the example below, $V_X$ and $V_Y$ move from $0.927/1.618\ \mathrm{V}$ to $0.916/1.596\ \mathrm{V}$, while unequal sizing shifts the crossing to $V_{DD}-kR_1I_{REF}=V_X$ and the triode limit to $1/(\beta_1 R_2)$), preserving the qualitative self-bias, crossing, and triode-flattening behavior.

### Step 2 — The operating point at $I_{REF} = 0$

The circuit conducts even with $I_{REF} = 0$: with no current, $R_1$ and $R_2$ would pull X to $V_{DD} = 3$ V and turn $M_2$ on. So current flows from $V_{DD}$ through $R_1$ and $R_2$ into the diode $M_2$, and $M_1$ copies it. Call it $I_0 = I_{D2}$. With $I_{REF} = 0$, (1) gives $V_Y - V_X = R_2I_0$, and (3) gives $V_{DD} - V_Y = 2R_1I_0$ ($R_1$ carries both $M_1$'s and $R_2$'s current). Hence

$$V_Y = V_{DD} - 2R_1I_0, \qquad V_X = V_{DD} - (2R_1 + R_2)I_0 .$$

With the diode law $V_X = V_{TH} + \sqrt{2I_0/\beta}$, this gives one equation for $I_0$, a diode biased from $V_{DD}$ through an effective resistance $2R_1 + R_2$:

$$V_{DD} - (2R_1 + R_2)I_0 = V_{TH} + \sqrt{\frac{2I_0}{\beta}} .$$

So at $I_{REF} = 0$, $V_{TH} < V_X < V_Y < V_{DD}$: $V_X$ sits a little above 0.7 V and $V_Y$ above it by $R_2I_0$. $M_1$ is saturated because $V_Y > V_X > V_X - V_{TH}$.

Numerical example (used throughout). Take illustrative parameters $W/L = 10/0.5$ with a typical $\mu_nC_{ox} = 134\ \mu\mathrm{A/V^2}$ (not listed in the excerpted Table 2.1), so $\beta = 134\ \mu\mathrm{A/V^2}\times20 = 2.68\ \mathrm{mA/V^2}$, and take $R_1 = R_2 = 10\ \mathrm{k}\Omega$:

$$3\ \mathrm{V} - (30\ \mathrm{k}\Omega)\,I_0 = 0.7\ \mathrm{V} + \sqrt{\frac{2I_0}{2.68\ \mathrm{mA/V^2}}}.$$

Define $u_0=V_X-V_{TH}=\sqrt{2I_0/\beta}$, so $I_0=\beta u_0^2/2$. Substitution into the preceding equation gives
$$
a_0u_0^2+u_0-(V_{DD}-V_{TH})=0,\qquad a_0=(2R_1+R_2)\frac{\beta}{2}.
$$
For this example $a_0=(30\ \mathrm{k}\Omega)(2.68\ \mathrm{mA/V^2})/2=40.2\ \mathrm{V}^{-1}$, so $(40.2\ \mathrm{V}^{-1})u_0^2+u_0-2.30\ \mathrm{V}=0$. The conducting solution uses the positive root
$$
u_0=\frac{-1+\sqrt{1+4(40.2\ \mathrm{V}^{-1})(2.30\ \mathrm{V})}}
{2(40.2\ \mathrm{V}^{-1})}\approx0.22708\ \mathrm{V}.
$$
Then $I_0=(\beta/2)u_0^2\approx69.1\ \mu\mathrm{A}$, $V_X=V_{TH}+u_0\approx0.92708\ \mathrm{V}$, and $V_Y=V_{DD}-2R_1I_0\approx1.61805\ \mathrm{V}$. Since $V_Y>u_0$, the assumed saturation of $M_1$ holds.

### Step 3 — Slopes of $V_X$ and $V_Y$ while $M_1$ is saturated

Increase $I_{REF}$ by $dI$. Then $I_{D2}$ changes by $g_m\,dV_X$, with $g_m = \beta(V_X - V_{TH})$. Differentiate (1):

$$dI + \frac{dV_Y - dV_X}{R_2} = g_m\,dV_X \quad\Longrightarrow\quad dV_Y - dV_X = R_2\,(g_m\,dV_X - dI). \tag{4}$$

Differentiate (3), then substitute (4):

$$
\begin{aligned}
-\frac{dV_Y}{R_1} &= dI + \frac{2(dV_Y - dV_X)}{R_2}\\
-\frac{dV_Y}{R_1} &= dI + 2(g_m\,dV_X - dI) = 2g_m\,dV_X - dI\\
dV_Y &= R_1\,(dI - 2g_m\,dV_X). \tag{5}
\end{aligned}
$$

Equation (4) can also be written $dV_Y = (1 + g_mR_2)\,dV_X - R_2\,dI$. Set it equal to (5):

$$
\begin{aligned}
(1 + g_mR_2)\,dV_X - R_2\,dI &= R_1\,dI - 2g_mR_1\,dV_X\\
\left[1 + g_m(2R_1 + R_2)\right]dV_X &= (R_1 + R_2)\,dI\\
\frac{dV_X}{dI_{REF}} &= \frac{R_1 + R_2}{1 + g_m(2R_1 + R_2)} .
\end{aligned}
$$

Put this back into (5):

$$
\begin{aligned}
\frac{dV_Y}{dI_{REF}} &= R_1\left[1 - \frac{2g_m(R_1 + R_2)}{1 + g_m(2R_1 + R_2)}\right]
= R_1\,\frac{1 + 2g_mR_1 + g_mR_2 - 2g_mR_1 - 2g_mR_2}{1 + g_m(2R_1 + R_2)}\\
&= -\,\frac{R_1\,(g_mR_2 - 1)}{1 + g_m(2R_1 + R_2)} = -\,\frac{R_1\,(R_2 - 1/g_m)}{2R_1 + R_2 + 1/g_m}.
\end{aligned}
$$

What this means:

- $dV_X/dI_{REF}$ is positive and small: for large $g_mR_1$ and $g_mR_2$ it is about $(R_1 + R_2)/[g_m(2R_1 + R_2)]$, below $1/g_m$, so $V_X$ rises slowly, a little more slowly than a diode voltage.
- $dV_Y/dI_{REF}$ is negative when $g_mR_2 > 1$, the usual case, because $M_1$ pulls the growing mirrored current through $R_1$. For $g_mR_2 \gg 1$ the slope tends to $-R_1R_2/(2R_1 + R_2)$, so $V_Y$ falls almost linearly.
- If $g_mR_2 < 1$ (very small $R_2$ or a weak device), $V_Y$ is tied so tightly to the rising $V_X$ that it first rises; since $g_m$ grows with $I_{REF}$, it peaks where $g_mR_2 = \beta R_2(V_X - V_{TH}) = 1$, or keeps rising until $M_1$ leaves saturation. Example: $\beta = 1\ \mathrm{mA/V^2}$, $R_1 = 2\ \mathrm{k}\Omega$, $R_2 = 0.5\ \mathrm{k}\Omega$ gives $V_Y = 1.68$ V at $I_{REF} = 0$ and 1.96 V at 3 mA.

Numbers for the example at $I_{REF} = 0$:

$$
\begin{aligned}
g_m &= (2.68\ \mathrm{mA/V^2})(0.22708\ \mathrm{V}) = 0.609\ \mathrm{mS}, \qquad \frac{1}{g_m} = 1.64\ \mathrm{k}\Omega, \qquad g_mR_2 = 6.1 > 1,\\
\frac{dV_X}{dI_{REF}} &= \frac{20\ \mathrm{k}\Omega}{1 + (0.609\ \mathrm{mS})(30\ \mathrm{k}\Omega)} = \frac{20\ \mathrm{k}\Omega}{19.3} = 1.04\ \mathrm{k}\Omega \ \ (1.04\ \mathrm{mV}/\mu\mathrm{A}),\\
\frac{dV_Y}{dI_{REF}} &= -\frac{(10\ \mathrm{k}\Omega)(10 - 1.64)\ \mathrm{k}\Omega}{(20 + 10 + 1.64)\ \mathrm{k}\Omega} = -2.64\ \mathrm{k}\Omega \ \ (-2.64\ \mathrm{mV}/\mu\mathrm{A}).
\end{aligned}
$$

### Step 4 — The crossing point $V_X = V_Y$

At $I_{REF} = 0$, $V_Y > V_X$, and the unique crossing is fixed by the equation below. At the crossing $R_2$ carries no current, so:

- from (1): $I_{D2} = I_{REF}$, hence $V_X = V_{TH} + \sqrt{2I_{REF}/\beta}$;
- from (3): $V_{DD} - V_Y = R_1I_{REF}$, hence $V_Y = V_{DD} - R_1I_{REF}$.

The crossing current solves

$$V_{DD} - R_1I_{REF} = V_{TH} + \sqrt{\frac{2I_{REF}}{\beta}} = V_{GS}(I_{REF}).$$

Let $u=V_X-V_{TH}$ at the crossing. Since $I_{REF}=\beta u^2/2$ there, the crossing equation becomes
$$
a_cu^2+u-(V_{DD}-V_{TH})=0,\qquad a_c=R_1\frac{\beta}{2}.
$$
The example has $a_c=(10\ \mathrm{k}\Omega)(2.68\ \mathrm{mA/V^2})/2=13.4\ \mathrm{V}^{-1}$, so $(13.4\ \mathrm{V}^{-1})u^2+u-2.30\ \mathrm{V}=0$. Taking the positive root gives
$$
u=\frac{-1+\sqrt{1+4(13.4\ \mathrm{V}^{-1})(2.30\ \mathrm{V})}}
{2(13.4\ \mathrm{V}^{-1})}\approx0.37866\ \mathrm{V}.
$$
Thus $V_X=V_Y=V_{TH}+u\approx1.07866\ \mathrm{V}$ and $I_{REF}=(\beta/2)u^2\approx192.134\ \mu\mathrm{A}$. Here $V_Y>u$, confirming saturation, and the values give point A in the plot and the crossing row in Step 6. After the crossing, $V_Y<V_X$ and $R_2$ carries current from X to Y.

### Step 5 — $M_1$ enters the triode region; $V_Y$ flattens

$M_1$ leaves saturation when $V_{DS1} = V_{GS1} - V_{TH}$, i.e.

$$V_Y = V_X - 0.7\ \mathrm{V}.$$

At the boundary put $V_X=V_{TH}+u$ and $V_Y=u$. The drain current of $M_1$ is $\beta u^2/2$ there, and $(V_Y-V_X)/R_2=-V_{TH}/R_2$. Substitution into (2) gives
$$
\frac{\beta}{2}u^2+\frac{u}{R_1}
-\left(\frac{V_{DD}}{R_1}+\frac{V_{TH}}{R_2}\right)=0.
$$
For the example this becomes
$$(1.34\ \mathrm{mA/V^2})u^2+(0.10\ \mathrm{mA/V})u-0.37\ \mathrm{mA}=0.$$
Multiplying by $R_1=10\ \mathrm{k}\Omega$ and taking the positive root gives
$$
u=\frac{-1+\sqrt{1+4(13.4\ \mathrm{V}^{-1})(3.70\ \mathrm{V})}}
{2(13.4\ \mathrm{V}^{-1})}\approx0.48948\ \mathrm{V}.
$$
Hence $V_Y\approx0.48948\ \mathrm{V}$, $V_X\approx1.18948\ \mathrm{V}$, and (1) gives $I_{REF}=(\beta/2)u^2+V_{TH}/R_2\approx391.052\ \mu\mathrm{A}$, point B in the plot. Beyond it, use the triode law $I_{D1}=\beta(uV_Y-V_Y^2/2)$ in (2).

The equivalent circuit below uses $1/[\beta(V_X-V_{TH})]$ for $M_1$ in deep triode.

<!-- diagram: diagram-01.cir -->

The exact triode load line and its slope are
$$
\frac{V_{DD}-V_Y}{R_1}+\frac{V_X-V_Y}{R_2}
=\beta\!\left[(V_X-V_{TH})V_Y-\frac{V_Y^2}{2}\right],\quad
\frac{dV_Y}{dV_X}=\frac{1/R_2-\beta V_Y}{1/R_1+1/R_2+\beta(V_X-V_{TH}-V_Y)}.
$$
The denominator is positive and $dV_Y/dV_X<1$. Equation (1) then gives $dI_{REF}/dV_X=g_m+(1-dV_Y/dV_X)/R_2>0$, so $V_X$ continues to rise. As $V_X$ rises, $V_Y$ falls above $1/(\beta R_2)$, rises below it, and stays constant at equality. For large $V_X$ the dominant terms of the ideal-model load line give $V_Y\to1/(\beta R_2)$. For the plotted parameters this is $1/[(2.68\ \mathrm{mA/V^2})(10\ \mathrm{k}\Omega)]\approx37.3\ \mathrm{mV}$. A physical supply-fed current source has limited compliance.

For example, at $I_{REF}=1.00\ \mathrm{mA}$, eliminate $V_Y$ with (1):
$$
V_Y=V_{TH}+u+R_2\left(\frac{\beta}{2}u^2-I_{REF}\right)
=(13.4\ \mathrm{V}^{-1})u^2+u-9.30\ \mathrm{V}.
$$
Insert this expression for $V_Y$ into (2) using the triode law. This gives a scalar equation in $u$:
$$
F(u)=\frac{V_{DD}-V_Y}{R_1}+\frac{V_{TH}+u-V_Y}{R_2}
-\beta\left(uV_Y-\frac{V_Y^2}{2}\right)=0.
$$
At $u=0.800$ V and $0.820$ V, $F(u)$ is about $+0.280$ mA and $-0.442$ mA, respectively. Bisection gives $u\approx0.80630\ \mathrm{V}$, hence $V_X\approx1.50630\ \mathrm{V}$ and $V_Y\approx0.21780\ \mathrm{V}$. This satisfies $0<V_Y<u$. The resistor currents from $V_{DD}$ to Y and from X to Y are about $0.27822$ mA and $0.12885$ mA. Substituting the voltages into the device laws confirms (1) and (2):
$$
\begin{aligned}
I_{D2}&=\tfrac12\beta u^2\approx0.87115\ \mathrm{mA}
=1.00000\ \mathrm{mA}-0.12885\ \mathrm{mA},\\
I_{D1}&=\beta(uV_Y-V_Y^2/2)\approx0.40707\ \mathrm{mA}
=0.27822\ \mathrm{mA}+0.12885\ \mathrm{mA}.
\end{aligned}
$$

### Step 6 — Table of values for the sketch

Solving (1) and (2) with the full square-law model, for $\beta = 2.68\ \mathrm{mA/V^2}$ and $R_1 = R_2 = 10\ \mathrm{k}\Omega$:

| $I_{REF}$ (μA) | $V_X$ (V) | $V_Y$ (V) |
| --- | --- | --- |
| 0.000 | 0.927 | 1.618 |
| 100.000 | 1.015 | 1.343 |
| 192.134 | 1.079 | 1.079 |
| 391.052 | 1.189 | 0.489 |
| 1000.000 | 1.506 | 0.218 |
| 2000.000 | 1.868 | 0.156 |

![Piecewise node voltage curves V_X and V_Y](/q/R255/solution-node-voltages.svg)
