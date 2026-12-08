# Golden Solution - R133

## Reference answer

$V_{in}\approx1.271$ V and $A_v\approx-15.29$ at the $M_1$ triode boundary.

Use the part (a) design $(W/L)_2=6.703$ from the same Table 2.1 Level 1 model. Here $\beta_2=\mu_p C_{ox}(W/L)_2\approx0.25718\ \mathrm{mA/V^2}$ and $\beta_1\approx5.3715\ \mathrm{mA/V^2}$. The PMOS overdrive is $V_{DD}-V_b-|V_{THP}|=2.2$ V.

As the output falls, $M_2$ reaches saturation at $V_{out}=0.8$ V, $V_{in}\approx1.256$ V. There $M_1$ is still saturated because $V_{out}>V_{in}-0.7\ \mathrm V\approx0.556$ V. At the subsequent $M_1$ boundary, set $x=V_{out}=V_{in}-0.7\ \mathrm V$ and equate the currents.

$$
\frac12\beta_1x^2(1+\lambda_n x)
=\frac12\beta_2(2.2\ \mathrm V)^2[1+\lambda_p(3\ \mathrm V-x)],\qquad
V_{in}=0.7\ \mathrm V+x.
$$

This gives $x=0.57072$ V, $I_D=0.92475$ mA and $V_{SD2}=2.42928$ V, so $M_2$ is saturated. At the boundary, $g_{m1}\approx3.241$ mS, $g_{ds1}\approx0.08748$ mS and $g_{ds2}\approx0.12447$ mS. The gain is $-g_{m1}/(g_{ds1}+g_{ds2})$.

## Grading notes

- +2 for $V_{in}\approx1.271$ V (±0.01 V) and $A_v\approx-15.29$ (±5%) using the dimensions from part (a) and confirming that $M_2$ is saturated at the $M_1$ boundary. Accept equivalent small-signal derivations.
- +1 for a correct boundary and region check with one local gain error, or for a consistent and explicitly stated approximation with both outputs derived from the same model and device size.
- 0 for a reasonable boundary setup followed by a substantive operating-point or gain error.
- −2 for forcing $M_2$ into triode when $V_{SD2}>2.2$ V or claiming the gain remains −5 at the new bias.
