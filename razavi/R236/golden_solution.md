# Golden Solution - R236

## Reference answer

A 1 V change at $P$ produces about $11.6\ \mathrm{mV}$ at $Y$ in the same direction, using the linearized saturation model near $I_{out}\approx I_{REF}$.

$$
\frac{\Delta V_Y}{\Delta V_P}
=\frac{1/r_{O3}}{g_{m3}+1/r_{O3}+1/r_{O2}}
\approx\frac{1}{2+g_{m3}r_{O3}}.
$$
Use $g_{m3}\approx\sqrt{2\mu_nC_{ox}(W/L)I_{REF}}=2.54\ \mathrm{mS}$ and $r_{O2}\approx r_{O3}\approx1/(\lambda I_{REF})=33.3\ \mathrm{k}\Omega$.

## Grading notes

- +2: $|\Delta V_Y|=10$–13 mV, approximately $|\Delta V_P|/(g_{m3}r_{O3})$, with $g_m\approx2.5\ \mathrm{mS}$ and $r_O\approx33\ \mathrm{k}\Omega$.
- +1: Correct expression with a numerical slip, for example 8–16 mV.
- 0: Correct attenuation mechanism but $r_O$ or $g_m$ wrong by a large factor.
- -2 if asserted as fact: Gives 1 V, 0.5 V, exactly zero, or attenuation by $(g_mr_O)^2$ (about 0.1 mV).
