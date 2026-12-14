# Golden Solution - R294

## Reference answer

$$
Z_{in}=\frac{1}{sC_1}+\frac{1}{sC_2(1+G_mR)}+\frac{R}{1+G_mR},
\qquad G_m=g_{m1}+g_{m2},\quad R=r_{O1}\parallel r_{O2}.
$$

The tied gates at A draw no current. With D the common drain, the test current satisfies $I_x=sC_2(V_A-V_D)=G_mV_A+V_D/R$. Eliminate $V_D$ and add the $C_1$ drop. The last term tends to $1/G_m$ for $G_mR\gg1$.

## Grading notes

+2: correct expression (any equivalent form) with transconductance $g_{m1} + g_{m2}$ and $R = r_{O1}\|r_{O2}$, interpreted or at least expressible as $C_1$ in series with $[1 + (g_{m1}+g_{m2})R]C_2$ and a resistance ≈ $1/(g_{m1}+g_{m2})$. +1: correct structure with a minor omission (e.g., only $g_{m1}$ used but noted that $M_2$ also contributes, or the $1/C_1s$ term dropped at the end). 0: $M_2$ treated as a plain current source (only $g_{m1}$ and $r_{O1}\|r_{O2}$) with otherwise correct algebra. -2 (asserted as fact): $M_2$ read as a diode-connected device or as an NMOS, λ ignored so that the resistive term is dropped without comment while claiming exactness, or a result without Miller multiplication of $C_2$.
