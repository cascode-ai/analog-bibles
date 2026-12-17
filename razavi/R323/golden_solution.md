# Golden Solution - R323

## Reference answer

For differential signals the tail node is a virtual ground and the PMOS load gates remain at ac ground, reducing each side to a common-source half circuit with source resistance $R_S$, load resistance $R_L = r_{O1}\parallel r_{O3}$, and output capacitance $C_L$:

$$\frac{V_{out}}{V_{in}}(s) = \frac{(C_{GD1}s - g_{m1})R_L}{R_SR_L\xi s^2 + [R_S(1 + g_{m1}R_L)C_{GD1} + R_SC_{GS1} + R_L(C_{GD1} + C_L)]s + 1}$$

with $\xi = C_{GS1}C_{GD1} + C_{GS1}C_L + C_{GD1}C_L$ and $R_L = r_{O1}\parallel r_{O3}$ ($V_{out} = V_{out1} - V_{out2}$, $V_{in} = V_{in1} - V_{in2}$; the same transfer function holds per half).

- DC gain: $-g_{m1}(r_{O1}\parallel r_{O3})$; right-half-plane zero at $s_z = +g_{m1}/C_{GD1}$.
- Define $\tau_i=R_S[C_{GS1}+(1+g_{m1}R_L)C_{GD1}]$, $\tau_o=R_L(C_L+C_{GD1})$, and $b=\tau_i+\tau_o$.
- For widely separated poles, $\omega_{p1}\approx 1/b$ and $\omega_{p2}\approx b/(R_SR_L\xi)$. The output dominates when $\tau_o\gg\tau_i$. If also $C_L\gg C_{GD1}$, then $\omega_{p1}\approx 1/(R_LC_L)$.
- If the output rolls off first, the gate-to-drain gain magnitude falls before the input pole. Using the dc Miller factor there can overestimate the input capacitance and underestimate the high-frequency input pole frequency.

## Grading notes

+2: identifies the differential half circuit (tail at ac ground, PMOS gates at ac ground) and gives the CS transfer function with $R_D \to r_{O1}\parallel r_{O3}$ and the output capacitance (any equivalent form), including the RHP zero $g_{m1}/C_{GD1}$. +1: correct structure but one capacitance term misplaced, or only the two-pole dominant-pole approximation with correct expressions. 0: correct half-circuit idea but a first-order result (only the output pole or only a Miller input pole). −2 (asserted as fact): load resistance taken as $1/g_{m3}$ or $r_{O3}$ alone, the tail node treated as having signal (degeneration) for differential inputs, or a left-half-plane zero.
