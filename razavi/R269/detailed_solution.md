# Detailed solution - R269

**Approach:** Follow the current split enforced by capacitor $C_1$ between output node $Y$ and the common gate node $G$. In Fig. 5.60(c), the positive plate of $C_1$ connects to node $Y$ (drain of $M_3$) and the negative plate connects along the continuous horizontal gate bus to node $G$ (gate of $M_1$ and gate-drain of diode-connected $M_2$), while all three NMOS substrates are grounded by standard schematic convention. Because $C_1$ bridges $Y$ and $G$, any discharge current pulled from $Y$ through $M_3$ and $M_1$ leaves the negative plate of $C_1$ into node $G$ and subtracts from the current available to $M_2$, enforcing $I_{D1} + I_{D2} = I_{\mathrm{REF}}$ at every instant. Tracking when $M_3$ and $M_1$ leave saturation completely determines the piecewise waveforms of $V_Y(t)$ and $V_X(t)$.

### Topology, device model, and KCL equations

Denote the common gate node of $M_2$ and $M_1$ by $G$, with capacitor voltage $V_{C1}(t) = V_Y(t) - V_G(t)$ and given initial value $V_{C1}(0) = V_{DD} = 3\ \mathrm{V}$. Neglecting small device parasitic capacitances relative to the explicit capacitor $C_1$, let $I_{C1} = C_1\,\frac{d(V_Y - V_G)}{dt}$ be the current entering the positive plate of $C_1$ from node $Y$ (and leaving the negative plate into node $G$). Writing KCL at node $Y$, node $G$, and node $X$ gives

$$
\begin{aligned}
I_{D3} + C_1\frac{d(V_Y - V_G)}{dt} &= 0,\\
I_{\mathrm{REF}} + C_1\frac{d(V_Y - V_G)}{dt} &= I_{D2},\\
I_{D3} &= I_{D1}.
\end{aligned}
$$

Eliminating the capacitor current between the first two equations (equivalently, applying KCL to the supernode enclosing $Y$, $C_1$, and $G$) yields the fundamental invariants valid for all $t \ge 0$:

$$
I_{D1} + I_{D2} = I_{\mathrm{REF}}, \qquad I_{D3} = I_{D1}, \qquad C_1\frac{d(V_Y - V_G)}{dt} = -I_{D1}.
$$

Since $M_1$, $M_2$, and $M_3$ are identical NMOS devices, they share the same transconductance parameter $\beta = \mu_n C_{ox}(W/L)$. With all substrates grounded ($V_{B1} = V_{B2} = V_{B3} = 0$), $M_1$ and $M_2$ have grounded sources ($V_{SB1} = V_{SB2} = 0$) and threshold $V_{TH1} = V_{TH2} = V_{TH0} = 0.7\ \mathrm{V}$. Transistor $M_3$ has source voltage $V_X \ge 0$, so its threshold voltage with body effect is

$$
V_{TH3}(V_X) = V_{TH0} + \gamma\left(\sqrt{2\Phi_F + V_X} - \sqrt{2\Phi_F}\right),
$$

with $\gamma = 0.45\ \mathrm{V}^{1/2}$ and $2\Phi_F = 0.9\ \mathrm{V}$ from Table 2.1. For standard hand waveform analysis we neglect channel-length modulation ($\lambda \approx 0$): in saturation ($V_{DS} \ge V_{GS} - V_{TH} > 0$), $I_D = \frac{1}{2}\beta(V_{GS} - V_{TH})^2$; in the triode region ($0 \le V_{DS} < V_{GS} - V_{TH}$), $I_D = \beta\left[(V_{GS} - V_{TH})V_{DS} - \frac{1}{2}V_{DS}^2\right]$. Including $\lambda = 0.1\ \mathrm{V}^{-1}$ only adds a very slight downward tilt to $V_X$ during the initial ramp (because cascode $M_3$ shields $V_X$) without changing the three operating stages or the $0\ \mathrm{V}$ final values.

Note that diode-connected $M_2$ ($V_{DS2} = V_{GS2} = V_G$) is always in saturation whenever $I_{D2} > 0$, so $I_{D2} = \frac{1}{2}\beta(V_G - V_{TH0})^2$.

### Stage 1: All three transistors in saturation ($0 \le t \le t_1$)

Assume first a normal cascode gate bias $V_b$ large enough that both $M_1$ and $M_3$ start in saturation at $t = 0^+$ (we derive the exact condition on $V_b$ below). Because $M_1$ and $M_2$ are identical, share $V_{GS1} = V_{GS2} = V_G$ and $V_{TH0}$, and are both saturated, they carry equal currents:

$$
I_{D1} = I_{D2} \quad \Longrightarrow \quad I_{D1} = I_{D2} = I_{D3} = \frac{I_{\mathrm{REF}}}{2}.
$$

Define the overdrive voltage corresponding to $I_{\mathrm{REF}}/2$:

$$
\Delta V_{1/2} \equiv \sqrt{\frac{2(I_{\mathrm{REF}}/2)}{\beta}} = \sqrt{\frac{I_{\mathrm{REF}}}{\beta}}.
$$

Throughout Stage 1, the common-gate voltage is constant at

$$
V_G(t) = V_{G0} = V_{TH0} + \Delta V_{1/2}.
$$

Because capacitor voltage $V_Y - V_G$ cannot jump at $t = 0$, node $Y$ starts at

$$
V_Y(0^+) = V_{DD} + V_{G0} = V_{DD} + V_{TH0} + \sqrt{\frac{I_{\mathrm{REF}}}{\beta}},
$$

which exceeds $V_{DD}$ and ensures $M_3$ is saturated at $t = 0^+$ for any normal bias $V_b \le V_{DD} + V_{TH3}$. Since saturated $M_3$ also carries $I_{D3} = I_{\mathrm{REF}}/2$ with the same $\beta$, its gate-source overdrive must also equal $\Delta V_{1/2}$:

$$
V_b - V_{X0} - V_{TH3}(V_{X0}) = \Delta V_{1/2} \quad \Longrightarrow \quad V_{X0} + V_{TH3}(V_{X0}) = V_b - \sqrt{\frac{I_{\mathrm{REF}}}{\beta}}.
$$

(If body effect on $M_3$ is neglected, $\gamma = 0$, this simplifies to $V_{X0} = V_b - V_{TH0} - \sqrt{I_{\mathrm{REF}}/\beta}$.) Thus $V_X(t) = V_{X0}$ remains flat during Stage 1. Verifying $M_1$'s saturation condition $V_{DS1} \ge V_{GS1} - V_{TH0}$ requires $V_{X0} \ge \Delta V_{1/2}$, which holds whenever

$$
V_b \ge 2\Delta V_{1/2} + V_{TH3}(\Delta V_{1/2}).
$$

Because $\dot{V}_G = 0$ in Stage 1, $C_1\dot{V}_Y = -I_{\mathrm{REF}}/2$, so $V_Y(t)$ decreases linearly at constant slope $-I_{\mathrm{REF}}/(2C_1)$:

$$
V_Y(t) = V_{DD} + V_{TH0} + \Delta V_{1/2} - \frac{I_{\mathrm{REF}}}{2C_1}\,t.
$$

Stage 1 ends at $t = t_1$ when $M_3$ reaches the boundary between saturation and triode, $V_{DS3} = V_{GS3} - V_{TH3}(V_{X0})$, i.e., $V_Y(t_1) - V_{X0} = \Delta V_{1/2}$:

$$
V_Y(t_1) = V_{X0} + \Delta V_{1/2} = V_b - V_{TH3}(V_{X0}), \qquad t_1 = \frac{2C_1\left(V_{DD} + V_{TH0} - V_{X0}\right)}{I_{\mathrm{REF}}}.
$$

### Stage 2: $M_3$ in triode while $M_1$ remains in saturation ($t_1 < t \le t_2$)

When $V_Y$ drops below $V_Y(t_1)$, $M_3$ enters the triode region, whereas $M_1$ is still in saturation as long as $V_X > \Delta V_{1/2}$ (if $V_{X0} = \Delta V_{1/2}$, then $t_2 = t_1$ and the circuit skips directly to Stage 3). While $M_1$ remains saturated, $M_1$ and $M_2$ continue to enforce $I_{D1} = I_{D2} = I_{\mathrm{REF}}/2$ and $V_G(t) = V_{G0}$. Consequently, $V_Y(t)$ continues along the exact same straight line with slope $-I_{\mathrm{REF}}/(2C_1)$ across all of Stage 2. Notice that at $t = 2C_1 V_{DD}/I_{\mathrm{REF}}$, $V_Y$ passes through $V_{G0}$ ($V_{C1} = 0\ \mathrm{V}$) and reverses the voltage across $C_1$ without stopping, because $V_Y > 0$ still drives $I_{\mathrm{REF}}/2$ through $M_3$ and $M_1$.

Meanwhile, for $M_3$ in triode to keep passing $I_{D3} = \frac{1}{2}\beta\Delta V_{1/2}^2$ as $V_{DS3} = V_Y - V_X$ shrinks, node $X$ must fall so that $M_3$'s overdrive $w_3(V_X) \equiv V_b - V_X - V_{TH3}(V_X)$ increases according to

$$
w_3(V_X)(V_Y - V_X) - \frac{1}{2}(V_Y - V_X)^2 = \frac{1}{2}\Delta V_{1/2}^2.
$$

Differentiating this constraint with respect to $t$ yields

$$
\dot{V}_X(t) = \frac{w_3(V_X) - (V_Y - V_X)}{\left[w_3(V_X) - (V_Y - V_X)\right] - w_3'(V_X)(V_Y - V_X)}\,\dot{V}_Y.
$$

At $t = t_1^+$, $V_Y - V_X = w_3(V_{X0}) = \Delta V_{1/2}$, so the numerator vanishes and $\dot{V}_X(t_1^+) = 0$: $V_X(t)$ departs from its horizontal plateau $V_{X0}$ smoothly with a horizontal tangent (no sharp corner) and curves concave downward ($\ddot{V}_X < 0$) as $t$ increases.

Stage 2 ends at $t = t_2$ when $V_X$ drops to $V_X(t_2) = \Delta V_{1/2}$, putting $M_1$ at the edge of the triode region. Denoting $w_{32} \equiv w_3(\Delta V_{1/2}) = V_b - \Delta V_{1/2} - V_{TH3}(\Delta V_{1/2}) \ge \Delta V_{1/2}$ and solving $w_{32} d - \frac{1}{2}d^2 = \frac{1}{2}\Delta V_{1/2}^2$ for $d = V_Y(t_2) - \Delta V_{1/2} \le w_{32}$ gives

$$
V_Y(t_2) = \Delta V_{1/2} + w_{32} - \sqrt{w_{32}^2 - \Delta V_{1/2}^2}, \qquad t_2 = \frac{2C_1\left[V_{DD} + V_{TH0} + \Delta V_{1/2} - V_Y(t_2)\right]}{I_{\mathrm{REF}}}.
$$

### Stage 3: Both $M_3$ and $M_1$ in triode ($t > t_2$) and final state

For $t > t_2$, both $M_1$ and $M_3$ operate in the triode region:

$$
I_{D1} = \beta\left[(V_G - V_{TH0})V_X - \frac{1}{2}V_X^2\right] = I_{D3} = \beta\left[w_3(V_X)(V_Y - V_X) - \frac{1}{2}(V_Y - V_X)^2\right].
$$

Because the square-law drain current has $\partial I_{D1}/\partial V_X = 0$ at the boundary $V_X = V_G - V_{TH0}$, differentiating $I_{D1} + I_{D2} = I_{\mathrm{REF}}$ at $t = t_2^+$ gives $\dot{V}_G(t_2^+) = 0$, so both $\dot{V}_Y$ and $\dot{V}_X$ are continuous ($C^1$ smooth, without corners) at $t = t_2$. As $V_X$ falls below $\Delta V_{1/2}$, $I_{D1} = I_{D3}$ decreases monotonically from $I_{\mathrm{REF}}/2$ toward $0$, while $I_{D2} = I_{\mathrm{REF}} - I_{D1}$ rises toward $I_{\mathrm{REF}}$ and the gate voltage rises smoothly to

$$
V_{G,\infty} = V_{TH0} + \sqrt{\frac{2I_{\mathrm{REF}}}{\beta}}.
$$

Because $I_{D1}$ decays, $|\dot{V}_Y|$ decreases and both $V_Y(t)$ and $V_X(t)$ become concave upward ($V_X(t)$ passes through an inflection point at $t_2$), decaying monotonically to the unique zero-current equilibrium where both conducting triode channels have zero drain-source voltage:

$$
V_Y(\infty) = 0\ \mathrm{V}, \qquad V_X(\infty) = 0\ \mathrm{V}, \qquad V_{C1}(\infty) = V_Y(\infty) - V_{G,\infty} = -\left(V_{TH0} + \sqrt{\frac{2I_{\mathrm{REF}}}{\beta}}\right).
$$

To find the asymptotic decay rate near $V_Y, V_X \to 0^+$, linearize the two deep-triode channels as on-resistances

$$
R_{1,\mathrm{on}} = \frac{1}{\beta(V_{G,\infty} - V_{TH0})} = \frac{1}{\sqrt{2\beta I_{\mathrm{REF}}}}, \qquad R_{3,\mathrm{on}} = \frac{1}{\beta(V_b - V_{TH0})}.
$$

In this small-$V_Y$ regime, $V_X$ and $V_Y$ form a resistive divider $V_X \approx \frac{R_{1,\mathrm{on}}}{R_{1,\mathrm{on}} + R_{3,\mathrm{on}}}V_Y$ with branch current $I_{D1} \approx \frac{V_Y}{R_{1,\mathrm{on}} + R_{3,\mathrm{on}}}$. Meanwhile, diode-connected $M_2$ has transconductance $g_{m2,\infty} = \sqrt{2\beta I_{\mathrm{REF}}} = 1/R_{1,\mathrm{on}}$, so $\Delta I_{D2} = -I_{D1}$ shifts the gate voltage by $V_G - V_{G,\infty} \approx -I_{D1}/g_{m2,\infty} = -V_X$. Substituting $V_Y - V_G \approx -V_{G,\infty} + V_Y + V_X$ into $C_1\,\frac{d(V_Y - V_G)}{dt} = -I_{D1}$ gives

$$
C_1\left(1 + \frac{R_{1,\mathrm{on}}}{R_{1,\mathrm{on}} + R_{3,\mathrm{on}}}\right)\dot{V}_Y \approx -\frac{V_Y}{R_{1,\mathrm{on}} + R_{3,\mathrm{on}}} \quad \Longrightarrow \quad \tau_{\mathrm{tail}} = C_1\left(2R_{1,\mathrm{on}} + R_{3,\mathrm{on}}\right),
$$

showing that $V_Y(t)$ and $V_X(t)$ approach $0\ \mathrm{V}$ exponentially from above ($0 < V_X(t) < V_Y(t)$) and never cross below zero.

### Other bias ranges for $V_b$

- If $V_{TH0} < V_b < 2\Delta V_{1/2} + V_{TH3}(\Delta V_{1/2})$, $M_3$ still starts saturated at $t = 0^+$ (since $V_Y(0^+) > V_{DD}$), but $V_b$ holds $V_X$ below $V_G - V_{TH0}$, so $M_1$ starts directly in triode at a constant current $0 < I_0 < I_{\mathrm{REF}}/2$. Then $V_X$ stays constant and $V_Y$ ramps down linearly at $-I_0/C_1$ until $M_3$ enters triode, after which both $V_Y$ and $V_X$ decay smoothly to $0\ \mathrm{V}$ with the same tail time constant $\tau_{\mathrm{tail}}$.
- If $V_b \le V_{TH0}$, $M_3$ is cut off from $t = 0^+$ ($V_{GS3} \le V_b \le V_{TH0}$ for $V_X \ge 0$), so $I_{D3} = I_{D1} = 0$, $I_{D2} = I_{\mathrm{REF}}$, $V_X(t) \equiv 0\ \mathrm{V}$, and $V_Y(t) \equiv V_{DD} + V_{TH0} + \sqrt{2I_{\mathrm{REF}}/\beta}$.

### Representative numerical check and waveform sketch

Using Table 2.1 ($\mu_n = 350\ \mathrm{cm^2/(V\cdot s)}$ and $t_{ox} = 9\ \mathrm{nm}$ give $\mu_n C_{ox} \approx 134.3\ \mu\mathrm{A/V^2}$, $V_{TH0} = 0.7\ \mathrm{V}$, $\gamma = 0.45\ \mathrm{V}^{1/2}$, $2\Phi_F = 0.9\ \mathrm{V}$, $V_{DD} = 3\ \mathrm{V}$, $\lambda \approx 0$), take a representative design with $I_{\mathrm{REF}} = 100\ \mu\mathrm{A}$, $\beta = 0.625\ \mathrm{mA/V^2}$ ($W/L \approx 4.65$), $V_b = 2.5\ \mathrm{V}$, and $C_1 = 1\ \mathrm{pF}$:

1. $\Delta V_{1/2} = \sqrt{0.100/0.625}\ \mathrm{V} = 0.400\ \mathrm{V}$, so $V_{G0} = 0.7 + 0.400 = 1.100\ \mathrm{V}$, $V_Y(0^+) = 3.0 + 1.100 = 4.100\ \mathrm{V}$, and the linear discharge slope is $-I_{\mathrm{REF}}/(2C_1) = -50\ \mu\mathrm{A}/(1\ \mathrm{pF}) = -0.050\ \mathrm{V/ns}$.
2. Solving $V_{X0} + 0.7 + 0.45(\sqrt{0.9 + V_{X0}} - \sqrt{0.9}) = 2.5 - 0.400 = 2.100\ \mathrm{V}$ yields $V_{X0} = 1.178\ \mathrm{V} > 0.400\ \mathrm{V}$ ($M_1$ saturated). Thus $V_Y(t_1) = 1.178 + 0.400 = 1.578\ \mathrm{V}$ at $t_1 = 2(1\ \mathrm{pF})(3.700 - 1.178)/(100\ \mu\mathrm{A}) = 50.44\ \mathrm{ns}$.
3. At $V_X(t_2) = 0.400\ \mathrm{V}$, $V_{TH3}(0.400\ \mathrm{V}) = 0.786\ \mathrm{V}$ and $w_{32} = 2.5 - 0.400 - 0.786 = 1.314\ \mathrm{V}$, giving $V_Y(t_2) = 0.400 + 1.314 - \sqrt{1.314^2 - 0.400^2} = 0.462\ \mathrm{V}$ at $t_2 = (4.100 - 0.462)/0.050 = 72.75\ \mathrm{ns}$.
4. In the tail, $V_{G,\infty} = 0.7 + \sqrt{2}(0.400) = 1.266\ \mathrm{V}$, $R_{1,\mathrm{on}} = [0.625\ \mathrm{mA/V^2} \times 0.5657\ \mathrm{V}]^{-1} = 2.828\ \mathrm{k\Omega}$, $R_{3,\mathrm{on}} = [0.625\ \mathrm{mA/V^2} \times 1.800\ \mathrm{V}]^{-1} = 0.889\ \mathrm{k\Omega}$, $V_X/V_Y \to 0.761$, and $\tau_{\mathrm{tail}} = (1\ \mathrm{pF})(2 \times 2.828 + 0.889)\ \mathrm{k\Omega} = 6.55\ \mathrm{ns}$.

| $t$ (ns) | Operating regions ($M_1$, $M_3$) | $V_Y$ (V) | $V_X$ (V) | $V_G$ (V) | $I_{D1} = I_{D3}$ ($\mu\mathrm{A}$) |
|---|---|---|---|---|---|
| $0^+$ | sat., sat. | 4.100 | 1.178 | 1.100 | 50.0 |
| 20.0 | sat., sat. | 3.100 | 1.178 | 1.100 | 50.0 |
| 50.44 ($t_1$) | sat., sat./triode edge | 1.578 | 1.178 | 1.100 | 50.0 |
| 60.0 | sat., triode ($V_{C1} = 0$) | 1.100 | 0.962 | 1.100 | 50.0 |
| 72.75 ($t_2$) | sat./triode edge, triode | 0.462 | 0.400 | 1.100 | 50.0 |
| 90.0 | triode, triode | 0.046 | 0.036 | 1.232 | 11.4 |
| $\infty$ | triode, triode ($V_{DS}=0$) | 0 | 0 | 1.266 | 0 |

![Sketch of node voltages V_X and V_Y vs. time](/q/R269/solution-waveforms.svg)

**Common mistake:** Treating the bottom plate of $C_1$ as grounded instead of connected to the common gate $G$, which gives $V_Y(0^+) = V_{DD}$ and an initial discharge current $I_{\mathrm{REF}}$ rather than $V_Y(0^+) = V_{DD} + V_{G0}$ and $I_{\mathrm{REF}}/2$.

**Common mistake:** Stopping the discharge when $V_{C1} = V_Y - V_G$ reaches $0\ \mathrm{V}$ ($V_Y = V_{G0}$). At that instant both $M_3$ and $M_1$ still have positive gate overdrive and positive $V_{DS}$, so current continues to pull $V_Y$ and $V_X$ down to $0\ \mathrm{V}$ while charging $C_1$ in reverse to $-V_{G,\infty}$.

**Common mistake:** Drawing a sharp kink in $V_Y$ at $t_1$ or ramping $V_Y$ linearly all the way into $0\ \mathrm{V}$. Because saturated $M_1$ holds $I_{D1} = I_{\mathrm{REF}}/2$ until $t_2$, $V_Y$ stays linear past $t_1$ and only curves smoothly into an exponential RC tail once $M_1$ enters triode at $t_2$.
