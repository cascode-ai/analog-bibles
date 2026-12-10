# Detailed solution - R253

**Approach:** $V_1$ is the "supply" of the right-hand side: it feeds Y through $R_1$ and is the drain of $M_3$. While $M_3$ is off, X is a diode fed by the fixed $I_{REF}$, so $V_X$ is constant, and Y is the drain of a mirror device fed through $R_1$ from $V_1$. $M_3$, a follower from Y to X, turns on only when Y gets a threshold above X, and then closes a negative-feedback loop ($Y \to M_3 \to X \to M_1 \to Y$) that holds Y back. Follow $V_1$ upward through these regions.

### Step 1 — Node equations

Let $\beta=\mu_n C_{ox}(W/L)$ for the three identical NMOS devices, assume an ideal $I_{REF}$ connected to the top supply rail $V_{DD}=3\ \mathrm{V}$, and neglect channel-length modulation ($\lambda=0$) for the first-order sketch. Let $a = \sqrt{2I_{REF}/\beta}$ (the overdrive needed to carry $I_{REF}$) and $V_{X0} = 0.7 + a$. With the bulks grounded, $M_3$ (source at X) has

$$V_{TH3}(V_X) = 0.7 + 0.45\left(\sqrt{0.9 + V_X} - \sqrt{0.9}\right) .$$

KCL at X: $I_{REF} + I_{D3} = I_{D2} = \frac{\beta}{2}(V_X - 0.7)^2$. KCL at Y: $\dfrac{V_1 - V_Y}{R_1} = I_{D1}$.

When can $M_3$ conduct? Current flows from $V_1$ through $R_1$ into Y, so $V_Y \le V_1$. If $V_1 < V_X$, the source of $M_3$ is the $V_1$ terminal and $V_{GS3} = V_Y - V_1 \le 0$: off. If $V_1 > V_X$, the source is X and $M_3$ conducts only when

$$V_Y - V_X > V_{TH3}(V_X) ,$$

and then it is saturated ($V_{DS3} = V_1 - V_X \ge V_Y - V_X - V_{TH3}$ because $V_1 \ge V_Y$).

### Step 2 — While $M_3$ is off: $V_X$ is constant

With $I_{D3} = 0$, the diode carries exactly $I_{REF}$:

$$V_X = V_{X0} = 0.7 + a = 0.7 + \sqrt{\frac{2I_{REF}}{\beta}}$$

### Step 3 — $V_Y$ with $M_3$ off

$M_1$ has overdrive $a$; whether it is saturated depends on how much voltage $V_1$ leaves it.

(a) Small $V_1$: $M_1$ in triode. With $I_{D1} = \beta(aV_Y - \tfrac12V_Y^2)$,

$$\frac{V_1 - V_Y}{R_1} = \beta\left(aV_Y - \tfrac12V_Y^2\right).$$

Multiply by $R_1$ and collect the powers of $V_Y$. Taking the smaller quadratic root and rationalizing its numerator gives
$$
\frac{\beta R_1}{2}V_Y^2-(1+\beta R_1a)V_Y+V_1=0,\qquad
V_Y=\frac{2V_1}{1+\beta R_1a+\sqrt{(1+\beta R_1a)^2-2\beta R_1V_1}}.
$$
For $0\le V_1\le a+R_1I_{REF}$, the resistor current decreases and the triode current increases with $V_Y$, with a unique intersection in $[0,a]$.

so $V_Y$ is a fraction of $V_1$, with $dV_Y/dV_1 = 1/[1 + \beta R_1(a - V_Y)]$: it starts at $1/(1 + \beta R_1a)$ ($M_1$ is a resistor $1/(\beta a)$ in a divider with $R_1$) and rises to 1 as $V_Y \to a$.

(b) $M_1$ saturated ($V_Y \ge a$): $M_1$ copies $I_{REF}$, so

$$V_Y = V_1 - R_1I_{REF} \qquad(\text{slope } 1),$$

starting at $V_1 = R_1I_{REF} + a$.

### Step 4 — $M_3$ turns on

With $V_X = V_{X0}$ and $V_Y = V_1 - R_1I_{REF}$, $V_Y - V_X = V_{TH3}(V_X)$ gives

$$V_{1,on} = V_{X0} + V_{TH3}(V_{X0}) + R_1I_{REF} .$$

This boundary lies above the $M_1$ saturation boundary because $V_{X0}+V_{TH3}(V_{X0})>a$.

### Step 5 — With $M_3$ on: negative feedback holds $V_Y$ back

$M_3$'s current adds to $I_{REF}$ in $M_2$, so $V_X$ rises slightly; $M_1$ mirrors the larger current, the drop across $R_1$ grows, and Y is pulled back: Y can rise only as fast as the loop allows, with $V_Y = V_X + V_{GS3}$.

Let $u=V_X-V_{TH0}$. KCL at X gives $I_{D3}=\beta(u^2-a^2)/2$. Since $M_3$ is saturated, its overdrive is $w=\sqrt{u^2-a^2}$ and $V_Y=V_X+V_{TH3}(V_X)+w>V_X-V_{TH0}=u$. Thus throughout this branch the drain-source voltage of $M_1$ exceeds its overdrive and $I_{D1}=\beta u^2/2$. Substitution in KCL at Y gives

$$V_Y = V_X + V_{TH3}(V_X) + w, \qquad V_1 = V_Y + \frac{\beta R_1}{2}u^2 .$$

The body-effect threshold has derivative

$$\frac{dV_{TH3}}{dV_X}
=\frac{0.45\ \mathrm V^{1/2}}{2\sqrt{0.9\ \mathrm V+V_X}}.$$

Differentiating with respect to $u$ ($dV_X = du$, $dw/du = u/w$):

$$
\begin{aligned}
dV_Y &= D\,du, & D &= 1 + \frac{dV_{TH3}}{dV_X} + \frac{u}{w},\\
dV_1 &= dV_Y + \beta R_1u\,du = (D + \beta R_1u)\,du ,
\end{aligned}
$$

$$\frac{dV_X}{dV_1} = \frac{1}{D + \beta R_1u}, \qquad \frac{dV_Y}{dV_1} = \frac{D}{D + \beta R_1u} .$$

As turn-on is approached from conduction, $w\to0$ and $D\to\infty$. The slopes approach 1 for $V_Y$ and 0 for $V_X$, matching the slopes on the cutoff side.

Define $\Delta u=u-a=V_X-V_{X0}$. For $a>0$, $w=\sqrt{2a\Delta u+(\Delta u)^2}\sim\sqrt{2a\Delta u}$. Subtract the turn-on values from the parametric equations to obtain
$$
V_1-V_{1,on}
=w+\left[1+\left.\frac{dV_{TH3}}{dV_X}\right|_{V_{X0}}+\beta R_1a\right]\Delta u
+O\big((\Delta u)^2\big).
$$
The terms proportional to $\Delta u$ are of higher order than $w$, so $V_1-V_{1,on}\sim w$. Squaring and solving gives $\Delta u\sim(V_1-V_{1,on})^2/(2a)$. In conduction $0<dV_Y/dV_1<1$ and $V_X$ rises. A larger $R_1$ produces a larger voltage drop for a given increase in current, strengthening the clamp.

### Step 6 — Which regions appear within $0 < V_1 < 3$ V

- If $R_1I_{REF} + a \ge 3$ V, $M_1$ never saturates: only region (a) appears.
- If $R_1I_{REF}+a<3\ \mathrm{V}$ but $V_{1,on}\ge3\ \mathrm{V}$, $M_3$ never turns on: the sweep ends in region (b) with $V_X$ constant.
- Otherwise all three regions appear.

### Step 7 — Numerical example

Take illustrative parameters $I_{REF} = 100\ \mu$A, $\beta = 2.68\ \mathrm{mA/V^2}$ (corresponding to $W/L = 10/0.5$ with a standard illustrative $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$), and $R_1 = 3\ \mathrm{k}\Omega$:

$$
\begin{aligned}
a &= \sqrt{2(0.1\ \mathrm{mA})/(2.68\ \mathrm{mA/V^2})} = 0.273\ \mathrm{V}, \qquad V_X = 0.973\ \mathrm{V},\\
V_{TH3}(0.973\ \mathrm{V}) &= 0.7 + 0.45(\sqrt{1.873} - 0.9487) = 0.889\ \mathrm{V},\\
\text{initial slope} &= 1/(1 + \beta R_1a) = 1/(1 + 2.20) = 0.31,\\
M_1\ \text{saturates at}\ V_1 &= 0.3 + 0.273 = 0.57\ \mathrm{V},\\
V_{1,on} &= 0.973 + 0.889 + 0.3 = 2.16\ \mathrm{V} .
\end{aligned}
$$

At $V_1=0.250\ \mathrm V$, the smaller root in Step 3 uses $1+\beta R_1a\approx3.19636$ and gives $V_Y\approx0.08794\ \mathrm V<a$, confirming triode operation. The table gives representative points for all regions.

| $V_1$ (V) | $V_X$ (V) | $V_Y$ (V) |
| --- | --- | --- |
| 0.000 | 0.973 | 0.000 |
| 0.250 | 0.973 | 0.088 |
| 0.573 | 0.973 | 0.273 |
| 1.500 | 0.973 | 1.200 |
| 2.162 | 0.973 | 1.862 |
| 2.500 | 1.021 | 2.086 |
| 3.000 | 1.110 | 2.326 |

Including Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$) keeps $V_X$ strictly constant while $M_3$ is off (about $0.961\ \mathrm{V}$ instead of $0.973\ \mathrm{V}$ here) and slightly reduces the $M_1$-saturated slope of $V_Y$ from 1 to $1/(1+R_1/r_{o1})\approx0.973$, without changing the three-region qualitative shape.

![Piecewise node voltage curves V_X and V_Y](/q/R253/solution-node-voltages.svg)

