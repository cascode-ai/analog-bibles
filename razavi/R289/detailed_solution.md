# Detailed solution - R289

### Bias and capacitances

The source and body are grounded, and the drain DC voltage is $V_{DD}-I_DR_D=1\ \mathrm V$. Use the long-channel saturation square law to estimate the transconductance. With $C_{ox}=\epsilon_{ox}/t_{ox}$ and $\epsilon_{ox}\simeq3.9\epsilon_0$, the listed $t_{ox}=9$ nm gives $C_{ox}=3.84\ \mathrm{fF/\mu m^2}$, and $\mu_nC_{ox}\simeq134\ \mathrm{\mu A/V^2}$. The given $L$ is effective. Then

$$
g_m=\sqrt{2\mu_nC_{ox}(W/L)I_D}
=\sqrt{2(134\ \mathrm{\mu A/V^2})(100)(1\ \mathrm{mA})}
\simeq 5.18\ \mathrm{mS}.
$$

The overdrive estimate $2I_D/g_m=0.386\ \mathrm V$ is below $V_{DS}=1\ \mathrm V$, consistent with saturation. Use $r_O\simeq1/(\lambda I_D)=10\ \mathrm{k\Omega}$ when retaining the first-order output conductance.

The given gate-drain overlap per width is $C_{GDO}=0.4\ \mathrm{fF/\mu m}$. Use the symmetric overlap approximation $C_{GSO}\simeq C_{GDO}$ for the unlisted source-side value. Saturation gives

$$
C_{GS}=\tfrac23 WLC_{ox}+WC_{GSO}\simeq64+20=84\ \mathrm{fF},\qquad
C_{GD}=WC_{GDO}=20\ \mathrm{fF}.
$$

For junction reverse voltage $V_R$, use the area and sidewall relation below. The drain geometry is unspecified, so take a rectangular diffusion of length $E=1.5\ \mathrm{\mu m}$ as a numerical example.

$$
C_{DB}(V_R)=
\frac{A_d C_J}{(1+V_R/P_B)^{M_J}}+
\frac{P_d C_{JSW}}{(1+V_R/P_B)^{M_{JSW}}},\qquad
A_d=WE,\quad P_d=2(W+E).
$$

Here $A_d=75\ \mathrm{\mu m^2}$ and $P_d=103\ \mathrm{\mu m}$. Thus $C_{DB}(0)=(75)(0.56)+(103)(0.0035)=42.0+0.36\simeq42.4\ \mathrm{fF}$, where the densities are in $\mathrm{fF/\mu m^2}$ and $\mathrm{fF/\mu m}$. At the circuit's $V_R=1\ \mathrm V$ with $P_B=0.9\ \mathrm V$, $M_J=0.45$, and $M_{JSW}=0.2$, the two reduction factors are $(1+1/0.9)^{0.45}\simeq1.400$ and $(1+1/0.9)^{0.2}\simeq1.161$, giving

$$
C_{DB}(1\ \mathrm V)=\frac{42.0\ \mathrm{fF}}{(1+1/0.9)^{0.45}}+\frac{0.36\ \mathrm{fF}}{(1+1/0.9)^{0.2}}\simeq30.0+0.31=30.3\ \mathrm{fF}.
$$

### Two-node transfer function

Let $R$ be the total drain resistance to AC ground and $C_D=C_{DB}$. The drawn small-signal model uses $R=R_D$. With the finite device output resistance it uses $R=R_D\parallel r_O$.

<!-- diagram: diagram-01.cir -->

Use KCL at the gate X and at the output, respectively.

$$
\frac{V_X-V_{in}}{R_S}+sC_{GS}V_X+sC_{GD}(V_X-V_{out})=0,
\quad
g_mV_X+\frac{V_{out}}{R}+sC_DV_{out}+sC_{GD}(V_{out}-V_X)=0.
$$

Eliminate $V_X$ by solving the two equations. The quadratic capacitance product is $(C_{GS}+C_{GD})(C_D+C_{GD})-C_{GD}^2$, because $C_{GD}$ appears in both off-diagonal terms. Normalizing the denominator by its DC value yields

$$
H(s)=\frac{R(sC_{GD}-g_m)}{1+bs+as^2},\qquad
a=R_SR[C_{GS}C_{GD}+(C_{GS}+C_{GD})C_D],
$$

$$
b=R_S[C_{GS}+(1+g_mR)C_{GD}]+R(C_{GD}+C_D),\qquad
s_{1,2}=\frac{-b\pm\sqrt{b^2-4a}}{2a}.
$$

The numerator gives $s_z=+g_m/C_{GD}=+(5.18\ \mathrm{mS})/(20\ \mathrm{fF})=+2.59\times10^{11}\ \mathrm{s^{-1}}$ ($f_z\simeq41.2\ \mathrm{GHz}$). It lies in the right half plane because the capacitor feedforward current and the transistor drain current oppose each other at the output.

### Pole estimates

Using $R=2\ \mathrm{k\Omega}$ and $C_D=42.4\ \mathrm{fF}$ in $a$ and $b$ gives $a\simeq1.22\times10^{-20}\ \mathrm{s^2}$ and $b\simeq4.36\times10^{-10}\ \mathrm{s}$. Applying the same quadratic with the alternative resistance or reverse-biased capacitance ($C_D=30.3\ \mathrm{fF}$, giving $a\simeq9.66\times10^{-21}\ \mathrm{s^2}$, $b\simeq4.12\times10^{-10}\ \mathrm{s}$ for $R=R_D$, and $a\simeq8.05\times10^{-21}\ \mathrm{s^2}$, $b\simeq3.61\times10^{-10}\ \mathrm{s}$ for $R=R_D\parallel r_O$) gives the following signed poles and corresponding frequencies $f_{pk}=|s_k|/(2\pi)$.

| Model | $s_1$ ($\mathrm{s^{-1}}$) | $f_{p1}$ (MHz) | $s_2$ ($\mathrm{s^{-1}}$) | $f_{p2}$ (GHz) |
|---|---:|---:|---:|---:|
| Drawn $R_D=2\ \mathrm{k\Omega}$, zero-bias junction estimate | $-2.46\times10^9$ | 392 | $-3.34\times10^{10}$ | 5.31 |
| Drawn $R_D=2\ \mathrm{k\Omega}$, junction at 1 V reverse bias | $-2.59\times10^9$ | 411 | $-4.00\times10^{10}$ | 6.37 |
| $R_D\parallel r_O=1.67\ \mathrm{k\Omega}$, zero-bias junction estimate | $-2.84\times10^9$ | 452 | $-3.47\times10^{10}$ | 5.52 |
| $R_D\parallel r_O=1.67\ \mathrm{k\Omega}$, junction at 1 V reverse bias | $-2.97\times10^9$ | 473 | $-4.18\times10^{10}$ | 6.66 |

Changing only $R$ or the junction voltage leaves the numerator zero unchanged in this small-signal approximation.
