# Detailed solution - R323

**Approach:** For differential signals use a half circuit: by symmetry the tail node is an ac virtual ground, and the PMOS current-source loads (whose gates are tied to a fixed dc bias) reduce to their small-signal output resistances. Each half is therefore a common-source (CS) stage with source resistance $R_S$, load resistance $R_L = r_{O1}\parallel r_{O3}$, transistor capacitances $C_{GS1}$, $C_{GD1}$, and lumped output capacitance $C_L$. Derive the half-circuit transfer function via KCL at the gate and drain, and relate it to the differential gain.

### Step 1 — Reduction to a differential half circuit

<!-- diagram: diagram-01.cir -->

Call the tail node P. For a differential input $V_{in1} = +V_{in}/2$ and $V_{in2} = -V_{in}/2$, every small-signal quantity on one side is the negative of that on the other:

- Tail node P receives equal and opposite signal currents while the ideal tail source carries zero ac current, so P is an ac virtual ground (source-to-bulk and tail capacitances carry no differential current).
- Load transistors $M_3$ and $M_4$ have $v_{gs3} = v_{gs4} = 0$ (gates at fixed bias, sources at $V_{DD}$), so each acts purely as an output resistance $r_{O3}$ to ac ground (with its drain capacitances already included in $C_L$).

Each half circuit consists of $M_1$ with its source at ac ground, its gate (node A) driven from $V_{in}/2$ through $R_S$, and its drain loaded by $C_L$ in parallel with

$$R_L = r_{O1}\parallel r_{O3} = \frac{r_{O1}r_{O3}}{r_{O1} + r_{O3}}.$$

### Step 2 — Small-signal model of the half circuit

<!-- diagram: diagram-02.cir -->

Node A connects to $v_i = V_{in}/2$ through $R_S$, to ac ground through $C_{GS1}$, and to the drain $V_o = V_{out1}$ through $C_{GD1}$; node $V_o$ connects to ac ground through current source $g_{m1}V_A$, resistor $R_L$, and capacitor $C_L$, and to node A through $C_{GD1}$.

### Step 3 — KCL at the gate and output nodes

At gate node A (summing currents leaving), multiplied by $R_S$:

$$\frac{V_A - v_i}{R_S} + C_{GS1}s\,V_A + C_{GD1}s\,(V_A - V_o) = 0 ,$$

$$V_A\left[1 + R_S(C_{GS1} + C_{GD1})s\right] - R_SC_{GD1}s\,V_o = v_i . \qquad (1)$$

At drain node $V_o$ (summing currents leaving):

$$C_{GD1}s\,(V_o - V_A) + g_{m1}V_A + \frac{V_o}{R_L} + C_Ls\,V_o = 0 ,$$

$$V_A\,(g_{m1} - C_{GD1}s) = -V_o\left[\frac{1}{R_L} + (C_{GD1} + C_L)s\right]\quad\Longrightarrow\quad V_A = -V_o\,\frac{1 + R_L(C_{GD1} + C_L)s}{R_L(g_{m1} - C_{GD1}s)} . \qquad (2)$$

### Step 4 — Eliminate $V_A$

Substitute (2) into (1) and multiply both sides by $R_L(g_{m1} - C_{GD1}s)$:

$$-V_o\Big\{\left[1 + R_L(C_{GD1} + C_L)s\right]\left[1 + R_S(C_{GS1} + C_{GD1})s\right] + R_SR_LC_{GD1}s\,(g_{m1} - C_{GD1}s)\Big\} = v_i\,R_L(g_{m1} - C_{GD1}s).$$

Expanding the curly bracket:

$$
\begin{aligned}
D(s) &= 1 + \left[R_L(C_{GD1} + C_L) + R_S(C_{GS1} + C_{GD1}) + g_{m1}R_SR_LC_{GD1}\right]s\\
&\quad + R_SR_L\left[(C_{GD1} + C_L)(C_{GS1} + C_{GD1}) - C_{GD1}^2\right]s^2 ,
\end{aligned}
$$

where the $C_{GD1}^2$ terms cancel in the $s^2$ coefficient:

$$(C_{GD1} + C_L)(C_{GS1} + C_{GD1}) - C_{GD1}^2 = C_{GS1}C_{GD1} + C_{GS1}C_L + C_{GD1}C_L \equiv \xi .$$

Regrouping the $s$ coefficient gives

$$\frac{V_o}{v_i} = \frac{(C_{GD1}s - g_{m1})R_L}{R_SR_L\xi s^2 + \left[R_S(1 + g_{m1}R_L)C_{GD1} + R_SC_{GS1} + R_L(C_{GD1} + C_L)\right]s + 1}.$$

### Step 5 — Differential transfer function

Since $V_{out1} = (V_o/v_i)(V_{in}/2)$ and $V_{out2} = -V_{out1}$, the differential output is $V_{out} = V_{out1} - V_{out2} = 2V_{out1} = (V_o/v_i)V_{in}$, so the differential transfer function equals the half-circuit gain:

$$\frac{V_{out}}{V_{in}}(s) = \frac{(C_{GD1}s - g_{m1})R_L}{R_SR_L\xi s^2 + \left[R_S(1 + g_{m1}R_L)C_{GD1} + R_SC_{GS1} + R_L(C_{GD1} + C_L)\right]s + 1},$$

$$R_L = r_{O1}\parallel r_{O3}, \qquad \xi = C_{GS1}C_{GD1} + C_{GS1}C_L + C_{GD1}C_L .$$

### Step 6 — DC gain, zero and poles

- DC gain ($s = 0$): $-g_{m1}(r_{O1}\parallel r_{O3})$.
- Zero: $s_z = +g_{m1}/C_{GD1}$ in the right half-plane, where direct feedforward current $C_{GD1}sV_A$ cancels the inverting channel current $g_{m1}V_A$.
- Poles: writing the denominator as $1 + bs + as^2$ with $a = R_SR_L\xi$, when the two poles are widely separated,

$$\omega_{p1} \approx \frac{1}{b} = \frac{1}{R_L(C_L + C_{GD1}) + R_S\left[(1 + g_{m1}R_L)C_{GD1} + C_{GS1}\right]},\qquad \omega_{p2} \approx \frac{b}{a} = \frac{R_S(1 + g_{m1}R_L)C_{GD1} + R_SC_{GS1} + R_L(C_{GD1} + C_L)}{R_SR_L\,\xi}.$$

Write $b=\tau_i+\tau_o$ with input contribution $\tau_i=R_S[C_{GS1}+(1+g_{m1}R_L)C_{GD1}]$ and output contribution $\tau_o=R_L(C_L+C_{GD1})$. Both depend on $R_L$, so its size alone cannot identify the dominant contribution. The output dominates when $\tau_o\gg\tau_i$. If also $C_L\gg C_{GD1}$, then $\omega_{p1}\approx 1/(R_LC_L)$.

Equation (2) gives $V_o/V_A=R_L(sC_{GD1}-g_{m1})/(1+s\tau_o)$. The gate-drain capacitor current is $sC_{GD1}V_A(1-V_o/V_A)$, giving a low-frequency multiplier of $1+g_{m1}R_L$. If the output rolls off first, the gate-to-drain gain magnitude falls before the input pole. Using the dc Miller factor there can overestimate the input capacitance and underestimate the high-frequency input pole frequency.

### Result

$$\frac{V_{out}}{V_{in}}(s) = \frac{(C_{GD1}s - g_{m1})R_L}{R_SR_L\xi s^2 + \left[R_S(1 + g_{m1}R_L)C_{GD1} + R_SC_{GS1} + R_L(C_{GD1} + C_L)\right]s + 1}$$

with $R_L = r_{O1}\parallel r_{O3}$ and $\xi = C_{GS1}C_{GD1} + C_{GS1}C_L + C_{GD1}C_L$.

**Common mistake:** Taking the load resistance as $1/g_{m3}$ (diode-connected load) or $r_{O3}$ alone instead of $r_{O1}\parallel r_{O3}$.

**Common mistake:** Treating the tail node as carrying differential signal swing (source degeneration) instead of an ac virtual ground.

**Common mistake:** Writing a left-half-plane zero ($C_{GD1}s + g_{m1}$) or dropping one pole to give a first-order transfer function.
