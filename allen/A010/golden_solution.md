# Golden Solution - A010

## Reference answer

$$
\left.\frac{v_{out}}{i_{in}}\right|_{\text{Fig. 1}}
=-\frac{g_mR_1R_2R_3}{R_1+R_2+g_mR_1R_3},\qquad
\left.\frac{v_{out}}{i_{in}}\right|_{\text{Fig. 2}}
=\frac{R_1R_3(1-g_mR_2)}{R_1+R_2+R_3+g_mR_1R_3}.
$$

In Fig. 1, $v_1=i_{in}(R_1\parallel R_2')$, where $R_2'=R_2/(1+g_mR_3)$, and $v_{out}=-g_mR_3v_1$. The exact resistance form follows by multiplying the given conductance fraction by $R_1R_2R_3$ in both numerator and denominator.

Dropping the $1$ from $1-g_mR_2$ neglects feedforward through $R_2$. Dropping the $R_3$ term in the denominator neglects the additional output loading term. For $g_mR_2\gg1$ and $R_3\ll R_2$, the two results are close. For $g_mR_2>1$, Fig. 1 overstates the magnitude. For $0<g_mR_2<1$, the simplified and exact results have opposite signs.

## Grading notes

+2: the simplified-circuit result $-g_mR_1R_2R_3/(R_1 + R_2 + g_mR_1R_3)$ (any equivalent form, e.g. $-g_mR_3/[G_1 + G_2(1 + g_mR_3)]$) and a comparison that identifies both differences from the exact result (the dropped "1" of $1 - g_mR_2$, i.e. feedforward through $R_2$, and the missing $R_3$ term, i.e. output loading by $R_2$) with the conditions $g_mR_2 \gg 1$, $R_3 \ll R_2$ under which they agree. Saying that the simplified result overstates the magnitude slightly, in the context of these conditions, is correct and not a deduction. +1: correct simplified result with a comparison that is right but mentions only one of the two differences or stays qualitative ("agrees when $R_2 \gg R_3$"). 0: correct simplified result with no or a wrong comparison, or the right method with an algebra slip. −2 (asserted as fact): $-g_mR_1R_2R_3/(R_1 + R_2 + R_3 + g_mR_1R_3)$ given as the transfer function of [Fig. 1] (that form has no basis in the simplified circuit), $R_2'$ treated as a series element, the two results claimed identical, or the sign of the gain wrong.
