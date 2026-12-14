# Detailed solution - G012

With the output shorted, the hybrid-π model reduces to $r_\pi\parallel(C_\pi+C_\mu)$ at the input driving $g_mv_1$, so the current gain is a single-pole function of frequency. Compute $C_\pi$, $C_\mu$ and $g_m$ at each bias point, find $f_T$ and $f_\beta=f_T/\beta_0$, and draw the single-pole curve on log–log axes.

### Step 1 — Short-circuit current gain

Use the intrinsic forward-active hybrid-π circuit for short-circuit current gain. Neglect $r_b$, $r_c$, and $r_{ex}$ in the terminal-to-internal voltages and take $r_\mu\gg r_\pi$. The ac short sets $v_{ce}=0$ in this approximation, shunting $r_o$ and $C_{cs}$, and places $C_\mu$ in parallel with $C_\pi$ at the input. With $v_1$ the internal base–emitter voltage, the output current is approximately $g_mv_1$. The omitted $C_\mu$ feedforward current relative to $g_mv_1$ has magnitude $\omega C_\mu/g_m$, at most 0.33% over the plotted range and 2.5% at the estimated $f_T$ for the two biases. The input current is $i_b=v_1[1/r_\pi+j\omega(C_\pi+C_\mu)]$, with $r_\pi=\beta_0/g_m$ and $\omega=2\pi f$. Solving gives

$$
v_1=\frac{i_b\,r_\pi}{1+j\omega r_\pi(C_\pi+C_\mu)},\qquad
\beta(j\omega)=\frac{i_c}{i_b}=\frac{\beta_0}{1+j\omega/\omega_\beta},\qquad
\omega_\beta=\frac1{r_\pi(C_\pi+C_\mu)}.
$$

Well above $\omega_\beta$, $|\beta|\approx\beta_0\omega_\beta/\omega$, which reaches unity at

$$
\omega_T\approx\beta_0\omega_\beta=\frac{g_m}{C_\pi+C_\mu},\qquad f_T\approx\frac{g_m}{2\pi(C_\pi+C_\mu)},\qquad f_\beta\approx\frac{f_T}{\beta_0}.
$$

### Step 2 — Element values at each bias point

At room temperature take $V_T=26$ mV and use $g_m=I_C/V_T$. With the forward-bias approximation $C_{je}\approx2C_{je0}$, $C_\pi=\tau_Fg_m+C_{je}$ is the base-charging capacitance plus the emitter–base depletion capacitance of $40$ fF; $C_\mu=C_{\mu0}/(1+V_{CB}/\psi_0)^{1/2}$. For case 1:

$$
\begin{aligned}
g_m&=\frac{0.2\ \mathrm{mA}}{26\ \mathrm{mV}}=7.69\ \mathrm{mA/V},\qquad
C_\pi=(15\ \mathrm{ps})(7.69\ \mathrm{mA/V})+40\ \mathrm{fF}=0.155\ \mathrm{pF},\\
C_\mu&=\frac{10\ \mathrm{fF}}{\sqrt{1+3\ \mathrm V/0.55\ \mathrm V}}=3.9\ \mathrm{fF},\qquad
f_T=\frac{7.69\ \mathrm{mA/V}}{2\pi(0.159\ \mathrm{pF})}=7.68\ \mathrm{GHz}.
\end{aligned}
$$

| Case | $g_m$ (mA/V) | $C_\pi$ (pF) | $C_\mu$ (fF) | $f_T$ (GHz) | $f_\beta$ (MHz) |
|---|---|---|---|---|---|
| (1) 0.2 mA, 3 V | 7.69 | 0.155 | 3.9 | 7.68 | 76.8 |
| (2) 1 mA, 1 V | 38.5 | 0.617 | 6.0 | 9.83 | 98.3 |

Equivalently, $1/(2\pi f_T)=\tau_F+(C_{je}+C_\mu)/g_m$: $15+5.7=20.7$ ps in case 1 and $15+1.2=16.2$ ps in case 2. At the higher current the depletion-capacitance term shrinks and $\tau_F$ dominates, so $f_T$ is higher.

### Step 3 — The frequency response

$|\beta(jf)|=\beta_0/\sqrt{1+(f/f_\beta)^2}$. Representative values:

| $f$ (MHz) | 0.1–1 | 10 | $f_\beta$ | 100 | 1000 |
|---|---|---|---|---|---|
| Case 1 | 100 | 99.2 | 70.7 | 60.9 | 7.66 |
| Case 2 | 100 | 99.5 | 70.7 | 70.1 | 9.78 |

![Log–log plot of the current-gain magnitude: near 100 at low frequency, −3 dB at 77 and 98 MHz, approaching −20 dB/decade to about 7.7 and 9.8 at 1000 MHz](/q/G012/solution-curves.svg)

Both curves are nearly flat at $\beta_0=100$ up to about 10 MHz, pass 70.7 at $f_\beta$, and then smoothly approach slope −1 on the log–log axes (−20 dB/decade). The log–log slope is $-(f/f_\beta)^2/[1+(f/f_\beta)^2]$, so it is −1/2 at the pole. Neither reaches unity within 1000 MHz; extending the −1 slope gives the approximate unity-gain frequencies of 7.7 and 9.8 GHz.
