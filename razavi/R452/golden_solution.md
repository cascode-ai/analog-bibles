# Golden Solution - R452

## Reference answer

$\mathrm{CMRR} = \left|\dfrac{A_{DM}}{A_{CM}}\right| \approx (1 + 2g_{m1,2}R_{SS})\,g_{m3,4}(r_{O1,2}\|r_{O3,4}) \approx 2g_{m1}g_{m3}R_{SS}(r_{O2}\|r_{O4})$; it is infinite for an ideal tail source ($R_{SS} \to \infty$).

- Differential gain (single-ended output, active mirror, $g_m r_O \gg 1$): $A_{DM} \approx g_{m1,2}(r_{O2}\|r_{O4})$.
- Common-mode gain: a CM input changes each drain current by $\Delta I \approx g_{m1}v_{CM}/(1 + 2g_{m1}R_{SS})$ (for $g_{m1}r_{O1} \gg 1$ and $1/g_{m3} \ll r_{O1}$). The diode-connected $M_3$ converts its share into $-\Delta I/g_{m3}$ (for $g_{m3}r_{O3} \gg 1$), and by symmetry the output follows the diode node: $A_{CM} \approx -\dfrac{1}{1 + 2g_{m1,2}R_{SS}}\cdot\dfrac{g_{m1,2}}{g_{m3,4}} \approx -\dfrac{1}{2g_{m3,4}R_{SS}}$ for $2g_{m1,2}R_{SS} \gg 1$.
- Dividing magnitudes gives the CMRR above; e.g., with $R_{SS} \sim r_O$ it is of order $(g_m r_O)^2$.
- In this closed-loop circuit the op amp's input CM level follows $V_{in}$, so a finite CMRR shows up as an input-referred error of about $V_{in,CM}/\mathrm{CMRR}$.

## Grading notes

+2: $\mathrm{CMRR} \approx (1+2g_{m1,2}R_{SS})g_{m3,4}(r_{O1,2}\|r_{O3,4})$, the large-$R_{SS}$ form $2g_{m1}g_{m3}R_{SS}(r_{O2}\|r_{O4})$, or an equivalent exact expression retaining $r_{O1,2}$ and $r_{O3,4}$, with a sensible derivation of $A_{CM}$ showing that the output tracks the diode-connected node; noting that $\mathrm{CMRR} \to \infty$ for an ideal tail ($R_{SS} \to \infty$) is a plus. +1: correct order and parameter dependence ($\propto g_{m1}g_{m3}R_{SS}(r_{O2}\|r_{O4})$) with a minor slip, such as a missing factor of 2 (e.g., $(1+g_{m1}R_{SS})g_{m3}(r_{O2}\|r_{O4})$ or $g_{m1}g_{m3}R_{SS}(r_{O2}\|r_{O4})$), omitting one of $r_{O2}$ or $r_{O4}$ in $A_{DM}$, or a sign error in $A_{CM}$ / $\mathrm{CMRR}$. 0: $A_{CM}$ derived as for a resistively loaded pair ($|A_{CM}| \approx r_O/(2R_{SS})$ or $(r_{O2}\|r_{O4})/(2R_{SS})$, yielding $\mathrm{CMRR} \approx 2g_{m1}R_{SS}$) with otherwise correct logic, or only the ideal-tail result ($\infty$) given with a correct explanation of why (without evaluating finite $R_{SS}$). -2 (asserted as fact): CMRR claimed to depend on the feedback capacitors $C_1, C_2$ as the main factor, $A_{CM}$ claimed zero with a finite $R_{SS}$ (the flawed symmetry argument), or CMRR given as $A_{DM}$ alone.
