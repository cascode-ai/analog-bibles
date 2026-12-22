# Golden Solution - G057

## Reference answer

The input is at the emitter, the base is grounded, and the collector connects to AC ground through $R_C$. In the forward-active small-signal model with $r_b$ and $r_o$ neglected, $v_{be}=-v_i$, where $v_i$ is the emitter voltage. At the bias point,
$$
g_m=\frac{I_C}{V_T}
=\frac{250\ \mu\mathrm A}{26\ \mathrm{mV}}
\approx 9.62\ \mathrm{mA/V},\qquad r_\pi=\frac{\beta_0}{g_m}.
$$

Looking into the emitter, the input conductance is $g_m+1/r_\pi$. Thus
$$
R_i=\frac{1}{g_m+1/r_\pi}
=\frac{\beta_0}{\beta_0+1}\frac{V_T}{I_C}
=\frac{200}{201}\frac{26\ \mathrm{mV}}{250\ \mu\mathrm A}
\approx 103.5\ \Omega.
$$

With $v_o=0$, $R_C$ carries zero signal current. The current $i_o$ delivered to the external short is the negative of the signal current entering the collector, so $i_o=-g_mv_{be}=g_mv_i$. Then $G_m=\left.i_o/v_i\right|_{v_o=0}=g_m\approx 9.62\ \mathrm{mA/V}$.

With $v_i=0$, $v_{be}=0$ and the controlled-source current vanishes. The collector sees only $R_C$ to AC ground, so $R_o=R_C=10\ \mathrm{k\Omega}$.

## Grading notes

- +2 for $R_i\approx 104\ \Omega$ (100–106 Ω, with $1/g_m=104\ \Omega$ accepted), $G_m\approx 9.6\ \mathrm{mA/V}$, and $R_o=10\ \mathrm{k\Omega}$. $G_m=-g_m\approx-9.6\ \mathrm{mA/V}$ is equivalent when $i_o$ is stated as entering the collector, and also earns +2.
- +1 if two results are correct and the third uses the correct expression with only an arithmetic or unit-conversion slip, or if the only error is the sign of $G_m$: $-g_m$ given without a stated current direction, or a sign that contradicts the stated direction.
- 0 if two results are correct and the third is missing or uses an incorrect expression not listed under −2.
- −2 for asserting as fact that $R_i=r_\pi$ (20.8 kΩ) or $R_i=(\beta_0+1)/g_m$, that $G_m=\alpha_0g_m/\beta_0$ or a similar expression (where $\alpha_0=\beta_0/(\beta_0+1)$), or that $R_o$ differs from $R_C$ with $r_o$ neglected.
