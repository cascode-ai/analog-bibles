# Golden Solution - R209

## Reference answer

$$G_k=g_{mk}+g_{mbk},\quad \alpha_k=\frac{g_{mk}}{G_k},\quad
D=R_{S1}+R_{S2}+\frac1{G_1}+\frac1{G_2}.$$

The whole-circuit equations give $Di_1=\alpha_1v_{in1}-\alpha_2v_{in2}$ and $v_{out}=-(R_{D1}+R_{D2})i_1$. Decomposing the inputs gives the differential gain at fixed common mode and the common-mode conversion coefficient.

$$A_{DM}=-\frac{R_{D1}+R_{D2}}{D}\frac{\alpha_1+\alpha_2}{2},\qquad
A_{CM-DM}=-\frac{R_{D1}+R_{D2}}{D}(\alpha_1-\alpha_2).$$

If $g_{mbk}/g_{mk}=\eta$ on both sides, the conversion term vanishes and

$$A_{DM}=-\frac{R_{D1}+R_{D2}}{(1+\eta)(R_{S1}+R_{S2})+1/g_{m1}+1/g_{m2}}.$$

## Grading notes

- +2: General superposition or the equal-$\eta$ expression, including both drain loads, both source resistances, and the correct body-effect factors.
- +1: Omits body effect with the rest correct, or slips in the sign convention.
- 0: Correct equations with an algebra error.
- -2 (asserted as fact): Uses only one drain load, makes the tail an AC ground, or gives $g_{mb}$ the opposite sign in the transistor model.
