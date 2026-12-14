# Golden Solution - R297

## Reference answer

For the common-gate input and common-source output stages, define

$$
G=g_{m1}+g_{mb1},\quad C_S=C_{GS1}+C_{SB1},\quad
C_X=C_{GD1}+C_{DB1}+C_{GS2},\quad F=C_{GD2},\quad C_Y=C_{DB2}.
$$

The three poles are

$$
s_{\rm in}=-\frac{1/R_S+G}{C_S},\qquad
s_0=0,\qquad
s_2=-\frac{g_{m2}F}{\Xi},\quad \Xi=C_XC_Y+(C_X+C_Y)F .
$$

The input source node is isolated from the drain voltage at $\lambda=0$. The X/output determinant is $s(g_{m2}F+s\Xi)$, giving one origin pole and one finite pole.

## Grading notes

A side remark that a finite output resistance or load alone would remove the pole at the origin is a minor false claim (the origin pole stays as long as either X or the output lacks a dc path to ground; it moves off the origin only when both have one, e.g. finite $r_{O1}$ and $r_{O2}$): score the main result, at most +1. +2: input pole $(g_{m1} + g_{mb1} + 1/R_S)/(C_{GS1} + C_{SB1})$ (γ = 0 form accepted), recognition that one pole is at the origin (no resistive path at X and the output with λ = 0 and ideal current sources), and the finite pole $g_{m2}C_{GD2}/[C_XC_{DB2} + (C_X + C_{DB2})C_{GD2}]$ or an equivalent pole-splitting expression. +1: same with a capacitance term missing or $g_{mb1}$ dropped without comment. 0: input pole right and the X/output nodes described as having poles at (or near) the origin without finding the finite second pole, or the circuit analysed with finite $r_O$ in place of λ = 0. -2 (asserted as fact): input resistance taken as $R_S$ alone or as $1/g_{m1}$ in series with $R_S$, finite resistances invented at X or the output, or $M_1$ treated as a common-source stage.
