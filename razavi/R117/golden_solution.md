# Golden Solution - R117

## Reference answer

A source follower $M_2$ with a diode-connected load $M_1$ at its source and a diode-connected $M_3$ in its drain:
$A_v = \dfrac{g_{m2}r_{O2}R_S}{r_{O2} + R_D + R_S + g_{m2}r_{O2}R_S}$ with $R_S = \dfrac{1}{g_{m1}} \| r_{O1}$, $R_D = \dfrac{1}{g_{m3}} \| r_{O3}$.
When $R_D+R_S \ll r_{O2}(1+g_{m2}R_S)$ and $g_{m1}r_{O1}\gg1$ hold, $A_v \approx \dfrac{g_{m2}}{g_{m1} + g_{m2}}$.

- Current through $M_2$: $i = g_{m2}(v_{in} - v_{out}) + (v_D - v_{out})/r_{O2}$, $v_D = -iR_D$, $v_{out} = iR_S$.
- Fully expanded: $A_v = g_{m2}r_{O1}r_{O2}(1 + g_{m3}r_{O3})/D$, where $D = r_{O1}+r_{O2}+r_{O3}+g_{m1}r_{O1}r_{O2}+g_{m1}r_{O1}r_{O3}+g_{m2}r_{O1}r_{O2}+g_{m3}r_{O1}r_{O3}+g_{m3}r_{O2}r_{O3}+(g_{m1}+g_{m2})g_{m3}r_{O1}r_{O2}r_{O3}$.

## Grading notes

- +2 points for the exact expression or an equivalent form. It retains the effect of $M_3$ and gives $0<A_v<1$.
- +1 point for $g_{m2}/(g_{m1}+g_{m2})$ with the conditions above, for dropping only $R_D$ with $R_D\ll r_{O2}+R_S+g_{m2}r_{O2}R_S$, or for one local algebra slip in otherwise correct work.
- 0 points if the method is otherwise correct but drops the drain contribution without justifying the approximation.
- −2 points for explicitly asserting an inverting gain, a gain above 1, or that the output is taken at the drain of $M_2$.
