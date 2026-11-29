# Golden Solution - R115

## Reference answer

$A_v = \dfrac{(1 + g_{m1}r_{O1})R_L}{r_{O1} + R_L}$ with $R_L = r_{O2} + r_{O3} + g_{m2}r_{O2}r_{O3}$ (the PMOS cascode load); when $R_L \gg r_{O1}$, $A_v \approx 1 + g_{m1}r_{O1}$ (non-inverting).

- $M_1$ is an NMOS common-gate stage (gate at $V_{b1}$, source driven by $v_{in}$, drain at the output); $M_2$–$M_3$ form a PMOS cascode current source of output resistance $R_L$.
- KCL at the output (zero source resistance): $(v_{out} - v_{in})/r_{O1} - g_{m1}v_{in} + v_{out}/R_L = 0$ → $v_{out}(1/R_L + 1/r_{O1}) = v_{in}(g_{m1} + 1/r_{O1})$.

## Grading notes

- +2 points for the gain expression above or an equivalent form, with the exact cascode resistance. Also accept using $R_L\approx g_{m2}r_{O2}r_{O3}$ in that expression if $g_{m2}r_{O2}r_{O3}\gg r_{O2}+r_{O3}$ is stated.
- +1 point for giving $A_v\approx 1+g_{m1}r_{O1}$ with $R_L\gg r_{O1}$, or $A_v\approx g_{m1}r_{O1}$ with the additional condition $g_{m1}r_{O1}\gg1$. Also award +1 point for one algebra slip in otherwise correct work.
- 0 points for a correct method with an erroneous final expression.
- −2 points for explicitly taking only $r_{O3}$ or $r_{O2}$ as the load, giving an inverting gain, identifying $M_1$ as a PMOS or as a common-source stage, or using $g_{m1}R_L$ while neglecting the limit set by $r_{O1}$.
