# Golden Solution - R315

## Reference answer

The generic zero is in the left half plane:

$$
s_z=-\frac{2g_{mP}}{C_E}.
$$

With the output shorted, take $I_X$ positive from the output through the Thévenin branch toward E, and $I_{\rm short}$ positive from the output into the short. The branch source has its positive terminal on the output side.

$$
I_X=(g_{mP}+sC_E)V_E=\frac{-V_X-V_E}{R_X},\qquad
I_{\rm short}=-g_{mP}V_E-I_X=-(2g_{mP}+sC_E)V_E .
$$

At the zero, the branch and mirror currents cancel. The output load carries no current with $V_{out}=0$.

## Grading notes

+2: zero at $s = -2g_{mP}/C_E$ (magnitude $2g_{mP}/C_E$, left half plane) obtained by setting the output-short current to zero, with the two contributions ($M_4$'s current and the Thevenin branch current) correctly written. +1: correct magnitude with the half-plane not stated. 0: the right zero-current equation with a slip in solving it (a sign slip giving the right-half plane, or an algebra slip giving $g_{mP}/C_E$). -2 (asserted as fact): a right-half-plane zero, or a zero at $g_{mP}/C_E$ or $1/(R_XC_E)$, that comes from a wrong equation or circuit model, or a claim that the circuit has no zero.
