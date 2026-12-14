# Golden Solution - R289

## Reference answer

Using an illustrative rectangular drain diffusion length $E=1.5\ \mu\mathrm m$ and zero-bias junction capacitance, the left-half-plane poles for the drawn circuit are $-2.46\times10^9$ and $-3.34\times10^{10}\ \mathrm{s^{-1}}$ (392 MHz and 5.31 GHz). Including $r_O\simeq1/(\lambda I_D)$ gives $-2.84\times10^9$ and $-3.47\times10^{10}\ \mathrm{s^{-1}}$. The right-half-plane zero is $s_z=g_m/C_{GD}=+2.59\times10^{11}\ \mathrm{s^{-1}}$ (41.2 GHz).

The square-law estimate is $g_m=\sqrt{2\mu_nC_{ox}(W/L)I_D}\simeq5.18$ mS. Using $C_{GS}=\tfrac23WLC_{ox}+WC_{GSO}$ with symmetric overlap and $C_{GD}=WC_{GDO}$ gives 84 and 20 fF. The estimated junction capacitance is $C_D=WEC_J+2(W+E)C_{JSW}=42.4$ fF. The two-node denominator $1+bs+as^2$ uses $a=R_SR[C_{GS}C_{GD}+(C_{GS}+C_{GD})C_D]$ and $b=R_S[C_{GS}+(1+g_mR)C_{GD}]+R(C_{GD}+C_D)$, with $R=R_D$ or $R_D\parallel r_O$.

At the actual $1$ V junction reverse bias, the same assumed geometry gives $C_D\simeq30.3$ fF. With the drawn $R_D$ alone, the poles are $-2.59\times10^9$ and $-4.00\times10^{10}\ \mathrm{s^{-1}}$ (about 411 MHz and 6.37 GHz); with finite $r_O$ and the same $g_m$ estimate, they are $-2.97\times10^9$ and $-4.18\times10^{10}\ \mathrm{s^{-1}}$ (about 473 MHz and 6.66 GHz). The drain area and perimeter fix the exact numerical pole locations.

## Grading notes

+2: capacitances computed correctly ($C_{GS}\approx 84$ fF with symmetric overlap, or $\approx 64$ fF if zero source overlap is stated; $C_{GD}=20$ fF; $C_{DB}\approx 42$ fF at zero bias or $\approx 30.3$ fF at the actual $V_{DB}=1$ V reverse bias using Table 2.1's `PB`, `MJ`, `MJSW`, or consistent with another stated drain diffusion geometry), two poles within ±15% of the matching model set (zero-bias: $\approx 392$ MHz and $\approx 5.3$ GHz without $r_O$, or $\approx 453$ MHz and $\approx 5.5$ GHz with $r_O$; 1 V reverse-bias: $\approx 411$ MHz and $\approx 6.37$ GHz without $r_O$, or $\approx 473$ MHz and $\approx 6.66$ GHz with $r_O$; dominant-pole approximations accepted), and the zero $+g_m/C_{GD}\approx 41$ GHz identified as right-half-plane. +1: poles right, zero value right but its RHP location not stated (or vice versa), or one capacitance slightly off with the method right. 0: only Miller nodal estimates ($\approx 0.51$ GHz and $\approx 1.24$ GHz) given as the poles, or poles right and zero missing. -2 (asserted as fact): left-half-plane zero, zero at $g_m/C_{GS}$, Miller effect omitted so that the dominant pole is several GHz, or only one pole claimed for this circuit.
