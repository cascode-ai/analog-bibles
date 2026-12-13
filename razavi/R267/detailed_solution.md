# Detailed solution - R267

The reference side ($I_{REF}$ into the diode $M_2$) fixes the common gate voltage of $M_1$ and $M_2$. $M_1$'s source sits on $C_1$, so its current charges the capacitor, the source rises, and the current decays. The same current flows through the cascode $M_3$ and through $R_1$, so $V_Y$ follows from $R_1$, and $V_X$ from $M_3$'s gate–source voltage at that decaying current, including the body effect.

Let $\beta=\mu_n C_{ox}(W/L)$ and $v_T(s)=0.7+0.45(\sqrt{0.9+s}-\sqrt{0.9})$, with voltages in V. Use grounded bulks and retain body effect. For the sketch use $\lambda\approx0$; finite channel-length modulation changes the currents and timing.

### Step 1 — The gate voltage of $M_1$ is constant

$M_2$ always carries $I_{REF}$ (the gate of $M_1$ draws no current) and its source is grounded, so

$$V_G = V_{GS2} = 0.7 + V_{ov}, \qquad V_{ov} = \sqrt{\frac{2I_{REF}}{\beta}},$$

constant in time. With grounded bulks, $V_{SB1} = V_{C1}$ and $V_{SB3} = V_X$, and $V_{TH}(V_{SB}) = 0.7 + 0.45(\sqrt{0.9 + V_{SB}} - \sqrt{0.9})$ V; $\lambda = 0$.

### Step 2 — Initial values at $t = 0^+$

At $t = 0^+$, $V_{C1} = 0$, so $M_1$'s source is at ground like $M_2$'s; with the same gate voltage, $M_1$ copies the reference:

$$I_{D1}(0^+) = I_{REF}.$$

This current flows from the supply through $R_1$, $M_3$ and $M_1$ into $C_1$, so

$$V_Y(0^+) = V_{DD} - R_1I_{REF}, \qquad V_X(0^+) = V_b - V_{GS3}(I_{REF}) = V_b - V_{TH3}(V_X) - \sqrt{\frac{2I_{REF}}{\beta}} ,$$

since node X sits one $V_{GS3}$ below $M_3$'s fixed gate.

### Step 3 — $C_1$ charges and $M_1$'s current decays

$M_1$'s source current flows only into $C_1$:

$$C_1\frac{dV_{S1}}{dt} = I_{D1} = \frac{\beta}{2}\left[V_G - V_{S1} - V_{TH1}(V_{S1})\right]^2 .$$

Without body effect ($V_{TH1} = 0.7$ V), let $w = V_{ov} - V_{S1}$ be $M_1$'s overdrive, with $w(0) = V_{ov}$ and $dw = -dV_{S1}$:

$$
\begin{aligned}
\frac{dw}{w^2} &= -\frac{\beta}{2C_1}\,dt\\
\frac{1}{w(t)} &= \frac{1}{V_{ov}} + \frac{\beta t}{2C_1}\\
w(t) &= \frac{V_{ov}}{1 + t/\tau}, \qquad \tau = \frac{2C_1}{\beta V_{ov}} = \frac{2C_1}{g_m}, \quad g_m = \sqrt{2\beta I_{REF}},\\
I_{D1}(t) &= \frac{\beta}{2}w^2 = \frac{I_{REF}}{(1 + t/\tau)^2}.
\end{aligned}
$$

The source of $M_1$ climbs toward $V_G - V_{TH1}$ and the current dies out, quickly at first and then with a slow $1/t^2$ tail.

With body effect, $dw = -(1 + \eta_1)\,dV_{S1}$ with $\eta_1 = \gamma/(2\sqrt{0.9 + V_{S1}}) \approx 0.22$. The decay is about $1 + \eta_1$ times faster, and the source stops a little lower, where $V_{S1} + V_{TH1}(V_{S1}) = V_G$.

### Step 4 — $V_Y(t)$: rising back to $V_{DD}$

$R_1$ carries $M_3$'s current, which equals $M_1$'s:

$$V_Y(t) = V_{DD} - R_1I_{D1}(t) \approx V_{DD} - \frac{R_1I_{REF}}{(1 + t/\tau)^2} .$$

$V_Y$ starts at $V_{DD} - R_1I_{REF}$ and rises toward $V_{DD}$, quickly at first and then slowly.

### Step 5 — $V_X(t)$: rising toward $V_b - V_{TH3}$

$M_3$ is saturated and carries $I_{D1}(t)$:

$$V_X(t) + V_{TH3}\big(V_X(t)\big) = V_b - \sqrt{\frac{2I_{D1}(t)}{\beta}} .$$

As the current decays, $M_3$ needs less overdrive, so its source X rises. When the current has died out:

$$V_{X,\infty} = V_b - V_{TH3}(V_{X,\infty}).$$

The total rise is the initial overdrive minus the extra threshold caused by the higher source (body effect):

$$\Delta V_X = V_{X,\infty} - V_X(0^+) = \sqrt{\frac{2I_{REF}}{\beta}} - \left[V_{TH3}(V_{X,\infty}) - V_{TH3}(V_X(0^+))\right].$$

Shape. $V_X$ approaches its final value in proportion to $\sqrt{I_{D1}} \propto 1/(1 + t/\tau)$, a $1/t$ tail, slower than $V_Y$'s $1/t^2$ tail.

Apply the saturation criterion to the lower and upper devices, respectively.

$$V_X\ge V_G-v_T(V_{S1}),\qquad V_Y\ge V_b-v_T(V_X).$$

The initial comparisons are $0.85721>0.27318$ V and $2.000>1.13039$ V in the example. Along the saturation solution, $X,Y,V_{S1}$ rise while both right-hand sides are nonincreasing, so the initial margins suffice. If a margin fails, set $u_1=V_G-V_{S1}-v_T(V_{S1})$ and $u_3=V_b-V_X-v_T(V_X)$ and solve the branch equations below. Use $F(u,d)=0$ in cutoff, $\beta(ud-d^2/2)$ in triode ($0\le d<u$), or $\beta u^2/2$ in saturation ($d\ge u>0$).

$$I=\frac{V_{DD}-V_Y}{R_1}=F(u_1,V_X-V_{S1})=F(u_3,V_Y-V_X),\qquad C_1\dot V_{S1}=I.$$

### Step 6 — Numerical example

Take $\beta = 2.68\ \mathrm{mA/V^2}$ ($W/L = 10/0.5$), $I_{REF} = 100\ \mu\mathrm{A}$, $R_1 = 10\ \mathrm{k}\Omega$, $C_1 = 10$ pF, $V_b = 2$ V.

$$
\begin{aligned}
V_{ov} &= \sqrt{2(100\ \mu\mathrm{A})/(2.68\ \mathrm{mA/V^2})} = 0.273\ \mathrm{V}, \qquad V_G = 0.973\ \mathrm{V},\\
g_m &= \sqrt{2(2.68\ \mathrm{mA/V^2})(100\ \mu\mathrm{A})} = 0.732\ \mathrm{mS}, \qquad \tau = \frac{2(10\ \mathrm{pF})}{0.732\ \mathrm{mS}} = 27.3\ \mathrm{ns},\\
V_Y(0^+) &= 3 - (10\ \mathrm{k}\Omega)(100\ \mu\mathrm{A}) = 2.00\ \mathrm{V}.
\end{aligned}
$$

$V_X(0^+)$: solve $V_X + 0.7 + 0.45(\sqrt{0.9 + V_X} - 0.949) = 2 - 0.273 = 1.727$ V. Try $V_X = 0.857$ V: $V_{TH3} = 0.7 + 0.45(\sqrt{1.757} - 0.949) = 0.870$ V, and $0.857 + 0.870 = 1.727$ ✓.

$V_{X,\infty}$: solve $V_X + V_{TH3}(V_X) = 2$ V. Try $V_X = 1.092$ V: $V_{TH3} = 0.7 + 0.45(\sqrt{1.992} - 0.949) = 0.908$ V, and $1.092 + 0.908 = 2.000$ ✓.

So $\Delta V_X = 1.092 - 0.857 = 0.235$ V $= 0.273 - (0.908 - 0.870)$ ✓, and $M_1$'s source ends at about 0.22 V (where $V_{S1} + V_{TH1}(V_{S1}) = 0.973$ V).

Numerical integration (with body effect in $M_1$ and $M_3$):

| $t$ | $V_{C1}$ (V) | $I_{D1}$ | $V_X$ (V) | $V_Y$ (V) |
|---|---|---|---|---|
| $0^+$ | 0 | 100 μA | 0.857 | 2.00 |
| 5 ns | 0.041 | 66.5 μA | 0.900 | 2.33 |
| 10 ns | 0.069 | 47.5 μA | 0.930 | 2.53 |
| 27 ns | 0.12179 | 20.41 μA | 0.98557 | 2.79590 |
| 50 ns | 0.154 | 9.5 μA | 1.019 | 2.90 |
| 100 ns | 0.182 | 3.3 μA | 1.049 | 2.97 |
| 500 ns | 0.214 | 0.19 μA | 1.082 | 3.00 |
| $\infty$ | 0.223 | 0 | 1.092 | 3.00 |

Integrate the charging equation in Step 3 and evaluate X and Y using Steps 4–5. Near the limit the threshold has finite slope, so the overdrive and the X gap decay as 1/t. The current, and thus the Y gap, decays as 1/t².

![X and Y waveforms for the numerical example](/q/R267/solution-waveforms.svg)
