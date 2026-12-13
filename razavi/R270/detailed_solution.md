# Detailed solution - R270

**Approach:** Read the three-terminal MOS connections in Fig. 5.61(a): $C_1$ connects from the shared PMOS gate / $M_3$ drain (node $Y$) to ground with $V_Y(0) = 0\ \mathrm{V}$. Establish first that unloaded conducting $M_2$ clamps $V_X(t) = V_{DD} = 3\ \mathrm{V}$ for $t > 0$, then verify the operating regions of $M_3$ (saturation) and $M_1$ (triode), formulate and integrate the charging differential equation for $V_Y(t)$ using the Table 2.1 parameters (comparing with the closed-form $\lambda = 0$ hand approximation), and plot the resulting waveforms.

### Step 1 — Circuit connections, device parameters, and $V_X(t)$

Figure 5.61(a) uses standard three-terminal MOSFET symbols (bodies implicitly tied to their supply rails: NMOS $M_1$ body at ground, PMOS $M_2$ and $M_3$ bodies at $V_{DD} = 3\ \mathrm{V}$). $M_2$ and $M_3$ have sources at $V_{DD}$ and share a common gate line connected to $M_3$'s drain at node $Y$. The upper wire of capacitor $C_1$ connects directly to this shared gate line (node $Y$), and its lower plate is grounded; the marked initial voltage sets $V_Y(0^+) = 0\ \mathrm{V}$. Node $X$ connects $M_2$'s drain solely to the gate of NMOS $M_1$ (whose source is grounded and drain is at $Y$).

From Table 2.1, $V_{Tn} = 0.7\ \mathrm{V}$, $|V_{Tp}| = 0.8\ \mathrm{V}$, $\lambda_n = 0.1\ \mathrm{V}^{-1}$, $\lambda_p = 0.2\ \mathrm{V}^{-1}$, `TOX` gives $t_{ox} = 9\times 10^{-9}\ \mathrm{m}$, and `UO` gives $\mu_n = 350\ \mathrm{cm^2/(V\cdot s)} = 0.035\ \mathrm{m^2/(V\cdot s)}$ and $\mu_p = 100\ \mathrm{cm^2/(V\cdot s)} = 0.010\ \mathrm{m^2/(V\cdot s)}$. With $\varepsilon_{ox} = 3.9\varepsilon_0 = 3.9\times 8.854\times 10^{-12}\ \mathrm{F/m} \approx 3.45\times 10^{-11}\ \mathrm{F/m}$,

$$\mu_n C_{ox} = \frac{\mu_n\varepsilon_{ox}}{t_{ox}} = \frac{(0.035\ \mathrm{m^2/(V\cdot s)})(3.45\times 10^{-11}\ \mathrm{F/m})}{9\times 10^{-9}\ \mathrm{m}} \approx 134\ \mu\mathrm{A/V^2}.$$

Since all three transistors have identical effective dimensions $(W/L)$ and identical $t_{ox}$, defining $\beta_{n,p} = \mu_{n,p}C_{ox}(W/L)$ gives

$$\frac{\beta_n}{\beta_p} = \frac{\mu_n}{\mu_p} = \frac{350}{100} = 3.5.$$

At $t = 0^+$, $V_Y(0^+) = 0\ \mathrm{V}$, so $M_2$ has source–gate voltage $V_{SG2}(0^+) = V_{DD} - V_Y(0^+) = 3\ \mathrm{V} > |V_{Tp}| = 0.8\ \mathrm{V}$ and is strongly turned on. Because node $X$ drives only the ideal insulated gate of $M_1$ (zero gate current and no dc load), in the $C_1$-only model (neglecting parasitic capacitance $C_X$ at node $X$) KCL at node $X$ requires $I_{D2}(t) = 0$ for all $t > 0$. As long as $V_Y(t) < V_{DD} - |V_{Tp}| = 2.2\ \mathrm{V}$, $M_2$ retains a conducting channel ($V_{SG2} > |V_{Tp}|$) in deep triode, where zero channel current requires zero drain–source voltage ($V_{SD2} = V_{DD} - V_X = 0$). Hence

$$V_X(t) = V_{DD} = 3.000\ \mathrm{V} \qquad (t > 0).$$

(If a small parasitic node capacitance $C_X \ll C_1$ is included with $V_X(0^-) < V_{DD}$, conducting $M_2$ rapidly charges $C_X$ up to $3\ \mathrm{V}$ on a much shorter parasitic time scale while $C_1$ holds $V_Y \approx 0\ \mathrm{V}$.)

### Step 2 — Operating regions and charging equation for $V_Y(t)$

With $V_X(t) = 3\ \mathrm{V}$ and $0 \le V_Y(t) < 2.2\ \mathrm{V}$, check the operating regions of $M_3$ and $M_1$:

- $M_3$ (diode-connected PMOS, $V_{SG3} = V_{SD3} = V_{DD} - V_Y = 3 - V_Y$): its overdrive is $V_{SG3} - |V_{Tp}| = (3 - V_Y) - 0.8 = 2.2 - V_Y > 0$. Because $V_{SD3} = V_{SG3} > V_{SG3} - |V_{Tp}|$, $M_3$ operates in saturation throughout.
- $M_1$ (NMOS, $V_{GS1} = V_X = 3\ \mathrm{V}$, $V_{DS1} = V_Y$): its overdrive is $V_{GS1} - V_{Tn} = 3 - 0.7 = 2.3\ \mathrm{V}$. Because $V_Y < 2.2\ \mathrm{V} < 2.3\ \mathrm{V}$, we have $V_{DS1} < V_{GS1} - V_{Tn}$, so $M_1$ operates in the triode region throughout.

Using the continuous square-law model with Table 2.1 channel-length modulation ($\lambda_n = 0.1\ \mathrm{V}^{-1}$, $\lambda_p = 0.2\ \mathrm{V}^{-1}$, retaining $(1 + \lambda V_{DS})$ in both triode and saturation so the current is continuous across the boundary), the drain currents are

$$I_{D3}(V_Y) = \frac{\beta_p}{2}(2.2 - V_Y)^2\left[1 + \lambda_p(3 - V_Y)\right], \qquad I_{D1}(V_Y) = \beta_n\left(2.3V_Y - \frac{1}{2}V_Y^2\right)(1 + \lambda_n V_Y).$$

KCL at node $Y$ gives the first-order differential equation

$$C_1\frac{dV_Y}{dt} = I_{D3}(V_Y) - I_{D1}(V_Y).$$

At $t = 0^+$ ($V_Y = 0\ \mathrm{V}$), $I_{D1}(0) = 0$ and $I_{D3}(0) = \tfrac{1}{2}\beta_p(2.2)^2(1 + 0.2\times 3) = 3.872\,\beta_p > 0$, so $V_Y(t)$ begins rising immediately with initial slope $dV_Y/dt|_{0^+} = 3.872\,\beta_p/C_1$. On $0 \le V_Y < 2.2\ \mathrm{V}$, $I_{D3}(V_Y)$ decreases monotonically with $V_Y$ while $I_{D1}(V_Y)$ increases monotonically, so $dV_Y/dt$ decreases smoothly toward zero and $V_Y(t)$ approaches a unique steady-state voltage $V_{Y\infty}$ monotonically without overshoot.

Setting $I_{D3}(V_{Y\infty}) = I_{D1}(V_{Y\infty})$ and substituting $\beta_n/\beta_p = 3.5$:

$$\frac{1}{2}(2.2 - V_{Y\infty})^2\left[1 + 0.2(3 - V_{Y\infty})\right] = 3.5\left(2.3V_{Y\infty} - \frac{1}{2}V_{Y\infty}^2\right)(1 + 0.1V_{Y\infty}).$$

Solving numerically on $[0, 2.2)\ \mathrm{V}$ yields

$$V_Y(\infty) = V_{Y\infty} \approx 0.343\ \mathrm{V}\ (0.3428\ \mathrm{V}).$$

(If the $(1 + \lambda_n V_Y)$ factor is omitted in triode $M_1$ while keeping CLM on saturated $M_3$, the root is $0.352\ \mathrm{V}$, within $2.5\%$.) Since $0.343\ \mathrm{V} < 2.2\ \mathrm{V} < 2.3\ \mathrm{V}$, $M_2$ and $M_3$ remain conducting and $M_1$ remains in triode throughout the entire transient, confirming self-consistency.

### Step 3 — Closed-form $\lambda = 0$ approximation and representative waveform

To obtain an explicit closed-form check, examine the $\lambda_n = \lambda_p = 0$ approximation. With $\beta_n = 3.5\beta_p$, KCL at node $Y$ becomes

$$
\begin{aligned}
C_1\frac{dV_Y}{dt} &= \frac{\beta_p}{2}(2.2 - V_Y)^2 - 3.5\beta_p\left(2.3V_Y - \frac{1}{2}V_Y^2\right)\\
&= \beta_p\left[\frac{1}{2}(4.84 - 4.4V_Y + V_Y^2) - 8.05V_Y + 1.75V_Y^2\right]\\
&= \beta_p\left(2.25V_Y^2 - 10.25V_Y + 2.42\right).
\end{aligned}
$$

Setting $2.25V_Y^2 - 10.25V_Y + 2.42 = 0$ gives discriminant $\Delta = (-10.25)^2 - 4(2.25)(2.42) = 105.0625 - 21.78 = 83.2825$, with roots

$$V_{Y1,2} = \frac{10.25 \mp \sqrt{83.2825}}{4.5} \implies V_{Y1} \approx 0.2498\ \mathrm{V}, \qquad V_{Y2} \approx 4.3058\ \mathrm{V}.$$

Because $V_{Y2} > V_{DD}$ lies outside the valid region $0 \le V_Y < 2.2\ \mathrm{V}$, it is extraneous; the physical $\lambda = 0$ equilibrium is $V_{Y1} \approx 0.250\ \mathrm{V}$. Including Table 2.1's channel-length modulation raises $V_Y(\infty)$ from $0.250\ \mathrm{V}$ to $0.343\ \mathrm{V}$ because $M_3$ experiences a large $V_{SD3} = 3 - V_Y \approx 2.66\ \mathrm{V}$ with $\lambda_p = 0.2\ \mathrm{V}^{-1}$ (boosting $I_{D3}$ by about $53\%$), whereas $M_1$ has a small $V_{DS1} = V_Y \approx 0.34\ \mathrm{V}$ with $\lambda_n = 0.1\ \mathrm{V}^{-1}$ (boosting $I_{D1}$ by only $3.4\%$).

Factoring $2.25V_Y^2 - 10.25V_Y + 2.42 = 2.25(V_{Y1} - V_Y)(V_{Y2} - V_Y)$ and separating variables for $0 \le V_Y < V_{Y1}$:

$$\int_0^{V_Y}\frac{du}{(V_{Y1} - u)(V_{Y2} - u)} = \frac{1}{V_{Y2} - V_{Y1}}\ln\!\left[\frac{V_{Y1}(V_{Y2} - V_Y)}{V_{Y2}(V_{Y1} - V_Y)}\right] = \frac{2.25\beta_p}{C_1}t.$$

Since $2.25(V_{Y2} - V_{Y1}) = \sqrt{83.2825} \approx 9.126$, defining the rate constant $r = \sqrt{83.2825}\,\beta_p/C_1$ yields the closed-form $\lambda = 0$ trajectory

$$V_Y(t) = V_{Y1}\,\frac{1 - e^{-r t}}{1 - (V_{Y1}/V_{Y2})e^{-r t}} \qquad (\lambda = 0).$$

For a representative numerical plot matching Table 2.1 (including $\lambda_n = 0.1\ \mathrm{V}^{-1}$, $\lambda_p = 0.2\ \mathrm{V}^{-1}$), take $W/L = 20$ for all three transistors and $C_1 = 1\ \mathrm{pF}$. Then $\beta_n = (134\ \mu\mathrm{A/V^2})(20) = 2.68\ \mathrm{mA/V^2}$ and $\beta_p = (100/350)\beta_n \approx 0.766\ \mathrm{mA/V^2}$. Integrating the CLM differential equation from $V_Y(0) = 0\ \mathrm{V}$ gives an initial slope of $2.96\ \mathrm{V/ns}$ ($I_{D3}(0) = 2.96\ \mathrm{mA}$), $V_Y(0.10\ \mathrm{ns}) = 0.196\ \mathrm{V}$, $V_Y(0.25\ \mathrm{ns}) = 0.300\ \mathrm{V}$, $V_Y(0.50\ \mathrm{ns}) = 0.337\ \mathrm{V}$, and $V_Y(1.0\ \mathrm{ns}) = 0.343\ \mathrm{V}$, settling to $V_Y(\infty) = 0.343\ \mathrm{V}$ at $I_{D3}(\infty) = I_{D1}(\infty) = 2.02\ \mathrm{mA}$ (under $\lambda = 0$ with the same sizing, $r = 6.99\ \mathrm{ns}^{-1}$, giving $V_Y(0.25\ \mathrm{ns}) = 0.208\ \mathrm{V}$ and $V_Y(\infty) = 0.250\ \mathrm{V}$).

### Result

- $V_X(t) = V_{DD} = 3.000\ \mathrm{V}$ for all $t > 0$: $M_2$ is kept on by $V_Y < 2.2\ \mathrm{V}$ and drives only $M_1$'s gate ($I_{D2} = 0$), so $M_2$ stays in deep triode with $V_{SD2} = 0$.
- $V_Y(t)$ starts at $0\ \mathrm{V}$ and rises monotonically with decreasing slope ($M_3$ saturated, $M_1$ in triode) toward $V_Y(\infty) \approx 0.343\ \mathrm{V}$ with Table 2.1 parameters ($\approx 0.250\ \mathrm{V}$ if $\lambda = 0$).

![Transient voltages at X and Y](/q/R270/solution-waveforms.svg)

**Common mistake:** Letting $V_X$ settle at an intermediate "current-mirror" voltage below $V_{DD}$. Because node $X$ has no dc load path to ground, any nonzero current from $M_2$ pulls $V_X$ all the way up to $V_{DD}$, driving $M_2$ into deep triode with $V_{SD2} = 0$.

**Common mistake:** Assuming $M_1$ is saturated when solving for $V_Y(\infty)$. With $V_{GS1} = 3\ \mathrm{V}$, $M_1$'s saturation boundary is $V_{DS1} = V_{GS1} - V_{Tn} = 2.3\ \mathrm{V}$, whereas $V_Y$ never exceeds $0.343\ \mathrm{V}$, so $M_1$ is deep in the triode region throughout.

**Common mistake:** Reading the gate wire across $M_3$ as a bulk / isolated n-well connection and sketching pn-junction forward-bias charging. Figure 5.61(a) uses three-terminal MOSFET symbols and connects $C_1$ to the shared PMOS gate node $Y$.
