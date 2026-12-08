# Golden Solution - R143

## Reference answer

Both resistors in Fig. 3.86 are labelled $R_D$. Use $R_S$ for the lower, source-side resistor as in Eq. (3.148).

In the low-frequency model, the supply and bulk are at AC ground, both outputs are unloaded, and the gate and reverse-biased bulk draw no signal current. The $g_{mb}$ source and $r_O$ connect drain to source. KCL therefore gives the same downward current $i_d$ through both resistors. Ohm’s law gives

$$v_{out1}=-i_dR_D,\qquad v_{out2}=i_dR_S,\qquad \frac{v_{out1}}{v_{out2}}=-\frac{R_D}{R_S}.$$

Equal resistance values give the special case $v_{out1}/v_{out2}=-1$.

## Grading notes

- +2 for the current-continuity proof valid with $\lambda,\gamma>0$ or an equivalent proof using explicit gains. Accept the general ratio together with the equal-resistance special case and an explanation of the figure labels.
- +1 for the correct result with a minor gap. 
- 0 for a proof restricted to $\lambda=\gamma=0$.
- −2 for asserting that the ratio depends on the MOS small-signal parameters or always equals $-1$.
