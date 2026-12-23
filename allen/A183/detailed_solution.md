# Detailed solution - A183

Replace the bridging capacitor $C_2$ by two grounded capacitors using the Miller simplification, with the low-frequency gain $K$ from node 1 ($V_1$) to the output. The input node then becomes a single RC section, whose time constant gives the dominant pole. Finally, verify self-consistency of the reactance assumptions and compare the denominator term by term with the full nodal result.

### Step 1 — Gain across $C_2$

Writing KCL at the output node ($V_{out}$) of [Fig. 1],

$$
g_{m1}V_1 + \frac{V_{out}}{R_3} + sC_3 V_{out} + sC_2(V_{out} - V_1) = 0,
$$

which gives the exact voltage ratio across $C_2$:

$$
K(s) = \frac{V_{out}}{V_1} = \frac{-g_{m1}R_3\left(1 - sC_2/g_{m1}\right)}{1 + sR_3(C_2 + C_3)}.
$$

At the frequency of interest $\omega$, the problem assumes that the reactance of $C_2$ exceeds $R_3$, i.e., $1/(\omega C_2) > R_3$ ($\omega R_3 C_2 < 1$). Thus $C_2$ barely loads $R_3$, and since the stage has large voltage gain ($g_{m1}R_3 \gg 1$), we also have $\omega C_2 / g_{m1} = (\omega R_3 C_2)/(g_{m1}R_3) \ll 1$, so the feedforward current $sC_2 V_1$ through $C_2$ is negligible compared with $g_{m1}V_1$. Assuming $C_3$ likewise has reactance well above $R_3$ at the dominant pole frequency ($\omega R_3 C_3 \ll 1$, verified in Step 3), the gain from $V_1$ to $V_{out}$ takes its frequency-independent low-frequency value

$$
K = \frac{V_{out}}{V_1} = -g_{m1}R_3.
$$

### Step 2 — Miller simplification

With $V_{out} = K V_1$, the currents drawn by $C_2$ from node 1 and from the output node are

$$
I_{C2} = sC_2(V_1 - V_{out}) = sC_2(1 - K)V_1, \qquad
-I_{C2} = sC_2(V_{out} - V_1) = sC_2\left(1 - \frac{1}{K}\right)V_{out}.
$$

Replacing $C_2$ by equivalent grounded capacitors $C_{M1}$ at node 1 and $C_{M2}$ at the output node with $K = -g_{m1}R_3$ gives

$$
C_{M1} = C_2(1 + g_{m1}R_3), \qquad
C_{M2} = C_2\left(1 + \frac{1}{g_{m1}R_3}\right) \approx C_2 \quad (g_{m1}R_3 \gg 1).
$$

### Step 3 — Dominant pole and self-consistency

Node 1 now sees resistance $R_1$ in parallel with capacitance $C_1 + C_{M1}$. Its RC time constant $\tau_{in} = R_1[C_1 + (1 + g_{m1}R_3)C_2]$ gives the input pole

$$
p_1 = \frac{-1}{R_1\left[C_1 + (1 + g_{m1}R_3)C_2\right]} = \frac{-1}{R_1(C_1 + A C_2)} \cong \frac{-1}{g_{m1}R_1R_3C_2},
$$

where $A = 1 + g_{m1}R_3 \approx g_{m1}R_3$, and the final approximation holds when the Miller term dominates the input capacitance, i.e., $g_{m1}R_3 C_2 \gg C_1 + C_2$ ($g_{m1}R_3 \gg 1 + C_1/C_2$).

In the Miller-simplified circuit, the output node sees $R_3$ in parallel with $C_3 + C_{M2} \approx C_2 + C_3$, giving an output time constant $\tau_{out} \approx R_3(C_2 + C_3)$. Comparing the two time constants yields

$$
\frac{\tau_{in}}{\tau_{out}} \approx \frac{g_{m1}R_1R_3C_2}{R_3(C_2 + C_3)} = \frac{g_{m1}R_1 C_2}{C_2 + C_3} = \frac{g_{m1}R_1}{1 + C_3/C_2}.
$$

Because the source resistance $R_1 = R_s$ is high, $g_{m1}R_1 \gg 1 + C_3/C_2$ is readily met for comparable parasitic capacitances, so $\tau_{in} \gg \tau_{out}$ and the input pole is indeed dominant. Checking self-consistency at $\omega_1 = |p_1| \approx 1/(g_{m1}R_1R_3C_2)$,

$$
\frac{1}{\omega_1 C_2} \approx g_{m1}R_1 R_3 \gg R_3 \iff g_{m1}R_1 \gg 1, \qquad
\frac{1}{\omega_1(C_2 + C_3)} \approx \frac{g_{m1}R_1 C_2}{C_2 + C_3}R_3 \gg R_3 \iff g_{m1}R_1 \gg 1 + \frac{C_3}{C_2},
$$

so both $C_2$ and $C_3$ indeed have reactances well above $R_3$ at $|p_1|$.

### Step 4 — Comparison with the nodal result

Expanding the Miller denominator gives

$$
R_1\left[C_1 + (1 + g_{m1}R_3)C_2\right] = R_1(C_1 + C_2) + g_{m1}R_1R_3C_2,
$$

which contains every term of the full nodal dominant-pole denominator $R_1(C_1 + C_2) + R_3(C_2 + C_3) + g_{m1}R_1R_3C_2$ except $R_3(C_2 + C_3)$, the open-circuit time constant of the output node. The constant-$K$ Miller simplification omits that term because it treats the gain $K = -g_{m1}R_3$ as frequency-independent (ignoring the $1 + sR_3(C_2 + C_3)$ factor in $K(s)$) and takes only the input-node pole.

Comparing the omitted term directly with the Miller term,

$$
\frac{R_3(C_2 + C_3)}{g_{m1}R_1R_3C_2} = \frac{C_2 + C_3}{g_{m1}R_1 C_2} = \frac{1 + C_3/C_2}{g_{m1}R_1}.
$$

Notice that $R_3$ cancels completely: the omitted term is negligible whenever $g_{m1}R_1 \gg 1 + C_3/C_2$, which holds for a high source resistance $R_1 = R_s$ provided $C_3$ is not orders of magnitude larger than $C_2$. When $g_{m1}R_3 \gg 1 + C_1/C_2$ also holds (so $R_1(C_1 + C_2) \ll g_{m1}R_1R_3C_2$), both the Miller and full nodal results reduce to the same dominant pole,

$$
p_1 \cong \frac{-1}{g_{m1}R_1R_3C_2},
$$

confirming that the Miller-multiplied $C_2$ across the high source resistance sets the dominant pole.
