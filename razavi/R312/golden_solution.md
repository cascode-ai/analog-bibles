# Golden Solution - R312

## Reference answer

$$
Z_X(s)=R_D\,\frac{g_{m2}+sC_1}{g_{m2}K+sC_1},\qquad K=1+g_{m1}R_D.
$$

The test source drives the drain of $M_1$ and the gate of $M_2$. The source S of $M_2$ is the gate of $M_1$ and is shunted by $C_1$. The two node equations are

$$
(g_{m2}+sC_1)V_S=g_{m2}V_X,\qquad I_X=\frac{V_X}{R_D}+g_{m1}V_S.
$$

The equivalent branch in parallel with $R_D$ is $1/g_{m1}$ in series with $L=C_1/(g_{m1}g_{m2})$.

The increasing magnitude has the following asymptotes and corners.

$$
Z_0=R_D/K,\qquad Z_\infty=R_D,\qquad
\omega_z=g_{m2}/C_1,\qquad \omega_p=K\omega_z .
$$

![Magnitude looking into the drain](/q/R312/solution-impedance.svg)

## Grading notes

+2: correct $Z_X$ (any equivalent form) and a sketch rising from $R_D/(1 + g_{m1}R_D)$ to $R_D$ with corners $g_{m2}/C_1$ and $g_{m2}(1 + g_{m1}R_D)/C_1$ (inductive, $L = C_1/(g_{m1}g_{m2})$). +1: correct expression with an incomplete sketch, or vice versa. 0: only one asymptote right. -2 (asserted as fact): impedance claimed capacitive (falling), low-frequency value $R_D$ or $1/g_{m2}$, or $C_1$ read as being at the drain node.
