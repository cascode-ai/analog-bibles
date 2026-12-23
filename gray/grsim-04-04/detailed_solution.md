# Detailed solution - grsim-04-04

Inject a small-signal test current $i_t$ into the collector of $Q_2$ and trace how it splits. $Q_2$'s base current returns either through $R_1$ or down the diode stack $Q_4$–$Q_3$; the fraction flowing down the stack is mirrored by $Q_3$–$Q_1$ into $Q_2$'s emitter. This partial feedback determines how much of $Q_2$'s $\beta_0$ boosts $r_{o2}$. We then evaluate the dc bias and $R_o$ for $V_{CC} = 5\ \mathrm{V}$, $I_{IN} = 0$, $R_1 = 10\ \mathrm{k\Omega}$, estimate the minimum $V_{OUT}$ for both the dc current knee and the small-signal $R_o$ roll-off, and verify $R_o$, the $\beta_F$ sensitivity, and the large-signal $I_{OUT}$–$V_{OUT}$ curve in ngspice.

### Step 1 — Small-signal model

In the small-signal equivalent circuit, the ideal dc input source $I_{IN}$ is an open circuit regardless of its dc value, leaving only $R_1$ from ac ground ($V_{CC}$) to the upper base node $n$ ($Q_2$ base and $Q_4$ collector/base). Looking from node $n$ to ground through the two diode-connected transistors $Q_4$ and $Q_3$ (with $Q_1$'s base loading node $m$ negligibly for $\beta_0 \gg 1$), the small-signal resistance of the diode stack is

$$
r_d = \frac{1}{g_{m4}} + \frac{1}{g_{m3}} \approx \frac{2}{g_m}.
$$

$Q_3$–$Q_1$ forms a unity current mirror, so $Q_1$'s controlled collector current equals the small-signal current $i_d$ flowing down the diode stack (to within $1 + 2/\beta_0$). Keep $r_{o2}$ across $Q_2$'s collector and emitter. For $Q_1$'s output resistance $r_{o1}$, note that node $e$ ($Q_2$'s emitter) has voltage $v_e = v_n - v_{be2} = (-i_{b2})(r_{\pi 2} + R_1 \parallel r_d)$, so the shunt current into $r_{o1}$ is $(-i_{b2})(r_{\pi 2} + R_1 \parallel r_d)/r_{o1}$. Because $r_{\pi 2}/r_{o1} = \beta_0 V_T / V_A = 200(26\ \mathrm{mV})/130\ \mathrm{V} = 0.04 \ll 1$ (and $R_1 \parallel r_d \le r_d \ll r_{\pi 2}$), neglecting $r_{o1}$ alters $R_o$ by only $\approx 2\%$; we note the finite-$r_{o1}$ correction at the end of Step 3.

### Step 2 — Current division at the base node

Let $i_{b2}$ be the small-signal current entering $Q_2$'s base. Applying KCL at node $n$ gives

$$
\frac{v_n}{R_1} + \frac{v_n}{r_d} + i_{b2} = 0
\;\Rightarrow\;
i_d = \frac{v_n}{r_d} = -f\,i_{b2}, \qquad f = \frac{R_1}{R_1 + r_d}.
$$

Neglecting the small current in $r_{o1}$, $Q_1$ sinks $i_{c1} \approx i_d = -f\,i_{b2}$ from $Q_2$'s emitter, while $Q_2$'s emitter supplies $i_{e2} = i_t + i_{b2}$:

$$
i_t + i_{b2} = -f\,i_{b2}
\;\Rightarrow\;
i_{b2} = -\frac{i_t}{1 + f}, \qquad i_{e2} = \frac{f}{1 + f}\,i_t.
$$

### Step 3 — Output resistance

$Q_2$'s base–emitter voltage is $v_{be2} = r_{\pi 2} i_{b2} = -r_{\pi 2} i_t/(1 + f)$. Because $v_e \approx r_{\pi 2} i_t/(1 + f)$ is orders of magnitude smaller than $v_x \approx \beta_0 r_{o2} i_t/(1 + f)$ (ratio $\approx 2\times 10^{-4}$), KCL at $Q_2$'s collector gives

$$
i_t = g_{m2} v_{be2} + \frac{v_x - v_e}{r_{o2}} \approx -\frac{\beta_0}{1 + f}\,i_t + \frac{v_x}{r_{o2}}
\;\Rightarrow\;
R_o = \frac{v_x}{i_t} = r_{o2}\left(1 + \frac{\beta_0}{1 + f}\right) \approx \frac{\beta_0 r_{o2}}{1 + f}.
$$

If $r_{o1}$ is retained in the KCL at node $e$, $1 + f$ in the denominator becomes $1 + f + (r_{\pi 2} + R_1 \parallel r_d)/r_{o1}$.

- For large $R_1$ ($R_1 \gg r_d$), $f \to 1$: half of the base-current change is mirrored back into $Q_2$'s emitter, leaving only half of $\beta_0$ to multiply $r_{o2}$, so $R_o \to \beta_0 r_{o2}/2$.
- For $R_1 \to 0$, $f \to 0$: node $n$ is ac grounded and $R_o \to r_{o2}(1 + \beta_0) \approx \beta_0 r_{o2}$ (or, keeping $r_{o1}$, the standard cascode limit $r_{o2}[1 + g_{m2}(r_{\pi 2} \parallel r_{o1})]$).

### Step 4 — Numerical values

With $V_{CC} = 5\ \mathrm{V}$, $I_{IN} = 0$, and $R_1 = 10\ \mathrm{k\Omega}$, the dc reference current into the diode stack $Q_4$–$Q_3$ is set by $R_1$ across two forward-biased $V_{BE}$ drops (assuming forward-active operation for $V_{OUT} \gtrsim 1\ \mathrm{V}$). Iterating with $V_T = 26\ \mathrm{mV}$ and $I_S = 5\times10^{-15}\ \mathrm{A}$:

$$
V_{BE} = 26\ \mathrm{mV}\,\ln\frac{0.37\ \mathrm{mA}}{5\times10^{-15}\ \mathrm{A}} = 0.651\ \mathrm{V}, \qquad
I_{IN} = \frac{5\ \mathrm{V} - 2(0.651\ \mathrm{V})}{10\ \mathrm{k\Omega}} = 0.370\ \mathrm{mA}.
$$

Accounting for base currents in the bipolar cascode mirror (ignoring the Early effect):

$$
I_{OUT} = I_{IN}\left(1 - \frac{4\beta_F + 2}{\beta_F^2 + 4\beta_F + 2}\right) = 0.370\ \mathrm{mA}\,(1 - 0.0197) = 0.363\ \mathrm{mA}.
$$

Hence $r_{o2} = V_A/I_{OUT} = 130\ \mathrm{V}/0.363\ \mathrm{mA} = 358\ \mathrm{k\Omega}$, $r_d \approx 2(26\ \mathrm{mV}/0.37\ \mathrm{mA}) = 140\ \Omega$, $f = 10\ \mathrm{k\Omega}/10.14\ \mathrm{k\Omega} = 0.986$, and

$$
R_o = 358\ \mathrm{k\Omega}\left(1 + \frac{200}{1.986}\right) = 36.4\ \mathrm{M\Omega} \approx \frac{\beta_0 r_{o2}}{2}
$$

(including the $r_{\pi 2}/r_{o1} = 0.04$ term lowers this slightly to $35.8\ \mathrm{M\Omega}$).

### Step 5 — Minimum output voltage

Because $Q_2$'s base sits at $V_n = 2V_{BE} \approx 1.30\ \mathrm{V}$, its emitter (the collector of $Q_1$) sits one $V_{BE}$ above ground ($V_{E2} \approx 0.65\ \mathrm{V}$).

- **Hard-saturation / dc $I_{OUT}$ knee:** Using the standard criterion $V_{CE2} \ge V_{CE(\mathrm{sat})} \approx 0.2\ \mathrm{V}$,

  $$
  V_{OUT(\min)} \approx V_{BE} + V_{CE(\mathrm{sat})} \approx 0.65 + 0.20 = 0.85\ \mathrm{V}.
  $$

  Below $\approx 0.85\ \mathrm{V}$, $Q_2$ saturates heavily and $I_{OUT}$ drops sharply.
- **Earlier onset of $R_o$ degradation:** Because the active $R_o \approx 36.8\ \mathrm{M\Omega}$ corresponds to a tiny output conductance of $27\ \mathrm{nS}$, even a nanoampere-level forward bias across $Q_2$'s base–collector junction begins shunting $R_o$ well before hard saturation. With $V_{BC2} = V_n - V_{OUT} > 0$, the reverse BC junction adds an incremental conductance $g_{bc} \approx (1 + 1/\beta_R)(I_S/V_T)e^{V_{BC2}/V_T}$ (for SPICE default $\beta_R = 1$, the base-feedback term proportional to $f - \beta_R$ nearly cancels). Setting $g_{bc} = 1/R_o \approx 27\ \mathrm{nS}$ yields $V_{BC2} \approx 0.29\ \mathrm{V}$, i.e., $V_{OUT} \approx 1.30 - 0.29 \approx 1.01\ \mathrm{V}$ where $R_o$ is already halved; thus $R_o$ begins decreasing substantially below $V_{OUT} \approx 1.05\text{–}1.1\ \mathrm{V}$.

### Step 6 — $\beta_F$ sensitivity

Reducing $\beta_F$ by $50\%$ from $200$ to $100$ changes the mirror gain-error term from $802/40802 = 1.97\%$ to $402/10402 = 3.87\%$, so

$$
I_{OUT} = 0.370\ \mathrm{mA}\,(1 - 0.0387) = 0.356\ \mathrm{mA},
$$

which is $1.9\%$ lower than at $\beta_F = 200$. Because $R_o \approx \beta_0 r_{o2}/(1 + f)$ scales roughly linearly with $\beta_0$ (with $r_{o2} = 130\ \mathrm{V}/0.356\ \mathrm{mA} = 365\ \mathrm{k\Omega}$), $R_o$ nearly halves to $18.8\ \mathrm{M\Omega}$.

### Step 7 — SPICE check

```spice
* grsim-04-04 bipolar cascode current mirror
VCC  vcc 0 5
R1   vcc n 10k
Q4   n n m npn
Q3   m m 0 npn
Q2   out n e npn
Q1   e m 0 npn
VOUT out 0 3
.model npn npn is=5e-15 bf=200 vaf=130
.control
dc VOUT 0 5 1m
let iout = -i(VOUT)
wrdata iv.txt iout
op
tf v(n) VOUT
print all
.endc
.end
```

The input resistance seen by `VOUT` from `.tf` at $3\ \mathrm{V}$ is $R_o$ (ngspice default $27\ ^\circ\mathrm{C}$, $V_T \approx 25.86\ \mathrm{mV}$; running at $28.57\ ^\circ\mathrm{C}$ for $V_T = 26\ \mathrm{mV}$ shifts $I_{OUT}$ and $R_o$ by $< 0.2\%$). The simulation was repeated with `bf=100`, and `.tf` was also swept across $V_{OUT}$ near the knee to track $R_o(V_{OUT})$.

| Quantity | Hand | ngspice ($27\ ^\circ\mathrm{C}$) |
|---|---|---|
| $I_{OUT}$ at $3\ \mathrm{V}$, $\beta_F = 200$ | $0.363\ \mathrm{mA}$ | $0.3634\ \mathrm{mA}$ |
| $I_{OUT}$ at $3\ \mathrm{V}$, $\beta_F = 100$ | $0.356\ \mathrm{mA}$ ($-1.9\%$) | $0.3564\ \mathrm{mA}$ ($-1.91\%$) |
| $R_o$ at $3\ \mathrm{V}$, $\beta_F = 200$ | $36.4\ \mathrm{M\Omega}$ | $36.8\ \mathrm{M\Omega}$ |
| $R_o$ at $3\ \mathrm{V}$, $\beta_F = 100$ | $18.8\ \mathrm{M\Omega}$ | $19.2\ \mathrm{M\Omega}$ |
| DC $I_{OUT}$ knee ($I_{OUT}$ within $0.1\%$ of $3\ \mathrm{V}$ value) | $\approx 0.85\ \mathrm{V}$ | $0.85\ \mathrm{V}$ |
| $R_o$ roll-off ($R_o$ drops to $50\%$ of active value, $\beta_F = 200$) | $\approx 1.01\ \mathrm{V}$ | $1.01\ \mathrm{V}$ ($30.5\ \mathrm{M\Omega}$ at $1.05\ \mathrm{V}$, $16.3\ \mathrm{M\Omega}$ at $1.00\ \mathrm{V}$, $0.62\ \mathrm{M\Omega}$ at $0.90\ \mathrm{V}$) |

![ngspice IOUT versus VOUT of the bipolar cascode mirror for BF = 200 and BF = 100, showing the 0.85 V dc knee, the 1.05 V Ro roll-off onset, and the flat active region](/q/grsim-04-04/solution-iv.svg)

Above $V_{OUT} \approx 1.1\ \mathrm{V}$, the curve is essentially flat at $0.363\ \mathrm{mA}$ with slope $1/(36.8\ \mathrm{M\Omega}) \approx 0.027\ \mu\mathrm{A/V}$ (slightly higher $R_o$ than the $V_A/I_{OUT}$ hand value because Gummel-Poon increases both $r_{o2}$ and $\beta_{02}$ by $1 + V_{CE2}/V_A \approx 1.018$). Below $\approx 1.05\ \mathrm{V}$, slight forward bias of $Q_2$'s BC junction rapidly degrades $R_o$ (to $16.3\ \mathrm{M\Omega}$ at $1.00\ \mathrm{V}$, $0.62\ \mathrm{M\Omega}$ at $0.90\ \mathrm{V}$, and $91\ \mathrm{k\Omega}$ at $0.85\ \mathrm{V}$). Below the dc knee at $0.85\ \mathrm{V}$, $Q_2$ saturates deeply and $I_{OUT}$ falls steeply, crossing zero at $0.63\ \mathrm{V}$. As $V_{OUT}$ approaches $0\ \mathrm{V}$, $Q_2$'s forward-biased BC junction clamps node $n$ down to $V_n \approx 0.65\ \mathrm{V}$, leaving only $\approx 0.32\ \mathrm{V}$ across each of $Q_4$ and $Q_3$; thus $Q_1, Q_3, Q_4$ are virtually cut off and almost all of $R_1$'s current ($(5 - 0.65)\ \mathrm{V}/10\ \mathrm{k\Omega} = 0.435\ \mathrm{mA}$) flows out of the output terminal ($I_{OUT} = -0.435\ \mathrm{mA}$ at $V_{OUT} = 0$). With $\beta_F = 100$, the plateau current is $1.9\%$ lower and the active-region slope nearly doubles ($R_o = 19.2\ \mathrm{M\Omega}$), matching the hand analysis.
