# Detailed solution - G071

The circuit in Fig. 1 has $Q_1$'s collector at $+15$ V, $Q_2$'s collector connected to $+15$ V through $R_C=10 \mathrm{k\Omega}$, both emitters tied to one node, and $Q_2$'s base grounded. The dc value of $v_i$ is zero, so $Q_1$'s base is also at ground. Use the forward-active hybrid-$\pi$ model and neglect $r_o$, $r_\mu$, and $r_b$.

### 1. DC bias and small-signal parameters

The common emitter node is approximately

$$
V_E=-V_{BE(\mathrm{on})}=-0.7 \mathrm V.
$$

The tail current and the current in each transistor are therefore

$$
I_{\mathrm{TAIL}}=\frac{(-0.7)-(-15)}{10 \mathrm{k\Omega}}
=1.43 \mathrm{mA},
\qquad
I_E=\frac{I_{\mathrm{TAIL}}}{2}=0.715 \mathrm{mA}.
$$

Using the stated $\beta_F=\beta_0=200$,

$$
I_C=\frac{\beta_0}{\beta_0+1}I_E
=\frac{200}{201}(0.715 \mathrm{mA})
=0.711 \mathrm{mA},
$$

$$
g_m=\frac{I_C}{V_T}
=\frac{0.711 \mathrm{mA}}{26 \mathrm{mV}}
=27.4 \mathrm{mS},
\qquad
r_\pi=\frac{\beta_0}{g_m}=7.31 \mathrm{k\Omega}.
$$

For later use, the resistance looking into the emitter of $Q_2$, whose base is at ac ground, is

$$
r_e=\frac{r_\pi}{\beta_0+1}=36.4 \Omega.
$$

As a bias check,

$$
V_{C2}=15-(0.711 \mathrm{mA})(10 \mathrm{k\Omega})
=7.89 \mathrm V,
\qquad
V_{CE2}=V_{C2}-V_E=8.59 \mathrm V.
$$

Thus $Q_2$ is comfortably in forward-active operation.

### 2. Overall input resistance

At the common emitter node, $Q_1$ sees the parallel load

$$
R_L=R_{\mathrm{TAIL}}\parallel r_{e2}
=10 \mathrm{k\Omega}\parallel 36.4 \Omega.
$$

An emitter load is reflected to the base of $Q_1$ by $\beta_0+1$. Consequently,

$$
R_i=r_{\pi1}+(\beta_0+1)R_L
$$

and, numerically,

$$
R_i=7.31 \mathrm{k\Omega}
+201(10 \mathrm{k\Omega}\parallel 36.4 \Omega)
\approx 7.31 \mathrm{k\Omega}+7.28 \mathrm{k\Omega}
=\boxed{14.6 \mathrm{k\Omega}}.
$$

The low emitter resistance of grounded-base $Q_2$ dominates the parallel load, which is why the result is close to $2r_\pi$, rather than close to $(\beta_0+1)R_{\mathrm{TAIL}}$.

### 3. Voltage gain

Let $v_e$ be the small-signal voltage of the common emitter node. The $Q_1$ emitter current entering the node is

$$
i_{e1}=\frac{\beta_0+1}{r_\pi}(v_i-v_e).
$$

The currents leaving through $Q_2$ and the tail resistor are

$$
i_{e2}=\frac{\beta_0+1}{r_\pi}v_e,
\qquad
i_{\mathrm{TAIL,ac}}=\frac{v_e}{R_{\mathrm{TAIL}}}.
$$

Applying KCL gives

$$
\frac{\beta_0+1}{r_\pi}(v_i-v_e)
=
\frac{\beta_0+1}{r_\pi}v_e+\frac{v_e}{R_{\mathrm{TAIL}}},
$$

so

$$
\frac{v_e}{v_i}
=
\frac{(\beta_0+1)/r_\pi}
{2(\beta_0+1)/r_\pi+1/R_{\mathrm{TAIL}}}
=
\frac{27.50 \mathrm{mS}}
{55.00 \mathrm{mS}+0.100 \mathrm{mS}}
=0.4991.
$$

For $Q_2$, its base is ac grounded, hence $v_{be2}=-v_e$. Its collector-current signal is

$$
i_{c2}=g_mv_{be2}=-g_mv_e.
$$

The supply is ac ground, so the output voltage at the collector is

$$
v_o=-i_{c2}R_C=g_mR_Cv_e.
$$

Therefore,

$$
\frac{v_o}{v_i}
=g_mR_C\frac{v_e}{v_i}
=(27.4 \mathrm{mS})(10 \mathrm{k\Omega})(0.4991)
\approx\boxed{+137}.
$$

The gain is positive because increasing $v_i$ raises $v_e$, reduces $Q_2$'s collector current, and raises its collector voltage $v_o$.

### 4. Output resistance

Set $v_i=0$, so the input source and $Q_1$'s base are ac grounded. With $r_o$ neglected, $Q_2$'s collector current source has no dependence on collector voltage. Looking into the output therefore sees only $R_C$ to ac ground:

$$
\boxed{R_o=R_C=10 \mathrm{k\Omega}}.
$$
