# Golden Solution - A008

## Reference answer

$$
\frac{v_{out}}{v_{in}}=-\frac{A_vR_2}{R_2+(1+A_v)R_1},
\qquad
\frac{v_{out}}{v_{in}}\longrightarrow-\frac{R_2}{R_1}
\quad(A_v\to+\infty).
$$

Choose the loop current $I$ downward through $R_2$, giving $v_{out}=IR_2$ and $v_1=-IR_1$. From the source polarity, $v_1-v_{out}=A_v(v_{in}-v_1)=A_vv_{in}+A_vR_1I$. The $A_vR_1I$ term represents a drop in the direction of $I$. Absorb it into $R_1$ to obtain $(1+A_v)R_1$ in series with the source $A_vv_{in}$ and $R_2$. The reduced loop gives $I=-A_vv_{in}/[(1+A_v)R_1+R_2]$.

## Grading notes

+2: $-A_vR_2/[R_2 + (1 + A_v)R_1]$ or an equivalent form, valid for finite $A_v$ (the large-$A_v$ limit $-R_2/R_1$ may be added). +1: the correct exact result obtained by plain loop analysis without circuit reduction, or correct with a minor flaw. 0: only $-R_2/R_1$, with the assumption $A_v \to \infty$ stated explicitly; or correct loop equations with an algebra slip. −2 (asserted as fact): $-R_2/R_1$ claimed to be exact for finite $A_v$; the input terminal treated as connected to $R_1$ (so $v_1 = v_{in}$ and the gain 1 or 0); a result from a reversed source polarity such as $A_vR_2/[R_2 + (1 - A_v)R_1]$; or $R_1$ divided instead of multiplied by $1 + A_v$.
