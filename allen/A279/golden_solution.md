# Golden Solution - A279

## Reference answer

$A_v = \dfrac{v_{out}}{v_{id}} = \dfrac{g_{m1}g_{m6}}{(g_{ds2} + g_{ds4})(g_{ds6} + g_{ds7})} = \dfrac{2g_{m1}}{I_5(\lambda_2 + \lambda_4)}\cdot\dfrac{g_{m6}}{I_6(\lambda_6 + \lambda_7)}$ (low-frequency gain with $C_c, C_L$ open; $v_{id} = v_{in} = v_{g2} - v_{g1}$, the $+$ input minus the $-$ input; matched pairs M1–M2 and M3–M4; $I_5 = I_{D5} = 2I_{D2} = 2I_{D4}$, $I_6 = I_{D6} = I_{D7}$, and $g_{ds} \approx \lambda I_D$).

- First stage: a differential input $v_{id}$ gives $i_{d2} = +g_{m1}v_{id}/2$ and $i_{d1} = -g_{m1}v_{id}/2$ ($g_{m1} = g_{m2}$); M1's current change is mirrored 1:1 by M3–M4 ($i_{sd4} = -g_{m1}v_{id}/2$), so M2 pulls $g_{m1}v_{id}/2$ out of the M2/M4 drain node while M4 supplies $g_{m1}v_{id}/2$ less, giving a net small-signal current $-g_{m1}v_{id}$ into that node (equivalently, $g_{m1}v_{id}$ drawn out of it).
- Resistance at that node: $r_{ds2} \parallel r_{ds4}$ → $v_1 = -\dfrac{g_{m1}v_{id}}{g_{ds2} + g_{ds4}}$ (inverting with respect to the $+$ input).
- Second stage: M6 (source at $V_{DD}$) delivers a small-signal current $-g_{m6}v_1$ into $r_{ds6} \parallel r_{ds7}$ → $v_{out} = -\dfrac{g_{m6}v_1}{g_{ds6} + g_{ds7}}$; the two inversions make the overall gain from the $+$ input positive.

## Grading notes

+2: the product formula with the mirror doubling (net first-stage current $-g_{m1}v_{id}$ into, or $g_{m1}v_{id}$ drawn from, the first-stage output node) and the parallel output conductances at each node, obtained by the intuitive current × resistance reasoning. +1: correct formula with the sign or the role of the mirror not explained. 0: one stage right. −2 (asserted as fact): first-stage current $g_{m1}v_{id}/2$ (mirror ignored, gain off by 2) presented as the result, or output resistances taken as single $r_{ds}$ values or as series sums.
