# Detailed solution - grsim-05-09

Equate the drain currents of the two saturated devices to obtain the large-signal transfer function $V_o(V_i)$. Because both transistors have the same $k'W/L$ and $\lambda = 0$, the square laws cancel except for the body effect of $M_2$, which makes $V_o$ an exact quadratic in $V_i$. Its Taylor coefficients give $HD_2$, and a level-1 ngspice dc sweep plus transient Fourier analysis confirms every quantity.

### Step 1 — Transfer function from equal drain currents

In saturation with $\lambda = 0$, the square-law model gives $I_D = \frac{1}{2}k'\frac{W}{L}(V_{GS} - V_t)^2$. For $M_1$, $V_{GS1} = V_i$ and $V_{SB1} = 0$, so $V_{t1} = V_{t10} = 0.6\ \mathrm{V}$. For $M_2$, the gate is tied to the source, so $V_{GS2} = 0$, while its source sits at $V_o$ above the grounded body, so $V_{SB2} = V_o$:

$$
V_{t2}(V_o) = V_{t20} + \gamma\left(\sqrt{2\phi_f + V_o} - \sqrt{2\phi_f}\right), \qquad
I_{D2} = \frac{1}{2}k'\frac{W}{L}\left(0 - V_{t2}\right)^2 = \frac{1}{2}k'\frac{W}{L}\,V_{t2}^2.
$$

Across the entire supply range $0 \le V_o \le 3\ \mathrm{V}$, $V_{t2}(V_o)$ remains negative (it would only reach zero at $V_o \approx 3.30\ \mathrm{V}$), so $M_2$'s overdrive $-V_{t2} > 0$. Equating $I_{D1} = I_{D2}$ and cancelling the equal $k'W/L$ factors gives $V_i - V_{t1} = -V_{t2}(V_o)$ (taking the positive overdrives on both sides):

$$
V_i = V_{t1} - V_{t20} - \gamma\left(\sqrt{2\phi_f + V_o} - \sqrt{2\phi_f}\right)
= 1.2\ \mathrm{V} - (0.5\ \mathrm{V^{1/2}})\left(\sqrt{0.6\ \mathrm{V} + V_o} - \sqrt{0.6\ \mathrm{V}}\right).
$$

Without the body effect ($\gamma = 0$), $V_{t2}$ would be constant and $V_i$ would be fixed: the small-signal gain ($-g_{m1}/g_{mb2}$) would be infinite. The body effect of $M_2$ is what sets both the finite gain and the nonlinearity.

### Step 2 — DC operating point

At $V_O = 1\ \mathrm{V}$ ($2\phi_f + V_O = 1.6\ \mathrm{V}$),

$$
V_{t2} = -0.6\ \mathrm{V} + (0.5\ \mathrm{V^{1/2}})\left(\sqrt{1.6\ \mathrm{V}} - \sqrt{0.6\ \mathrm{V}}\right)
= -0.6 + 0.5(1.264911 - 0.774597) = -0.354843\ \mathrm{V},
$$

$$
I_D = \frac{1}{2}(200\ \mu\mathrm{A/V^2})(100)(0.354843\ \mathrm{V})^2 = 1.259\ \mathrm{mA}, \qquad
V_I = V_{t1} - V_{t2} = 0.6 + 0.354843 = 0.954843\ \mathrm{V}.
$$

Both devices are well inside saturation: $V_{DS1} = 1\ \mathrm{V} > V_{ov1} = 0.355\ \mathrm{V}$ and $V_{DS2} = V_{DD} - V_O = 2\ \mathrm{V} > V_{ov2} = 0.355\ \mathrm{V}$.

### Step 3 — Invert to an exact quadratic

Collect the constant terms into $C = V_{t1} - V_{t20} + \gamma\sqrt{2\phi_f} = 1.2\ \mathrm{V} + (0.5\ \mathrm{V^{1/2}})\sqrt{0.6\ \mathrm{V}} = 1.587298\ \mathrm{V}$. Then $\gamma\sqrt{2\phi_f + V_o} = C - V_i$ (positive for $V_i < C$), and squaring gives

$$
V_o = \frac{(C - V_i)^2}{\gamma^2} - 2\phi_f = (4\ \mathrm{V^{-1}})(C - V_i)^2 - 0.6\ \mathrm{V}.
$$

Expanding about the operating point $V_I$ with $v_i = V_i - V_I$ and $C - V_I = \gamma\sqrt{2\phi_f + V_O} = (0.5\ \mathrm{V^{1/2}})\sqrt{1.6\ \mathrm{V}} = 0.632456\ \mathrm{V}$ yields an exact two-term polynomial for $v_o = V_o - V_O$:

$$
v_o = a_1 v_i + a_2 v_i^2,
$$

with

$$
a_1 = -\frac{2(C - V_I)}{\gamma^2} = -\frac{2\sqrt{2\phi_f + V_O}}{\gamma} = -4\sqrt{1.6} = -5.0596, \qquad
a_2 = \frac{1}{\gamma^2} = 4\ \mathrm{V^{-1}}, \qquad
a_3 = 0.
$$

The small-signal voltage gain is $a_1 = -5.060$ (consistent with $-g_{m1}/g_{mb2} = -1/\chi_2$), and there is no cubic or higher-order term.

### Step 4 — Second-harmonic distortion

For $v_i = \hat v_i \sin\omega t$, using $\sin^2\omega t = \frac{1}{2}(1 - \cos 2\omega t)$, the quadratic term adds a dc shift $+a_2\hat v_i^2/2 = +0.200\ \mathrm{mV}$ and a second harmonic of amplitude $|a_2|\hat v_i^2/2 = 0.200\ \mathrm{mV}$, while the fundamental amplitude is $|a_1|\hat v_i = 50.60\ \mathrm{mV}$. Therefore,

$$
HD_2 = \frac{|a_2|\hat v_i^2/2}{|a_1|\hat v_i} = \frac{1}{2}\left|\frac{a_2}{a_1}\right|\hat v_i = \frac{\hat v_i}{4\gamma\sqrt{2\phi_f + V_O}} = \frac{1}{2}\cdot\frac{4\ \mathrm{V^{-1}}}{5.0596}\cdot 0.01\ \mathrm{V} = 3.953\times 10^{-3} \approx 0.40\%.
$$

Over the full input swing $v_i \in [-10, +10]\ \mathrm{mV}$, the output stays within $V_o \in [0.950, 1.051]\ \mathrm{V}$ and the overdrive voltages stay within $[0.345, 0.365]\ \mathrm{V}$, so both transistors remain deeply saturated throughout the cycle and $HD_3 = 0$ exactly.

### Step 5 — SPICE verification

The level-1 models carry the given parameters. The `.control` block first sweeps `Vi` to confirm the bias point (`vi_1v`), drain current (`id_1v`), and small-signal gain (`av_1v`) at $V_O = 1\ \mathrm{V}$, and then runs a transient analysis with a $10\ \mathrm{mV}$, $1\ \mathrm{kHz}$ sine wave and applies `fourier` to the last period.

```spice
* grsim-05-09 CS amplifier with depletion load
.model nen nmos level=1 kp=200u vto=0.6  gamma=0.5 phi=0.6 lambda=0
.model nde nmos level=1 kp=200u vto=-0.6 gamma=0.5 phi=0.6 lambda=0
VDD vdd 0 3
Vi  in  0 dc 0.954843 sin(0.954843 0.01 1k)
M1 out in  0   0 nen w=100u l=1u
M2 vdd out out 0 nde w=100u l=1u
.control
dc Vi 0.94 0.97 0.0001
meas dc vi_1v when v(out)=1.0
let gain = deriv(v(out))
meas dc av_1v find gain when v(out)=1.0
meas dc id_1v find i(VDD) when v(out)=1.0
tran 2u 5m 3m 1u
fourier 1k v(out)
.endc
.end
```

| Quantity | Hand | ngspice |
|---|---|---|
| $V_I$ for $V_O=1\ \mathrm{V}$ | 0.95484 V | 0.95484 V |
| $I_D$ at $V_O=1\ \mathrm{V}$ | 1.259 mA | 1.259 mA |
| Small-signal gain | −5.060 | −5.060 |
| Fundamental of $v_o$ | 50.60 mV | 50.60 mV |
| Second harmonic | 0.200 mV | 0.200 mV |
| $HD_2$ | 0.395 % | 0.395 % |
| $HD_3$ | 0 | ≈ $1.6\times 10^{-10}\%$ (numerical noise) |

The average dc output also rises by $a_2\hat v_i^2/2 = 0.200\ \mathrm{mV}$ to $1.0002\ \mathrm{V}$, matching the Fourier dc component (`1.0002 V`). The simulation matches the hand analysis to four significant figures because the level-1 model implements the exact same square law and body-effect formula: $HD_2 \approx 0.40\%$ and $HD_3$ is negligible.
