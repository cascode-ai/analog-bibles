# Golden Solution - A004

## Reference answer

With $G_k=1/R_k$, the gain is

$$
\frac{v_{out}}{v_{in}}=\frac{G_1(G_2-g_m)}{\Delta},
\qquad
\Delta=(G_1+G_2+G_3)(G_2+G_4)+G_2(g_m-G_2).
$$

Take currents leaving each node as positive. At $v_1$ (the top of $R_3$) and at $v_{out}$ (where the controlled source points to ground), Kirchhoff’s current law gives

$$
\begin{aligned}
G_1(v_1-v_{in})+G_3v_1+G_2(v_1-v_{out})&=0,\\
G_2(v_{out}-v_1)+g_mv_1+G_4v_{out}&=0.
\end{aligned}
$$

Solving this system gives the gain above. Multiplying the numerator and denominator by $R_1R_2R_3R_4$ gives

$$
\frac{v_{out}}{v_{in}}=
\frac{R_3R_4(1-g_mR_2)}{R_1R_2+R_1R_3+R_1R_4+R_2R_3+R_3R_4+g_mR_1R_3R_4}.
$$

## Grading notes

- +2 for a correct gain in any equivalent form from the nodal equations, with the numerator sign $G_2-g_m$ and the term $g_mG_2$ in the expanded conductance denominator.
- +1 for a correct result with a minor flaw that leaves it intact (for example, an unsimplified result or an intermediate slip corrected later), or a correct result obtained without nodal equations.
- 0 for correct nodal equations with a final algebraic error, such as a missing or extra term.
- −2 for asserting a gain with the controlled-source direction or the $v_1$ reference reversed, $R_3$ or $R_4$ in the wrong position, the feedforward term omitted while claiming an exact result, or inconsistent dimensions.
