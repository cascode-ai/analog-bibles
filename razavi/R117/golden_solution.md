# Golden Solution - R117

## Reference answer

A source follower $M_2$ with a diode-connected load $M_1$ at its source and a diode-connected $M_3$ in its drain:
$A_v = \dfrac{g_{m2}r_{O2}R_S}{r_{O2} + R_D + R_S + g_{m2}r_{O2}R_S}$ with $R_S = \dfrac{1}{g_{m1}} \| r_{O1}$, $R_D = \dfrac{1}{g_{m3}} \| r_{O3}$.
When $R_D+R_S \ll r_{O2}(1+g_{m2}R_S)$ and $g_{m1}r_{O1}\gg1$ hold, $A_v \approx \dfrac{g_{m2}}{g_{m1} + g_{m2}}$.

- Current through $M_2$: $i = g_{m2}(v_{in} - v_{out}) + (v_D - v_{out})/r_{O2}$, $v_D = -iR_D$, $v_{out} = iR_S$.
- Fully expanded: $A_v = g_{m2}r_{O1}r_{O2}(1 + g_{m3}r_{O3})/D$, where $D = r_{O1}+r_{O2}+r_{O3}+g_{m1}r_{O1}r_{O2}+g_{m1}r_{O1}r_{O3}+g_{m2}r_{O1}r_{O2}+g_{m3}r_{O1}r_{O3}+g_{m3}r_{O2}r_{O3}+(g_{m1}+g_{m2})g_{m3}r_{O1}r_{O2}r_{O3}$.

## Grading notes

- +2 points for the exact expression or an equivalent form. It retains the effect of $M_3$ and gives $0<A_v<1$.
- +1 point for explicitly identifying $g_{m2}/(g_{m1}+g_{m2})$ as the large-$r_O$ approximation, or for a single algebra slip in an otherwise correct derivation.
- 0 points if the answer omits the effect of $M_3$ at the drain of $M_2$ without stating that this is an approximation and is otherwise correct.
- −2 points for explicitly asserting an inverting gain, a gain above 1, or that the output is taken at the drain of $M_2$.
