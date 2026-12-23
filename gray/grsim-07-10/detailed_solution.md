# Detailed solution - grsim-07-10

Model the follower with $g_m$, $C_{gs}$ (gate to source), and $C_{gd}$ (gate to ac ground), with $r_o \to \infty$ ($\lambda = 0$), $g_{mb} = 0$ ($\gamma = 0$), and $C_{sb} = C_{db} = 0$. Write nodal equations at the gate and source to obtain the exact two-pole, one-zero transfer function, evaluate it for each load, and compare the magnitude, phase, and step responses with ngspice simulations.

### Step 1 — Small-signal parameters

$$
g_m=\sqrt{2k_n'\frac{W}{L_{\text{eff}}}I_D}=\sqrt{2(60\ \mu\mathrm{A/V^2})(62.5)(0.5\ \mathrm{mA})}=1.936\ \mathrm{mA/V}\approx 1.94\ \mathrm{mA/V},
$$

$$
C_{gs}=\tfrac23WL_{\text{eff}}C_{ox}=\tfrac23(100\ \mu\mathrm m)(1.6\ \mu\mathrm m)(0.7\ \mathrm{fF/\mu m^2})=74.67\ \mathrm{fF}\approx 74.7\ \mathrm{fF},\qquad C_{gd}=14\ \mathrm{fF}.
$$

### Step 2 — General transfer function

With a load admittance $Y_L$ at the source, KCL at the gate ($v_g$) and at the source ($v_o$) gives

$$
\frac{v_g - v_i}{R_S} + sC_{gd}v_g + sC_{gs}(v_g - v_o) = 0,
\qquad
v_o Y_L + sC_{gs}(v_o - v_g) - g_m(v_g - v_o) = 0.
$$

From the source equation, $v_g = v_o(Y_L + g_m + sC_{gs})/(g_m + sC_{gs})$. Substituting into the gate equation cancels the $sR_SC_{gs}g_m$ and $s^2R_SC_{gs}^2$ terms and yields

$$
\frac{v_o}{v_i}=\frac{g_m + sC_{gs}}{(g_m + Y_L) + s\!\left[C_{gs} + R_S(C_{gs}+C_{gd})Y_L + R_Sg_mC_{gd}\right] + s^2R_SC_{gs}C_{gd}}.
$$

For either a resistive load ($Y_L = 1/R_L$) or a capacitive load ($Y_L = sC_L$), this takes the two-pole, one-zero form

$$
\frac{v_o}{v_i}=A_0\,\frac{1+sC_{gs}/g_m}{1+as+bs^2}.
$$

The numerator produces a left-half-plane (LHP) zero at $s_z = -g_m/C_{gs} = -2.59\times10^{10}$ rad/s, i.e., $f_z = g_m/(2\pi C_{gs}) = 4.13$ GHz, where the gate-to-source feedforward path satisfies $(g_m + sC_{gs})v_{gs} = 0$. Because it is an LHP zero, it eases the magnitude roll-off and contributes phase lead above a few gigahertz.

### Step 3 — Resistive load $R_L=1\ \mathrm{k\Omega}$

Setting $Y_L = 1/R_L$ and normalizing by $1 + g_mR_L$ (using unrounded intermediate values) gives

$$
A_0=\frac{g_mR_L}{1+g_mR_L}=\frac{1.936}{2.936}=0.659\ (-3.6\ \mathrm{dB}),
$$

$$
a=\frac{R_LC_{gs}+R_S(C_{gs}+C_{gd})+R_Sg_mR_LC_{gd}}{1+g_mR_L}=0.420\ \mathrm{ns},\qquad
b=\frac{R_SR_LC_{gs}C_{gd}}{1+g_mR_L}=3.56\times10^{-21}\ \mathrm{s^2}.
$$

Since $a^2 - 4b > 0$, the poles are real and far apart: $f_{p1} = 387$ MHz and $f_{p2} = 18.4$ GHz. The magnitude is flat at −3.6 dB to about 30 MHz and has its −3-dB point at 390 MHz (exact half-power point 390.5 MHz). It is about −12.2 dB at 1 GHz. The 4.13-GHz LHP zero then eases the slope, and the gain is about −27.4 dB at 20 GHz; it keeps falling toward zero because $C_{gd}$ shunts the gate to ac ground. The phase reaches about −58° at 1 GHz (dipping to −60° near 1.5 GHz), recovers to −48°–−49° near 8–10 GHz because of the zero, and turns down again above the 18.4-GHz pole (−58° at 20 GHz).

### Step 4 — Capacitive load $C_L=400$ pF

With only $C_L$ (biased by an ideal 0.5-mA current source, so $R_L\to\infty$ and $Y_L = sC_L$), $A_0=1$ (0 dB) and

$$
a=\frac{C_{gs}+C_L+R_Sg_mC_{gd}}{g_m}=207\ \mathrm{ns},\qquad
b=\frac{R_S\left[C_L(C_{gs}+C_{gd})+C_{gs}C_{gd}\right]}{g_m}=1.83\times10^{-16}\ \mathrm{s^2}.
$$

Again $a^2 - 4b > 0$, giving real poles at $f_{p1} = 0.773$ MHz, essentially $g_m/(2\pi C_L) = 0.771$ MHz (the $1/g_m$ output resistance driving $C_L$), and $f_{p2} = 179$ MHz. The −3-dB point is 0.773 MHz (≈ 0.77 MHz). The magnitude falls at −20 dB/decade to about 180 MHz (−22.3 dB at 10 MHz), then at −40 dB/decade (−77.1 dB at 1 GHz), and the slope eases back toward −20 dB/decade above the 4.13-GHz zero. The phase is −53° at 1 MHz, −89° at 10 MHz, and reaches about −156° near 1 GHz, returning toward −90° at 20 GHz (−101°).

### Step 5 — SPICE frequency response

```spice
* grsim-07-10 source follower, linear small-signal model
.subckt sf g s
Cgs g s 74.667f
Cgd g 0 14f
G   0 s g s 1.93649m
.ends
Vs  i 0 dc 0 ac 1 pwl(0 0 1p 1m)
RS1 i g1 10k
X1  g1 s1 sf
RL  s1 0 1k
RS2 i g2 10k
X2  g2 s2 sf
CL  s2 0 400p
.control
ac dec 100 10k 20G
pz i 0 s1 0 vol pz
pz i 0 s2 0 vol pz
tran 0.01n 5n
tran 1n 3u
.endc
.end
```

![Simulated gain magnitude of the source follower for the 1-kΩ and 400-pF loads](/q/grsim-07-10/solution-magnitude.svg)

![Simulated gain phase of the source follower for the 1-kΩ and 400-pF loads](/q/grsim-07-10/solution-phase.svg)

| $f$ | 1 MHz | 10 MHz | 100 MHz | 390 MHz | 1 GHz | 10 GHz | 20 GHz |
|---|---|---|---|---|---|---|---|
| 1 kΩ: dB / ° | −3.6 / −0.1 | −3.6 / −1.4 | −3.9 / −13 | −6.6 / −41 | −12.2 / −58 | −24.6 / −49 | −27.4 / −58 |
| 400 pF: dB / ° | −4.3 / −53 | −22.3 / −89 | −43.4 / −117 | −61.6 / −150 | −77.1 / −156 | −108.8 / −111 | −115.3 / −101 |

The pole-zero analysis gives poles at $2.43\times10^9$ and $1.15\times10^{11}$ rad/s (387 MHz and 18.4 GHz) for the 1-kΩ load, poles at $4.86\times10^6$ and $1.12\times10^9$ rad/s (0.773 MHz and 179 MHz) for the 400-pF load, and the shared LHP zero at $2.59\times10^{10}$ rad/s (4.13 GHz). The simulated −3-dB points are 390.5 MHz (≈ 390 MHz, 1 kΩ) and 0.773 MHz (≈ 0.77 MHz, 400 pF), matching the hand analysis. A level-1 NMOS simulation with `kp=60u`, `w=100u`, `l=1.6u`, `lambda=0`, `gamma=0`, `tox=49.33n` ($C_{ox}=0.7\ \mathrm{fF/\mu m^2}$), `cgso=0`, `cgdo=140p` ($C_{gd}=14$ fF), and an ideal 0.5-mA current source for the 400-pF case reproduces the linear-model AC and 1-mV transient curves to within 0.1%.

### Step 6 — Step responses (1-mV input step)

| Load | Final value | 10–90 % rise | Overshoot |
|---|---|---|---|
| 1 kΩ | 0.659 mV | 0.90 ns | none |
| 400 pF | 1.000 mV | 0.45 µs ($\tau = 0.21\ \mu$s) | none |

Both responses are strictly monotonic with no overshoot because both pole pairs are real and the 4.13-GHz LHP zero lies well above the dominant pole in each case. With 1 kΩ, the response is dominated by the 387-MHz pole ($\tau_1 = 0.41$ ns, $t_r = 0.90$ ns); $C_{gd}$ prevents an instantaneous step jump at $t = 0^+$, leaving only a brief ≈ 7% initial rise on the 9-ps time scale of the 18.4-GHz pole. With 400 pF, the waveform is essentially a single-time-constant exponential with $\tau \approx C_L/g_m = 0.21\ \mu$s ($t_r = 0.45\ \mu$s), settling to 1.000 mV.

There is no ringing, unlike the bipolar emitter follower driving a 400-pF capacitor. With $v_i = 0$, the source follower's unloaded output impedance is

$$
Z_{\text{out}}(s) = \frac{1 + sR_S(C_{gs}+C_{gd})}{(g_m + sC_{gs})(1 + sR_SC_{gd})}.
$$

At low frequencies $Z_{\text{out}}(0) = 1/g_m = 516\ \Omega$. It only turns inductive above its zero at $1/[2\pi R_S(C_{gs}+C_{gd})] = 180$ MHz, and because $C_{gd}$ shunts the gate above $1/(2\pi R_SC_{gd}) = 1.14$ GHz, $|Z_{\text{out}}|$ peaks modestly near 2.6 kΩ (around 2.1 GHz, never reaching $R_S = 10\ \mathrm{k\Omega}$) before rolling off capacitively. Long before 180 MHz, the 400-pF load has already rolled the gain off at 0.773 MHz, where $Z_{\text{out}}$ is still practically pure resistance ($516\ \Omega$, phase $+0.2^\circ$). Equivalently, the low-frequency equivalent inductance $L_{\text{eq}} = (C_{gs}/g_m)(R_S - 1/g_m) \approx 366$ nH yields a heavily overdamped damping ratio $\zeta = a/(2\sqrt{b}) = 7.64 \gg 1$ with $C_L = 400$ pF (complex poles would only occur for much smaller capacitances, $C_L \approx 6.3\ \mathrm{fF}\text{–}6.2\ \mathrm{pF}$).
