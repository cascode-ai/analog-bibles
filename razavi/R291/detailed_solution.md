# Detailed solution - R291

### Small-signal model and sizing assumptions

The NMOS source and bulk are grounded. The PMOS source and bulk are at the supply, and its gate is held by the bias source. These three nodes are AC grounds for the PMOS, so the two devices both contribute drain conductance. The PMOS transconductance source has no signal drive. Its $C_{GD2}$ and $C_{DB2}$ appear from the output to AC ground, while its gate-source capacitor has zero signal voltage. The NMOS $C_{GD1}$ still bridges gate and output.

Use the saturation square law for the bias and $r_{Oi}\simeq1/(\lambda_i I_D)$ for the first-order channel conductance. Here $C_{ox}=\epsilon_{ox}/t_{ox}\simeq3.84\ \mathrm{fF/\mu m^2}$, $\mu_nC_{ox}\simeq134\ \mathrm{\mu A/V^2}$ and $\mu_pC_{ox}\simeq38.4\ \mathrm{\mu A/V^2}$. Thus

$$
g_{m1}=\sqrt{2\mu_nC_{ox}(W/L)_1 I_D}\simeq5.18\ \mathrm{mS},\quad
R_{out}=r_{O1}\parallel r_{O2}=(10\ \mathrm{k\Omega})\parallel(5\ \mathrm{k\Omega})\simeq3.33\ \mathrm{k\Omega}.
$$

At the upper output limit the PMOS saturation boundary gives $V_{ov,2}=3.0-2.6=0.40$ V. The saturation square law gives $(W/L)_2=2I_D/(\mu_p C_{ox}V_{ov,2}^2)\simeq326$. An aspect ratio alone leaves $W_2$ undetermined. For the capacitance example choose $L_2=0.5\ \mathrm{\mu m}$, hence $W_2\simeq163\ \mathrm{\mu m}$.

### Capacitances and bias dependence

Use the saturation expressions $C_{GS1}=\tfrac23W_1 L_1 C_{ox}+W_1 C_{GSO1}$, $C_{GDi}=W_i C_{GDOi}$. Approximate the unlisted source overlap by $C_{GSO1}=C_{GDO1}$. The values are

$$
C_{GS1}\simeq64+20=84\ \mathrm{fF},\qquad C_{GD1}=20\ \mathrm{fF},\qquad
C_{GD2}\simeq(163\ \mathrm{\mu m})(0.3\ \mathrm{fF/\mu m})=48.9\ \mathrm{fF}.
$$

Use a rectangular drain diffusion with length $E=1.5\ \mathrm{\mu m}$ for each transistor as an illustrative geometry. The voltage-dependent junction capacitance is

$$
C_{DB}(V_R)=
\frac{A_d C_J}{(1+V_R/P_B)^{M_J}}+
\frac{P_d C_{JSW}}{(1+V_R/P_B)^{M_{JSW}}},\qquad
A_d=WE,\quad P_d=2(W+E).
$$

The NMOS and PMOS reverse voltages are $V_{R1}=V_{out,Q}$ and $V_{R2}=V_{DD}-V_{out,Q}$, respectively (so $V_{R1}+V_{R2}=V_{DD}=3\ \mathrm V$ whenever both devices are saturated). Using zero-bias values first, the NMOS example gives $C_{DB1}(0)=(75)(0.56)+(103)(0.0035)=42.0+0.36\simeq42.4\ \mathrm{fF}$, where the area and sidewall densities are in $\mathrm{fF/\mu m^2}$ and $\mathrm{fF/\mu m}$. For the PMOS ($A_{d2}=244.5\ \mathrm{\mu m^2}$, $P_{d2}=329\ \mathrm{\mu m}$), the same formula gives $C_{DB2}(0)\simeq(163)(1.5)(0.94)+2(164.5)(0.0032)=229.8+1.05\simeq231\ \mathrm{fF}$. Therefore the total output-to-ground capacitance is $C_{out}=C_{DB1}+C_{DB2}+C_{GD2}\simeq42.4+231+48.9\simeq322\ \mathrm{fF}$.

As a saturated bias example at $V_{out,Q}=1.5\ \mathrm V$, both devices are saturated since $V_{ov,1}=2I_D/g_{m1}\simeq0.386\ \mathrm V$ and $V_{ov,2}=0.40\ \mathrm V$. Here $V_{R1}=V_{R2}=1.5\ \mathrm V$ and $1+V_R/P_B=1+1.5/0.9=2.667$, so

$$
\begin{aligned}
C_{DB1}(1.5\ \mathrm V)&=\frac{42.0\ \mathrm{fF}}{2.667^{0.45}}+\frac{0.36\ \mathrm{fF}}{2.667^{0.2}}\simeq27.0+0.30=27.3\ \mathrm{fF},\\
C_{DB2}(1.5\ \mathrm V)&=\frac{229.8\ \mathrm{fF}}{2.667^{0.5}}+\frac{1.05\ \mathrm{fF}}{2.667^{0.3}}\simeq140.7+0.78=141.5\ \mathrm{fF},
\end{aligned}
$$

yielding $C_{out}(1.5\ \mathrm V)=27.3+141.5+48.9\simeq218\ \mathrm{fF}$.

### Transfer function, poles and zero

In the small-signal equivalent circuit below, the lumped output branch has resistance $R_{out}=r_{O1}\parallel r_{O2}$ and capacitance $C_{out}=C_{DB1}+C_{DB2}+C_{GD2}$. For brevity in the equations, abbreviate $g_m=g_{m1}$, $C_{GS}=C_{GS1}$, and $C_{GD}=C_{GD1}$.

<!-- diagram: diagram-01.cir -->

KCL at X and at the output gives

$$
\frac{V_X-V_{in}}{R_S}+sC_{GS}V_X+sC_{GD}(V_X-V_{out})=0,
\quad
g_mV_X+\frac{V_{out}}{R_{out}}+sC_{out}V_{out}+sC_{GD}(V_{out}-V_X)=0.
$$

Eliminating $V_X$ and normalizing the determinant by its DC value gives

$$
H(s)=\frac{R_{out}(sC_{GD}-g_m)}{1+bs+as^2},\qquad
a=R_SR_{out}[C_{GS}C_{GD}+(C_{GS}+C_{GD})C_{out}],
$$

$$
b=R_S[C_{GS}+(1+g_mR_{out})C_{GD}]+R_{out}(C_{GD}+C_{out}),\qquad
s_{1,2}=\frac{-b\pm\sqrt{b^2-4a}}{2a}.
$$

For the zero-bias example ($C_{out}\simeq322\ \mathrm{fF}$), substitution gives $a\simeq1.17\times10^{-19}\ \mathrm{s^2}$ and $b\simeq1.59\times10^{-9}\ \mathrm{s}$, yielding the left-half-plane poles $-6.61\times10^8$ and $-1.29\times10^{10}\ \mathrm{s^{-1}}$ (105 MHz and 2.05 GHz). Substituting the $V_{out,Q}=1.5\ \mathrm V$ reverse-bias capacitance ($C_{out}\simeq218\ \mathrm{fF}$) while keeping the first-order conductances gives $a\simeq8.12\times10^{-20}\ \mathrm{s^2}$ and $b\simeq1.24\times10^{-9}\ \mathrm{s}$, yielding poles at $-8.53\times10^8$ and $-1.45\times10^{10}\ \mathrm{s^{-1}}$ (136 MHz and 2.30 GHz). In both cases the numerator zero is $s_z=+g_m/C_{GD}=+(5.18\ \mathrm{mS})/(20\ \mathrm{fF})\simeq+2.59\times10^{11}\ \mathrm{s^{-1}}$ ($f_z\simeq41.2\ \mathrm{GHz}$), in the right half plane.

If both $\lambda$ values are set to zero, divide the denominator by $R_{out}$ before taking $R_{out}\to\infty$. Its constant term vanishes (putting $s_1=0$) and the nonzero pole becomes $-[R_Sg_mC_{GD}+C_{GD}+C_{out}]/[R_S(C_{GS}C_{GD}+(C_{GS}+C_{GD})C_{out})]$. This gives about $-1.27\times10^{10}\ \mathrm{s^{-1}}$ (2.02 GHz) for $C_{out}\simeq322\ \mathrm{fF}$ and about $-1.40\times10^{10}\ \mathrm{s^{-1}}$ (2.24 GHz) for $C_{out}\simeq218\ \mathrm{fF}$.
