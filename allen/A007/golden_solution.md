# Golden Solution - A007

## Reference answer

$$
\frac{v_2}{v_1}=\frac{g_mR_L}{1+g_mR_L},
\qquad
\frac{v_1}{i_1}=R_L+\frac{1}{g_m}.
$$

The source carries the input current $i_1=g_m(v_1-v_2)$. With the output port open, the same current flows down through $R_L$, so $v_2=i_1R_L$. Substituting into $v_1=v_2+i_1/g_m$ gives the input resistance and, with $v_2=i_1R_L$, the voltage gain.

## Grading notes

The two ratios share the credit equally. +2: both correct (any equivalent form, e.g. $v_1/i_1 = (1 + g_mR_L)/g_m$). +1: both correct with a minor flaw that does not change them. 0: one ratio correct and the other wrong or missing (including a critical error confined to one ratio). −2 (asserted as fact): both wrong, e.g. $v_2/v_1 = g_mR_L$ (feedback of $v_2$ ignored) together with an infinite input resistance (input treated as an open circuit), or the source direction misread so that $v_2/v_1 = -g_mR_L/(1 - g_mR_L)$.
