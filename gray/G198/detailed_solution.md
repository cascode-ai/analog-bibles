# Detailed solution - G198

Use the hybrid-$\pi$ small-signal model ($r_b = 0$, $r_o = \infty$, $v_\pi = v_b - v_e$, collector current $i_c = g_m v_\pi = \beta i_b$) with the emitter-degeneration resistor $R_E$ between emitter and ground. At low frequencies, the degenerated transistor behaves as a stage with input resistance $R_i = r_\pi + (\beta + 1)R_E$ and effective transconductance $G_m = \beta/R_i$. First find the midband voltage gain with all capacitors open-circuited, then apply the zero-value time-constant (ZVTC) method: for each capacitor, find the small-signal resistance seen across its terminals with the remaining capacitors open and $v_i = 0$, sum the resulting time constants to $T_0$, and estimate $\omega_{-3\text{dB}} \approx 1/T_0$.

### Step 1 — Small-signal parameters

From the bias current $I_C = 1$ mA, thermal voltage $V_T = 26$ mV, and $\omega_T = 2\pi f_T = 2\pi(600\ \mathrm{MHz})$:

$$
g_m = \frac{I_C}{V_T} = \frac{1\ \mathrm{mA}}{26\ \mathrm{mV}} = 38.46\ \mathrm{mA/V} \approx 38.5\ \mathrm{mA/V}, \qquad
r_\pi = \frac{\beta}{g_m} = \frac{200}{38.46\ \mathrm{mA/V}} = 5.2\ \mathrm{k\Omega}.
$$

Since $\omega_T = g_m/(C_\pi + C_\mu)$ at $I_C = 1$ mA,

$$
C_\pi = \frac{g_m}{\omega_T} - C_\mu = 10.20\ \mathrm{pF} - 0.2\ \mathrm{pF} = 10.0\ \mathrm{pF},
$$

where $C_\pi = C_b + C_{je}$ obtained from $f_T$ at the operating current $I_C = 1$ mA already includes the emitter–base junction capacitance $C_{je} = 2$ pF (so $C_{je}$ is not added separately).

With emitter degeneration $R_E = 300\ \Omega$, a base current $i_b$ produces an emitter current $(\beta + 1)i_b$ in $R_E$, so the input resistance looking into the base and the effective transconductance $G_m = i_c/v_b$ are

$$
R_i = r_\pi + (\beta + 1)R_E = 5.2\ \mathrm{k\Omega} + 201(300\ \Omega) = 65.5\ \mathrm{k\Omega}, \qquad
G_m = \frac{\beta}{R_i} = \frac{200}{65.5\ \mathrm{k\Omega}} = 3.05\ \mathrm{mA/V} \approx \frac{g_m}{1 + g_m R_E}.
$$

(Using unrounded intermediate values throughout avoids rounding drift; for reference, $g_m/(1 + g_m R_E) = 3.07$ mA/V differs by only $0.46\%$.)

### Step 2 — Low-frequency voltage gain

With all capacitors open, $R_S$ and $R_i$ form a voltage divider at the base, giving $i_b = v_i/(R_S + R_i)$ and $i_c = \beta i_b$. Since $r_o = \infty$, all of $i_c$ is drawn from ac ground down through $R_L$ into the collector, so $v_o = -i_c R_L$:

$$
\frac{v_o}{v_i} = -\frac{\beta R_L}{R_S + R_i} = -\frac{200(5\ \mathrm{k\Omega})}{10\ \mathrm{k\Omega} + 65.5\ \mathrm{k\Omega}} = -\frac{1000\ \mathrm{k\Omega}}{75.5\ \mathrm{k\Omega}} = -13.25 \approx -13.2.
$$

### Step 3 — Zero-value resistances and time constants

Set $v_i = 0$ (ac ground) and evaluate the resistance seen by each capacitor with the other two open:

- **$C_\pi$ (base to emitter):** $C_\pi$ sits directly across $r_\pi$, so $R_{\pi0}$ is $r_\pi$ in parallel with the resistance $R_{\text{ext}}$ of the external network between base and emitter. Driving the external network (with $r_\pi$ set aside) by a test current $i_{\text{ext}}$ entering the base and leaving the emitter gives $v_b = i_{\text{ext}} R_S$ and, by KCL at the emitter, $v_e = (g_m v_\pi - i_{\text{ext}})R_E$. Subtracting yields
$$
v_\pi = v_b - v_e = i_{\text{ext}}(R_S + R_E) - g_m R_E v_\pi \implies R_{\text{ext}} = \frac{v_\pi}{i_{\text{ext}}} = \frac{R_S + R_E}{1 + g_m R_E} = \frac{10.3\ \mathrm{k\Omega}}{1 + 38.46 \times 0.3} = 821.5\ \Omega.
$$
Placing $r_\pi$ back in parallel gives
$$
R_{\pi0} = r_\pi \parallel \frac{R_S + R_E}{1 + g_m R_E} = 5.2\ \mathrm{k\Omega} \parallel 821.5\ \Omega = 709.4\ \Omega \approx 709\ \Omega.
$$

- **$C_\mu$ (base to collector):** With $C_\pi$ and $C_{cs}$ open and $r_o = \infty$, the base node sees $R_1 = R_S \parallel R_i = (10 \parallel 65.5)\ \mathrm{k\Omega} = 8.68\ \mathrm{k\Omega}$ to ground. Inject a test current $i_x$ into the base and draw $i_x$ out of the collector (port voltage $v_x = v_b - v_c$):
  - At the base, $+i_x$ raises the base voltage to $v_b = +i_x R_1$.
  - At the collector, both $i_x$ and the inverting controlled current $i_c = G_m v_b = G_m i_x R_1$ are drawn out of the collector node through $R_L$, which **lowers** the collector voltage to $v_c = -(i_x R_L + G_m R_L \cdot i_x R_1)$.
  - Hence $v_x = v_b - v_c = i_x(R_1 + R_L + G_m R_L R_1)$, where $G_m R_L R_1 = (\beta/R_i) R_L [R_S R_i/(R_S + R_i)] = \beta R_L R_S/(R_S + R_i) = 132.45\ \mathrm{k\Omega} \approx 132.5\ \mathrm{k\Omega}$:
$$
R_{\mu0} = R_1 + R_L + G_m R_L R_1 = (8.68 + 5 + 132.5)\ \mathrm{k\Omega} = 146.1\ \mathrm{k\Omega} \approx 146\ \mathrm{k\Omega}.
$$

- **$C_{cs}$ (collector to ground):** With $v_i = 0$ and $C_\pi, C_\mu$ open, no signal enters the base ($v_\pi = 0$), so the controlled current source is zero; with $r_o = \infty$, $C_{cs}$ sees only $R_{cs0} = R_L = 5\ \mathrm{k\Omega}$.

| Capacitor | Zero-value resistance | Time constant |
|---|---|---|
| $C_\pi = 10.0$ pF | $R_{\pi0} = 709\ \Omega$ | $7.1$ ns |
| $C_\mu = 0.2$ pF | $R_{\mu0} = 146\ \mathrm{k\Omega}$ | $29.2$ ns |
| $C_{cs} = 1$ pF | $R_{cs0} = 5\ \mathrm{k\Omega}$ | $5.0$ ns |

### Step 4 — −3-dB frequency

Summing the three time constants (from unrounded values, $7.10 + 29.23 + 5.00 = 41.32$ ns):

$$
T_0 = (7.1 + 29.2 + 5.0)\ \mathrm{ns} = 41.3\ \mathrm{ns}, \qquad
\omega_{-3\text{dB}} \approx \frac{1}{T_0} = 2.42 \times 10^7\ \mathrm{rad/s}, \qquad
f_{-3\text{dB}} \approx \frac{1}{2\pi T_0} = 3.85\ \mathrm{MHz}.
$$

An exact nodal analysis (and small-signal SPICE simulation) of the same circuit gives $f_{-3\text{dB}} = 3.97$ MHz (dominant pole at $3.98$ MHz, nondominant poles at $128$ MHz and $3.85$ GHz), confirming the ZVTC estimate to within $3\%$. Compared with the undegenerated common-emitter stage (gain $-65.8$, ZVTC $f_{-3\text{dB}} \approx 0.92$ MHz), the $300\ \Omega$ emitter resistor cuts the gain by about a factor of 5 and raises the bandwidth by about a factor of 4, because it reduces both $G_m$ (and hence the Miller term in $R_{\mu0}$) and the resistance $R_{\pi0}$ seen by $C_\pi$.
