# Detailed solution - grsim-11-05

Model every noise source as an independent spectral density, refer each one to the output through its own transfer function, and add the powers. The input-referred value is the output total divided by the squared voltage gain from $v_i$ at the same frequency. The $R_S$–$C_{gs}$ low-pass matters at 1 GHz: it attenuates $v_i$ and the noise of $R_S$ at the gate, while the MOSFET channel noise (drain thermal and flicker) and $R_L$'s noise appear directly at the output. An ngspice `.noise` analysis then checks the hand values.

### Step 1 — Bias point, gain and gate capacitance

In saturation ($X_d = 0 \Rightarrow \lambda = 0$, $r_o = \infty$), the square law $I_D=\tfrac12k'(W/L)V_{ov}^2$ gives

$$
V_{ov}=\sqrt{\frac{2I_D}{k'(W/L)}}=\sqrt{\frac{2(100\ \mu\mathrm A)}{(194\ \mu\mathrm{A/V^2})(100)}}=0.1015\ \mathrm V,
\qquad g_m=\sqrt{2k'(W/L)I_D}=1.970\ \mathrm{mS}.
$$

With no gate current, the low-frequency voltage gain is $|A_v|=g_mR_L=19.70$, so $A_v^2=388.0$. Since $L_d = 0$, there is no overlap capacitance ($C_{gd}=0$), and the only capacitance kept is

$$
C_{gs}=\tfrac23WLC_{ox}=\tfrac23(100\ \mu\mathrm m^2)(4.31\ \mathrm{fF/\mu m^2})=0.2873\ \mathrm{pF}.
$$

The SPICE deck adds a gate bias of $V_t+V_{ov}=0.701535$ V in series with $v_i$ and a $V_{DD}=5$ V supply for $R_L$; both are ac grounds, and $V_{DS}=5\ \mathrm V-(100\ \mu\mathrm A)(10\ \mathrm{k\Omega})=4.0\ \mathrm V\gg V_{ov}$ keeps the device well inside saturation.

### Step 2 — Individual noise densities

With $4kT=1.66\times10^{-20}$ V·C, the four noise sources are:

$$
\begin{aligned}
\frac{\overline{v_{RS}^2}}{\Delta f}&=4kTR_S=1.66\times10^{-15}\ \mathrm{V^2/Hz},\\
\frac{\overline{i_d^2}}{\Delta f}&=4kT\tfrac23g_m=2.180\times10^{-23}\ \mathrm{A^2/Hz}
\;\Rightarrow\;\frac{\overline{i_d^2}}{g_m^2\Delta f}=\frac{4kT\cdot\tfrac23}{g_m}=5.62\times10^{-18}\ \mathrm{V^2/Hz},\\
\frac{\overline{v_f^2}}{\Delta f}&=\frac{K_f}{WLC_{ox}f}=\frac{3\times10^{-24}\ \mathrm{F\,V^2}}{(100\ \mu\mathrm m^2)(4.31\ \mathrm{fF/\mu m^2})f}=\frac{6.96\times10^{-12}\ \mathrm{V^2}}{f}
\;\Rightarrow\;\frac{\overline{i_{d,f}^2}}{\Delta f}=g_m^2\frac{\overline{v_f^2}}{\Delta f},\\
\frac{\overline{v_{RL}^2}}{\Delta f}&=4kTR_L=1.66\times10^{-16}\ \mathrm{V^2/Hz}.
\end{aligned}
$$

Here $\overline{v_{RL}^2}/\Delta f$ acts directly at the output; referred to the input at low frequency, it is $1.66\times10^{-16}/388.0=4.28\times10^{-19}$ V²/Hz.

### Step 3 — Transfer functions to the output

$v_i$ and $v_{RS}$ drive the gate through the voltage divider formed by $R_S$ and $C_{gs}$:

$$
H(j\omega)=\frac{1}{1+j\omega R_SC_{gs}},\qquad
f_p=\frac{1}{2\pi R_SC_{gs}}=\frac{1}{2\pi(100\ \mathrm{k\Omega})(0.2873\ \mathrm{pF})}=5.539\ \mathrm{MHz}.
$$

Physically (and in SPICE), both MOSFET channel noise mechanisms—drain thermal noise $\overline{i_d^2}$ and flicker noise $\overline{i_{d,f}^2}=g_m^2\overline{v_f^2}$ from interface carrier trapping—act as drain-source current sources flowing straight into $R_L$, and $R_L$'s noise is already an output voltage. None of these three is filtered by $R_S$–$C_{gs}$, and with $C_{gd}=0$ the output node has no pole. Hence

$$
\frac{\overline{v_o^2}}{\Delta f}=|H|^2g_m^2R_L^2(4kTR_S)+g_m^2R_L^2\frac{K_f}{WLC_{ox}f}+4kT\tfrac23g_mR_L^2+4kTR_L,
$$

$$
\frac{\overline{v_{i,eq}^2}}{\Delta f}=\frac{\overline{v_o^2}/\Delta f}{|H|^2g_m^2R_L^2}
=4kTR_S+\frac{1}{|H|^2}\left(\frac{K_f}{WLC_{ox}f}+\frac{4kT\cdot\tfrac23}{g_m}+\frac{4kT}{g_m^2R_L}\right).
$$

(If $\overline{v_f^2}$ were instead placed externally in series with the gate wire without its correlated input noise current $j\omega C_{gs}v_f$, the flicker term would carry $|H|^2$; the numerical results at all three frequencies are identical to three significant figures because $|H|^2\approx1$ at 10 Hz and 100 kHz, and at 1 GHz the unfiltered flicker contribution is still three orders of magnitude below drain thermal noise.)

At 10 Hz, $|H|^2=1.000$; at 100 kHz, $|H|^2=0.9997\approx1$; at 1 GHz, $|H|^2=1/[1+(10^9/5.539\times10^6)^2]=3.068\times10^{-5}$.

### Step 4 — Spot values at 10 Hz and 100 kHz

At 10 Hz the flicker term is $6.96\times10^{-13}$ V²/Hz, about 420 times the $R_S$ term, so flicker noise dominates:

$$
\frac{\overline{v_{i,eq}^2}}{\Delta f}=6.96\times10^{-13}+1.66\times10^{-15}+5.62\times10^{-18}+4.28\times10^{-19}=6.98\times10^{-13}\ \mathrm{V^2/Hz}\quad(0.84\ \mu\mathrm{V/\sqrt{Hz}}),
$$

and with $|H|^2=1$, the output is $388.0\times(6.977\times10^{-13})=2.71\times10^{-10}$ V²/Hz ($16.5\ \mu\mathrm{V/\sqrt{Hz}}$).

At 100 kHz the flicker term has fallen to $6.96\times10^{-17}$ V²/Hz and $R_S$ dominates:

$$
\frac{\overline{v_{i,eq}^2}}{\Delta f}=1.66\times10^{-15}+6.96\times10^{-17}+5.62\times10^{-18}+4.28\times10^{-19}=1.74\times10^{-15}\ \mathrm{V^2/Hz}\quad(42\ \mathrm{nV/\sqrt{Hz}}),
$$

and the output is $|H|^2A_v^2(\overline{v_{i,eq}^2}/\Delta f)=0.9997\times388.0\times(1.736\times10^{-15})=6.73\times10^{-13}$ V²/Hz ($0.82\ \mu\mathrm{V/\sqrt{Hz}}$).

### Step 5 — Spot values at 1 GHz

Far above $f_p$, $C_{gs}$ shorts the gate for $v_i$ and $v_{RS}$, leaving the channel noise and $R_L$ directly at the output. The output spectral density contributions (from drain thermal, $R_L$, $R_S$, and flicker noise, respectively) are

$$
\begin{aligned}
\frac{\overline{v_{o,d}^2}}{\Delta f}&=4kT\tfrac23g_mR_L^2=2.18\times10^{-15}\ \mathrm{V^2/Hz},\\
\frac{\overline{v_{o,RL}^2}}{\Delta f}&=4kTR_L=1.66\times10^{-16}\ \mathrm{V^2/Hz},\\
\frac{\overline{v_{o,RS}^2}}{\Delta f}&=|H|^2A_v^2(4kTR_S)=(3.068\times10^{-5})(388.0)(1.66\times10^{-15})=1.98\times10^{-17}\ \mathrm{V^2/Hz},\\
\frac{\overline{v_{o,f}^2}}{\Delta f}&=A_v^2\frac{K_f}{WLC_{ox}f}=(388.0)(6.96\times10^{-21})=2.70\times10^{-18}\ \mathrm{V^2/Hz}.
\end{aligned}
$$

Summing the four terms gives $\overline{v_o^2}/\Delta f=2.37\times10^{-15}$ V²/Hz ($49\ \mathrm{nV/\sqrt{Hz}}$), dominated by the drain thermal noise (flicker contributes only $\approx0.1\%$). The voltage gain magnitude has dropped to $|H|g_mR_L=\sqrt{3.068\times10^{-5}\cdot388.0}=0.1091$, so the input-referred value rises to

$$
\frac{\overline{v_{i,eq}^2}}{\Delta f}=\frac{2.368\times10^{-15}}{0.1091^2}=1.99\times10^{-13}\ \mathrm{V^2/Hz}\quad(0.45\ \mu\mathrm{V/\sqrt{Hz}}).
$$

If $C_{gs}$ were ignored, 1 GHz would equal 100 kHz without the flicker term: $1.67\times10^{-15}$ V²/Hz at the input and $6.46\times10^{-13}$ V²/Hz at the output.

### Step 6 — SPICE verification

The deck uses a level-1 NMOS with $V_{TO}=0.6$ V, $K_P=194\ \mu$A/V², $t_{ox}=80$ Å, $\lambda=0$, and no overlap or junction capacitance (so $C_{gs}=\tfrac23WLC_{ox}$ in saturation and $C_{gd}=0$). Setting both `.options tnom=27.4333` and `.temp 27.4333` gives $4kT=1.66\times10^{-20}$ V·C while preventing temperature drift of $V_{TO}$ and $K_P$.

For flicker noise, level-1 MOSFETs support multiple `NLEV` conventions:
- Under the HSPICE/ngspice-46 default (`nlev=2`), the drain flicker current density is $\overline{i_{d,1/f}^2}/\Delta f=\mathrm{KF}\,g_m^2/(WLC_{ox}f^{\mathrm{AF}})$, which matches the problem's gate-referred formula directly with `af=1` (here the frequency exponent) and `kf=3e-24`.
- Under the classic SPICE2 form (`nlev=0`), $\overline{i_{d,1/f}^2}/\Delta f=\mathrm{KF}\,I_D^{\mathrm{AF}}/(C_{ox}L^2f)$; equating this to $g_m^2K_f/(WLC_{ox}f)=2k'K_fI_D/(C_{ox}L^2f)$ gives `af=1` and `kf=2k'K_f=1.164e-27`.

Both `nlev=2 kf=3e-24 af=1` (shown below) and `nlev=0 kf=1.164e-27 af=1` were verified in ngspice-46 and produce identical spectra to six digits.

```spice
* grsim-11-05 CS amplifier noise
VDD vdd 0 5
RL vdd out 10k
VI in 0 dc 0 ac 1
VB g1 in dc 0.701535
RS g1 g 100k
M1 out g 0 0 nm W=100u L=1u
.model nm nmos level=1 vto=0.6 kp=194u tox=80e-10 lambda=0 nlev=2 kf=3e-24 af=1
.options tnom=27.4333
.temp 27.4333
.noise v(out) VI dec 1 10 1e9
.end
```

The operating point is $I_D=100.0\ \mu$A, $g_m=1.970$ mS, $C_{gs}=0.2878$ pF, $C_{gd}=0$. The simulated noise densities (squaring `inoise_spectrum` and `onoise_spectrum`, or setting `sqrnoise`) agree with the hand values:

| $f$ | Input, hand (V²/Hz) | Input, SPICE | Output, hand (V²/Hz) | Output, SPICE | Dominant source |
|---|---|---|---|---|---|
| 10 Hz | $6.98\times10^{-13}$ (0.84 µV/√Hz) | $6.97\times10^{-13}$ | $2.71\times10^{-10}$ (16.5 µV/√Hz) | $2.70\times10^{-10}$ | flicker |
| 100 kHz | $1.74\times10^{-15}$ (42 nV/√Hz) | $1.74\times10^{-15}$ | $6.73\times10^{-13}$ (0.82 µV/√Hz) | $6.73\times10^{-13}$ | $R_S$ |
| 1 GHz | $1.99\times10^{-13}$ (0.45 µV/√Hz) | $2.00\times10^{-13}$ | $2.37\times10^{-15}$ (49 nV/√Hz) | $2.37\times10^{-15}$ | drain thermal |

The residual 0.15% difference at 10 Hz and 0.3% difference in the 1-GHz input-referred value arise solely because ngspice computes $C_{ox}=\varepsilon_{ox}/t_{ox}=4.316\ \mathrm{fF/\mu m^2}$ rather than the rounded $4.31\ \mathrm{fF/\mu m^2}$ stated in the problem (0.15% larger $C_{ox}$ and $C_{gs}$, giving 0.15% smaller flicker noise and 0.3% larger $|H|^{-2}\propto C_{gs}^2$ at 1 GHz).
