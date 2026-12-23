# Detailed solution - G188

Remove $R_L$ (since we want the impedance seen by $R_L$), set $v_i=0$, and drive the drain node $d$ with a test voltage $v_x$. With $v_i=0$ and the source grounded, the gate sees $R_S$ to ground in parallel with $C_{gs}$, while $C_{gd}$ connects the gate to the drain where the dependent source $g_mv_{gs}$ also acts. Because $\lambda=0$ ($r_o=\infty$), $\gamma=0$ (and $v_{sb}=0$), and $C_{sb}=C_{db}=0$, these are the only small-signal paths.

### Step 1 — Device parameters

With $W/L_{\text{eff}}=100/1.6=62.5$ and the square law in saturation,

$$
g_m=\sqrt{2k_n'\frac{W}{L_{\text{eff}}}I_D}=\sqrt{2(60\ \mu\mathrm A/\mathrm V^2)(62.5)(0.5\ \mathrm{mA})}=1.94\ \mathrm{mA/V}\quad(1.936\ \mathrm{mA/V}),
$$
$$
g_mR_S=(1.936\ \mathrm{mA/V})(10\ \mathrm{k\Omega})=19.4\quad(19.36),
$$
$$
C_{gs}=\tfrac23(100\ \mu\mathrm m)(1.6\ \mu\mathrm m)(0.7\ \mathrm{fF/\mu m^2})=74.7\ \mathrm{fF}\quad(74.67\ \mathrm{fF}),\qquad C_{gd}=14\ \mathrm{fF}.
$$

### Step 2 — Output impedance

Let $Z_1=R_S\parallel(1/sC_{gs})$. The test current flows through $C_{gd}$ into $Z_1$, so the gate voltage is $v_{gs}=v_x\,sC_{gd}Z_1/(1+sC_{gd}Z_1)$, and the drain test current is $i_x=v_{gs}/Z_1+g_mv_{gs}$:

$$
Y_o(s)=\frac{i_x}{v_x}=\frac{sC_{gd}(1+g_mZ_1)}{1+sC_{gd}Z_1}.
$$

Substituting $Z_1=R_S/(1+sR_SC_{gs})$ and inverting,

$$
Z_o(s)=\frac{1+sR_S(C_{gs}+C_{gd})}{sC_{gd}\,(1+g_mR_S+sR_SC_{gs})} .
$$

### Step 3 — Equivalent circuit and break frequencies

Separating the high-frequency capacitive term in $Y_o(s)$ by polynomial division gives

$$
Y_o(s)=\frac{sC_{gd}\,(1+g_mR_S+sR_SC_{gs})}{1+sR_S(C_{gs}+C_{gd})}
=sC_{gd}\left[\frac{C_{gs}}{C_{gs}+C_{gd}}+\frac{1+g_mR_S-\dfrac{C_{gs}}{C_{gs}+C_{gd}}}{1+sR_S(C_{gs}+C_{gd})}\right]
=sC_\infty+\frac{sC_x}{1+sR_xC_x},
$$

which represents a capacitor $C_\infty$ in parallel with a series $R_x$–$C_x$ branch (using unrounded intermediate values):

$$
C_\infty=\frac{C_{gd}C_{gs}}{C_{gs}+C_{gd}}=11.8\ \mathrm{fF},\qquad
C_x=C_{gd}\left[1+g_mR_S-\frac{C_{gs}}{C_{gs}+C_{gd}}\right]=273\ \mathrm{fF},
$$
$$
R_x=\frac{R_S(C_{gs}+C_{gd})}{C_x}=3.24\ \mathrm{k\Omega}\qquad\left(\approx\frac{C_{gs}+C_{gd}}{g_mC_{gd}}=3.27\ \mathrm{k\Omega}\right).
$$

<!-- diagram: diagram-01.cir -->

The drain node $d$ connects to ground through $C_\infty$, and in parallel through $R_x$ in series with $C_x$. At low frequency the impedance is the Miller-type capacitance

$$
C_{\text{lf}}=C_\infty+C_x=C_{gd}(1+g_mR_S)=(14\ \mathrm{fF})(20.36)=285\ \mathrm{fF}.
$$

The zero of $Z_o(s)$ is at $\omega_z=1/[R_S(C_{gs}+C_{gd})]=1.13\times10^9$ rad/s ($180$ MHz) and the nonzero pole is at $\omega_p=(1+g_mR_S)/(R_SC_{gs})=2.73\times10^{10}$ rad/s ($4.34$ GHz), both above $100$ MHz. Between $\omega_z$ and $\omega_p$, the Bode magnitude asymptote levels off at the mid-frequency resistive plateau

$$
R_{\text{plat}}=\frac{1}{\omega_z C_{\text{lf}}}=\frac{R_S(C_{gs}+C_{gd})}{C_{gd}(1+g_mR_S)}=R_x\frac{C_x}{C_\infty+C_x}=3.11\ \mathrm{k\Omega}.
$$

### Step 4 — Magnitude from 1 kHz to 100 MHz

Below the zero, $|Z_o|\approx1/(2\pi f\cdot285\ \mathrm{fF})$; at 1 kHz this is $1/[2\pi(10^3\ \mathrm{Hz})(285.1\ \mathrm{fF})]=558$ MΩ.

| $f$ | 1 kHz | 100 kHz | 1 MHz | 10 MHz | 100 MHz |
|---|---|---|---|---|---|
| $\lvert Z_o\rvert$ | 558 MΩ | 5.58 MΩ | 558 kΩ | 55.9 kΩ | 6.39 kΩ |

![Output impedance magnitude of the common-source stage: a −20 dB/decade line of a 285-fF capacitance from 558 MΩ at 1 kHz to 6.4 kΩ at 100 MHz](/q/G188/solution-curves.svg)

Over the whole range $|Z_o|$ is essentially that of the 285-fF capacitor, a −20 dB/decade line. At 100 MHz the exact value, 6.39 kΩ (≈ 6.4 kΩ), lies slightly above the 5.58-kΩ (≈ 5.6-kΩ) asymptote because the curve begins to bend toward the 3.11-kΩ (≈ 3.1-kΩ) plateau that sets in above the 180-MHz zero. Compared with a typical bipolar stage at the same bias current, the MOS stage has a much smaller total gate capacitance $C_{gs}+C_{gd}$ (88.7 fF), so even without $r_\pi$ loading $R_S$ the 180-MHz zero and resistive plateau lie above the plotted range.
