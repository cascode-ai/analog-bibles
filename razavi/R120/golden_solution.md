# Golden Solution - R120

## Reference answer

$A_v = -\dfrac{g_{m1}r_{O1}r_{O3}[1 + (g_{m2} - g_{m3})r_{O2}]}{r_{O1} + r_{O2} + r_{O3} + g_{m2}r_{O1}r_{O2} + g_{m3}r_{O1}r_{O3}}$.

When $r_{O1}+r_{O2}+r_{O3}\ll r_{O1}(g_{m2}r_{O2}+g_{m3}r_{O3})$ and $|g_{m2}-g_{m3}|r_{O2}\gg1$, $A_v \approx -\dfrac{g_{m1}(g_{m2} - g_{m3})r_{O2}r_{O3}}{g_{m2}r_{O2} + g_{m3}r_{O3}}$.

- Node $X$: drain of $M_1$, source of the cascode $M_2$, and gate of the PMOS $M_3$; the output is the drain of $M_2$/$M_3$.
- $M_2$ current (output → $X$): $i_2 = -g_{m2}v_X + (v_{out} - v_X)/r_{O2}$; $M_3$ current ($V_{DD}$ → output): $i_3 = -g_{m3}v_X - v_{out}/r_{O3}$.
- KCL: $i_3 = i_2$ (output) and $i_2 = g_{m1}v_{in} + v_X/r_{O1}$ (node $X$); solving gives the result. The PMOS driven from $X$ partly cancels the cascode's current ($g_{m2} - g_{m3}$ term).

## Grading notes

- +2 points for the exact gain or an algebraically equivalent form, with correct reasoning by nodal analysis, $-G_mR_{out}$, or an equivalent small-signal method.
- +1 point for the stated gain approximation with both conditions above, or for one algebra slip after setting up the correct equations.
- 0 points for correct equations with an unfinished or incorrectly simplified result.
- −2 points for explicitly treating $M_3$ as an ordinary current-source load with an AC-grounded gate, placing its gate at the output or $V_{DD}$, taking the output at $X$, or asserting positive gain for $g_{m2}>g_{m3}$.
