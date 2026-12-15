# Detailed solution - R312

### Find the test current

The test source drives the drain of $M_1$ and the gate of $M_2$. The source S of $M_2$ is the gate of $M_1$ and is shunted by $C_1$.

<!-- diagram: diagram-01.cir -->

With $\lambda=\gamma=0$ and the ideal current source open, the follower supplies the current into $C_1$ at S. At X the test current supplies $R_D$ and the controlled drain current of $M_1$. Thus

$$
(g_{m2}+sC_1)V_S=g_{m2}V_X,\qquad I_X=\frac{V_X}{R_D}+g_{m1}V_S.
$$

Eliminate $V_S$ and form $V_X/I_X$:

$$
Z_X(s)=R_D\,\frac{g_{m2}+sC_1}{g_{m2}K+sC_1},\qquad K=1+g_{m1}R_D.
$$

### Sketch the magnitude

Factor the impedance as $Z_0(1+s/\omega_z)/(1+s/\omega_p)$, with

$$
Z_0=R_D/K,\qquad Z_\infty=R_D,\qquad
\omega_z=g_{m2}/C_1,\qquad \omega_p=K\omega_z .
$$

The ordinate in the sketch is normalized by the low-frequency resistance $Z_0$. Both axes are logarithmic.

$$
\frac{|Z_X(j\omega)|}{Z_0}
=\sqrt{\frac{1+u^2}{1+(u/K)^2}},\qquad
u=\omega/\omega_z,\qquad f=\omega/(2\pi).
$$

Since $K>1$, the magnitude rises continuously from 1 to $K$ on this scale. The zero precedes the pole. The dashed Bode asymptotes have a middle slope of +20 dB per decade. The actual curve turns smoothly at both corners, with normalized magnitude $\sqrt{2/(1+K^{-2})}$ at the zero, $\sqrt K$ at $u=\sqrt K$, and $\sqrt{(1+K^2)/2}$ at the pole. The example uses $K=11$.

![Magnitude looking into the drain](/q/R312/solution-impedance.svg)

### Equivalent inductive network

The admittance is $1/R_D+g_{m1}g_{m2}/(g_{m2}+sC_1)$. The second term is the admittance of a series resistance $1/g_{m1}$ and inductance $L=C_1/(g_{m1}g_{m2})$. This branch is in parallel with $R_D$.

<!-- diagram: diagram-02.cir -->
