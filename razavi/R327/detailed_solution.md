# Detailed solution - R327

**Approach:** Substitute $C_{GD} = 0$ into the given exact transfer function and simplify the numerator, $\xi$, and the first-order denominator coefficient. Show that the quadratic denominator factors algebraically into $(1 + R_SC_{GS}s)(1 + R_DC_{DB}s)$, then derive the input-node and output-node transfer functions directly from Fig. 1 by associating one pole with each node without reverse loading and verify that their product matches identically.

### Step 1 — Substitute $C_{GD} = 0$ into the exact transfer function

Evaluating each part of the given expression at $C_{GD} = 0$:

$$(C_{GD}s - g_m)R_D\Big|_{C_{GD} = 0} = -g_mR_D ,$$

so the right-half-plane zero at $s_z = +g_m/C_{GD}$ moves to infinity (no capacitive feedforward from gate to drain). Next,

$$\xi\Big|_{C_{GD} = 0} = \left(C_{GS}C_{GD} + C_{GS}C_{DB} + C_{GD}C_{DB}\right)\Big|_{C_{GD} = 0} = C_{GS}C_{DB}, \qquad R_SR_D\xi = R_SR_DC_{GS}C_{DB},$$

and the $s$ coefficient in the denominator reduces to

$$\left[R_S(1 + g_mR_D)C_{GD} + R_SC_{GS} + R_D(C_{GD} + C_{DB})\right]\Big|_{C_{GD} = 0} = R_SC_{GS} + R_DC_{DB}.$$

Hence

$$\left.\frac{V_{out}}{V_{in}}(s)\right|_{C_{GD} = 0} = \frac{-g_mR_D}{R_SR_DC_{GS}C_{DB}s^2 + (R_SC_{GS} + R_DC_{DB})s + 1}.$$

### Step 2 — Factor the denominator

Expanding the product of the two first-order binomials $(1 + R_SC_{GS}s)$ and $(1 + R_DC_{DB}s)$:

$$
\begin{aligned}
(1 + R_SC_{GS}s)(1 + R_DC_{DB}s) &= 1 + R_DC_{DB}s + R_SC_{GS}s + (R_SC_{GS})(R_DC_{DB})s^2\\
&= R_SR_DC_{GS}C_{DB}s^2 + (R_SC_{GS} + R_DC_{DB})s + 1 ,
\end{aligned}
$$

which matches the denominator from Step 1 term by term. Therefore

$$\left.\frac{V_{out}}{V_{in}}(s)\right|_{C_{GD} = 0} = \frac{-g_mR_D}{(1 + R_SC_{GS}s)(1 + R_DC_{DB}s)} = \frac{1}{1 + R_SC_{GS}s}\cdot\frac{-g_mR_D}{1 + R_DC_{DB}s},$$

with exact pole magnitudes $\omega_{p,\mathrm{in}} = 1/(R_SC_{GS})$ and $\omega_{p,\mathrm{out}} = 1/(R_DC_{DB})$.

### Step 3 — Direct derivation by associating poles with nodes

<!-- diagram: diagram-01.cir -->

In Fig. 1 with $C_{GD} = 0$, gate node $X$ and drain node $V_{out}$ are coupled solely through the unilateral transconductance current source $g_mV_X$:

- Input node $X$: Gate node $X$ sees only $R_S$ from $V_{in}$ and $C_{GS}$ to ground (no current enters the gate), forming an unloaded RC low-pass section:

$$\frac{V_{in} - V_X}{R_S} = C_{GS}s\,V_X\quad\Longrightarrow\quad \frac{V_X}{V_{in}}(s) = \frac{1}{1 + R_SC_{GS}s},$$

associating pole $1/(R_SC_{GS})$ directly with the input node.

- Output node $V_{out}$: Transistor $M_1$ ($\lambda = 0$) pulls current $g_mV_X$ from the parallel combination of $R_D$ (to ac ground $V_{DD}$) and $C_{DB}$:

$$-g_mV_X = \frac{V_{out}}{R_D} + C_{DB}s\,V_{out}\quad\Longrightarrow\quad \frac{V_{out}}{V_X}(s) = \frac{-g_mR_D}{1 + R_DC_{DB}s},$$

associating pole $1/(R_DC_{DB})$ directly with the output node. Multiplying the two non-interacting transfer functions gives

$$\frac{V_{out}}{V_{in}}(s) = \frac{V_X}{V_{in}}(s)\cdot\frac{V_{out}}{V_X}(s) = \frac{1}{1 + R_SC_{GS}s}\cdot\frac{-g_mR_D}{1 + R_DC_{DB}s},$$

reproducing Step 2 identically and completing the proof.

### Step 4 — Why node-pole association is exact here

When $C_{GD} = 0$, no element feeds the output signal back to gate node $X$ and no parallel capacitive path bypasses $g_mV_X$. The source $g_mV_X$ drives the output without loading $X$, so each node's $RC$ time constant defines an exact pole. By contrast, when $C_{GD} \neq 0$, bilateral coupling introduces the Miller term $R_S(1 + g_mR_D)C_{GD}$ in the $s$ coefficient, cross terms $C_{GD}(C_{GS} + C_{DB})$ in $\xi$, and the feedforward zero $+g_m/C_{GD}$, so one-pole-per-node association becomes only an approximation.

### Result

$$\left.\frac{V_{out}}{V_{in}}(s)\right|_{C_{GD} = 0} = \frac{1}{1 + R_SC_{GS}s}\cdot\frac{-g_mR_D}{1 + R_DC_{DB}s}.$$

**Common mistake:** Cross-pairing resistances and capacitances across different nodes (such as $R_SC_{DB}$ or $R_DC_{GS}$), which fails to match the $s$ coefficient $R_SC_{GS} + R_DC_{DB}$.

**Common mistake:** Retaining a finite zero when $C_{GD} = 0$; without $C_{GD}$ feedforward, the numerator reduces to $-g_mR_D$.

**Common mistake:** Claiming that a second-order denominator cannot factor into two real first-order factors.
