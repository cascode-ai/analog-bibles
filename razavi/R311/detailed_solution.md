# Detailed solution - R311

### Find the test current

The test source drives the source of $M_2$, which is also the gate of $M_1$. At the drain D of $M_1$, $C_1$ is in parallel with $R_D$.

The output resistance and body effect vanish under $\lambda=\gamma=0$. The ideal current source is open for the test, so the source of $M_2$ draws $I_X=g_{m2}(V_X-V_D)$. At D the incremental drain current of $M_1$ is $g_{m1}V_X$ to ground. KCL gives

$$
(1/R_D+sC_1)V_D=-g_{m1}V_X,\qquad I_X=g_{m2}(V_X-V_D).
$$

Eliminate $V_D$ and form $V_X/I_X$:

$$
Z_X(s)=\frac{1+sR_DC_1}{g_{m2}(K+sR_DC_1)},\qquad K=1+g_{m1}R_D.
$$

### Sketch the magnitude

Factor the impedance as $Z_0(1+s/\omega_z)/(1+s/\omega_p)$, with

$$
Z_0=1/(g_{m2}K),\qquad Z_\infty=1/g_{m2},\qquad
\omega_z=1/(R_DC_1),\qquad \omega_p=K\omega_z .
$$

The ordinate in the sketch is normalized by the low-frequency resistance $Z_0$. Both axes are logarithmic.

$$
\frac{|Z_X(j\omega)|}{Z_0}
=\sqrt{\frac{1+u^2}{1+(u/K)^2}},\qquad
u=\omega/\omega_z,\qquad f=\omega/(2\pi).
$$

Since $K>1$, the magnitude rises continuously from 1 to $K$ on this scale. The zero precedes the pole. The dashed Bode asymptotes have a middle slope of +20 dB per decade. The actual curve turns smoothly at both corners, with normalized magnitude $\sqrt{2/(1+K^{-2})}$ at the zero, $\sqrt K$ at $u=\sqrt K$, and $\sqrt{(1+K^2)/2}$ at the pole. The example uses $K=11$.

![Magnitude looking into the source](/q/R311/solution-impedance.svg)

### Equivalent inductive network

Write $Z_X=Z_0+(Z_\infty-Z_0)s/(s+\omega_p)$. The second term is a resistance $Z_\infty-Z_0$ in parallel with an inductor $L=(Z_\infty-Z_0)/\omega_p$. Thus $L=g_{m1}R_D^2C_1/(g_{m2}K^2)$, approaching $C_1/(g_{m1}g_{m2})$ for large $g_{m1}R_D$.
