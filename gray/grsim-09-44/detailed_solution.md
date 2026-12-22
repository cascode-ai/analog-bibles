# Detailed solution - grsim-09-44

The op-amp model is ideal apart from $a_v(s)$ and $C_{\text{in}}$, so everything can be computed exactly. With $V_i=0$, the inverting node sees the 100-kΩ input resistor in parallel with $C_{\text{in}}$ on one side ($Z_d$, the driven side), and the 100-kΩ feedback resistor $R_F$ to the ideal source $a_vv_x$ on the other (the return side). Since $v_x$ is measured from the inverting node to ground with + at ground, $v_x=-v_n$. Derive the two injection ratios and the direct return ratio, then check that the ngspice simulation and the combination formula reproduce them.

### Step 1 — Direct return ratio

Replace the controlled source by an independent test source $s_t$. It drives $R_F$ into $Z_d$, so $v_n=s_tZ_d/(Z_d+R_F)$. The returned value of the controlled source is $s_r=a_v(s)v_x=-a_v(s)v_n$, so the return ratio $\mathscr{R}(s)=-s_r/s_t$ is

$$
\mathscr{R}(s)=a_v(s)\frac{Z_d}{Z_d+R_F},\qquad Z_d=100\ \mathrm{k\Omega}\parallel\frac{1}{sC_{\text{in}}} .
$$

Because the input resistor $R_1$ (the resistive part of $Z_d$) and $R_F$ are both $100\ \mathrm{k\Omega}$, their parallel combination is $R_1\parallel R_F=50\ \mathrm{k\Omega}$, giving $Z_d/(Z_d+R_F)=\tfrac12/[1+s(50\ \mathrm{k\Omega})(4\ \mathrm{pF})]=\tfrac12/[1+s/(5\times10^{6})]$, and

$$
\mathscr{R}(s)=\frac{500}{(1+s/100)(1+s/10^{6})(1+s/(5\times10^{6}))},
$$

with $s$ in rad/s.

### Step 2 — Injection ratios

- **Current injection.** With the test current entering the inverting node, $i_d=v_n/Z_d$. The current arriving through $R_F$ is $i_m=(-a_vv_n-v_n)/R_F$. Hence
$$
\mathscr{R}'_i=-\frac{i_m}{i_d}=(1+a_v)\frac{Z_d}{R_F}.
$$
- **Voltage injection.** With $v_t$ in series ($v_d=v_n$ on the input side, $v_m$ on the $R_F$ side), the current through $R_F$ equals the current into $Z_d$: $(-a_vv_d-v_m)/R_F=v_d/Z_d$, so
$$
\mathscr{R}'_v=-\frac{v_m}{v_d}=a_v+\frac{R_F}{Z_d}.
$$

Substituting both into the combination formula returns exactly $a_vZ_d/(Z_d+R_F)$, so the method is exact for this single loop.

### Step 3 — SPICE model

$a_v(s)$ is built from a VCVS of gain 1000 controlled by $0-v_n$, followed by two buffered RC sections with time constants of 10 ms (pole at 100 rad/s) and 1 µs (pole at $10^6$ rad/s). The test sources are placed between the inverting node $n$ (driven side) and the left end $m$ of $R_F$ (return side).

```spice
* grsim-09-44 inverting amplifier, injections at the inverting node
Vi in 0 dc 0
R1 in n 100k
Cin n 0 4p
RF m o 100k
E1 a1 0 0 n 1000
Ra a1 p1 1k
Ca p1 0 10u
E2 a2 0 p1 0 1
Rb a2 p2 1k
Cb p2 0 1n
E3 o 0 p2 0 1
Vt n m dc 0 ac 0
It 0 m dc 0 ac 1
.ac dec 200 1 10g
* run 1 (It ac 1, Vt ac 0): i_d = -i(Vt),  R'_i = -(i_d - 1)/i_d
* run 2 (It ac 0, Vt ac 1): R'_v = -v(m)/v(n)
* R = 1/(1/(1+R'_i) + 1/(1+R'_v)) - 1, evaluated as complex vectors in double precision
.end
```

### Step 4 — (a) Values at the four frequencies

| $f$ | $\mathscr{R}'_i$ | $\mathscr{R}'_v$ | $\mathscr{R}$ (simulation) | $\mathscr{R}$ (direct) |
|---|---|---|---|---|
| 1 kHz | 15.95∠−86.0° | 15.95∠−85.9° | 7.957∠−89.5° | 7.957∠−89.5° |
| 100 kHz | 0.907∠−21.1° | 0.938∠+8.4° | 0.0669∠−129.3° | 0.0669∠−129.3° |
| 10 MHz | 0.0398∠−87.7° | 25.15∠+87.7° | $1.005\times10^{-6}$∠−264.5° | $1.005\times10^{-6}$∠−264.5° |
| 1 GHz | $3.98\times10^{-4}$∠−90° | 2513∠+90° | $1.008\times10^{-12}$∠−270° | $1.008\times10^{-12}$∠−270° |

The combination agrees with the direct calculation to the precision of the simulation; it must be done in complex arithmetic, in double precision. At 1 GHz, $|\mathscr{R}| \approx 10^{-12}$, so $1/(1+\mathscr{R})$ differs from 1 only in the twelfth digit. Even exporting $\mathscr{R}'_i$ and $\mathscr{R}'_v$ with nine significant digits (ngspice's default `wrdata` format) before combining them produces an 18% error, and exporting with seven significant digits destroys the magnitude by more than an order of magnitude.

Neither injection ratio alone is the return ratio. At 1 kHz, $|a_v| \gg 1$ and the two sides of the break have equal impedance ($Z_d \approx R_F = 100\ \mathrm{k\Omega}$), so $\mathscr{R}'_i \approx \mathscr{R}'_v \approx a_v \approx 2\mathscr{R}$. At high frequency (e.g. 10 MHz and 1 GHz), $C_{\text{in}}$ lowers $|Z_d|$ well below $R_F$, and $|a_v|$ has already rolled off far below unity ($|a_v|=2.53\times10^{-5}$ at 10 MHz and $2.53\times10^{-9}$ at 1 GHz). Consequently, neither injection ratio tracks $\mathscr{R}$: $\mathscr{R}'_i=(1+a_v)Z_d/R_F \approx Z_d/R_F$ falls as $1/\omega$ with phase near $-90^\circ$ (exceeding $|\mathscr{R}|$ by four orders of magnitude at 10 MHz and eight orders at 1 GHz), while $\mathscr{R}'_v=a_v+R_F/Z_d \approx R_F/Z_d$ grows as $\omega$ with phase near $+90^\circ$. Both are dominated by the passive impedance ratio and satisfy $\mathscr{R}'_i\mathscr{R}'_v \approx 1$; only their complex combination cancels this passive factor to recover $\mathscr{R}\propto 1/\omega^3$.

### Step 5 — (b) Magnitude, phase and margins

![Return-ratio magnitude in dB versus log frequency: 54 dB at low frequency, crossing 0 dB at 7.95 kHz, −41.6 dB at the −180° frequency, then falling at −60 dB/decade](/q/grsim-09-44/solution-magnitude.svg)

![Return-ratio phase versus log frequency: −93.3° at the 7.95-kHz unity-gain frequency, −180° at 356 kHz, approaching −270°](/q/grsim-09-44/solution-phase.svg)

From the expression of Step 1, $|\mathscr{R}|$ is 500 (54 dB) up to 100 rad/s, falls at −20 dB/decade to $10^6$ rad/s, at −40 dB/decade to $5\times10^6$ rad/s, and at −60 dB/decade beyond.

- **Unity-gain frequency.** Since $\omega\gg100$, $|\mathscr{R}|\approx5\times10^4/\omega$, so $\omega_u\approx5\times10^4$ rad/s. The exact value is $4.99\times10^{4}$ rad/s ($f_u=7.95$ kHz), where
$$
\angle\mathscr{R}=-\arctan\frac{\omega_u}{100}-\arctan\frac{\omega_u}{10^6}-\arctan\frac{\omega_u}{5\times10^6}=-89.89^\circ-2.86^\circ-0.57^\circ=-93.32^\circ\approx-93.3^\circ,
$$
so the phase margin is $86.7^\circ$.
- **Gain margin.** The phase reaches −180° when the two upper poles together add 90° (with the 100-rad/s pole already at −90.0°), which happens at $\omega\approx\sqrt{10^6\cdot5\times10^6}=\sqrt{5}\times10^6\approx2.24\times10^6$ rad/s (356 kHz; exact value $355.9$ kHz). There $|\mathscr{R}|=0.00833$, so the gain margin is $-20\log_{10}(0.00833)=41.6$ dB.

| Quantity | Direct | ngspice (combined injections) |
|---|---|---|
| Unity-gain frequency | $4.99\times10^{4}$ rad/s (7.95 kHz) | 7.947 kHz |
| Phase at $f_u$ / phase margin | −93.3° / 86.7° | −93.3° / 86.7° |
| −180° frequency | $2.24\times10^{6}$ rad/s (356 kHz) | 355.9 kHz |
| Gain margin | 41.6 dB | 41.6 dB |

The simulated return ratio is identical to the one obtained by breaking the loop at the controlled source. This confirms that the two injections, combined with complex arithmetic, measure the true return ratio without disturbing the dc operating point.
