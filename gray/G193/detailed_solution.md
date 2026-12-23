# Detailed solution - G193

Use the hybrid-π model with the base at ac ground through $r_b$ and the collector shorted ($R_L=0$). Because the input is an ideal current source, KCL at the emitter alone fixes the base-emitter voltage, and in the standard first-order model (neglecting $C_\mu$ feedthrough into the collector short) the collector current follows directly from the controlled source. With $R_L=0$, $C_\mu$ cannot form the usual output pole ($1/R_LC_\mu\to\infty$), so $C_\pi$ sets the bandwidth. The effect of the $r_b$–$C_\mu$ feedthrough path is quantified in Step 4.

### Step 1 — Small-signal parameters

With $\beta_0=\beta=100$:

$$
g_m=\frac{I_C}{V_T}=\frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}}=19.23\ \mathrm{mA/V},\qquad
r_\pi=\frac{\beta_0}{g_m}=5.2\ \mathrm{k\Omega},\qquad
z_\pi=r_\pi\parallel\frac1{sC_\pi}.
$$

### Step 2 — Current gain

Let $v_1=v_{b'}-v_e$. The signal current $i_i$ enters the emitter, and the controlled source $g_mv_1$ also flows into the emitter (from the collector); the sum leaves through $z_\pi$ toward the internal base:

$$
i_i+g_mv_1=\frac{v_e-v_{b'}}{z_\pi}=-\frac{v_1}{z_\pi}
\;\Rightarrow\;
i_i=-v_1\Bigl(g_m+\frac1{z_\pi}\Bigr).
$$

This relation does not involve $r_b$, because all the current in $z_\pi$ must return through the base. Neglecting $C_\mu$ feedthrough into the collector, the collector delivers $i_o=-g_mv_1$ to the load, so

$$
H_0(s)=\frac{i_o}{i_i}=\frac{g_mz_\pi}{1+g_mz_\pi}
=\frac{\beta_0}{\beta_0+1+sr_\pi C_\pi}
=\frac{\beta_0}{\beta_0+1}\cdot\frac1{1+s\dfrac{C_\pi r_\pi}{\beta_0+1}}
\approx\frac{\alpha_0}{1+sC_\pi/g_m}.
$$

### Step 3 — Low-frequency value and −3-dB frequency

The low-frequency gain is $\alpha_0=\beta_0/(\beta_0+1)=100/101=0.990$. The single pole is at

$$
\omega_{-3\text{dB}}=\frac{\beta_0+1}{r_\pi C_\pi}=\frac{g_m+1/r_\pi}{C_\pi}=\frac{19.23\ \mathrm{mA/V}+0.192\ \mathrm{mA/V}}{10\ \mathrm{pF}}=1.942\times10^9\ \mathrm{rad/s}\approx1.94\times10^9\ \mathrm{rad/s},
$$
$$
f_{-3\text{dB}}=\frac{\omega_{-3\text{dB}}}{2\pi}=309\ \mathrm{MHz}
$$

(306 MHz with the approximation $g_m/C_\pi$). The common-base stage reaches about $f_T$, far above $f_\beta=f_T/\beta_0$, because the emitter input sees only the low resistance $r_\pi\parallel(1/g_m)\approx1/g_m$ in parallel with $C_\pi$.

### Step 4 — Refinement including the $C_\mu$ path

If the internal base is not taken as a perfect ac ground ($r_b=200\ \Omega$), $C_\mu$ connects $b'$ to the shorted collector ($v_c=0$). The current leaving the emitter through $z_\pi$ into the internal base is $-v_1/z_\pi=i_i+g_mv_1$, which sees $r_b\parallel(1/sC_\mu)$ to ac ground:

$$
v_{b'}\Bigl(\frac{1}{r_b}+sC_\mu\Bigr)=i_i+g_mv_1
\;\Rightarrow\;
i_{C_\mu}=sC_\mu v_{b'}=(i_i+g_mv_1)\frac{sr_bC_\mu}{1+sr_bC_\mu}.
$$

This current $sC_\mu v_{b'}$ flows into the collector node and therefore adds to the load current leaving the collector: $i_o+g_mv_1=sC_\mu v_{b'}$, i.e., $i_o=-g_mv_1+sC_\mu v_{b'}$. Writing $H_0(s)=-g_mv_1/i_i=\beta_0/(\beta_0+1+sr_\pi C_\pi)$ yields the exact transfer function

$$
\frac{i_o}{i_i}=H_0(s)+\bigl(1-H_0(s)\bigr)\frac{sr_bC_\mu}{1+sr_bC_\mu}
=\frac{H_0(s)+sr_bC_\mu}{1+sr_bC_\mu}
=\frac{\beta_0+sr_bC_\mu(\beta_0+1)+s^2r_br_\pi C_\mu C_\pi}{(1+sr_bC_\mu)(\beta_0+1+sr_\pi C_\pi)}.
$$

With $r_bC_\mu=60\ \mathrm{ps}$ (second pole at $1/(2\pi r_bC_\mu)=2.65\ \mathrm{GHz}$), the $+j\omega r_bC_\mu$ term partially cancels the negative imaginary part of $H_0(j\omega)$ (equivalently, $(j\omega)^2r_br_\pi C_\mu C_\pi=-\omega^2r_br_\pi C_\mu C_\pi$ opposes $\beta_0$, producing complex-conjugate LHP zeros near $901\ \mathrm{MHz}$). Solving $|i_o/i_i|=\alpha_0/\sqrt{2}$ gives a −3-dB frequency of $257.0\ \mathrm{MHz}\approx257\ \mathrm{MHz}$ (256.5 MHz for exact −3.00 dB). The simple model of Step 3, about 309 MHz, is the usual answer; the exact refinement shows that $r_b$ and $C_\mu$ lower it moderately.
