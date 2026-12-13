# Detailed solution - R268

The capacitor initially lifts node X far above the supply, so the cascode $M_3$ is off and $M_1$'s current can only come through $C_1$, i.e. from the reference node. KCL at the gate node then shows that $I_{REF}$ splits equally between $M_2$ and $M_1$, so $C_1$ discharges at a constant current and $V_X$ ramps down linearly. When $V_X$ comes low enough, $M_3$ turns on, takes over $M_1$'s current, and the circuit settles at the ordinary cascode-mirror operating point.

Let $\beta=\mu_n C_{ox}(W/L)$ and $v_T(s)=0.7+0.45(\sqrt{0.9+s}-\sqrt{0.9})$, with voltages in V. Use grounded bulks and retain body effect. For the sketch use $\lambda\approx0$; finite channel-length modulation changes the currents and timing.

### Step 1 — KCL and the state at $t = 0^+$

Call the gate node of $M_1$ and $M_2$ (where $I_{REF}$ enters) node G. Let $v_C = V_X - V_G$ ($= V_{DD}$ at $t = 0$) and let $I_C$ be the current flowing from G through $C_1$ to X, so $I_C = -C_1\,dv_C/dt$. With $\lambda = 0$:

KCL at G: $I_{REF} = I_{D2} + I_C$. KCL at X: $I_C + I_{D3} = I_{D1}$. KCL at Y: $(V_{DD} - V_Y)/R_1 = I_{D3}$.

Initially $V_X=V_G+V_{DD}$. Take $V_b<V_{DD}$. A trial reverse current through $M_3$ would give $V_Y>V_{DD}$ by the Y-node KCL. Both terminals would then be above $V_b$, contradicting conduction. The cutoff solution $I_{D3}=0$ and $V_Y=V_{DD}$ is self-consistent.

### Step 2 — Phase 1: $I_{REF}$ splits equally, $C_1$ discharges at $I_{REF}/2$

With $I_{D3} = 0$, KCL at X gives $I_C = I_{D1}$: everything $M_1$ draws comes through the capacitor from node G. KCL at G then reads

$$I_{REF} = I_{D2} + I_{D1}.$$

$M_1$ and $M_2$ have the same $V_{GS} = V_G$ and are both saturated ($M_2$ diode-connected, $M_1$ with a huge $V_{DS}$), so

$$I_{D1} = I_{D2} = \frac{I_{REF}}{2} \quad\Longrightarrow\quad V_G = 0.7 + \sqrt{\frac{2(I_{REF}/2)}{\beta}} = 0.7 + \sqrt{\frac{I_{REF}}{\beta}} .$$

$V_G$ is constant and the capacitor current is constant at $I_{REF}/2$:

$$C_1\frac{dv_C}{dt} = -\frac{I_{REF}}{2} \quad\Longrightarrow\quad V_X(t) = V_G + v_C(t) = \underbrace{0.7 + \sqrt{I_{REF}/\beta} + V_{DD}}_{V_X(0^+)} - \frac{I_{REF}}{2C_1}t .$$

$V_X$ falls linearly with slope $-I_{REF}/(2C_1)$, starting above $V_{DD}$, while $V_Y = V_{DD}$.

### Step 3 — Phase 2: $M_3$ turns on and takes over

$M_3$'s source is at X and its bulk is grounded, so $V_{TH3} = 0.7 + 0.45(\sqrt{0.9 + V_X} - \sqrt{0.9})$ V. It starts to conduct when

$$V_b - V_X = V_{TH3}(V_X) \quad\Longleftrightarrow\quad V_X + V_{TH3}(V_X) = V_b ,$$

which happens after

$$t_1 = \frac{V_X(0^+) - V_{X,on}}{I_{REF}/(2C_1)}, \qquad V_{X,on} = V_b - V_{TH3}(V_{X,on}).$$

From then on $M_3$ supplies part of $M_1$'s current ($I_{D3} = I_{D1} - I_C$):

- $I_C$ shrinks, so $C_1$ discharges more and more slowly and $V_X$'s descent slows down;
- $I_{D2} = I_{REF} - I_C$ grows toward $I_{REF}$, so $V_G$ rises from $0.7 + \sqrt{I_{REF}/\beta}$ to $0.7 + \sqrt{2I_{REF}/\beta}$;
- $I_{D3}$ grows from 0 to $I_{REF}$, so $V_Y$ falls from $V_{DD}$ toward $V_{DD} - R_1I_{REF}$.

Write $X=V_X$ and $G=V_G$. In the conducting interval take $M_1$ and $M_3$ saturated and eliminate $I_C$ using the first two KCL equations.

$$I_3(X)=\frac{\beta}{2}[V_b-X-v_T(X)]^2,\qquad G(X)=0.7+\sqrt{(I_{REF}+I_3(X))/\beta}.$$
 
$$C_1[1-G'(X)]\dot X=-\frac{I_{REF}-I_3(X)}2,\qquad V_Y=V_{DD}-R_1I_3(X).$$

Integrate from $X=X_{on}$. There $I_3=I_3'=0$, so X keeps the preceding slope and Y leaves its plateau with a horizontal tangent. This solution requires $X\ge G-0.7$ and $Y\ge V_b-v_T(X)$. Here X and Y fall while G and the second right-hand side rise in the conducting interval. The limiting checks are $0.85721>0.27318$ V and $2.000>1.13039$ V. If headroom fails, use the actual operating-region laws in the original KCL. If $V_b\le v_T(0)$, this normal bias path has no positive turn-on level.

Final approach. Near the end the approach is exponential. Linearize about the final point, where $I_C = 0$ and all three devices carry $I_{REF}$ with $g_m = \sqrt{2\beta I_{REF}}$. With $\eta = \gamma/(2\sqrt{0.9 + V_X})$ for $M_3$'s body effect, raising $V_X$ lowers $I_{D3} = \tfrac{\beta}{2}[V_b - V_X - V_{TH3}(V_X)]^2$ at the rate $(1 + \eta)g_m$. For small deviations $\delta V_G$, $\delta V_X$, $\delta I_C$:

$$
\begin{aligned}
\text{KCL at G:}\quad & \delta I_C = -g_m\,\delta V_G,\\
\text{KCL at X:}\quad & \delta I_C = \delta I_{D1} - \delta I_{D3} = g_m\,\delta V_G + (1 + \eta)g_m\,\delta V_X .
\end{aligned}
$$

Equating the two gives $\delta V_G = -\tfrac12(1 + \eta)\,\delta V_X$ and $\delta I_C = \tfrac12(1 + \eta)g_m\,\delta V_X$. The capacitor voltage deviation is $\delta v_C = \delta V_X - \delta V_G = \tfrac12(3 + \eta)\,\delta V_X$, so $C_1\,d(\delta v_C)/dt = -\delta I_C$ becomes

$$C_1\frac{3 + \eta}{2}\frac{d\,\delta V_X}{dt} = -\frac{(1 + \eta)g_m}{2}\,\delta V_X \quad\Longrightarrow\quad \tau_2 = \frac{C_1\,(3 + \eta)}{(1 + \eta)\,g_m} \approx \frac{2.7\,C_1}{g_m}.$$

### Step 4 — Final steady state

When $I_C = 0$, the capacitor is idle and the circuit is an ordinary cascode mirror:

$$
\begin{aligned}
I_{D2} &= I_{REF}, \qquad V_G = V_{GS}(I_{REF}) = 0.7 + \sqrt{2I_{REF}/\beta},\\
I_{D1} &= I_{D3} = I_{REF} \ \ (M_1 \text{ saturated}),\\
V_X &= V_b - V_{GS3}(I_{REF}) = V_b - V_{TH3}(V_X) - \sqrt{2I_{REF}/\beta},\\
V_Y &= V_{DD} - R_1I_{REF},\\
v_C &= V_X - V_G = V_b - V_{GS3} - V_{GS2}.
\end{aligned}
$$

### Step 5 — Numerical example

Take $\beta = 2.68\ \mathrm{mA/V^2}$ ($W/L = 10/0.5$), $I_{REF} = 100\ \mu\mathrm{A}$, $R_1 = 10\ \mathrm{k}\Omega$, $C_1 = 10$ pF, $V_b = 2$ V.

Phase 1:

$$
\begin{aligned}
V_G &= 0.7 + \sqrt{100\ \mu\mathrm{A}/2.68\ \mathrm{mA/V^2}} = 0.7 + 0.193 = 0.893\ \mathrm{V},\\
V_X(0^+) &= 0.893 + 3 = 3.893\ \mathrm{V},\\
\text{slope} &= -\frac{50\ \mu\mathrm{A}}{10\ \mathrm{pF}} = -5\ \mathrm{V}/\mu\mathrm{s}.
\end{aligned}
$$

Turn-on of $M_3$: solve $V_X + 0.7 + 0.45(\sqrt{0.9 + V_X} - 0.949) = 2$ V. Try $V_X = 1.092$ V: $V_{TH3} = 0.7 + 0.45(\sqrt{1.992} - 0.949) = 0.908$ V, and the sum is 2.000 V ✓. Then

$$t_1 = \frac{3.893 - 1.092}{5\ \mathrm{V}/\mu\mathrm{s}} = 0.560\ \mu\mathrm{s}.$$

Final state: $V_G = 0.7 + 0.273 = 0.973$ V. $V_X$ solves $V_X + V_{TH3}(V_X) = 2 - 0.273 = 1.727$ V, giving $V_X = 0.857$ V ($V_{TH3} = 0.870$ V). $V_Y = 3 - 1 = 2.00$ V, and $v_C = 0.857 - 0.973 = -0.116$ V. $M_1$ is saturated: $V_{DS1} = 0.857\ \mathrm{V} > 0.273$ V ✓. With $g_m = 0.732$ mS and $\eta = 0.17$: $\tau_2 = (10\ \mathrm{pF})(3.17)/(1.17\times0.732\ \mathrm{mS}) = 37$ ns.

| $t$ | $V_X$ (V) | $V_Y$ (V) | $I_C$ | Phase |
|---|---|---|---|---|
| $0^+$ | 3.893 | 3.000 | 50 μA | 1 ($M_3$ off) |
| 300 ns | 2.393 | 3.000 | 50 μA | 1 |
| 560.27 ns | 1.092 | 3.000 | 50 μA | $M_3$ turns on |
| 600 ns | 0.953 | 2.649 | 32 μA | 2 |
| 650 ns | 0.884 | 2.218 | 11 μA | 2 |
| 700 ns | 0.864 | 2.061 | 3 μA | 2 |
| $\infty$ | 0.857 | 2.000 | 0 | final |

The plot uses these equations. With the stated finite λ in a continuous multiplicative model, the initial branch currents are about 56.06 μA in M1 and 43.94 μA in M2. The exact split and straight X ramp are features of the λ≈0 approximation.

![X and Y waveforms for the numerical example](/q/R268/solution-waveforms.svg)
