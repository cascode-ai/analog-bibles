# Golden Solution - R274

## Reference answer

Assume matched NMOS and PMOS pairs in saturation, an ideal tail source and an unloaded output. F is the gate/drain of $M_3$, and $A_v=v_{out}/(v_1-v_2)$.

$|A_v| = g_{m1}\big(r_{O2}\,\|\,r_{O4}\,\|\,\tfrac{R_1}{2}\big)\cdot\dfrac{2g_{m4}r_{O4}+1}{2(g_{m4}r_{O4}+1)} \approx g_{m1}\big(r_{O2}\|r_{O4}\|\tfrac{R_1}{2}\big)$: $R_1$ loads the output as if it were $R_1/2$ to ground.

- At the balanced bias point $V_F = V_{out}$, so $R_1$ carries no dc current (no offset).
- A signal current $i$ flowing from the output through $R_1$ into F is absorbed by the diode $M_3$, reducing $M_3$'s current by $i$; $M_4$ copies this, so the output loses $2i$ in total: $R_1$ looks like $R_1/2$.
- For $g_{m4}r_{O4}\gg1$ and $1/(2r_{O2})+1/R_1\ll g_{m4}+1/r_{O4}$, little current is diverted at F with the output shorted. Thus $G_m\approx g_{m1}$ and $R_{out}\approx r_{O2}\|r_{O4}\|(R_1/2)$.
- Example ($g_{m1}$ = 2.6 mS, $g_{m4}=1.1$ mS, $r_{O2}$ = 40 kΩ, $r_{O4}$ = 20 kΩ): defect-free 33.9; $R_1$ = 100 kΩ → 26.8.

## Grading notes

+2: gain $\approx g_{m1}(r_{O2}\|r_{O4}\|R_1/2)$ (the factor 1/2 from the mirror action is essential), optionally with the correction factor $(2g_{m4}r_{O4}+1)/[2(g_{m4}r_{O4}+1)]$. +1: $g_{m1}(r_{O2}\|r_{O4}\|R_1)$ (factor 1/2 missed) with otherwise correct reasoning. 0: correct statement that the gain drops, without a usable expression. -2 (asserted as fact): gain unchanged because $V_F = V_{out}$ (ignoring signal current in $R_1$), gain increased, or $R_1$ read as connected to the tail node.
