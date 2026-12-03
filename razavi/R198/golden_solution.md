# Golden Solution - R198

## Reference answer

$$
R_{out3}=R_1+r_{O3}\bigl[1+(g_{m3}+g_{mb3})R_1\bigr],
\qquad A_v=-g_{m1}(r_{O1}\parallel R_{out3}).
$$

$R_1$ degenerates the PMOS source. Its gate and bulk are at AC ground, so a source perturbation contributes through both $g_{m3}$ and $g_{mb3}$. The common NMOS source is a virtual ground, making the signed half-circuit gain equal to the differential gain.

## Grading notes

- +2: Correct degenerated output resistance with $g_{mb3}$, in parallel with $r_{O1}$.
- +1: Omits $g_{mb3}$ or the additive $R_1$ term.
- 0: Takes $R_{out3}=r_{O3}$ alone.
- -2 (asserted as fact): Uses $R_1$ as a load from output to supply, treats the PMOS as diode-connected, or omits $r_{O1}$ while also giving a wrong $R_{out3}$.
