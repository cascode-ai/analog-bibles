# Golden Solution - A423

## Reference answer

$I_{OUT} = I_0 + \dfrac{I_1}{2} + \dfrac{I_2}{4} + \dfrac{I_3}{8}$.

Label the ladder nodes A ($I_3$, $R$ to ground), B ($I_2$, $2R$ to ground), C ($I_1$, $2R$ to ground) and D (output node at 0 V, $I_0$); horizontal resistors $R$ join A–B, B–C and C–D. By superposition (other current sources open-circuited):
- $I_0$ enters the grounded node D and all of it flows out as $I_{OUT}$ (weight $1$).
- $I_1$ at C sees three paths to ground: $2R$ (vertical), $R$ (to D) and $R + [2R \parallel (R + R)] = 2R$ (to the left through B). The share through $R$ to D is $(1/R)/[1/(2R) + 1/R + 1/(2R)] = 1/2$.
- $I_2$ at B sees $2R$ (vertical), $R + R = 2R$ (left) and $R + (2R \parallel R) = 5R/3$ (right); $3/8$ of it goes right and $2/3$ of that reaches D, giving $(3/8)(2/3) = 1/4$.
- $I_3$ at A sees $R$ (vertical) and $R + [2R \parallel (5R/3)] = 21R/11$ (right); $11/32$ goes right, then $6/11$ continues right at B and $2/3$ reaches D at C, giving $(11/32)(6/11)(2/3) = 1/8$.

Nodal analysis at A, B and C with $V_D = 0$ gives $V_C = \dfrac{R}{8}(4I_1 + 2I_2 + I_3)$ and $I_{OUT} = I_0 + V_C/R$, yielding the same result.

## Grading notes

+2: $I_{OUT} = I_0 + I_1/2 + I_2/4 + I_3/8$ (or any algebraically equivalent form such as $I_0 + 0.5 I_1 + 0.25 I_2 + 0.125 I_3$). +1: correct weights ($1, 1/2, 1/4, 1/8$) with an isolated labelling slip (not a reversed weighting order) or an overall sign slip. 0: sound superposition or nodal-analysis method with one non-$I_0$ weight wrong (e.g., an arithmetic error in one stage while keeping $I_0$ with weight $1$). −2 (asserted as fact): reversed weighting ($I_3$ as the largest), equal weights, or an output that omits $I_0$.
