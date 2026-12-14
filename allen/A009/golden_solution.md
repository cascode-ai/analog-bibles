# Golden Solution - A009

## Reference answer

$$
\frac{v_{out}}{v_{in}}=-\frac{r_mR_3}{R_1R_2+R_1R_3+R_1r_m+R_2R_3}.
$$

Let $v_1$ be the junction voltage of $R_1$, $R_2$ and $R_3$. The inner loop arrow gives $i_a=v_1/R_2$ downward through $R_2$. The ideal source fixes $v_{out}=-r_mi_a$, so $K=v_{out}/v_1=-r_m/R_2$.

The $v_1$-side Miller resistance is $R_3/(1-K)=R_2R_3/(R_2+r_m)$. The output-side equivalent only changes the ideal source current. The shunt at $v_1$ is $R_p=R_2\parallel[R_3/(1-K)]=R_2R_3/(R_2+R_3+r_m)$, giving $v_{out}/v_{in}=K R_p/(R_1+R_p)$.

## Grading notes

+2: the expression above (any equivalent form) via the Miller step with $K = -r_m/R_2$ and $R_3$ reflected as $R_3/(1 - K)$. +1: the correct result by direct mesh or nodal analysis without the Miller step, or correct with a minor flaw. 0: correct Miller setup with an algebra slip in the final expression. −2 (asserted as fact): positive gain or $-R_1r_m$ in the denominator (source polarity or $K$ sign misread), $i_a$ taken as the current in $R_1$ or $R_3$, $R_3$ reflected as $R_3(1 - K)$ or $R_3(1+K)$, or the output-side Miller element claimed to change $v_{out}$.
