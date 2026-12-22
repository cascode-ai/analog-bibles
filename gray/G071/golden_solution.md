# Golden Solution - G071

## Reference answer

For the topology in Fig. 1, both bases are at dc ground, the emitters are tied to the 10 kΩ tail resistor, and $Q_2$'s collector is connected to $+15$ V through $R_C=10 \mathrm{k\Omega}$. With the forward-active hybrid-$\pi$ model and neglecting $r_o$, $r_\mu$, and $r_b$,

$$
I_E=\frac{15-0.7}{2(10 \mathrm{k\Omega})}=0.715 \mathrm{mA},\quad
I_C=\frac{200}{201}I_E=0.711 \mathrm{mA},
$$

$$
g_m=\frac{I_C}{V_T}=27.4 \mathrm{mS},\quad
r_\pi=\frac{\beta_0}{g_m}=7.31 \mathrm{k\Omega},\quad
r_e=\frac{r_\pi}{\beta_0+1}=36.4 \Omega.
$$

The input resistance, voltage gain, and output resistance are

$$
R_i=r_\pi+(\beta_0+1)(R_{\mathrm{TAIL}}\parallel r_e)
=7.31 \mathrm{k\Omega}+201(10 \mathrm{k\Omega}\parallel 36.4 \Omega)
\approx 14.6 \mathrm{k\Omega},
$$

$$
\frac{v_e}{v_i}
=\frac{(\beta_0+1)/r_\pi}{2(\beta_0+1)/r_\pi+1/R_{\mathrm{TAIL}}}
=0.499,
\qquad
\frac{v_o}{v_i}=g_mR_C\frac{v_e}{v_i}\approx +137,
$$

$$
R_o=R_C=10 \mathrm{k\Omega}.
$$

The gain is non-inverting. The dc collector voltage of $Q_2$ is about $7.89$ V, so $V_{CE2}\approx 8.59$ V and the forward-active assumption is consistent.

## Grading notes

+2 points: all three results are correct within the following ranges, $R_i=14\text{--}15.2 \mathrm{k\Omega}$, $v_o/v_i=+132\text{--}+140$, and $R_o=10 \mathrm{k\Omega}$.

+1 point: the gain magnitude is correct but its positive sign is wrong or omitted, while the other two results are correct.

Full credit also allows $I_C\approx  I_E$, giving $g_m\approx 27.5 \mathrm{mS}$, $R_i\approx 2r_\pi\approx 14.5 \mathrm{k\Omega}$, and $v_o/v_i\approx +137.5$.

Deduct 2 points for asserting $v_o/v_i\approx  g_mR_C\approx 274$, a negative common-emitter gain, $R_i=r_\pi$, $R_i\approx (\beta_0+1)R_{\mathrm{TAIL}}\approx 2 \mathrm{M\Omega}$, or an output resistance other than $10 \mathrm{k\Omega}$.
