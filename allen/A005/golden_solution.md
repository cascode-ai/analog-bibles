# Golden Solution - A005

## Reference answer

$$
\frac{v_{out}}{v_{in}}=
\frac{R_3R_4(1-g_mR_2)}{R_1R_2+R_1R_3+R_1R_4+R_2R_3+R_3R_4+g_mR_1R_3R_4}.
$$

Convert $g_mv_1$ in parallel with $R_4$ to $R_4$ in series with a dependent source of voltage $-g_mR_4v_1$, measured from its upper terminal to ground. Choose clockwise mesh currents $i_a$ on the left and $i_b$ on the right. Then $v_1=R_3(i_a-i_b)$ and $v_{out}=R_4(i_b-g_mv_1)$. The two voltage equations, with $v_1$ substituted, are

$$
\begin{aligned}
(R_1+R_3)i_a-R_3i_b&=v_{in},\\
-R_3(1+g_mR_4)i_a+(R_2+R_3+R_4+g_mR_3R_4)i_b&=0.
\end{aligned}
$$

Solving and substituting the currents into $v_{out}$ gives the gain above.

## Grading notes

- +2 for a correct equivalent gain obtained by mesh analysis. A source transformation or a supermesh or constraint equation for the current source is acceptable.
- +1 for a correct result obtained without mesh analysis, or a correct result with a minor flaw that leaves it intact.
- 0 for correct mesh equations with an algebraic error in the final expression.
- −2 for asserting a gain with numerator $1+g_mR_2$ or another sign error from misreading the controlled source, setting the current-source voltage to zero in the mesh equations, placing an element incorrectly, or dropping the feedforward term $1$ while claiming an exact result.
