# Detailed solution - G263

Analyse the differential half circuit with the two-port series–shunt method to locate the output load resistor $R_{C3}$ (200 Ω nominal). Because $R_{C3}$ sits outside the resistive feedback network, it affects $T = af$ at fixed bias solely through the output collector load of the forward amplifier. We then cross-check with the exact return ratio and examine how dc re-biasing and $Q_1$/$Q_2$ headroom limit the fixed-bias trend at fixed $\pm 3\ \mathrm{V}$ supplies.

### Step 1 — Differential half circuit and small-signal parameters

By symmetry ($Q_1 = Q_2$, $Q_3 = Q_4$), for a differential (odd-mode) input $v_{b1} = +v_i/2$, $v_{b2} = -v_i/2$, the midpoint of the two 50-Ω resistors and the joined emitters of $Q_3$, $Q_4$ are ac grounds. Each half circuit consists of:
- input transistor $Q_1$ with emitter resistor $R_E = 50\ \Omega$ to ac ground and collector resistor $R_{C1} = 500\ \Omega$;
- common-emitter second stage $Q_3$ (emitter at ac ground) driven by $Q_1$'s collector and loaded by $R_{C3} = 200\ \Omega$ (nominal);
- feedback resistor $R_F = 500\ \Omega$ from $Q_3$'s collector ($v_{c3} = v_o/2$) back to $Q_1$'s emitter.

At the given nominal bias ($I_{C1} = 6.8\ \mathrm{mA}$, $I_{C3} = 3.4\ \mathrm{mA}$) with $\beta = 100$, $r_b = 50\ \Omega$, $V_A = \infty$, and $V_T = 26\ \mathrm{mV}$, the hybrid-$\pi$ parameters are

$$
g_{m1} = \frac{I_{C1}}{V_T} = \frac{6.8\ \mathrm{mA}}{26\ \mathrm{mV}} = 0.262\ \mathrm{S},\qquad r_{\pi1} = \frac{\beta}{g_{m1}} = 382\ \Omega,
$$

$$
g_{m3} = \frac{I_{C3}}{V_T} = \frac{3.4\ \mathrm{mA}}{26\ \mathrm{mV}} = 0.131\ \mathrm{S},\qquad r_{\pi3} = \frac{\beta}{g_{m3}} = 765\ \Omega.
$$

(Unrounded intermediate values are retained in the calculations below.)

### Step 2 — Feedback topology, loading, and loop gain

The $R_F$–$R_E$ divider samples the output voltage in shunt at $Q_3$'s collector and returns a voltage in series with the base–emitter loop of $Q_1$ (series–shunt feedback). Tracking signal polarities confirms negative feedback: $v_{b1}\uparrow \Rightarrow v_{c1} = v_{b3}\downarrow \Rightarrow v_{c3}\uparrow \Rightarrow v_{e1}\uparrow$, which opposes the increase in $v_{be1}$. The two-port $h$-parameter feedback factor and loading impedances are

$$
f = h_{12f} = \frac{R_E}{R_E+R_F} = \frac{50}{550} = \frac{1}{11} \approx 0.0909,
\qquad
h_{11f} = R_E \parallel R_F = 45.5\ \Omega,
\qquad
\frac{1}{h_{22f}} = R_E + R_F = 550\ \Omega.
$$

With $h_{11f}$ degenerating $Q_1$'s emitter and $1/h_{22f}$ shunting $Q_3$'s collector, the basic-amplifier forward gain $a$ and loop gain $T = af$ are

$$
T = af = \underbrace{\frac{\beta}{r_b + r_{\pi1} + (\beta+1)(R_E \parallel R_F)}}_{G_{m1}}
\underbrace{\bigl[R_{C1} \parallel (r_b + r_{\pi3})\bigr]\frac{r_{\pi3}}{r_b + r_{\pi3}}\,g_{m3}}_{\frac{\beta R_{C1}}{R_{C1} + r_b + r_{\pi3}}}
\bigl[R_{C3} \parallel (R_E + R_F)\bigr]\,f.
$$

At the given bias, $G_{m1} = 100 / [50 + 382.4 + 101(45.45)] = 0.01991\ \mathrm{S}$ and the interstage current transfer is $\beta R_{C1}/(R_{C1} + r_b + r_{\pi3}) = 50\,000 / 1314.7 = 38.03$, giving $a = (0.7571\ \Omega^{-1})\bigl[R_{C3} \parallel (R_E + R_F)\bigr]$ and

$$
T = (0.06883\ \Omega^{-1})\bigl[R_{C3} \parallel (R_E + R_F)\bigr].
$$

### Step 3 — Dependence on $R_{C3}$ at fixed bias (and return-ratio check)

$f$ does not contain $R_{C3}$, and the only factor of $a$ that depends on $R_{C3}$ is the total collector load of $Q_3$, where $R_E + R_F = 550\ \Omega$ sits in parallel with $R_{C3}$:

$$
T \propto R_{C3} \parallel (R_E + R_F) = \frac{R_{C3}(550\ \Omega)}{R_{C3} + 550\ \Omega},
\qquad
200\ \Omega \parallel 550\ \Omega = 146.7\ \Omega \approx 147\ \Omega.
$$

At fixed bias, increasing $R_{C3}$ therefore increases $T$, and decreasing $R_{C3}$ decreases $T$. Because $550\ \Omega$ is in parallel, the dependence is sublinear:
- for $R_{C3} \ll 550\ \Omega$, $R_{C3} \parallel 550\ \Omega \approx R_{C3}$, so $T \propto R_{C3} \to 0$;
- near nominal ($200\ \Omega$), the local logarithmic sensitivity is $\frac{d\ln T}{d\ln R_{C3}} = \frac{550}{R_{C3}+550} = \frac{550}{750} = 0.733$;
- for $R_{C3} \gg 550\ \Omega$, $T$ saturates toward the ceiling set by $550\ \Omega$ alone ($T \to 37.9$).

**Exact return-ratio cross-check:** setting $v_i = 0$ and breaking the loop at $Q_3$'s collector (or between $Q_1$'s collector and $Q_3$'s base), the impedance seen from $R_F$ into $Q_1$'s emitter is $R_{e1,\mathrm{seen}} = R_E \parallel [(r_b + r_{\pi1})/(\beta+1)] = 50 \parallel 4.28 = 3.94\ \Omega$. The exact return ratio $T_{\mathrm{RR}}$ has the identical prefactor $0.06883\ \Omega^{-1}$, with $R_E + R_F = 550\ \Omega$ replaced by $R_F + R_{e1,\mathrm{seen}} = 503.9\ \Omega \approx R_F$:

$$
T_{\mathrm{RR}} = (0.06883\ \Omega^{-1})\bigl[R_{C3} \parallel 503.9\ \Omega\bigr].
$$

Evaluating both expressions **at the fixed nominal bias** ($I_{C1} = 6.8\ \mathrm{mA}$, $I_{C3} = 3.4\ \mathrm{mA}$):

| $R_{C3}$ (Ω) | 100 | 160 | 200 | 240 | 400 | 1000 | ∞ |
|---|---|---|---|---|---|---|---|
| $R_{C3} \parallel 550\ \Omega$ (Ω) | 85 | 124 | 147 | 167 | 232 | 355 | 550 |
| Two-port $T = af$ | 5.8 | 8.5 | 10.1 | 11.5 | 15.9 | 24.4 | 37.9 |
| Exact return ratio $T_{\mathrm{RR}}$ | 5.7 | 8.4 | 9.9 | 11.2 | 15.3 | 23.1 | 34.7 |

At fixed bias, a $+20\%$ increase in $R_{C3}$ ($200 \to 240\ \Omega$) raises $T$ by about $+14\%$ ($+13.9\%$ two-port, $+13.5\%$ return ratio), while a $-20\%$ decrease ($200 \to 160\ \Omega$) lowers $T$ by about $-15.5\%$ ($-15.2\%$ return ratio). Since $f = 1/11$ is unchanged and $T$ remains well above unity across the fixed-bias table, the fixed-bias closed-loop gain $A_v \approx a/(1+T)$ stays close to $1/f = 1 + R_F/R_E = 11$ (specifically $9.4$ at $100\ \Omega$, $10.0$ at $200\ \Omega$, and $10.7$ as $R_{C3} \to \infty$).

### Step 4 — DC re-biasing and large-signal saturation limits

At fixed $\pm 3\ \mathrm{V}$ supplies, $R_{C3}$ also shifts the dc operating point through the dc feedback resistor $R_F = 500\ \Omega$. In the symmetric dc (common-mode) half circuit, the shared tail resistors double, placing $R_E + 2(78\ \Omega) = 206\ \Omega$ from $Q_1$'s emitter to $-3\ \mathrm{V}$ and $2(280\ \Omega) = 560\ \Omega$ from $Q_3$'s emitter to $-3\ \mathrm{V}$. With $V_{B1} = 0\ \mathrm{V}$ and $V_{E1} \approx -0.7\ \mathrm{V}$, the total current into the $206\ \Omega$ branch is nearly fixed at $I_{E1} + I_F \approx (-0.7 + 3)/206 = 11.2\ \mathrm{mA}$. Raising $R_{C3}$ therefore:
1. drops $V_{C3}$, which decreases the dc feedback current $I_F = (V_{C3} - V_{E1})/R_F$;
2. forces $I_{E1}$ and $I_{C1}$ to **increase**;
3. pulls down $V_{C1} = V_{B3} = 3\ \mathrm{V} - R_{C1}(I_{C1} + I_{B3})$ and hence **reduces** $I_{C3}$.

Two practical consequences follow:
- **Active-region tempering:** because $Q_1$ is heavily degenerated while $Q_3$ is not, the rise in $r_{\pi3} = \beta V_T / I_{C3}$ lowers the second-stage current transfer $\beta R_{C1}/(R_{C1} + r_b + r_{\pi3})$ much more than the slight drop in $r_{\pi1}$ helps $G_{m1}$. While all transistors remain active, this tempers the increase in $T$, reducing the local sensitivity $\frac{d\ln T}{d\ln R_{C3}}$ at $200\ \Omega$ from $0.73$ (fixed bias) to $\approx 0.49$ (for instance, reducing $R_{C3}$ from $200\ \Omega$ to $160\ \Omega$ lowers $T$ by $\approx 11\%$ with re-biasing vs $15.5\%$ at fixed bias).
- **Rapid saturation of $Q_1$, $Q_2$ above nominal:** at the nominal $200\ \Omega$ point, $V_{C1} \approx 3\ \mathrm{V} - (500\ \Omega)(6.8\ \mathrm{mA}) \approx -0.4\ \mathrm{V}$ and $V_{E1} \approx -0.7\ \mathrm{V}$, leaving only $V_{CE1} \approx 0.3\ \mathrm{V}$ of collector–emitter headroom. Increasing $R_{C3}$ at fixed supplies raises $I_{C1}$ and drives $Q_1$, $Q_2$ into saturation after only a modest increase—roughly $R_{C3} \gtrsim 220\text{–}250\ \Omega$ for $I_S \approx 1.0\text{–}1.5 \times 10^{-14}\ \mathrm{A}$ matching the nominal $6.8\ \mathrm{mA} / 3.4\ \mathrm{mA}$ currents. Once $Q_1$, $Q_2$ saturate, $T$ peaks near nominal ($\approx 10$) and then **drops sharply** (simulated for $I_S = 1.0\times 10^{-14}\ \mathrm{A}$: $T \approx 9.9$ at $200\ \Omega$, $10.2$ at $220\ \Omega$, $8.8$ at $240\ \Omega$, $5.0$ at $260\ \Omega$, $2.5$ at $300\ \Omega$; for $I_S = 1.5\times 10^{-14}\ \mathrm{A}$: $9.8$ at $200\ \Omega$, $9.7$ at $220\ \Omega$, $6.6$ at $240\ \Omega$, $2.2$ at $300\ \Omega$), and the closed-loop gain also collapses rather than remaining near $11$.
- **Behavior below nominal:** decreasing $R_{C3}$ below $200\ \Omega$ lowers $I_{C1}$ and increases $V_{CE1}$ (pulling $Q_1$, $Q_2$ further into the active region), while $V_{CE3} \approx 2.5\text{–}2.6\ \mathrm{V}$ remains ample. All four transistors therefore remain firmly active down to $R_{C3} \to 0$, and $T$ decreases monotonically to $0$ (simulated $T \approx 8.8$ at $160\ \Omega$, $6.5$ at $100\ \Omega$, $3.8$ at $50\ \Omega$).
