# Golden Solution - R142

## Reference answer

Equation (3.147) prints $V_{in}$ in the denominator. Fig. 3.21 applies the input perturbation to the supply $V_{DD}$ while the common gate bias $V_B$ stays fixed. Thus the denominator denotes $v_{dd}$.

Assume both transistors are saturated and the output is unloaded. $M_1$ contributes $r_{O1}$ to AC ground. The source and bulk of $M_2$ move together, so $v_{sg2}=v_{dd}$ and $v_{sb2}=0$. Output-node KCL gives

$$g_{m2}v_{dd}+\frac{v_{dd}-v_{out}}{r_{O2}}=\frac{v_{out}}{r_{O1}}.$$

$$\frac{v_{out}}{v_{dd}}=\frac{(g_{m2}r_{O2}+1)r_{O1}}{r_{O1}+r_{O2}}=\left(g_{m2}+\frac1{r_{O2}}\right)(r_{O1}\parallel r_{O2}).$$

For comparison, driving both gates with the supply at AC ground gives $-(g_{m1}+g_{m2})(r_{O1}\parallel r_{O2})$. The supply gain is about half that signal-gain magnitude when $g_{m2}r_{O2}\gg1$ and $g_{m1}\approx g_{m2}$.

## Grading notes

- +2 for the correct KCL and gain with both transistors saturated, the output unloaded, $V_B$ fixed, and the shown bulk tie. Either identify the printed symbol or define $v_{in}=v_{dd}$ as the supply perturbation.
- +1 for a correct result with a minor gap or corrected sign slip.
- 0 for a correct setup with the algebra incomplete.
- −2 for treating the gates as following the supply or claiming that the supply drives $g_{m1}$.
