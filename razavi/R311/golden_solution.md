# Golden Solution - R311

## Reference answer

$$
Z_X(s)=\frac{1+sR_DC_1}{g_{m2}(K+sR_DC_1)},\qquad K=1+g_{m1}R_D.
$$

The test source drives the source of $M_2$, which is also the gate of $M_1$. At the drain D of $M_1$, $C_1$ is in parallel with $R_D$. The two node equations are

$$
(1/R_D+sC_1)V_D=-g_{m1}V_X,\qquad I_X=g_{m2}(V_X-V_D).
$$

The increasing magnitude has the following asymptotes and corners.

$$
Z_0=1/(g_{m2}K),\qquad Z_\infty=1/g_{m2},\qquad
\omega_z=1/(R_DC_1),\qquad \omega_p=K\omega_z .
$$

![Magnitude looking into the source](/q/R311/solution-impedance.svg)

## Grading notes

+2: correct $Z_X$ (any equivalent form) and a sketch/description rising from $1/[g_{m2}(1 + g_{m1}R_D)]$ to $1/g_{m2}$, with the zero $1/(R_DC_1)$ and pole $(1+g_{m1}R_D)/(R_DC_1)$ (inductive behaviour). +1: correct expression with an incomplete sketch (e.g., levels right, corner frequencies missing), or a sketch right with a slip in the expression. 0: only one asymptote right. -2 (asserted as fact): $|Z_X|$ decreasing with frequency (capacitive), low-frequency value $1/g_{m2}$ or $1/g_{m1}$, or $M_2$ misread as a common-source device.
