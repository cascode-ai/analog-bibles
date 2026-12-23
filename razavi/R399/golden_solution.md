# Golden Solution - R399

## Reference answer

$Z_{in} = \dfrac{1}{sC_1} + \dfrac{1}{g_{m1}}$; $\quad Z_{out} = \dfrac{C_1+C_2}{C_2(g_{m1} + sC_1)} = \dfrac{1 + C_1/C_2}{g_{m1}}\ \Big\|\ \dfrac{1}{s\,C_1C_2/(C_1+C_2)}$, i.e., $Z_{out} \approx (1 + C_1/C_2)/g_{m1}$ at low frequencies ($\omega \ll g_{m1}/C_1$).

- Feedback: $C_2$ senses $V_{out}$ and returns a current to the gate G (shunt–shunt); $C_1$ is in series with the input.
- Impedance at G: with an ideal $I_1$ and $\lambda = 0$, the output node has no shunt path to ground besides $M_1$, so any test current injected into G and leaving through $C_2$ must be absorbed by $M_1$: $i = sC_2(v_G - v_{out}) = g_{m1}v_G$, giving $Z_G = 1/g_{m1}$ exactly for $s \neq 0$ (the open-circuit loop gain at G, $T_{oc} = g_{m1}R_L$, is infinite as $R_L \to \infty$). Hence $Z_{in} = 1/(sC_1) + 1/g_{m1}$.
- $Z_{out}$ ($V_{in} = 0$): $v_G = v_XC_2/(C_1+C_2)$; $I_X = g_{m1}v_G + sv_X C_1C_2/(C_1+C_2)$. In feedback terms: low-frequency open-loop output resistance $\infty$, $\beta = C_2/(C_1+C_2)$, closed-loop resistance $1/(g_{m1}\beta)$, in parallel with the capacitive path $C_1$ in series with $C_2$.

## Grading notes

+2: both impedances equivalent to the reference (the capacitive branch at the output included, or explicitly neglected as a low-frequency approximation). +1: one impedance right, the other with a minor slip (e.g. the parallel capacitive branch dropped without comment). 0: one right, the other wrong. -2 (asserted as fact): $Z_{in} = 1/(sC_1)$ only or a Miller capacitance with no resistive part (feedback misapplied), $Z_{out}$ infinite, or the divider ratio inverted ($(1 + C_2/C_1)/g_{m1}$).
