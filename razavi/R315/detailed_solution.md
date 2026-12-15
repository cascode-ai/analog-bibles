# Detailed solution - R315

### Write the branch current with the output shorted

The supply is AC ground. At E, $1/g_{mP}$ and $C_E$ go to AC ground, and the PMOS gate draws no signal current. Define $I_X$ from the output through $V_X$ and $R_X$ to E. The source polarity in the figure sets the node at the right of $R_X$ to $V_{out}-V_X$, so $I_X=(V_{out}-V_X-V_E)/R_X$. The input creates $V_X=g_{mN}r_{ON}V_{in}$. With $V_{out}=0$, KCL at E gives
$$
I_X=(g_{mP}+sC_E)V_E,\qquad
V_E=-\frac{V_X}{1+R_X(g_{mP}+sC_E)}.
$$

<!-- diagram: diagram-01.cir -->

### Find the frequency where the short carries no current

The PMOS $M_4$ injects $-g_{mP}V_E$ into the output, since a rising gate voltage reduces its current sourced from the supply. The Thévenin branch takes $I_X$ from the output. Both load elements see zero voltage. KCL therefore gives

$$
I_X=(g_{mP}+sC_E)V_E=\frac{-V_X-V_E}{R_X},\qquad
I_{\rm short}=-g_{mP}V_E-I_X=-(2g_{mP}+sC_E)V_E .
$$

Thus for nonzero input and a nonsingular shorted circuit, set $2g_{mP}+sC_E=0$ to obtain

$$
s_z=-\frac{2g_{mP}}{C_E}.
$$

### Check for coincident cancellation

For the unshorted circuit let $k(s)=g_{mP}+sC_E$ and $Y_L=1/r_{OP}+sC_L$. The E equation is $(1+R_Xk)V_E=V_{out}-V_X$, and the load equation is $Y_LV_{out}+(k+g_{mP})V_E=0$. Hence
$$
\frac{V_{out}}{V_X}
=\frac{k+g_{mP}}{Y_L(1+R_Xk)+k+g_{mP}}.
$$

The numerator zero appears in the reduced transfer function when the denominator is nonzero there. Exact tuning of $R_Xg_{mP}=1$ or $Y_L(s_z)=0$ instead requires cancelling the common factor before identifying transfer zeros. No such tuning is specified.
