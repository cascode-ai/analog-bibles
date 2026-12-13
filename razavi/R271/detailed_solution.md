# Detailed solution - R271

**Approach:** Read the three-terminal MOS connections in Fig. 5.61(b): $C_1$ bridges node $Y$ (shared PMOS gate and $M_3$ drain) and node $X$ ($M_1$ gate and $M_2$ drain) with zero initial voltage difference. Formulate the differential–algebraic equations for the $C_1$-only model, solve explicitly for the common initial voltage $V_0 = V_X(0^+) = V_Y(0^+)$, track the two operating-region transitions as $V_X$ rises to $V_{DD}$ and $V_Y$ falls to the $M_3$/$M_1$ equilibrium, and verify the waveform numerically using Table 2.1 parameters.

### Step 1 — Read the connections

Figure 5.61(b) uses standard three-terminal MOSFET symbols (bodies tied to their supply rails). The upper wire of capacitor $C_1$ connects to the shared gate of PMOS devices $M_2$ and $M_3$, which is tied to $M_3$'s drain at node $Y$. The lower wire of $C_1$ connects to the gate of NMOS $M_1$ and the drain of $M_2$ at node $X$. Defining $v = V_Y - V_X$, the marked initial capacitor voltage gives $v(0^+) = 0\ \mathrm{V}$, i.e., $V_Y(0^+) = V_X(0^+)$. That specifies the initial voltage difference; the common initial voltage level follows from instantaneous current balance in the startup model.

### Step 2 — Solve the transient with only $C_1$ storing charge

Assume a stiff $V_{DD} = 3\ \mathrm{V}$ supply, negligible gate and junction leakage currents, and neglect parasitic node capacitances compared with $C_1$. Let $I_{D2}$ and $I_{D3}$ be the PMOS drain currents delivered into nodes $X$ and $Y$, and let $I_{D1}$ be the NMOS drain current drawn from node $Y$. Define the capacitor current $i_C = C_1\,dv/dt$ flowing from $Y$ to $X$. KCL at nodes $X$, $Y$, and the $(X, Y)$ supernode gives

$$I_{D2} + i_C = 0, \qquad I_{D3} = I_{D1} + i_C, \qquad I_{D1} = I_{D2} + I_{D3}.$$

At $t = 0^+$, $v(0^+) = 0$ sets $V_X(0^+) = V_Y(0^+) = V_0$. Test the region $V_{Tn} < V_0 < V_{DD} - |V_{Tp}|$ ($0.7\ \mathrm{V} < V_0 < 2.2\ \mathrm{V}$):

- $M_1$ has $V_{GS1} = V_{DS1} = V_0 > 0.7\ \mathrm{V}$, so $V_{DS1} > V_0 - 0.7\ \mathrm{V}$ and $M_1$ is in saturation.
- Identical PMOS devices $M_2$ and $M_3$ both have $V_{SG2} = V_{SG3} = V_{SD2} = V_{SD3} = 3 - V_0 > 0.8\ \mathrm{V}$, so both are in saturation and carry equal currents $I_{D2}(0^+) = I_{D3}(0^+)$.

With Table 2.1 parameters ($V_{Tn} = 0.7\ \mathrm{V}$, $|V_{Tp}| = 0.8\ \mathrm{V}$, $\lambda_n = 0.1\ \mathrm{V}^{-1}$, $\lambda_p = 0.2\ \mathrm{V}^{-1}$), the supernode balance $I_{D1}(0^+) = 2I_{D3}(0^+)$ yields the explicit initial-level equation

$$\frac{\beta_n}{2}(V_0 - 0.7)^2(1 + 0.1V_0) = \beta_p(2.2 - V_0)^2\left[1 + 0.2(3 - V_0)\right].$$

Because all three transistors have identical dimensions and $t_{ox}$, $\beta_n/\beta_p = \mu_n/\mu_p = 350/100 = 3.5$ (independent of $W/L$ and $C_1$). Solving on $(0.7, 2.2)\ \mathrm{V}$ gives

$$V_X(0^+) = V_Y(0^+) = V_0 \approx 1.374\ \mathrm{V}\ (1.3740\ \mathrm{V}),$$

which satisfies $0.7\ \mathrm{V} < 1.374\ \mathrm{V} < 2.2\ \mathrm{V}$, confirming that all three devices start in saturation (if $\lambda_n = \lambda_p = 0$, the root is $V_0 \approx 1.346\ \mathrm{V}$).

Since $M_2$ is conducting at $t = 0^+$, $dv/dt = -I_{D2}/C_1 < 0$. For a fixed $V_Y$, increasing $V_X$ increases $I_{D1}$ and decreases (or leaves unchanged) $I_{D2}$; for a fixed $V_X$, increasing $V_Y$ increases (or leaves unchanged) $I_{D1}$ and decreases $I_{D2} + I_{D3}$. Maintaining $I_{D1} = I_{D2} + I_{D3}$ as $v = V_Y - V_X$ becomes more negative therefore requires $V_X$ to rise monotonically and $V_Y$ to fall monotonically. Along this trajectory:

1. $M_1$ starts saturated and enters triode when $V_{DS1} = V_{GS1} - V_{Tn}$, i.e., $V_X - V_Y = V_{Tn} = 0.7\ \mathrm{V}$ ($v = -0.7\ \mathrm{V}$).
2. $M_2$ starts saturated and enters triode when $V_{SD2} = V_{SG2} - |V_{Tp}|$, i.e., $V_{DD} - V_X = V_{DD} - V_Y - |V_{Tp}| \iff V_X - V_Y = |V_{Tp}| = 0.8\ \mathrm{V}$ ($v = -0.8\ \mathrm{V}$). Because $V_X - V_Y$ increases monotonically from $0\ \mathrm{V}$, $M_1$ always enters triode before $M_2$.
3. Diode-connected $M_3$ ($V_{SD3} = V_{SG3} = 3 - V_Y > 0.8\ \mathrm{V}$ since $V_Y \le 1.374\ \mathrm{V} < 2.2\ \mathrm{V}$) remains saturated throughout.

At steady state ($dv/dt = 0$), $I_{D2} = 0$. Because $V_Y(\infty) < 2.2\ \mathrm{V}$ keeps $M_2$'s channel inverted, zero channel current requires $V_{SD2} = 0$, so $V_X(\infty) = V_{DD} = 3.000\ \mathrm{V}$. With $M_1$ in triode ($V_Y < 2.3\ \mathrm{V}$) and $M_3$ saturated, $I_{D1} = I_{D3}$ gives

$$\beta_n\left[(V_{DD} - V_{Tn})V_Y - \frac{1}{2}V_Y^2\right](1 + \lambda_n V_Y) = \frac{\beta_p}{2}(V_{DD} - V_Y - |V_{Tp}|)^2\left[1 + \lambda_p(V_{DD} - V_Y)\right].$$

### Step 3 — Reproduce the sketch

First convert Table 2.1 parameters: `UO` gives $\mu_n = 350\ \mathrm{cm^2/(V\cdot s)} = 0.035\ \mathrm{m^2/(V\cdot s)}$ and `TOX` gives $t_{ox} = 9\times 10^{-9}\ \mathrm{m}$. With $\varepsilon_{ox} = 3.9\varepsilon_0 = 3.9\times 8.854\times 10^{-12}\ \mathrm{F/m} \approx 3.45\times 10^{-11}\ \mathrm{F/m}$,

$$\mu_n C_{ox} = \frac{\mu_n\varepsilon_{ox}}{t_{ox}} = \frac{(0.035\ \mathrm{m^2/(V\cdot s)})(3.45\times 10^{-11}\ \mathrm{F/m})}{9\times 10^{-9}\ \mathrm{m}} \approx 134\ \mu\mathrm{A/V^2}.$$

For a representative example with $W/L = 20$ for each transistor and $C_1 = 1\ \mathrm{pF}$, we obtain $\beta_n = \mu_n C_{ox}(W/L) \approx (134\ \mu\mathrm{A/V^2})(20) = 2.68\ \mathrm{mA/V^2}$ and $\beta_p = (100/350)\beta_n \approx 0.766\ \mathrm{mA/V^2}$. Using the continuous square-law model—for overdrive $u > 0$ and drain–source magnitude $d \ge 0$, current is $\beta(ud - d^2/2)(1 + \lambda d)$ when $0 \le d < u$ and $\tfrac{1}{2}\beta u^2(1 + \lambda d)$ when $d \ge u$—solve $I_{D1} = I_{D2} + I_{D3}$ with $V_Y = V_X + v$ at each $v$ and integrate $dt = -(C_1/I_{D2})\,dv$:

- $t = 0^+$ ($v = 0\ \mathrm{V}$): $V_X(0^+) = V_Y(0^+) = 1.374\ \mathrm{V}$ (all three devices saturated).
- Transition 1 ($V_X - V_Y = V_{Tn} = 0.7\ \mathrm{V}$, $M_1$ enters triode): occurs at $t_1 \approx 1.42\ \mathrm{ns}$ ($1.420\ \mathrm{ns}$), where $V_X \approx 1.699\ \mathrm{V}$ and $V_Y \approx 0.999\ \mathrm{V}$ (confirming $M_2$ is still saturated since $V_{SD2} = 1.301\ \mathrm{V} > V_{SG2} - |V_{Tp}| = 1.201\ \mathrm{V}$).
- Transition 2 ($V_X - V_Y = |V_{Tp}| = 0.8\ \mathrm{V}$, $M_2$ enters triode): occurs at $t_2 \approx 1.56\ \mathrm{ns}$ ($1.558\ \mathrm{ns}$), where $V_X \approx 1.748\ \mathrm{V}$ and $V_Y \approx 0.948\ \mathrm{V}$.
- Late transient and steady state: at $t = 5\ \mathrm{ns}$, $V_X \approx 2.928\ \mathrm{V}$ and $V_Y \approx 0.364\ \mathrm{V}$; as $t \to \infty$, $V_X(\infty) = 3.000\ \mathrm{V}$ and $V_Y(\infty) \approx 0.343\ \mathrm{V}$ ($0.3428\ \mathrm{V}$, below the NMOS triode limit of $2.3\ \mathrm{V}$ and the PMOS cutoff threshold of $2.2\ \mathrm{V}$; if $\lambda = 0$, $V_Y(\infty) \approx 0.250\ \mathrm{V}$).

Supply sequencing, node parasitics, and precharge can alter the physical startup instant, which the problem does not specify. The figure shows the self-consistent trajectory for a stiff $3\ \mathrm{V}$ supply with only $C_1$ storing charge.

![Transient voltages at X and Y](/q/R271/solution-waveforms.svg)
