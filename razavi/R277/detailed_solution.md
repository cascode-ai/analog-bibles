# Detailed solution - R277

**Approach:** Because $C_1$ connects diode node X ($+$) to tail node P ($-$) with zero initial voltage, node P starts at $V_P(0^+) = V_X(0^+)$. We first check whether this elevated tail voltage cuts off $M_1$ and $M_2$ (creating a flat plateau while $I_{SS}$ charges $C_1$), then track the smooth turn-on at $t_1$, the pinch-off inflection of $M_4$ at $t_2$, and final convergence to $V_X(\infty) = V_Y(\infty)$.

### 1. Circuit KCL and startup cutoff test

Assume matched same-type transistors, an ideal tail sink $I_{SS}$, and charge storage only in $C_1$. Let $i_C = C_1\,d(V_X - V_P)/dt$ flow from X to P, $J_3, J_4$ be the PMOS currents into X and Y, and $I_1, I_2$ be the NMOS currents into P:

$$
J_3 = I_1 + i_C, \qquad I_1 + I_2 + i_C = I_{SS}, \qquad J_4 = I_2.
$$

At $t = 0^+$, $v_C(0^+) = 0$ gives $V_P = V_X$. Testing cutoff ($I_1 = I_2 = 0$) gives $i_C = I_{SS}$ and $J_3(X_0) = I_{SS}$. Since diode-connected $M_3$ is in saturation ($V_{SD3} = V_{SG3} = V_{DD} - X_0$), the trial initial voltage $X_0$ satisfies

$$
\frac{1}{2}\beta_p\left(V_{DD} - X_0 - |V_{Tp}|\right)^2\left[1 + \lambda_p(V_{DD} - X_0)\right] = I_{SS}.
$$

Compare $X_0$ against the NMOS turn-on level $P_{\rm on}$, defined by $P_{\rm on} + V_{Tn}(P_{\rm on}) = 1.5\ \mathrm{V}$:

- Cutoff plateau ($X_0 > P_{\rm on}$): $V_{GS1,2} = 1.5\ \mathrm{V} - V_P < V_{Tn}(V_P)$, confirming $M_1$ and $M_2$ are off and $V_X = X_0$ stays constant.
- Output node during cutoff: $M_4$ shares the gate of $M_3$ so $V_{SG4} = V_{DD} - X_0 > |V_{Tp}|$ (channel inverted), yet $J_4 = I_2 = 0$. A turned-on channel carries zero current only in deep triode with $V_{SD4} = 0$, forcing $V_Y = V_{DD}$.
- Plateau duration: $C_1$ carries all of $I_{SS}$, pulling $V_P$ down linearly at $I_{SS}/C_1$ until $V_P = P_{\rm on}$ at

$$
t_1 = \frac{C_1(X_0 - P_{\rm on})}{I_{SS}}.
$$

If $X_0 \le P_{\rm on}$, the input pair conducts from $t = 0^+$ and the initial state must be solved from the conducting KCL with $V_P = V_X$.

### 2. Turn-on ($t > t_1$) and smooth transition at $t_1$

Once $V_P$ drops below $P_{\rm on}$, $M_1$ and $M_2$ turn on and gradually take over $I_{SS}$. As $M_3$ supplies less current ($J_3 = I_{SS} - I_2$), $V_X$ rises toward its half-current bias; meanwhile $I_2 > 0$ pulls $V_Y$ down from $V_{DD}$ with $M_4$ initially in triode.

At $t = t_1^+$, both waveforms leave the horizontal plateau with smooth horizontal tangency ($C^1$ continuous):

- Because $V_P$ crosses $P_{\rm on}$ linearly, the overdrive grows as $V_{GS} - V_{Tn} \propto (t - t_1)$, so the square-law currents start as $I_1, I_2 \propto (t - t_1)^2$ with zero initial slope ($\dot{I}_1(t_1^+) = \dot{I}_2(t_1^+) = 0$).
- Substituting into $J_3(V_X) = I_{SS} - I_2$ and $J_4(V_X, V_Y) = I_2$ (with $M_4$ in deep triode) immediately gives

$$
\left.\frac{dV_X}{dt}\right|_{t_1^+} = 0, \qquad \left.\frac{dV_Y}{dt}\right|_{t_1^+} = 0.
$$

### 3. Crossing $M_4$'s pinch-off boundary ($t = t_2$)

Write $M_4$'s overdrive as $u_4 = V_{DD} - V_X - |V_{Tp}|$ and source-drain voltage as $d_4 = V_{DD} - V_Y$. In the continuous Shichman–Hodges model:

$$
J_4 =
\begin{cases}
\beta_p\!\left(u_4 d_4 - \dfrac{d_4^2}{2}\right)(1 + \lambda_p d_4), & 0 \le d_4 \le u_4 \text{ (triode)}, \\[8pt]
\dfrac{1}{2}\beta_p u_4^2 (1 + \lambda_p d_4), & d_4 \ge u_4 \text{ (saturation)}.
\end{cases}
$$

$M_4$ enters saturation at $d_4 = u_4$, i.e., at the pinch-off boundary

$$
V_Y = V_X + |V_{Tp}| \qquad (t = t_2).
$$

Across $d_4 = u_4$, both first partial derivatives of $J_4$ are strictly continuous, so $dV_X/dt$ and $dV_Y/dt$ match exactly on the left and right of $t_2$. Only $\partial^2 J_4 / \partial V_{SD4}^2$ jumps at pinch-off, switching $V_Y(t)$ from concave-downward acceleration (triode) to concave-upward exponential decay (saturation) through a smooth S-shaped inflection point rather than a sharp corner.

### 4. Final state: finite $\lambda$ vs. $\lambda = 0$

In the all-saturated tail ($t > t_2$), linearizing around the balanced point gives $J_4 - J_3 \simeq -g_{o4}(V_Y - V_X)$ and $I_2 - I_1 \simeq g_{o2}(V_Y - V_X)$. Combining with $J_3 = I_1 + i_C$ and $J_4 = I_2$ yields

$$
i_C = (J_3 - J_4) + (I_2 - I_1) \simeq (g_{o2} + g_{o4})(V_Y - V_X) \quad \Longrightarrow \quad V_Y - V_X \simeq \frac{i_C}{g_{o2} + g_{o4}}.
$$

- With finite output conductance ($\lambda > 0$), $i_C \to 0$ drives $V_Y(\infty) = V_X(\infty)$ at the balanced $I_{SS}/2$ mirror bias.
- With $\lambda = 0$, saturated $M_1, M_2$ force $I_1 = I_2$, so $i_C \to 0$ drives $J_4 \to J_3 = \frac{1}{2}\beta_p u_4^2$. In triode, $J_4 = \frac{1}{2}\beta_p[u_4^2 - (u_4 - d_4)^2]$, which pushes $u_4 - d_4 = V_Y - (V_X + |V_{Tp}|) \to 0^+$; once $V_Y \le V_X + |V_{Tp}|$, the $\lambda = 0$ saturation equation has zero slope in $V_Y$ and cannot uniquely fix $V_Y = V_X$.

### 5. Representative numerical example and waveform

Use Table 2.1 defaults together with balanced illustrative sizing:

- Process constants ($t_{ox} = 9\ \mathrm{nm}$): $C_{ox} = \varepsilon_{ox}/t_{ox} \approx 3.84\ \mathrm{mF/m^2}$, giving textbook rounded $\mu_n C_{ox} \approx 134\ \mu\mathrm{A/V^2}$ and $\mu_p C_{ox} \approx 38.4\ \mu\mathrm{A/V^2}$; $|V_{Tp}| = 0.8\ \mathrm{V}$, $V_{Tn}(V_P) = 0.7 + 0.45(\sqrt{0.9 + V_P} - \sqrt{0.9})\ \mathrm{V}$, $\lambda_n = 0.1\ \mathrm{V}^{-1}$, $\lambda_p = 0.2\ \mathrm{V}^{-1}$.
- Circuit parameters: $V_{DD} = 3\ \mathrm{V}$, $I_{SS} = 200\ \mu\mathrm{A}$, $C_1 = 1\ \mathrm{pF}$, and $(W/L)_{1,2} = (W/L)_{3,4} = 15$, yielding $\beta_n = 2.01\ \mathrm{mA/V^2}$ and $\beta_p = 0.576\ \mathrm{mA/V^2}$.

Verify the turn-on level $P_{\rm on} = 0.664\ \mathrm{V}$ with body effect:

$$
P_{\rm on} + 0.7\ \mathrm{V} + 0.45\ \mathrm{V}^{1/2}\!\left(\sqrt{0.9 + P_{\rm on}} - \sqrt{0.9}\right)\mathrm{V}^{1/2} = 0.664\ \mathrm{V} + 0.836\ \mathrm{V} = 1.500\ \mathrm{V}.
$$

Solve $J_3(X_0) = I_{SS}$ for $X_0$ and compute the plateau duration $t_1$:

$$
\frac{1}{2}(0.576\ \mathrm{mA/V^2})(2.2\ \mathrm{V} - X_0)^2\left[1 + 0.2\ \mathrm{V}^{-1}(3.0\ \mathrm{V} - X_0)\right] = 200\ \mu\mathrm{A} \quad \Longrightarrow \quad X_0 = 1.471\ \mathrm{V},
$$

$$
t_1 = \frac{(1\ \mathrm{pF})(1.471\ \mathrm{V} - 0.664\ \mathrm{V})}{200\ \mu\mathrm{A}} = 4.03\ \mathrm{ns}.
$$

For each capacitor voltage $v = V_X - V_P$, set $V_P = V_X - v$, solve $J_4 = I_2$ for $V_Y$ and $J_3 + I_2 = I_{SS}$ for $V_X$, and integrate $C_1\,dv/dt = J_3 - I_1$:

| Time $t$ (ns) | Circuit state | $V_X$ (V) | $V_Y$ (V) | $V_P$ (V) |
|---|---|---|---|---|
| $0 \to 4.03$ ($t_1$) | $M_{1,2}$ off; $M_4$ deep triode | 1.471 | 3.000 | $1.471 \to 0.664$ |
| 7.00 | $M_{1,2}$ sat.; $M_4$ triode | 1.621 | 2.709 | 0.453 |
| 8.82 ($t_2$) | $M_4$ pinch-off ($V_Y = V_X + |V_{Tp}|$) | 1.659 | 2.459 | 0.430 |
| 10.00 | All devices saturated | 1.668 | 2.067 | 0.422 |
| $\infty$ | Balanced steady state ($v_\infty = 1.262\ \mathrm{V}$) | 1.676 | 1.676 | 0.414 |

Near steady state ($v = v_\infty - 0.100\ \mathrm{mV}$), the same KCL yields $i_C \simeq 0.0613\ \mu\mathrm{A}$, giving a local saturated-tail time constant of $\tau = C_1/|di_C/dv| \simeq 1.63\ \mathrm{ns}$.

![Transient voltages at X and Y](/q/R277/solution-waveforms.svg)
