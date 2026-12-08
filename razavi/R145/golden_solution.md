# Golden Solution - R145

## Reference answer

Use a saturated NMOS with gate input, source output, and drain supply and bulk at AC ground. The ideal bias current source is open in the small-signal model.

With the output shorted, the transistor delivers $g_mv_{in}$ into the short. Taking the current supplied by the short into the stage as positive gives $G_m=-g_m$. With the input zeroed, the unloaded output conductance is $g_m+g_{mb}+1/r_O$. Include $R_L$ in parallel before applying the lemma.

$$G_m=-g_m,\qquad R_{out}=\left(g_m+g_{mb}+\frac1{r_O}+\frac1{R_L}\right)^{-1},\qquad
A_v=-G_mR_{out}=\frac{g_m}{g_m+g_{mb}+1/r_O+1/R_L}.$$

A finite bias resistance $r_{\mathrm{bias}}$ to an AC ground adds $1/r_{\mathrm{bias}}$ to the denominator.

## Grading notes

- +2 for the gain with the correct short-circuit current direction and loaded output resistance. Accept calculating the unloaded resistance first or explicitly including a finite bias resistance with the stated connection.
- +1 for a correct gain with a minor sign-convention or notation slip. A separate incorrect identification of $\gamma$ with $g_{mb}/g_m$ also limits an otherwise correct solution to +1.
- 0 for using the lemma with an incomplete output conductance.
- −2 for an asserted negative gain or for including $g_{mb}$ in $G_m$ with the output shorted.
