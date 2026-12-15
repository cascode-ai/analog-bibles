# Detailed solution - R305

### Identify the signal return paths

Let X be the common-source $M_1$ drain and common-gate $M_2$ source. $M_1$ draws $g_{m1}V_{in}$ from X. The current of $M_2$ directed from the output toward X is $-g_{m2}V_X$ because the gate bias is fixed. The PMOS $M_3$ has its source at the supply and its gate at fixed bias. Both are AC ground, so its gate-to-source voltage has zero signal change.

<!-- diagram: diagram-01.cir -->

The shown output resistances are used only for the finite-resistance comparison below. Under the stated $\lambda=0$, set all output conductances to zero. Adding KCL at X and the output eliminates $M_2$ and $C_1$ because their currents enter one node and leave the other. The result is

$$
g_{m1}V_{in}=0.
$$

For nonzero input this equation is inconsistent. Opening $C_1$ at low frequency or shorting it at high frequency does not add a return path to ground. The ideal model therefore has no finite transfer ratio in either limit. The divergence can be made precise by allowing a finite return conductance.

### Compare with finite output resistances

Set $G_i=1/r_{Oi}$ and $Y=G_2+sC_1$. The total current from the output toward X is $I_2=Y(V_{out}-V_X)-g_{m2}V_X$. KCL at the output gives $I_2=-G_3V_{out}$, while KCL at X gives $I_2=g_{m1}V_{in}+G_1V_X$. Combining these equations,

$$
(g_{m2}+Y)V_X=(G_3+Y)V_{out},\qquad
g_{m1}V_{in}+G_1V_X+G_3V_{out}=0.
$$

Eliminating $V_X$ yields

$$
H(s)=-\frac{g_{m1}(g_{m2}+G_2+sC_1)}
{G_1(G_3+G_2+sC_1)+G_3(g_{m2}+G_2+sC_1)},
\qquad G_i=1/r_{Oi}.
$$

At low frequency $Y\to G_2$, the cascode case. At high frequency $sC_1$ dominates and $V_X$ approaches $V_{out}$. The two shunt conductances then add:

$$
H(0)=-\frac{g_{m1}(g_{m2}+G_2)}
{G_1(G_3+G_2)+G_3(g_{m2}+G_2)},\qquad
H(\infty)=-\frac{g_{m1}}{G_1+G_3}
=-g_{m1}(r_{O1}\parallel r_{O3}).
$$

For positive conductances tending to zero with $g_{m1},g_{m2}$ fixed, each real limiting gain tends to $-\infty$. Setting the conductances to zero in the node equations instead gives the inconsistency above.
