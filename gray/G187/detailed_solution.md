# Detailed solution - G187

Derive the output impedance once for a general source resistance, by driving the collector with a test voltage $v_x$ ($v_i=0$), then specialize to $R_S=0$ and $R_S=\infty$. With $v_i=0$, $R_S+r_b$ appears in parallel with $r_\pi$ between the internal base $b'$ and ground; $C_\mu$ connects $b'$ to the collector, where the $g_m$ source also acts. Since $r_o=\infty$ and $C_{cs}=0$, these are the only paths.

### Step 1 — Small-signal parameters

$$
g_m=\frac{I_C}{V_T}=\frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}}=19.2\ \mathrm{mA/V},\qquad
r_\pi=\frac{\beta}{g_m}=10.4\ \mathrm{k\Omega},
$$

and from $\omega_T=g_m/(C_\pi+C_\mu)=2\pi(500\ \mathrm{MHz})$, $C_\pi+C_\mu=6.12$ pF, so $C_\pi=5.82$ pF.

### Step 2 — General output impedance and equivalent circuit

Let $R=(R_S+r_b)\parallel r_\pi$ and $Z_1=R\parallel(1/sC_\pi)$. Applying $v_x$ at the collector drives the divider formed by $C_\mu$ and $Z_1$, giving $v_1=v_x\,sC_\mu Z_1/(1+sC_\mu Z_1)$ at $b'$; the collector test current is $i_x=i_\mu+g_mv_1=v_1/Z_1+g_mv_1$. Hence

$$
Y_o=\frac{sC_\mu(1+g_mZ_1)}{1+sC_\mu Z_1},\qquad
Z_o(s)=\frac{1+sR(C_\pi+C_\mu)}{sC_\mu\,(1+g_mR+sRC_\pi)}=\frac{1+s/\omega_z}{sC_{\mathrm{lf}}\,(1+s/\omega_p)} ,
$$

where the low-frequency capacitance is $C_{\mathrm{lf}}=C_\mu(1+g_mR)$ (Miller-multiplied $C_\mu$), the zero is $\omega_z=1/[R(C_\pi+C_\mu)]$, and the pole is $\omega_p=(1+g_mR)/(RC_\pi)$.

Splitting $Y_o=sC_\mu\bigl[\tfrac{C_\pi}{C_\pi+C_\mu}+\tfrac{1+g_mR-C_\pi/(C_\pi+C_\mu)}{1+sR(C_\pi+C_\mu)}\bigr]$ shows that $Z_o$ is exactly a capacitor $C_\infty$ in parallel with a series $R_x$–$C_x$ branch (Foster II form):

$$
C_\infty=\frac{C_\mu C_\pi}{C_\pi+C_\mu}=0.285\ \mathrm{pF},\qquad
C_x=C_\mu\Bigl[1+g_mR-\frac{C_\pi}{C_\pi+C_\mu}\Bigr]=C_{\mathrm{lf}}-C_\infty,\qquad
R_x=\frac{R(C_\pi+C_\mu)}{C_x}.
$$

<!-- diagram: diagram-01.cir -->

The collector node connects to ground through $C_\infty$, and in parallel through $R_x$ in series with $C_x$. Above $\omega_z = 1/(R_x C_x)$, the $R_x$–$C_x$ branch becomes resistive ($R_x$), while $C_\infty$ remains in parallel; thus the Bode mid-frequency asymptote of $|Z_o|$ between $\omega_z$ and $\omega_p$ is

$$
R_{\mathrm{mid}}=\frac{1}{\omega_z C_{\mathrm{lf}}}=\frac{R(C_\pi+C_\mu)}{C_\mu(1+g_mR)}=R_x\frac{C_x}{C_x+C_\infty}=\frac{g_mR}{1+g_mR}\frac{C_\pi+C_\mu}{g_mC_\mu}.
$$

Notice that $R_{\mathrm{mid}} \approx R_x \approx (C_\pi+C_\mu)/(g_mC_\mu)=1.06\ \mathrm{k\Omega}$ when $g_mR\gg1$ ($C_\infty\ll C_x$), whereas for moderate $g_mR$ the shunting effect of $C_\infty$ pulls $R_{\mathrm{mid}}$ noticeably below $R_x$. (Equivalently, a Foster-I partial-fraction split gives $C_{\mathrm{lf}}$ in series with $R_p\parallel C_p$, where $R_p = R_{\mathrm{mid}}\,C_x/(C_x+C_\infty)$ and $C_p = C_\infty(C_x+C_\infty)/C_x$.) The pole $\omega_p$ lies above 500 MHz in both cases, and only $R$ changes between the two cases.

### Step 3 — Case (1): $R_S=0$

$R=r_b\parallel r_\pi=300\ \Omega\parallel10.4\ \mathrm{k\Omega}=292\ \Omega$ and $g_mR=5.61$:

$$
C_{\mathrm{lf}}=C_\mu(1+g_mR)=(0.3\ \mathrm{pF})(6.61)=1.98\ \mathrm{pF},\qquad C_x=1.70\ \mathrm{pF},\qquad R_x=1.05\ \mathrm{k\Omega},
$$

zero at $\omega_z=1/[(292\ \Omega)(6.12\ \mathrm{pF})]=5.60\times10^8$ rad/s ($f_z=89.2$ MHz), pole at $\omega_p=3.89\times10^9$ rad/s ($f_p=620$ MHz). Because $g_mR=5.61$ is moderate ($C_\infty$ is 14.4% of $C_{\mathrm{lf}}$ and $f_p/f_z=6.95$), the Bode mid-frequency asymptote between $f_z$ and $f_p$ is $R_{\mathrm{mid}}=1/(\omega_z C_{\mathrm{lf}})=900\ \Omega$ (15% below $R_x=1.05\ \mathrm{k\Omega}$). In the alternative Foster-I form, $C_{\mathrm{lf}}=1.98$ pF is in series with $R_p=771\ \Omega\parallel C_p=0.333$ pF.

### Step 4 — Case (2): $R_S=\infty$

$R=r_\pi=10.4$ kΩ and $g_mR=\beta=200$:

$$
C_{\mathrm{lf}}=C_\mu(1+\beta)=(0.3\ \mathrm{pF})(201)=60.3\ \mathrm{pF},\qquad C_x=60.0\ \mathrm{pF},\qquad R_x=1.06\ \mathrm{k\Omega},
$$

zero at $\omega_z=1/[r_\pi(C_\pi+C_\mu)]=1.57\times10^7$ rad/s ($f_z=2.50$ MHz), pole at $\omega_p=(1+\beta)/(r_\pi C_\pi)=3.32\times10^9$ rad/s ($f_p=528$ MHz). Here $g_mR=200\gg1$ ($C_\infty/C_{\mathrm{lf}}=0.47\%$, $f_p/f_z=211$), so the Bode mid-frequency plateau $R_{\mathrm{mid}}=1.056\ \mathrm{k\Omega}\approx1.06\ \mathrm{k\Omega}$ virtually coincides with $R_x$ (and Foster I gives $R_p=1.05\ \mathrm{k\Omega}\parallel C_p=0.287$ pF).

### Step 5 — Magnitude plots

| $f$ | 1 kHz | 100 kHz | 1 MHz | 10 MHz | 100 MHz |
|---|---|---|---|---|---|
| $\lvert Z_o\rvert$, $R_S=0$ | 80.3 MΩ | 803 kΩ | 80.3 kΩ | 8.08 kΩ | 1.19 kΩ |
| $\lvert Z_o\rvert$, $R_S=\infty$ | 2.64 MΩ | 26.4 kΩ | 2.84 kΩ | 1.09 kΩ | 1.04 kΩ |

For example, at 1 kHz with $R_S=0$, $|Z_o|\approx1/[2\pi(1\ \mathrm{kHz})(1.98\ \mathrm{pF})]=80.3$ MΩ (computed with unrounded intermediate values).

![Output impedance magnitudes for RS = 0 and RS = infinity: capacitive lines of 1.98 pF and 60.3 pF breaking near 89 MHz and 2.5 MHz, with the RS = infinity curve flattening onto a 1.06-kΩ plateau and the RS = 0 curve reaching 1.19 kΩ at 100 MHz](/q/G187/solution-curves.svg)

Both curves fall at −20 dB/decade at low frequency. For $R_S=\infty$ the full $\beta$ multiplies $C_\mu$ ($60.3$ pF), and the curve breaks near 2.50 MHz onto a wide flat plateau at $R_{\mathrm{mid}}\approx1.06$ kΩ ($1.09$ kΩ at 10 MHz, $1.04$ kΩ at 100 MHz). For $R_S=0$ the Miller capacitance is 30 times smaller ($1.98$ pF), so the curve lies 30 times higher and only begins to bend near $f_z=89.2$ MHz ($1.19$ kΩ at 100 MHz); although its Foster-II branch resistor $R_x=1.05$ kΩ is nearly the same, $C_\infty$ lowers its Bode mid-frequency asymptote above 89 MHz to $900\ \Omega$, so it does not level off at 1.06 kΩ. With $r_o=\infty$, neither case has a resistive limit at low frequency.
