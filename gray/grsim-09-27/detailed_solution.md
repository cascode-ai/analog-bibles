# Detailed solution - grsim-09-27

Without $C_c$ the two-stage op amp has two widely spaced but uncompensated poles: one at the high-impedance first-stage output, and one at the output node, set by parasitic capacitances. The loop is closed by the divider $1\ \mathrm{M\Omega}$ / $R_x$, giving a series-shunt feedback network with low-frequency feedback factor $\beta=R_x/(1\ \mathrm{M\Omega}+R_x)$. Neglecting high-frequency input loading at $M_1$'s gate, the loop gain is $T(j\omega)=a(j\omega)\beta$: for a phase margin $\phi_M$, find the frequency where the open-loop phase is $-180^\circ+\phi_M$ and choose $\beta=1/|a|$ there. Simulate the open-loop response, determine the forward voltage gain and open-loop-derived $R_x$, then verify the closed loops—including the pole formed by $R_x\parallel1\ \mathrm{M\Omega}$ with $M_1$'s input capacitance that the open-loop run does not see.

### Step 1 — Simulation setup

The models are level 1 with the given $k'$, $V_t$, $t_{ox}$, overlap and junction data. Effective channel length is $L_{\text{eff}}=8-2(0.3)-1=6.4\ \mu\mathrm{m}$ for all devices, giving $\lambda_n=0.2/6.4=0.03125\ \mathrm{V^{-1}}$ and $\lambda_p=0.1/6.4=0.015625\ \mathrm{V^{-1}}$. Body-effect parameters from $N_A=10^{15}\ \mathrm{cm^{-3}}$ and $N_D=10^{16}\ \mathrm{cm^{-3}}$ ($T=300\ \mathrm{K}$, $n_i=1.45\times10^{10}\ \mathrm{cm^{-3}}$) are $\gamma_n=0.21\ \mathrm{V^{1/2}}$, $\phi_n=0.58\ \mathrm{V}$ and $\gamma_p=0.67\ \mathrm{V^{1/2}}$, $\phi_p=0.70\ \mathrm{V}$. Drain and source regions are $2\ \mu\mathrm{m}$ wide: $A_D=A_S=W\cdot2\ \mu\mathrm{m}$ and $P_D=P_S=2(W+2\ \mu\mathrm{m})$. With $20\ \mu\mathrm{A}$ of bias, all devices operate in saturation with $I_{D1}=I_{D2}=10.4\ \mu\mathrm{A}$ and $I_{D6}=I_{D7}=21.2\ \mu\mathrm{A}$. $M_1$'s gate is the inverting input with respect to $v_o$, which is why the feedback divider returns to it while the input is applied to $M_2$'s gate.

```spice
* grsim-09-27 uncompensated op amp (effective L = 6.4 um, 2-um diffusions)
.model nm nmos level=1 kp=60.4u vto=0.7 lambda=0.03125 gamma=0.21 phi=0.58 tox=40n
+ cgso=0.35n cgdo=0.35n cj=0.08m cjsw=0.5n mj=0.5 mjsw=0.5 pb=0.65
.model pm pmos level=1 kp=30.2u vto=-0.7 lambda=0.015625 gamma=0.67 phi=0.70 tox=40n
+ cgso=0.35n cgdo=0.35n cj=0.20m cjsw=1.5n mj=0.5 mjsw=0.5 pb=0.65
VDD vdd 0 5
VSS vss 0 -5
IB g8 vss 20u
M8 g8 g8 vdd vdd pm w=100u l=6.4u ad=200p as=200p pd=204u ps=204u
M5 s g8 vdd vdd pm w=100u l=6.4u ad=200p as=200p pd=204u ps=204u
M7 o g8 vdd vdd pm w=100u l=6.4u ad=200p as=200p pd=204u ps=204u
M1 d1 inm s vdd pm w=100u l=6.4u ad=200p as=200p pd=204u ps=204u
M2 d2 inp s vdd pm w=100u l=6.4u ad=200p as=200p pd=204u ps=204u
M3 d1 d1 vss vss nm w=50u l=6.4u ad=100p as=100p pd=104u ps=104u
M4 d2 d1 vss vss nm w=50u l=6.4u ad=100p as=100p pd=104u ps=104u
M6 o d2 vss vss nm w=100u l=6.4u ad=200p as=200p pd=204u ps=204u
* open loop: RL o 0 1meg / Lf o inm 1e9 / Cf inm 0 1 / Vp inp 0 ac 1
* closed loop: RF o inm 1meg / RX inm 0 {Rx} / Vp inp 0 ac 1 pulse(0 {0.1/Acl} 50n 1n 1n 10u 20u)
.ac dec 200 10 1g
.end
```

### Step 2 — Open-loop response

With the $1\text{-M}\Omega$ load and $M_1$'s gate held at ac ground (while $L_f$ establishes a dc unity-gain bias near $v_o = 0\ \mathrm{V}$):

| Quantity | ngspice |
|---|---|
| DC gain $a_0$ | $2.55\times10^{4}$ (88.1 dB) |
| Dominant pole ($-3\ \mathrm{dB}$) | $15.7\ \mathrm{kHz}$ |
| Phase $-135^\circ$ (effective second pole) | $6.84\ \mathrm{MHz}$, where $\lvert a\rvert=46.7$ ($33.4\ \mathrm{dB}$) |
| Phase $-180^\circ$ | $29.1\ \mathrm{MHz}$, where $\lvert a\rvert=3.21$ ($10.1\ \mathrm{dB}$) |

The first-stage output (gate of $M_6$, about $0.40\ \mathrm{pF}$ of $C_{gs6}$ plus drain junctions and overlaps, at roughly $2.16\ \mathrm{M\Omega}$) sets the dominant pole. The output node (drain junction and overlap capacitances, about $0.19\ \mathrm{pF}$, at $532\ \mathrm{k\Omega}$, split further by $C_{gd6}=35\ \mathrm{fF}$) sets the second pole in the megahertz range, while the $M_3$–$M_4$ current mirror adds a pole-zero pair near $27/54\ \mathrm{MHz}$. Phase reaches $-180^\circ$ at $29.1\ \mathrm{MHz}$ with $|a|=3.21>1$, so a unity-gain follower is unstable.

![Open-loop voltage gain magnitude and phase of the uncompensated CMOS op amp with a 1-MΩ load from 1 kHz to 1 GHz: dc gain 88.1 dB, dominant pole 15.7 kHz, −135° at 6.84 MHz (|a| = 46.7), and −180° at 29.1 MHz (|a| = 3.21, unstable at unity gain)](/q/grsim-09-27/solution-open-loop.svg)

### Step 3 — Forward voltage gain and $R_x$ from the open-loop data

In the series-shunt feedback configuration ($R_F=1\ \mathrm{M\Omega}$ from $v_o$ to $M_1$'s gate, $R_x$ from $M_1$'s gate to ground, and input $v_i$ at $M_2$'s gate):
- Output loading of the feedback network (with the input port open-circuited) is $R_F+R_x=1\ \mathrm{M\Omega}+R_x$. Because $R_x\ll1\ \mathrm{M\Omega}$, this loading is essentially the $1\text{-M}\Omega$ resistor already included in the open-loop simulation.
- Input loading (with the output shorted) places $R_x\parallel1\ \mathrm{M\Omega}$ in series with $M_1$'s gate. At dc—and in the ideal open-loop estimate that neglects $M_1$'s gate capacitance—the MOSFET gate draws zero current, so this series impedance produces no attenuation.

Therefore, from the open-loop data, the **forward voltage gain** of the feedback configuration is approximately equal to the simulated $1\text{-M}\Omega$-loaded open-loop gain $a(j\omega)$, with dc value $a_0=2.55\times10^4$ ($88.1\ \mathrm{dB}$) and frequency response given in Step 2.

At the crossover frequency $f_c$ the open-loop phase must be $-180^\circ+\phi_M$, and $|a(f_c)|\beta=1$:

$$
\beta=\frac{1}{|a(f_c)|},\qquad R_x=\frac{\beta}{1-\beta}\,(1\ \mathrm{M\Omega}),\qquad \frac{v_o}{v_i}\Big|_{\text{dc}}\approx\frac{1}{\beta}.
$$

| $\phi_M$ | $f_c$ | $\lvert a(f_c)\rvert=1/\beta$ | $R_x$ |
|---|---|---|---|
| 80° | 1.49 MHz | 265 | 3.79 kΩ |
| 60° | 4.36 MHz | 83.6 | 12.1 kΩ |
| 45° | 6.84 MHz | 46.7 | 21.9 kΩ |
| 20° | 13.2 MHz | 15.6 | 68.6 kΩ |

For example, at $60^\circ$ the phase is $-120^\circ$ at $4.36\ \mathrm{MHz}$, where $|a|=83.6$; then $\beta=0.0120$ and $R_x=0.0120/(1-0.0120)\times1\ \mathrm{M\Omega}=12.1\ \mathrm{k\Omega}$.

### Step 4 — Closed loops with these $R_x$: the missing input pole

Simulating the feedback circuits with these values (the $1\text{-M}\Omega$ resistor now serving as the feedback resistor $R_F$) and measuring the actual loop gain by Tian double injection (voltage and current injection) at $M_1$'s gate gives:

| Target $\phi_M$ | Actual $\phi_M$ | Peaking | Overshoot (100-mV step) |
|---|---|---|---|
| 80° | 79.7° | none | 0 % |
| 60° | 54.5° | 0.7 dB | 13.8 % |
| 45° | 24.7° | 8.1 dB | 45.6 % |
| 20° | −37.0° | — | oscillates (output swings to ~3.4–4 V) |

The margins are smaller than intended, increasingly so for larger $R_x$. The open-loop run drove $M_1$'s gate from an ideal source, whereas in the feedback circuit the gate is driven through $R_x\parallel1\ \mathrm{M\Omega}$. $M_1$'s gate capacitance ($C_{gs1}=\tfrac23WL_{\text{eff}}C_{ox}+WC_{\text{ov}}=0.40\ \mathrm{pF}$ plus $C_{gd1}=35\ \mathrm{fF}$, partially bootstrapped by movement of the common source node $s$ at lower frequencies to an effective $C_{\text{in}}\approx0.3\text{–}0.4\ \mathrm{pF}$ in the $5\text{–}10\ \mathrm{MHz}$ range) forms a high-frequency pole in the forward/feedback loop at $1/[2\pi(R_x\parallel1\ \mathrm{M\Omega})C_{\text{in}}]$. For $R_x=21.9\ \mathrm{k\Omega}$ this pole lies near $19\text{–}22\ \mathrm{MHz}$ and costs roughly $20^\circ$ at the $7.3\text{-MHz}$ crossover, accounting for the observed drop from $45^\circ$ to $24.7^\circ$. For $R_x=68.6\ \mathrm{k\Omega}$ the pole drops to $\sim5\text{–}6\ \mathrm{MHz}$, below crossover, and the loop becomes unstable.

### Step 5 — $R_x$ from the true loop gain

Including that loading (sweeping $R_x$ and measuring the true loop gain by double injection at $M_1$'s gate) gives the values that actually achieve the required margins:

| Target $\phi_M$ | $R_x$ | Actual $\phi_M$ | DC closed-loop gain | Crossover $f_c$ | $-3\text{-dB}$ bandwidth | Peaking | Overshoot |
|---|---|---|---|---|---|---|---|
| 80° | 3.69 kΩ | 80.0° | 269 (48.6 dB) | 1.46 MHz | 1.83 MHz | none | 0 % |
| 60° | 10.3 kΩ | 60.1° | 97.7 (39.8 dB) | 3.91 MHz | 7.06 MHz | 0.07 dB | 8.1 % |
| 45° | 15.1 kΩ | 45.1° | 67.0 (36.5 dB) | 5.50 MHz | 9.63 MHz | 2.5 dB | 23.5 % |
| 20° | 23.6 kΩ | 20.0° | 43.3 (32.7 dB) | 7.63 MHz | 11.7 MHz | 10.0 dB | 50.9 % |

Each transient run uses an input step of $100\ \mathrm{mV}/A_{\text{cl}}$ (using the exact simulated dc closed-loop gain $A_{\text{cl}}$) so that all four outputs settle to an exact $100\text{-mV}$ step.

![Closed-loop gain magnitude in dB versus frequency for the four phase margins: flat at 48.6 dB with no peaking at 80°, then progressively lower gain and stronger peaking near 6–8 MHz up to 10.0 dB at 20°](/q/grsim-09-27/solution-closed-loop.svg)

![Closed-loop output responses to a 100-mV output step: smooth settling at 80° (0% overshoot), 8.1% overshoot at 60°, 23.5% at 45°, and 50.9% with prolonged ringing at 20°](/q/grsim-09-27/solution-step.svg)

### Step 6 — Comments

- **Gain versus bandwidth.** A larger $R_x$ means stronger feedback ($\beta$ larger), so the closed-loop dc gain falls ($\approx1/\beta$) and the $-3\text{-dB}$ bandwidth rises, from $1.83\ \mathrm{MHz}$ at a gain of $269$ to $11.7\ \mathrm{MHz}$ at $43.3$. Pushing the crossover frequency up toward the nondominant poles is what erodes the phase margin.
- **Peaking and overshoot follow the phase margin,** closely matching second-order theory: $0$ at $80^\circ$ (overdamped, $\zeta\approx1.2$), very small at $60^\circ$ ($8.1\%$ overshoot and $0.07\ \mathrm{dB}$ peaking), $2.5\ \mathrm{dB}$ and $23.5\%$ at $45^\circ$, and $10.0\ \mathrm{dB}$ and $50.9\%$ with prolonged ringing at $20^\circ$. These agree well with standard two-pole predictions ($\approx 9\%$, $\approx 23\%$, and $\approx 57\%$ overshoot for $60^\circ$, $45^\circ$, and $20^\circ$).
- **The feedback network is part of the loop.** $R_x$ values taken from an open-loop simulation with the feedback node driven by an ideal source overestimate the achievable margin, because the feedback divider impedance $R_x\parallel1\ \mathrm{M\Omega}$ and $M_1$'s input capacitance add a high-frequency pole. With the $1\text{-M}\Omega$ feedback resistor, only $0.3\text{–}0.4\ \mathrm{pF}$ of input capacitance already matters at a few megahertz, and the $20^\circ$ design based on open-loop data alone oscillates. The loop gain must therefore be measured with the feedback network in place, by double injection at $M_1$'s gate.
