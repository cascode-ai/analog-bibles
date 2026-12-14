# Golden Solution - A011

## Reference answer

With $v_{in}=0$, let $R_{13}=R_1\parallel R_3$ and apply the test voltage $v_o$ at the output. Both methods give

$$
R_{out}=\frac{v_o}{i_o}=R_4\parallel\frac{R_2+R_{13}}{1+g_mR_{13}}.
$$

- Miller method. The divider gives $K=v_o/v_1=1+R_2/R_{13}$. The output-side resistance $R_2K/(K-1)=R_2+R_{13}$ contributes $1/(R_2+R_{13})$ to $i_o/v_o$. Add $1/R_4$ and the controlled-source contribution $g_m/K$.
- Direct method. With $G_k=1/R_k$, KCL gives $(G_1+G_2+G_3)v_1=G_2v_o$ and $i_o=G_4v_o+g_mv_1+G_2(v_o-v_1)$. Thus $i_o/v_o=G_4+(1+g_mR_{13})/(R_2+R_{13})$, the same conductance as above.

The Miller result is exact because its $K$ is calculated for the same output test with the input grounded.

## Grading notes

The Miller calculation and the direct calculation with the comparison share the credit. +2: the expression above (any equivalent form) from both methods, a Miller step with $K = 1 + R_2/(R_1\parallel R_3)$ (or its inverse used consistently) that includes both the reflected $R_2$ and the $g_mv_1$ source, and the conclusion that the two agree (exact $K$). +1: both results correct but the comparison missing, or a Miller result based on an explicitly approximate $K$ with a correct exact result and a sensible comparison of the two. 0: only one of the two calculations correct. −2 (asserted as fact): the $g_mv_1$ contribution omitted (giving $R_4 \parallel (R_2 + R_1\parallel R_3)$), $v_{in}$ not set to zero or $R_1$ dropped, a forward-gain $K$ such as $-g_mR_4$ used and the result asserted as the output resistance, or the two methods claimed to give different exact results.
