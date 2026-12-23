# Detailed solution - grsim-04-01

All five identical npn transistors share one base–emitter voltage and are assumed to operate in the forward-active region. Two diode-connected input devices ($Q_1$, $Q_2$) and three parallel output devices ($Q_3$–$Q_5$) set a nominal mirror ratio of $3/2$. The Early effect causes $I_{OUT}$ to rise linearly with $V_{OUT}$, and the output resistance is the parallel combination of the three output transistors. Base currents are ignored in the hand analysis and included in the SPICE verification.

### Step 1 — Input current and $V_{BE}$

Ignoring base currents, the current through $R = 10\ \mathrm{k\Omega}$ splits equally between the diode-connected pair $Q_1$ and $Q_2$:

$$
I_{IN} = \frac{V_{CC} - V_{BE}}{R} = 2I_{C1}.
$$

Because $Q_1$ and $Q_2$ have $V_{BC} = 0$, the collector current follows $I_{C1} = I_S\exp(V_{BE}/V_T)$, so $V_{BE} = V_T\ln(I_{C1}/I_S)$. Starting from $V_{BE} \approx 0.7\ \mathrm{V}$ ($I_{IN} = 1.430\ \mathrm{mA}$, $I_{C1} = 0.715\ \mathrm{mA}$) and iterating to convergence with $V_T = 26\ \mathrm{mV}$ and $I_S = 5\times10^{-15}\ \mathrm{A}$:

$$
V_{BE} = 26\ \mathrm{mV}\,\ln\frac{0.7166\ \mathrm{mA}}{5\times10^{-15}\ \mathrm{A}} = 0.6679\ \mathrm{V} \approx 0.668\ \mathrm{V},
$$

$$
I_{IN} = \frac{15\ \mathrm{V} - 0.6679\ \mathrm{V}}{10\ \mathrm{k\Omega}} = 1.4332\ \mathrm{mA} \approx 1.433\ \mathrm{mA}, \qquad I_{C1} = I_{C2} = 0.7166\ \mathrm{mA}.
$$

### Step 2 — Mirror ratio and output current

$Q_3$–$Q_5$ share the same $V_{BE}$ as $Q_1$ and $Q_2$. At $V_{OUT} = V_{BE}$ (so $V_{BC} = 0$ for all five devices and there is no Early mismatch), each output transistor carries $I_{C1} = I_{IN}/2$, giving

$$
I_{OUT0} = I_{OUT}\big|_{V_{OUT}=V_{BE}} = 3I_{C1} = \frac{3}{2}I_{IN} = 2.1498\ \mathrm{mA} \approx 2.150\ \mathrm{mA}.
$$

Including the Early effect in the standard Gummel-Poon ($V_{BC}$-referenced) form $I_C = I_S\exp(V_{BE}/V_T)(1 - V_{BC}/V_A) = I_S\exp(V_{BE}/V_T)[1 + (V_{CE} - V_{BE})/V_A]$, we have $V_{BC} = 0$ for $Q_1, Q_2$ and $V_{BC} = V_{BE} - V_{OUT}$ for $Q_3$–$Q_5$, so

$$
I_{OUT}(V_{OUT}) = I_{OUT0}\left(1 + \frac{V_{OUT} - V_{BE}}{V_A}\right).
$$

Evaluating with unrounded $I_{OUT0} = 2.1498\ \mathrm{mA}$, $V_{BE} = 0.6679\ \mathrm{V}$, and $V_A = 130\ \mathrm{V}$:

- $V_{OUT} = 1\ \mathrm{V}$: $I_{OUT} = 2.1498\ \mathrm{mA}\,[1 + (1 - 0.6679)/130] = 2.1553\ \mathrm{mA} \approx 2.155\ \mathrm{mA}$.
- $V_{OUT} = 5\ \mathrm{V}$: $I_{OUT} = 2.1498\ \mathrm{mA}\,[1 + (5 - 0.6679)/130] = 2.2215\ \mathrm{mA} \approx 2.221\ \mathrm{mA}$.
- $V_{OUT} = 30\ \mathrm{V}$: $I_{OUT} = 2.1498\ \mathrm{mA}\,[1 + (30 - 0.6679)/130] = 2.6349\ \mathrm{mA} \approx 2.635\ \mathrm{mA}$.

(Using the alternative textbook $V_{CE}$-referenced model $I_C \propto 1 + V_{CE}/V_A$ gives $I_{OUT} = I_{OUT0}(1 + V_{OUT}/V_A)/(1 + V_{BE}/V_A)$, yielding $2.155$, $2.221$, and $2.632\ \mathrm{mA}$ — differing by less than $0.1\%$ even at $30\ \mathrm{V}$.)

### Step 3 — Output resistance

In the small-signal equivalent circuit, $r_b = 0$ and $r_\mu \to \infty$, so applying a test voltage $v_t$ at the output node produces no feedback current into the common base node ($v_b = 0$, hence $v_{be3} = v_{be4} = v_{be5} = 0$ and all $g_m v_{be}$ sources are zero). The test current flows only through the three parallel output resistances $r_{o3} \parallel r_{o4} \parallel r_{o5}$. Differentiating $I_{OUT}(V_{OUT})$ at constant $V_{BE}$:

$$
\frac{1}{R_o} = \frac{\partial I_{OUT}}{\partial V_{OUT}} = \frac{I_{OUT0}}{V_A} = \frac{2.1498\ \mathrm{mA}}{130\ \mathrm{V}} = 16.54\ \mu\mathrm{A/V},
$$

$$
R_o = r_{o3}\parallel r_{o4}\parallel r_{o5} = \frac{V_A}{I_{OUT0}} = \frac{V_A + V_{OUT} - V_{BE}}{I_{OUT}} = \frac{130\ \mathrm{V}}{2.1498\ \mathrm{mA}} = 60.47\ \mathrm{k\Omega} \approx 60.5\ \mathrm{k\Omega}.
$$

Because $I_{OUT}(V_{OUT})$ is linear in $V_{OUT}$ at fixed $V_{BE}$, $R_o$ is constant throughout the forward-active region (evaluating $V_A/I_{OUT}$ with the local $I_{OUT}$ at large $V_{OUT}$ would omit the $+V_{OUT}$ term in the exact numerator $V_A + V_{OUT} - V_{BE}$).

### Step 4 — SPICE check

The SPICE simulation includes the base currents that the hand analysis ignored. With $r_\mu \to \infty$ (and in the Gummel-Poon model, where the Early factor $1/q_b$ modulates $I_C$ while leaving $I_B = (I_S/\beta_F)\exp(V_{BE}/V_T)$ independent of $V_{CE}$), all five transistors draw the same base current $I_B = I_{C1}/\beta_F$. KCL at the common base node gives

$$
I_{IN} = 2I_{C1} + 5I_B = 2I_{C1}\left(1 + \frac{2.5}{\beta_F}\right) \implies \frac{I_{C1}}{I_{IN}/2} = \frac{1}{1 + 2.5/\beta_F} = \frac{1}{1.0125} = 0.98765.
$$

Thus finite base currents reduce $I_{OUT0}$ (and $I_{OUT}$) by $1.23\%$ and increase $R_o = V_A/I_{OUT0}$ by the reciprocal factor $1 + 2.5/\beta_F = 1.0125$ ($60.47\ \mathrm{k\Omega} \times 1.0125 = 61.23\ \mathrm{k\Omega}$).

```spice
* grsim-04-01 bipolar current mirror, ratio 3/2
VCC vcc 0 15
R   vcc b 10k
Q1  b b 0 npn
Q2  b b 0 npn
Q3  out b 0 npn
Q4  out b 0 npn
Q5  out b 0 npn
VOUT out 0 5
.model npn npn is=5e-15 bf=200 vaf=130
.control
dc VOUT 0 30 0.1
let iout = -i(VOUT)
wrdata iout.txt iout
.endc
.end
```

| $V_{OUT}$ | Hand $I_{OUT}$ (no $I_B$) | Hand / $(1 + 2.5/\beta_F)$ | ngspice $I_{OUT}$ ($27\ ^\circ\mathrm{C}$) |
|---|---|---|---|
| $1\ \mathrm{V}$ | $2.155\ \mathrm{mA}$ | $2.129\ \mathrm{mA}$ | $2.129\ \mathrm{mA}$ |
| $5\ \mathrm{V}$ | $2.221\ \mathrm{mA}$ | $2.194\ \mathrm{mA}$ | $2.195\ \mathrm{mA}$ |
| $30\ \mathrm{V}$ | $2.635\ \mathrm{mA}$ | $2.602\ \mathrm{mA}$ | $2.603\ \mathrm{mA}$ |

Both small-signal `.tf` analysis and the DC sweep derivative give a **constant** simulated slope of $16.34\ \mu\mathrm{A/V}$ and a **constant** $R_o = 61.21\ \mathrm{k\Omega}$ ($\approx 61.2\ \mathrm{k\Omega}$) across $V_{OUT} = 1\text{–}30\ \mathrm{V}$, matching the base-current-adjusted hand value $61.23\ \mathrm{k\Omega}$ to within $0.03\%$.

Why do the ngspice currents ($27\ ^\circ\mathrm{C}$) still sit $+0.03\%$ above $I_{OUT,\mathrm{hand}}/(1 + 2.5/\beta_F)$? In SPICE's Gummel-Poon model (default `VAR` $\to \infty$, `IKF` $\to \infty$), the Early factor is $1/q_b = 1 - V_{BC}/V_{AF} = 1 + (V_{CE} - V_{BE})/V_{AF}$, so $Q_1, Q_2$ ($V_{BC} = 0$) have $q_b = 1$ and $Q_3$–$Q_5$ obey the exact same $1 + (V_{OUT} - V_{BE})/V_A$ law as Step 2. The $+0.03\%$ residual instead comes from **temperature**: ngspice defaults to $T = 27\ ^\circ\mathrm{C}$ ($300.15\ \mathrm{K}$), where $V_T = kT/q = 25.865\ \mathrm{mV}$ rather than $26\ \mathrm{mV}$. This lowers $V_{BE}$ by $\approx 3.8\ \mathrm{mV}$ (to $0.6641\ \mathrm{V}$, including a $-0.32\ \mathrm{mV}$ shift from finite $I_B$), which raises $I_{IN}$ slightly ($1.4336\ \mathrm{mA}$, $+0.026\%$) and increases $V_{OUT} - V_{BE}$ by $3.8\ \mathrm{mV}$. Setting `.options temp=28.57 tnom=28.57` ($V_T = 26.00\ \mathrm{mV}$) gives $2.1288$, $2.1941$, and $2.6024\ \mathrm{mA}$ with $R_o = 61.22\ \mathrm{k\Omega}$, agreeing with $I_{OUT,\mathrm{hand}}/1.0125$ to within $0.003\%$.
