# Detailed solution - grsim-07-37

$M_1$ is a common-source driver loaded by the diode-connected NMOS transistor $M_2$ (acting as a source-follower load), so the low-frequency voltage gain is the ratio of $M_1$'s transconductance to $M_2$'s total source conductance $g_{m2} + g_{mb2}$. We first determine the dc operating point from $V_O = 2.5\ \mathrm{V}$, compute the small-signal parameters and device capacitances, and estimate the $-3\ \mathrm{dB}$ bandwidth with the zero-value time-constant (ZVTC) method. Next we verify with a level-1 `ngspice` simulation, extract the second most dominant pole, and sweep $V_i$ across $0\text{–}5\ \mathrm{V}$. In part (b), we insert the short-channel source resistors $R_{SX1}$ and $R_{SX2}$ and repeat the gain and bandwidth calculations.

### Step 1 — (a) DC bias and small-signal parameters

$M_2$ has its gate and drain tied to $V_{DD} = 5\ \mathrm{V}$ and its source at $V_O = 2.5\ \mathrm{V}$, with the substrate grounded ($V_B = 0$). Because $V_{DS2} = V_{GS2} = 2.5\ \mathrm{V} > V_{GS2} - V_{t2}$, $M_2$ operates in saturation with $V_{SB2} = 2.5\ \mathrm{V}$:

$$
V_{t2} = V_{t0} + \gamma\left(\sqrt{2\phi_f + V_{SB2}} - \sqrt{2\phi_f}\right) = 0.7 + 0.4\left(\sqrt{0.6 + 2.5} - \sqrt{0.6}\right) = 1.094\ \mathrm{V},
$$

$$
V_{ov2} = V_{GS2} - V_{t2} = 2.5 - 1.094 = 1.406\ \mathrm{V},\qquad
I_D = \frac{1}{2}\mu_n C_{ox}\left(\frac{W}{L}\right)_2 V_{ov2}^2 = \frac{1}{2}(60\ \mu\mathrm{A/V^2})(4)(1.4056)^2 = 237.1\ \mu\mathrm{A}.
$$

$M_1$ carries the same drain current with $V_{SB1} = 0$ ($V_{t1} = 0.7\ \mathrm{V}$). Checking saturation,

$$
V_{ov1} = \sqrt{\frac{2I_D}{\mu_n C_{ox}(W/L)_1}} = \sqrt{\frac{2(237.1\ \mu\mathrm{A})}{(60\ \mu\mathrm{A/V^2})(100)}} = 0.281\ \mathrm{V},
$$

and $V_{DS1} = V_O = 2.5\ \mathrm{V} > V_{ov1}$, so $M_1$ is firmly in saturation at the dc input $V_i = V_{GS1} = V_{t1} + V_{ov1} = 0.981\ \mathrm{V}$. Using unrounded intermediates, the small-signal parameters (with $\lambda = 0$, $r_o = \infty$) are:

$$
g_{m1} = \frac{2I_D}{V_{ov1}} = 1.687\ \mathrm{mA/V},\qquad
g_{m2} = \frac{2I_D}{V_{ov2}} = 0.337\ \mathrm{mA/V},
$$

$$
g_{mb2} = \frac{\gamma\,g_{m2}}{2\sqrt{2\phi_f + V_{SB2}}} = \frac{0.4}{2\sqrt{3.1}}(0.3373\ \mathrm{mA/V}) = 0.0383\ \mathrm{mA/V}.
$$

### Step 2 — (a) Low-frequency small-signal gain

Because $M_2$'s gate, drain, and substrate are all at ac ground, the small-signal resistance looking into $M_2$'s source is

$$
R_L = \frac{1}{g_{m2} + g_{mb2}} = \frac{1}{0.3373 + 0.0383}\ \mathrm{k\Omega} = \frac{1}{0.3757\ \mathrm{mA/V}} = 2.662\ \mathrm{k\Omega}.
$$

The low-frequency voltage gain is therefore

$$
A_v = -g_{m1}R_L = -\frac{g_{m1}}{g_{m2} + g_{mb2}} = -\frac{1.687}{0.3757} = -4.49\quad (13.04\ \mathrm{dB}).
$$

Without $M_2$'s body effect, the gain would be $-\sqrt{(W/L)_1/(W/L)_2} = -5$; the body-effect factor $\chi_2 = g_{mb2}/g_{m2} = 0.1136$ reduces the gain magnitude by $10.2\%$.

### Step 3 — (a) Capacitances and zero-value time constants

With $C_{ox} = 1.73\ \mathrm{fF/\mu m^2}$, $C_{ol} = 0.3\ \mathrm{fF/\mu m}$, $C_{db0} = C_{sb0} = 0.8\ \mathrm{fF/\mu m}$, $\psi_o = 0.6\ \mathrm{V}$, and reverse-bias junction factor $1/\sqrt{1 + 2.5/0.6} = 0.4399$:

| Capacitance | Expression | Value |
|---|---|---|
| $C_{gs1}$ (gate to ground) | $\tfrac23(100)(1)(1.73) + 0.3(100)$ | 145.3 fF |
| $C_{gd1}$ (gate to output) | $0.3(100)$ | 30.0 fF |
| $C_{db1}$ at $V_R = 2.5\ \mathrm{V}$ | $80\ \mathrm{fF}\times 0.4399$ | 35.2 fF |
| $C_{gs2}$ (output to ac ground) | $\tfrac23(4)(1)(1.73) + 0.3(4)$ | 5.81 fF |
| $C_{sb2}$ at $V_R = 2.5\ \mathrm{V}$ | $3.2\ \mathrm{fF}\times 0.4399$ | 1.41 fF |

$C_{gd2}$ is shorted (gate and drain both at $V_{DD}$), $C_{sb1}$ is shorted (source and substrate grounded), and $C_{db2}$ connects $V_{DD}$ to ground (ac-shorted). All grounded output capacitances combine into

$$
C_{\text{out}} = C_L + C_{db1} + C_{gs2} + C_{sb2} = 100 + 35.20 + 5.81 + 1.41 = 142.4\ \mathrm{fF}.
$$

Computing the resistance seen by each capacitor with the other capacitors open-circuited:

- $C_{gs1}$: $R_{gs1} = R_S = 1.00\ \mathrm{k\Omega} \implies \tau_{gs1} = (145.3\ \mathrm{fF})(1.00\ \mathrm{k\Omega}) = 0.145\ \mathrm{ns}$.
- $C_{gd1}$: $R_{gd1} = R_S + R_L + g_{m1}R_LR_S = 1.00 + 2.662 + (4.490)(1.00) = 8.152\ \mathrm{k\Omega} \implies \tau_{gd1} = (30.0\ \mathrm{fF})(8.152\ \mathrm{k\Omega}) = 0.245\ \mathrm{ns}$.
- $C_{\text{out}}$: $R_{\text{out}} = R_L = 2.662\ \mathrm{k\Omega} \implies \tau_{\text{out}} = (142.4\ \mathrm{fF})(2.662\ \mathrm{k\Omega}) = 0.379\ \mathrm{ns}$.

Summing the zero-value time constants gives

$$
T_0 = 0.1453 + 0.2446 + 0.3791 = 0.769\ \mathrm{ns},\qquad
f_{-3\text{dB}} \approx \frac{1}{2\pi T_0} = 207\ \mathrm{MHz}.
$$

### Step 4 — (a) SPICE verification, second pole, and 0–5 V bias sweep

The level-1 `ngspice` models use the given $k'$, $V_{t0}$, $\gamma$, $2\phi_f$, $t_{ox}$ (giving $C_{ox} = \epsilon_{ox}/t_{ox} = 1.727\ \mathrm{fF/\mu m^2}$), overlap capacitances (`cgso=cgdo=0.3n` F/m), and zero-bias junction capacitances (`cbd=cbs=0.8 fF/µm × W`, `pb=0.6`, `mj=0.5`).

```spice
* grsim-07-37 (a)
.model n1 nmos level=1 kp=60u vto=0.7 gamma=0.4 phi=0.6 lambda=0 tox=20n
+ cgso=0.3n cgdo=0.3n cbd=80f  cbs=80f  pb=0.6 mj=0.5
.model n2 nmos level=1 kp=60u vto=0.7 gamma=0.4 phi=0.6 lambda=0 tox=20n
+ cgso=0.3n cgdo=0.3n cbd=3.2f cbs=3.2f pb=0.6 mj=0.5
VDD vdd 0 5
Vi  s 0 dc 0.981113 ac 1
RS  s g 1k
M1  o   g   0 0 n1 w=100u l=1u
M2  vdd vdd o 0 n2 w=4u   l=1u
CL  o 0 100f
.ac dec 400 1Meg 100G
.pz s 0 o 0 vol pz
.end
```

| Quantity | Hand | ngspice |
|---|---|---|
| $I_D$, $V_O$ | 237.1 µA, 2.500 V | 237.1 µA, 2.500 V (at $V_i = 0.981\ \mathrm{V}$: 236.9 µA, 2.5005 V) |
| Low-frequency gain | −4.49 (13.04 dB) | −4.49 (13.04 dB) |
| −3-dB bandwidth | 207 MHz (ZVTC) | 238 MHz (at −3.01 dB; 237 MHz at −3.00 dB) |
| Dominant pole | — | $-1.54\times10^9\ \mathrm{rad/s}$ (245 MHz) |
| Second most dominant pole | — | $-8.32\times10^9\ \mathrm{rad/s}$ (1.32 GHz) |
| Zero | — | $+5.62\times10^{10}\ \mathrm{rad/s}$ (RHP, 8.95 GHz) |

The ZVTC estimate ($207\ \mathrm{MHz}$) is $13\%$ below the simulated $238\ \mathrm{MHz}$, which is expected because the second pole ($1.32\ \mathrm{GHz}$) lies only $5.4\times$ above the dominant pole ($245\ \mathrm{MHz}$).

![Simulated −3-dB bandwidth versus dc input voltage from 0 to 5 V (ngspice)](/q/grsim-07-37/solution-bandwidth.svg)

Sweeping $V_i$ from $0$ to $5\ \mathrm{V}$ in `ngspice` shows three regimes:

- **Cutoff ($V_i < 0.7\ \mathrm{V}$):** $M_1$ is off ($I_D = 0$, $g_{m1} = 0$), so the low-frequency gain is zero and the low-pass $-3\ \mathrm{dB}$ bandwidth is undefined.
- **Saturation ($0.7\ \mathrm{V} < V_i \le 1.393\ \mathrm{V}$):** Both $M_1$ and $M_2$ are in saturation. Because $g_{m2} \propto \sqrt{I_D}$ lowers $R_L$ as current increases, the bandwidth rises monotonically from turn-on ($25\ \mathrm{MHz}$ at $0.72\ \mathrm{V}$, $90\ \mathrm{MHz}$ at $0.78\ \mathrm{V}$, $110\ \mathrm{MHz}$ at $0.80\ \mathrm{V}$, $238\ \mathrm{MHz}$ at $0.981\ \mathrm{V}$, $307\ \mathrm{MHz}$ at $1.15\ \mathrm{V}$, $322\ \mathrm{MHz}$ at $1.20\ \mathrm{V}$, and $367\ \mathrm{MHz}$ at the triode edge $V_i = 1.393\ \mathrm{V}$, $V_O = 0.693\ \mathrm{V}$), gradually tapering off as the fixed input-side time constant set by $R_S$ becomes significant. Meanwhile, the gain magnitude stays nearly constant, drifting slightly from $4.56$ near turn-on to $4.25$ at $1.393\ \mathrm{V}$ because $V_O = V_{SB2}$ decreases and $M_2$'s body-effect factor $\chi_2 = \gamma/(2\sqrt{2\phi_f + V_{SB2}})$ increases.
- **Triode ($1.393\ \mathrm{V} < V_i \le 5.0\ \mathrm{V}$):** Once $V_O$ drops below $V_{GS1} - V_t$, $M_1$ enters the triode region while $M_2$ remains saturated. The low-frequency gain falls sharply ($3.7\ \mathrm{dB}$ at $1.45\ \mathrm{V}$, crossing $0\ \mathrm{dB}$ near $1.50\ \mathrm{V}$, $-2.2\ \mathrm{dB}$ at $1.55\ \mathrm{V}$, $-13.1\ \mathrm{dB}$ at $2.0\ \mathrm{V}$, $-23.8\ \mathrm{dB}$ at $3.0\ \mathrm{V}$, and $-34.6\ \mathrm{dB}$ at $5.0\ \mathrm{V}$), while the falling channel resistance $1/g_{ds1}$ continues to push the bandwidth higher ($629\ \mathrm{MHz}$ at $2.0\ \mathrm{V}$, $930\ \mathrm{MHz}$ at $3.0\ \mathrm{V}$, $1.42\ \mathrm{GHz}$ at $3.5\ \mathrm{V}$, $5.23\ \mathrm{GHz}$ at $4.0\ \mathrm{V}$, and $17.2\ \mathrm{GHz}$ at $5.0\ \mathrm{V}$). Above $\sim 3.5\ \mathrm{V}$, the bandwidth curves upward steeply because $g_{m1}$ decreases while $C_{gd1}$ increases toward $\tfrac12 WLC_{ox} + C_{ol}W$, pulling the RHP zero $f_z = g_{m1}/(2\pi C_{gd1})$ close to the dominant pole (at $V_i = 5.0\ \mathrm{V}$, $f_z = 682\ \mathrm{MHz}$ vs. $f_{p1} = 671\ \mathrm{MHz}$); the zero nearly cancels the first-pole magnitude roll-off, shifting the $-3\ \mathrm{dB}$ corner out to the second pole ($17.8\ \mathrm{GHz}$).

### Step 5 — (b) Short-channel effects modeled by series source resistors

For $\mathcal{E}_c = 1.5\times10^6\ \mathrm{V/m}$ and $\mu_n C_{ox} = 60\ \mu\mathrm{A/V^2}$, the equivalent series source resistances are

$$
R_{SX1} = \frac{1}{\mathcal{E}_c\mu_n C_{ox} W_1} = \frac{1}{(1.5\times10^6)(60\times10^{-6})(100\times10^{-6})} = 111.1\ \Omega,
$$

$$
R_{SX2} = \frac{1}{\mathcal{E}_c\mu_n C_{ox} W_2} = \frac{1}{(1.5\times10^6)(60\times10^{-6})(4\times10^{-6})} = 2.778\ \mathrm{k\Omega}.
$$

With the same bias current ($I_D = 237.1\ \mu\mathrm{A}$) and the substrate grounded, inserting $R_{SX1}$ between $M_1$'s source and ground lifts $M_1$'s intrinsic source off ac ground, so $M_1$'s body transconductance

$$
g_{mb1} = \frac{\gamma\,g_{m1}}{2\sqrt{2\phi_f}} = \frac{0.4}{2\sqrt{0.6}}(1.687\ \mathrm{mA/V}) = 0.4355\ \mathrm{mA/V}
$$

participates in source degeneration alongside $g_{m1}$:

$$
G_{m1} = \frac{g_{m1}}{1 + (g_{m1} + g_{mb1})R_{SX1}} = \frac{1.687\ \mathrm{mA/V}}{1 + (1.687 + 0.4355)(0.1111)} = 1.365\ \mathrm{mA/V}.
$$

For $M_2$ (gate, drain, and substrate at ac ground; $R_{SX2}$ between $M_2$'s intrinsic source and the output node), the load resistance increases directly in series:

$$
R_L' = R_{SX2} + \frac{1}{g_{m2} + g_{mb2}} = 2.778 + 2.662 = 5.440\ \mathrm{k\Omega}.
$$

Thus the low-frequency voltage gain becomes

$$
A_v' = -G_{m1} R_L' = -(1.365\ \mathrm{mA/V})(5.440\ \mathrm{k\Omega}) = -7.42\quad (17.4\ \mathrm{dB}).
$$

Because the device capacitances are connected to the lower ends of $R_{SX1}$ (ground) and $R_{SX2}$ (output node), the capacitive topology is unchanged from part (a), with $g_{m1} \to G_{m1}$ and $R_L \to R_L'$:

- $C_{gs1}$: $R_S = 1.00\ \mathrm{k\Omega} \implies \tau_{gs1} = 0.145\ \mathrm{ns}$.
- $C_{gd1}$: $R_S + R_L' + G_{m1}R_L'R_S = 1.00 + 5.440 + 7.425 = 13.86\ \mathrm{k\Omega} \implies \tau_{gd1} = (30.0\ \mathrm{fF})(13.86\ \mathrm{k\Omega}) = 0.416\ \mathrm{ns}$.
- $C_{\text{out}}$: $(142.4\ \mathrm{fF})(5.440\ \mathrm{k\Omega}) = 0.775\ \mathrm{ns}$.

Summing yields

$$
T_0' = 0.1453 + 0.4159 + 0.7747 = 1.336\ \mathrm{ns},\qquad
f_{-3\text{dB}}' \approx \frac{1}{2\pi T_0'} = 119\ \mathrm{MHz}.
$$

A linear `ngspice` small-signal model with these elements gives $A_v' = -7.42$ ($17.41\ \mathrm{dB}$), $f_{-3\text{dB}}' = 131\ \mathrm{MHz}$, dominant pole $132\ \mathrm{MHz}$, and second pole $1.20\ \mathrm{GHz}$.

**Note on alternative body-effect conventions in the $R_{SX}$ model:**

| Convention | $G_{m1}$ | $R_L'$ | Gain $A_v'$ | ZVTC $f_{-3\text{dB}}'$ | Exact linear SPICE |
|---|---|---|---|---|---|
| Literal 4-terminal MOSFETs + $R_{SX}$ (grounded bulk, above) | 1.365 mA/V | 5.44 kΩ | −7.42 (17.4 dB) | 119 MHz | 131 MHz |
| Omitting $g_{mb1}$ on $M_1$ ($G_{m1} = g_{m1}/(1 + g_{m1}R_{SX1})$) | 1.420 mA/V | 5.44 kΩ | −7.73 (17.8 dB) | 118 MHz | 130 MHz |
| External-$v_{bs}$ reference (lower end of $R_{SX}$ on both devices) | 1.420 mA/V | 5.16 kΩ | −7.32 (17.3 dB) | 124 MHz | 136 MHz |

In the third row, referencing $v_{bs}$ to the lower end of $R_{SX}$ reflects the physical fact that velocity saturation does not shift the source-body junction potential, yielding $R_L' = (1 + g_{m2}R_{SX2})/(g_{m2} + g_{mb2}) = 5.16\ \mathrm{k\Omega}$. Under all three conventions, the narrow load transistor $M_2$ has a large $R_{SX2} = 2.78\ \mathrm{k\Omega}$ that roughly doubles the load resistance, whereas $R_{SX1} = 111\ \Omega$ reduces $M_1$'s transconductance by only $16\text{–}19\%$; velocity saturation therefore **increases the gain and decreases the bandwidth**.
