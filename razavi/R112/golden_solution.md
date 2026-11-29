# Golden Solution - R112

## Reference answer

$A_v = -(g_{m1} - g_{m2})\left(\dfrac{1}{g_{m2}} \,\Big\|\, r_{O1} \,\Big\|\, r_{O2}\right) = -\dfrac{(g_{m1} - g_{m2})r_{O1}r_{O2}}{r_{O1} + r_{O2} + g_{m2}r_{O1}r_{O2}}$.

- Both gates are driven by $v_{in}$; $M_2$ (drain at $V_{DD}$) has its source at the output, so its current into the output is $g_{m2}(v_{in} - v_{out}) - v_{out}/r_{O2}$.
- KCL: $g_{m2}(v_{in} - v_{out}) - v_{out}/r_{O2} = g_{m1}v_{in} + v_{out}/r_{O1}$ → the result. For large $r_O$: $A_v \approx -(g_{m1} - g_{m2})/g_{m2} = 1 - g_{m1}/g_{m2}$.

## Grading notes

- +2 points for the exact gain or an equivalent form that includes both output resistances and the input-driven $g_{m2}$ contribution.
- +1 point for giving $1-g_{m1}/g_{m2}$ as the large-$r_O$ approximation, or for one algebra slip with correct node equations.
- 0 points for correct KCL with an unfinished or incorrectly simplified solution.
- −2 points for asserting that $M_2$ is a plain diode-connected load (giving $-g_{m1}/g_{m2}$ and ignoring its input drive), that its gate is at AC ground, that the gain is $-g_{m1}(r_{O1}\parallel r_{O2})$, or that $M_2$ is a PMOS.
