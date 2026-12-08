# Golden Solution - R146

## Reference answer

Use the resistively loaded common-gate model of Fig. 3.51(a), with a saturated NMOS, gate and bulk at AC ground, and $R_D$ the resistance from the drain to AC ground. The input drives the source through $R_S$.

With the drain shorted, $R_D$ has zero signal voltage. KCL at $X$ gives $v_{in}=v_X[1+(g_m+g_{mb}+1/r_O)R_S]$ and the short supplies $-(g_m+g_{mb}+1/r_O)v_X$ into the stage. With the input zeroed, a test current entering the transistor drain sees $R_x=r_O+[1+(g_m+g_{mb})r_O]R_S$. The output test sees this resistance in parallel with $R_D$. Thus

$$G_m=-\frac{1+(g_m+g_{mb})r_O}{R_x},\qquad R_{out}=R_D\parallel R_x,\qquad
A_v=\frac{[1+(g_m+g_{mb})r_O]R_D}{R_D+R_x}.$$

## Grading notes

- +2 for correctly deriving $G_m$ and the loaded $R_{out}$ and applying the lemma. Accept an equivalent symbol for the stated resistive drain load.
- +1 for a justified large-$r_O$ approximation or a minor sign-convention slip with the correct gain.
- 0 for one correct intermediate result with an incorrect final combination.
- −2 for an asserted inverting gain or an exact result that drops the effects of $R_S$ and $r_O$.
