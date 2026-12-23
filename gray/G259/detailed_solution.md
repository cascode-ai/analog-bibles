# Detailed solution - G259

The resistors $R_{E1}$, $R_F$, $R_{E2}$ sense the emitter current of $Q_3$ (series sampling) and return a voltage in series with the base–emitter loop of $Q_1$ (series mixing): series–series feedback, whose closed-loop gain is a transconductance. Represent the feedback network by its $z$-parameters, load the basic amplifier with $z_{11f}$ and $z_{22f}$, and use $z_{12f}$ (referred to the collector current) as $f$. The output impedance needs separate care, because the loop controls the emitter, not the collector, current of $Q_3$.

### Step 1 — Small-signal parameters

With $g_m=I_C/V_T$, $r_\pi=\beta/g_m$ and $r_o=V_A/I_C$:

| Device | $I_C$ (mA) | $g_m$ (mA/V) | $r_\pi$ (kΩ) | $r_o$ (kΩ) |
|---|---|---|---|---|
| $Q_1$ | 0.5 | 19.2 | 6.24 | 80 |
| $Q_2$ | 0.77 | 29.6 | 4.05 | 51.9 |
| $Q_3$ | 0.73 | 28.1 | 4.27 | 54.8 |

### Step 2 — Feedback network

For the $\Pi$-network formed by shunt $R_{E1}$, series $R_F$, and shunt $R_{E2}$ (port 1 at the emitter of $Q_1$, port 2 at the emitter of $Q_3$):

$$
z_{11f}=R_{E1}\parallel(R_F+R_{E2})=256\ \Omega,\qquad z_{22f}=R_{E2}\parallel(R_F+R_{E1})=256\ \Omega,
$$

$$
z_{12f}=\left.\frac{v_1}{i_2}\right|_{i_1=0}=z_{22f}\frac{R_{E1}}{R_F+R_{E1}}=\frac{R_{E1}R_{E2}}{R_{E1}+R_{E2}+R_F}=\frac{(290)(290)}{2480}\ \Omega=33.9\ \Omega .
$$

The network is driven by the emitter current of $Q_3$, $i_o/\alpha_3$ with $\alpha_3=\beta/(\beta+1)=0.9917$, so referred to the output current

$$
f=\frac{z_{12f}}{\alpha_3}=34.2\ \Omega .
$$

### Step 3 — Basic-amplifier transconductance

Neglect $r_o$ in the forward path (it is large compared with the collector loads). With $z_{11f}$ in the emitter of $Q_1$ and $z_{22f}$ in the emitter of $Q_3$, the resistances looking into the bases are

$$
R_{in1}=r_{\pi1}+(\beta+1)z_{11f}=6.24\ \mathrm{k\Omega}+(121)(256\ \Omega)=37.2\ \mathrm{k\Omega},\qquad
R_{in3}=r_{\pi3}+(\beta+1)z_{22f}=35.3\ \mathrm{k\Omega}.
$$

Follow the signal through the three stages:

$$
i_{c1}=\frac{\beta v_s}{R_{in1}},\qquad
v_{c1}=-i_{c1}\,(R_{L1}\parallel r_{\pi2})=-i_{c1}(2.93\ \mathrm{k\Omega}),
$$

$$
v_{c2}=-g_{m2}v_{c1}\,(R_{L2}\parallel R_{in3})=-g_{m2}v_{c1}(5.13\ \mathrm{k\Omega}),\qquad
i_o=\frac{\beta v_{c2}}{R_{in3}} .
$$

Multiplying the factors:

$$
a=\frac{i_o}{v_s}=\frac{120}{37.2\ \mathrm{k\Omega}}\,(2.93\ \mathrm{k\Omega})(29.6\ \mathrm{mA/V})(5.13\ \mathrm{k\Omega})\frac{120}{35.3\ \mathrm{k\Omega}}=4.88\ \mathrm{A/V}.
$$

The two inversions cancel, so $a>0$ and the feedback is negative.

### Step 4 — Loop gain and overall gain

$$
T=af=(4.88\ \mathrm{A/V})(34.2\ \Omega)=167,
$$

$$
\frac{i_o}{v_s}=\frac{a}{1+T}=\frac{4.88\ \mathrm{A/V}}{168}=29.1\ \mathrm{mA/V},
$$

close to the ideal $1/f=29.2$ mA/V. (Placing $r_{o1}, r_{o2}, r_{o3}$ at their exact nodes in the basic amplifier, where $Q_1$'s emitter degeneration $z_{11f}$ raises its collector output resistance well above $r_{o1}$, lowers $T$ to 151; placing $r_{o1}$ and $r_{o2}$ directly across $R_{L1}$ and $R_{L2}$ gives $T\approx147$. An exact nodal solution with all $r_o$ included gives $i_o/v_s = 29.0$ mA/V.)

### Step 5 — Input impedance

Series mixing multiplies the loaded input impedance by $1+T$:

$$
Z_{in}=R_{in1}(1+T)=(37.2\ \mathrm{k\Omega})(168)=6.25\ \mathrm{M\Omega}.
$$

At this level $r_{o1}$ (80 kΩ connected between the collector and emitter of $Q_1$) is no longer negligible: even at infinite loop gain ($v_{c1}\to 0$), the current $v_{e1}/r_{o1}$ flowing through $r_{o1}$ into $Q_1$'s collector forces $g_{m1}v_{be1} = v_{e1}/r_{o1} = (v_s - v_{be1})/r_{o1}$, requiring base current $i_{b1}=v_{be1}/r_{\pi1}=v_s/(r_{\pi1}+\beta r_{o1})$ and capping $Z_{in}$ at $r_{\pi1}+\beta r_{o1} = 9.61$ MΩ. Combined with the finite loop gain ($T\approx151$ with $r_o$ included, $R_{in1,\text{eff}}(1+T)\approx5.47$ MΩ), this yields $Z_{in}\approx5.47\ \mathrm{M\Omega}\parallel 9.61\ \mathrm{M\Omega}\approx3.49$ MΩ; an exact nodal solution (or Blackman's theorem on $g_{m2}$) including every $r_o$ gives $Z_{in}\approx3.50$ MΩ.

### Step 6 — Output impedance

With $z_{22f}$ in $Q_3$'s emitter and $R_{L2}$ at its base, the open-loop output resistance is

$$
z_{oa}=r_{o3}\!\left(1+g_{m3}\frac{z_{22f}r_{\pi3}}{z_{22f}+r_{\pi3}+R_{L2}}\right)+z_{22f}\parallel(r_{\pi3}+R_{L2})\approx215\ \mathrm{k\Omega}
$$

(225 kΩ if $r_{o2}$ is included in parallel with $R_{L2}$). The two-port formula $Z_{out}=z_{oa}(1+T)\approx36$ MΩ does not apply here: the loop holds the emitter current of $Q_3$ constant, and the collector current differs from it by the base current, which is not sensed. With the emitter current held fixed ($i_{e3}=0$, hence $v_{e3}=0$ when $v_s=0$), a test voltage $v$ at the collector drives $v/r_{o3}$ through $r_{o3}$; to keep the emitter current zero, $g_{m3}v_{be3}+v_{be3}/r_{\pi3}=-v/r_{o3}$, so

$$
i_c=\frac{v}{r_{o3}}+g_{m3}v_{be3}=\frac{v}{r_{o3}}\left(1-\frac{\beta}{\beta+1}\right)=\frac{v}{(\beta+1)r_{o3}} .
$$

Even infinite loop gain therefore cannot raise $Z_{out}$ above $(\beta+1)r_{o3}=(121)(54.8\ \mathrm{k\Omega})=6.63$ MΩ. With finite loop gain, the collector admittance combines this ceiling with the feedback term, giving $Z_{out}\approx (\beta+1)r_{o3}\parallel[z_{oa}(1+T)]\approx6.63\ \mathrm{M\Omega}\parallel36\ \mathrm{M\Omega}\approx5.6$ MΩ. Exact nodal analysis (input grounded, all $r_o$ included; equivalently Blackman's theorem on $g_{m2}$ with $Z_{out}(0)=222.6$ kΩ, $\mathcal{R}_{\text{short}}=152.6$, and $\mathcal{R}_{\text{open}}=5.12$, since opening $Q_3$'s collector does not break the feedback via $i_{b3}$) gives

$$
Z_{out}=222.6\ \mathrm{k\Omega}\times\frac{1+152.6}{1+5.12}=5.58\ \mathrm{M\Omega}\approx5.6\ \mathrm{M\Omega}.
$$

Summary: $i_o/v_s\approx29.1$ mA/V (29.0 mA/V with all $r_o$ included), $T\approx167$ (151 with $r_o$ in the basic amplifier), $Z_{in}\approx6.25$ MΩ (3.5 MΩ with all $r_o$ included), $Z_{out}\approx5.6$ MΩ.
