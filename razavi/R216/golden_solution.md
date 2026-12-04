# Golden Solution - R216

## Reference answer

### Large tail impedance

$$
\lim_{R_{SS}\to\infty}|A_{DM}|=
\frac{2g_{m1}g_{m2}R_D}{g_{m1}+g_{m2}}
=\frac{2R_D}{1/g_{m1}+1/g_{m2}}.
$$

This is $R_D$ times the harmonic mean of the transconductances. Common-mode to differential conversion tends to zero.

### Ideal tail source

Yes. KCL requires $i_2=-i_1$. With $i_k=g_{mk}(v_{ink}-v_P)$, subtract the two gate-to-source voltages to get

$$
v_{in1}-v_{in2}=i_1(1/g_{m1}+1/g_{m2}),\qquad
v_{out}=-2R_Di_1.
$$

## Grading notes

- +2: Gives the correct limit or equivalent form and supports the ideal-tail result with an analysis using KCL or superposition. Mentioning $\mathrm{CMRR}\to\infty$ is a plus.
- +1: Gives the correct limit and answers yes without a derivation, or uses the nearby arithmetic-mean gain $R_D(g_{m1}+g_{m2})/2$ with the rest correct.
- 0: Answers only one of the two questions correctly.
- -2 if asserted as fact: Claims the differential gain tends to zero or infinity, or claims that the ideal-tail gain differs from the limit.
