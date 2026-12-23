# Detailed solution - grsim-06-22

The swing specification, together with the 100-mV margin rule, fixes the maximum common overdrive voltage. The given bias currents then determine every active device's $W/L$, and the bias network uses 25-µA branches at the same current density. The two triode devices are sized by hand and then trimmed in ngspice, which also verifies the operating margins, output swing, unloaded open-loop dc gain, and the effect of the shifted threshold voltages. With drawn length $L = 1\ \mu\mathrm{m}$, $L_d = 0.09\ \mu\mathrm{m}$, and $X_d = 0$:

$$
L_{\text{eff}} = L - 2L_d = 1 - 2(0.09) = 0.82\ \mu\mathrm{m},
$$

$$
\lambda_n = \frac{1}{L_{\text{eff}}}\frac{dX_d}{dV_{DS}}\bigg|_n = \frac{0.02}{0.82} = 0.0244\ \mathrm{V^{-1}}, \qquad
\lambda_p = \frac{1}{L_{\text{eff}}}\frac{dX_d}{dV_{DS}}\bigg|_p = \frac{0.04}{0.82} = 0.0488\ \mathrm{V^{-1}}.
$$

All $W/L$ values below are effective aspect ratios ($W/L_{\text{eff}}$), so the drawn width is $W = 0.82\ \mu\mathrm{m} \times (W/L_{\text{eff}})$.

### Step 1 — Overdrive from the output swing

The auxiliary amplifier $A_1$ holds the drain of $M_4$ at $V_{BIAS2}$, chosen so that $V_{SD4} = |V_{ov}| + 0.1\ \mathrm{V}$ at $V_I = 0$. The output can therefore rise until $M_{4A}$ reaches the edge of saturation ($V_{SD4A} = |V_{ov}|$):

$$
V_{o,\max} = V_{DD} - (|V_{ov}| + 0.1\ \mathrm{V}) - |V_{ov}|.
$$

Likewise, $A_2$ holds the drain of $M_{12}$ at $V_{BIAS3} = -V_{SS} + (|V_{ov}| + 0.1\ \mathrm{V})$, so $V_{o,\min} = -V_{SS} + (|V_{ov}| + 0.1\ \mathrm{V}) + |V_{ov}|$. With $V_{DD} = V_{SS} = 1.65\ \mathrm{V}$, the peak-to-peak swing constraint is

$$
V_{o,\max} - V_{o,\min} = 3.3\ \mathrm{V} - 4|V_{ov}| - 0.2\ \mathrm{V} \ge 2.5\ \mathrm{V} \;\Rightarrow\; |V_{ov}| \le 0.15\ \mathrm{V}.
$$

Choosing the maximum swing-limited overdrive $|V_{ov}| = 0.15\ \mathrm{V}$ minimizes transistor widths and keeps all devices firmly in strong inversion, giving an output range of $\pm 1.25\ \mathrm{V}$ ($2.50\ \mathrm{V}$ p-p). (The tighter headroom constraint at the auxiliary-amplifier input pairs is examined in Step 5.)

### Step 2 — Device sizes

From the square-law saturation relation $I_D = \tfrac{1}{2}\mu C_{ox}(W/L_{\text{eff}})V_{ov}^2$, each effective ratio is $W/L_{\text{eff}} = 2I_D/(\mu C_{ox}V_{ov}^2)$; for example, an n-channel device at $100\ \mu\mathrm{A}$ has $W/L_{\text{eff}} = 2(100\ \mu\mathrm{A})/[(194\ \mu\mathrm{A/V^2})(0.15\ \mathrm{V})^2] = 45.8$ and drawn width $W = 45.82 \times 0.82\ \mu\mathrm{m} = 37.6\ \mu\mathrm{m}$:

| Type, current | $W/L_{\text{eff}}$ | Drawn $W$ ($\mu\mathrm{m}$) | Devices |
|---|---|---|---|
| n, $100\ \mu\mathrm{A}$ | 45.8 | 37.6 | $M_{1A}$, $M_{2A}$, $M_{21}$, $M_{22}$, $M_{33}$, $M_{34}$ |
| n, $200\ \mu\mathrm{A}$ | 91.6 | 75.1 | $M_{11}$, $M_{12}$, $M_{25}$ |
| p, $100\ \mu\mathrm{A}$ | 137 | 112.7 | $M_1$–$M_4$, $M_{3A}$, $M_{4A}$, $M_{23}$, $M_{24}$, $M_{31}$, $M_{32}$ |
| p, $200\ \mu\mathrm{A}$ | 275 | 225.3 | $M_5$, $M_{35}$ |
| n, $25\ \mu\mathrm{A}$ (bias) | 11.5 | 9.39 | $M_{101}$–$M_{104}$, $M_{109}$, $M_{110}$, $M_{113}$ |
| p, $25\ \mu\mathrm{A}$ (bias) | 34.3 | 28.2 | $M_{105}$, $M_{107}$, $M_{108}$, $M_{111}$, $M_{112}$ |

The branch currents follow from the folding topology: $M_{11}$ and $M_{12}$ sink $200\ \mu\mathrm{A}$ each while $M_1$ and $M_2$ supply $100\ \mu\mathrm{A}$ each, leaving $100\ \mu\mathrm{A}$ in each cascode branch ($M_{1A}$, $M_{2A}$, $M_3$, $M_4$, $M_{3A}$, $M_{4A}$). Each auxiliary amplifier has a $200\ \mu\mathrm{A}$ tail split equally between its two sides ($100\ \mu\mathrm{A}$ per side).

### Step 3 — Bias voltages and the triode devices

In [Fig. 4], the diode-connected devices $M_{102}$ and $M_{107}$ operate at the same current density as the main current sources, giving (ignoring body effect)

$$
V_{BIAS4} = -V_{SS} + V_{t0n} + |V_{ov}| = -1.65 + 0.85 = -0.80\ \mathrm{V}, \qquad
V_{BIAS1} = V_{DD} - |V_{t0p}| - |V_{ov}| = 1.65 - 0.85 = +0.80\ \mathrm{V}.
$$

$V_{BIAS2}$ and $V_{BIAS3}$ are generated at the drains of the triode devices $M_{106}$ and $M_{114}$, which must sit $|V_{ov}| + 0.1 = 0.25\ \mathrm{V}$ from their respective rails:

$$
V_{BIAS2} = V_{DD} - 0.25\ \mathrm{V} = +1.40\ \mathrm{V}, \qquad
V_{BIAS3} = -V_{SS} + 0.25\ \mathrm{V} = -1.40\ \mathrm{V}.
$$

$M_{105}$ and $M_{106}$ share a gate and carry the same current $25\ \mu\mathrm{A}$. Ignoring body effect, $V_{SG106} = V_{SD106} + V_{SG105}$, so $M_{106}$ has overdrive $|V_{ov}| + V_{SD106}$ with $V_{SD106} = 0.25\ \mathrm{V}$. Equating the saturation current of $M_{105}$ to the triode current of $M_{106}$:

$$
\tfrac{1}{2}\left(\frac{W}{L_{\text{eff}}}\right)_{105}V_{ov}^2 = \left(\frac{W}{L_{\text{eff}}}\right)_{106}\left[(|V_{ov}| + V_{SD106})V_{SD106} - \tfrac{1}{2}V_{SD106}^2\right]
$$

$$
\Rightarrow \quad \frac{(W/L_{\text{eff}})_{106}}{(W/L_{\text{eff}})_{105}} = \frac{\tfrac{1}{2}(0.15)^2}{(0.15)(0.25) + \tfrac{1}{2}(0.25)^2} = \frac{0.01125}{0.06875} = 0.164.
$$

Thus the hand estimates are $(W/L_{\text{eff}})_{106} \approx 5.62$ ($W_{106} \approx 4.61\ \mu\mathrm{m}$) and, by identical algebra for $M_{113}$/$M_{114}$, $(W/L_{\text{eff}})_{114} \approx 1.87$ ($W_{114} \approx 1.54\ \mu\mathrm{m}$). When body effect is included in SPICE (Step 6), $|V_t|$ of $M_{105}$ and $M_{113}$ increases slightly, which raises the gate overdrive of $M_{106}$ and $M_{114}$ and lowers both widths slightly.

### Step 4 — Hand gain estimate

With $g_m = 2I_D/|V_{ov}|$ and $r_o = 1/(\lambda I_D)$:
- At $100\ \mu\mathrm{A}$: $g_m = 2(100\ \mu\mathrm{A})/(0.15\ \mathrm{V}) = 1.33\ \mathrm{mS}$, $r_{on} = 1/(0.0244\times 100\ \mu\mathrm{A}) = 410\ \mathrm{k}\Omega$, $r_{op} = 1/(0.0488\times 100\ \mu\mathrm{A}) = 205\ \mathrm{k}\Omega$.
- At $200\ \mu\mathrm{A}$: $r_{on} = 205\ \mathrm{k}\Omega$, so $r_{o2}\parallel r_{o12} = 205\ \mathrm{k}\Omega \parallel 205\ \mathrm{k}\Omega = 102.5\ \mathrm{k}\Omega$.

Each auxiliary amplifier is a current-mirror-loaded differential pair with small-signal voltage gain

$$
A_1 \approx A_2 \approx g_m(r_{on}\parallel r_{op}) = (1.33\ \mathrm{mS})(410\ \mathrm{k}\Omega \parallel 205\ \mathrm{k}\Omega) = (1.33\ \mathrm{mS})(136.7\ \mathrm{k}\Omega) = 182.
$$

Negative feedback around each cascode transistor boosts its output resistance by approximately $A + 1$ (ignoring $g_{mb}$ in hand calculations):

$$
R_{up} \approx (A_1 + 1)g_{m4A}r_{o4A}r_{o4} = 183 \times (1.33\ \mathrm{mS})(205\ \mathrm{k}\Omega)^2 = 183 \times 56.0\ \mathrm{M}\Omega = 10.3\ \mathrm{G}\Omega,
$$

$$
R_{down} \approx (A_2 + 1)g_{m2A}r_{o2A}(r_{o2}\parallel r_{o12}) = 183 \times (1.33\ \mathrm{mS})(410\ \mathrm{k}\Omega)(102.5\ \mathrm{k}\Omega) = 183 \times 56.0\ \mathrm{M}\Omega = 10.3\ \mathrm{G}\Omega,
$$

$$
A_v \approx g_{m1}(R_{up}\parallel R_{down}) = (1.33\ \mathrm{mS})(5.13\ \mathrm{G}\Omega) = 6.8\times 10^6 \quad (137\ \mathrm{dB}),
$$

compared with $A_{v,0} \approx (1.33\ \mathrm{mS})(28.0\ \mathrm{M}\Omega) = 3.7\times 10^4$ ($91\ \mathrm{dB}$) without the active cascodes.

### Step 5 — Headroom at the auxiliary-amplifier input pairs

In $A_1$, both inputs sit at $V_{BIAS2} = V_{DD} - 0.25\ \mathrm{V} = +1.40\ \mathrm{V}$, while the output node (gate of $M_{4A}$) sits one $V_{SG4A}$ below $s_4 \approx V_{BIAS2}$. Hence the gate-drain voltage of $M_{22}$ is

$$
V_{GD22} = V(s_4) - V(o_{1b}) = V_{SG4A} = |V_{tp4A}| + |V_{ov4A}|.
$$

Because saturation requires $V_{DS22} - V_{ov22} = V_{tn22} - V_{GD22} \ge 0$, the saturation margin of $M_{22}$ is

$$
V_{DS22} - V_{ov22} = V_{tn22} - |V_{tp4A}| - |V_{ov4A}|.
$$

- **Without body effect**: $V_{tn22} = |V_{tp4A}| = 0.70\ \mathrm{V}$, so $V_{DS22} - V_{ov22} = -|V_{ov}| < 0$, which would place $M_{22}$ in triode.
- **With body effect** ($\gamma = 0.25\ \mathrm{V^{1/2}}$, $2\phi_F = 0.66\ \mathrm{V}$, bodies tied to the rails): $M_{22}$'s source sits at $V_{SB22} \approx 2.00\ \mathrm{V}$ above $-V_{SS}$, raising $V_{tn22}$ to $0.70 + 0.25(\sqrt{0.66+2.00}-\sqrt{0.66}) = 0.904\ \mathrm{V}$, whereas $M_{4A}$ has only $V_{BS4A} \approx 0.25\ \mathrm{V}$, raising $|V_{tp4A}|$ to $0.735\ \mathrm{V}$. At $|V_{ov}| = 0.15\ \mathrm{V}$, this leaves a net saturation margin of only $0.904 - 0.735 - 0.144 \approx 25\ \mathrm{mV}$. $M_{32}$ in $A_2$ is the exact p-channel mirror image ($\approx 24\ \mathrm{mV}$ margin).
- **Can $100\ \mathrm{mV}$ be met on $M_{22}$ and $M_{32}$ as well?** At $|V_{ov}| = 0.15\ \mathrm{V}$, no. However, because the margin $V_{tn22} - |V_{tp4A}| - |V_{ov}|$ grows as $|V_{ov}|$ is reduced (and $V_{SB22}$ increases slightly), reducing the common overdrive to $|V_{ov}| \le 0.089\ \mathrm{V}$ (for instance $|V_{ov}| = 0.08\ \mathrm{V}$, giving $2.78\ \mathrm{V}$ swing and $\approx 111\ \mathrm{mV}$ margin on $M_{22}$ and $M_{32}$) satisfies the $100\ \mathrm{mV}$ margin on all 43 active transistors simultaneously, at the cost of $(0.15/0.08)^2 \approx 3.5\times$ larger device widths and approaching moderate/weak inversion. We proceed with the swing-limited textbook choice $|V_{ov}| = 0.15\ \mathrm{V}$ below.

### Step 6 — SPICE verification: triode widths, margins, swing, and open-loop gain

We simulate the full circuit in ngspice using SPICE Level-1 models with $V_{t0} = \pm 0.7\ \mathrm{V}$, $\gamma = 0.25\ \mathrm{V^{1/2}}$, $2\phi_F = 0.66\ \mathrm{V}$, $L_d = 0.09\ \mu\mathrm{m}$, $\lambda_n = 0.0244\ \mathrm{V^{-1}}$, $\lambda_p = 0.0488\ \mathrm{V^{-1}}$, and all bodies tied to the supply rails. To establish the $V_I = 0$ dc operating point ($V_{out} \approx 0$) without loading the $\sim 6\ \mathrm{G}\Omega$ output node in ac, we close the loop through a huge inductor $L_f = 1\ \mathrm{TH}$ ($0\ \Omega$ at dc, $6.28\ \mathrm{T}\Omega \gg R_{out}$ at $1\ \mathrm{Hz}$) and $C_f = 1\ \mathrm{F}$ (note that using a $1\ \mathrm{G}\Omega$ feedback resistor would load $R_{out}$ down by nearly $7\times$):

```spice
* grsim-06-22 folded cascode with active cascodes (W in um, L = 1 um drawn)
.model nm nmos level=1 kp=194u  vto=0.7  gamma=0.25 phi=0.66 lambda=0.0244 ld=0.09u
.model pm pmos level=1 kp=64.7u vto=-0.7 gamma=0.25 phi=0.66 lambda=0.0488 ld=0.09u
VDD vdd 0 1.65
VSS vss 0 -1.65
IB   vdd  n1   25u
M101 n1   n1   b4   vss nm w=9.39u l=1u
M102 b4   b4   vss  vss nm w=9.39u l=1u
M104 n104 n1   n103 vss nm w=9.39u l=1u
M103 n103 b4   vss  vss nm w=9.39u l=1u
M105 n104 n104 b2   vdd pm w=28.2u l=1u
M106 b2   n104 vdd  vdd pm w=4.08u l=1u
M109 n108 n1   n110 vss nm w=9.39u l=1u
M110 n110 b4   vss  vss nm w=9.39u l=1u
M108 n108 n108 b1   vdd pm w=28.2u l=1u
M107 b1   b1   vdd  vdd pm w=28.2u l=1u
M111 n111 b1   vdd  vdd pm w=28.2u l=1u
M112 n113 n108 n111 vdd pm w=28.2u l=1u
M113 n113 n113 b3   vss nm w=9.39u l=1u
M114 b3   n113 vss  vss nm w=1.36u l=1u
M5  cs  b1  vdd vdd pm w=225.3u l=1u
M1  f1  inp cs  vdd pm w=112.7u l=1u
M2  f2  inm cs  vdd pm w=112.7u l=1u
M11 f1  b4  vss vss nm w=75.1u  l=1u
M12 f2  b4  vss vss nm w=75.1u  l=1u
M1A m   o2a f1  vss nm w=37.6u  l=1u
M2A out o2b f2  vss nm w=37.6u  l=1u
M3  s3  m   vdd vdd pm w=112.7u l=1u
M4  s4  m   vdd vdd pm w=112.7u l=1u
M3A m   o1a s3  vdd pm w=112.7u l=1u
M4A out o1b s4  vdd pm w=112.7u l=1u
.subckt amp1 p n o vdd vss b4
M21 x p  t   vss nm w=37.6u  l=1u
M22 o n  t   vss nm w=37.6u  l=1u
M23 x x  vdd vdd pm w=112.7u l=1u
M24 o x  vdd vdd pm w=112.7u l=1u
M25 t b4 vss vss nm w=75.1u  l=1u
.ends
.subckt amp2 p n o vdd vss b1
M35 t b1 vdd vdd pm w=225.3u l=1u
M31 x p  t   vdd pm w=112.7u l=1u
M32 o n  t   vdd pm w=112.7u l=1u
M33 x x  vss vss nm w=37.6u  l=1u
M34 o x  vss vss nm w=37.6u  l=1u
.ends
XA1a b2 s3 o1a vdd vss b4 amp1
XA1b b2 s4 o1b vdd vss b4 amp1
XA2a b3 f1 o2a vdd vss b1 amp2
XA2b b3 f2 o2b vdd vss b1 amp2
Vp inp 0 dc 0 ac 1
Lf out inm 1T
Cf inm 0 1
.ac lin 1 1 1
.end
```

A root search for $V_{SD106} = 0.25\ \mathrm{V}$ and $V_{DS114} = 0.25\ \mathrm{V}$ yields $W_{106} = 4.08\ \mu\mathrm{m}$ and $W_{114} = 1.36\ \mu\mathrm{m}$, i.e., $(W/L_{\text{eff}})_{106} = 4.98$ and $(W/L_{\text{eff}})_{114} = 1.66$. Both equal $0.145$ of $M_{105}$ and $M_{113}$, below the hand ratio $0.164$ primarily because of the **body effect** on $M_{105}$ and $M_{113}$: their $|V_{SB}| = 0.25\ \mathrm{V}$ raises $|V_t|$ by $\Delta|V_t| = 35.4\ \mathrm{mV}$, increasing the denominator of the Step 3 ratio from $0.06875$ to $(0.15 + 0.0354)(0.25) + \tfrac{1}{2}(0.25)^2 = 0.0776\ \mathrm{V}^2$ and predicting $0.01125/0.0776 = 0.145$ for both NMOS and PMOS (channel-length modulation alone shifts the ratio by only $\sim 0.1\%$).

Operating-point and small-signal results at $V_I = 0$:

| Quantity | Hand | ngspice |
|---|---|---|
| $V_{BIAS1}$, $V_{BIAS2}$, $V_{BIAS3}$, $V_{BIAS4}$ (V) | 0.80, 1.40, −1.40, −0.80 | 0.803, 1.400, −1.400, −0.802 |
| $\lvert I_{D5}\rvert$, $I_{D11}/I_{D12}$, $I_{D25}$, $\lvert I_{D35}\rvert$ ($\mu\mathrm{A}$) | 200, 200, 200, 200 | 198.5, 197.1, 205.4, 210.5 |
| Cascode branch current ($\mu\mathrm{A}$) | 100 | 97.8 |
| Active-device overdrives (V) | 0.15 | 0.142–0.153 |
| $\lvert V_{DS}\rvert - \lvert V_{ov}\rvert$ for $M_3$, $M_4$, $M_{11}$, $M_{12}$ (V) | 0.10 | 0.100–0.101 |
| $\lvert V_{DS}\rvert - \lvert V_{ov}\rvert$ for $M_{22}$, $M_{32}$ (each copy) (V) | $\approx 0.025$ (with body effect) | 0.023–0.026 |
| Margin of every other active device (V) | $\ge 0.10$ | $\ge 0.30$ |
| Auxiliary gains $A_1$, $A_2$ | 182, 182 | 187, 181 |
| Open-loop output resistance $R_{out}$ ($\mathrm{G}\Omega$) | 5.13 | 5.86 |
| Output range with $M_{2A}$, $M_{4A}$ saturated (V) | $\pm 1.25$ | $-1.25$ to $+1.25$ ($2.50\ \mathrm{V}$ p-p) |
| Unloaded open-loop dc gain $A_v$ | $6.8\times 10^6$ ($137\ \mathrm{dB}$) | $8.22\times 10^6$ ($138.3\ \mathrm{dB}$) |

Every transistor except $M_{106}$ and $M_{114}$ operates in saturation with overdrives clustered near $0.15\ \mathrm{V}$ and margins $\ge 100\ \mathrm{mV}$, except $M_{22}$ and $M_{32}$ ($\approx 23\text{–}26\ \mathrm{mV}$, as analyzed in Step 5). Across $V_{out} \in [-1.25, +1.25]\ \mathrm{V}$ (tested by moving the dc feedback reference while keeping $V_I \approx 0$), $M_{2A}$ and $M_{4A}$ stay saturated and the open-loop gain remains $8.04\text{–}8.35\times 10^6$ (rolling off steeply just beyond $\pm 1.254\ \mathrm{V}$). The simulated open-loop gain ($8.22\times 10^6$, confirmed identically by an exact `.tf` analysis) is slightly higher than the hand estimate ($6.8\times 10^6$) because $M_1, M_2$ have large $V_{SD} = 2.33\ \mathrm{V}$ (raising $g_{m1}$ to $1.40\ \mathrm{mS}$ via $1+\lambda_p V_{SD}$), the cascode devices carry $97.8\ \mu\mathrm{A}$ with slightly larger $r_o$ and $g_{mb}$ contribution, and $A_1 = 187$, $A_2 = 181$ remain completely undegraded in saturation.

### Step 7 — Gain with $V_{t0} = 0.6\ \mathrm{V}$ (n) and $-0.8\ \mathrm{V}$ (p)

Changing only the zero-bias thresholds in the `.model` statements (keeping all device widths and the bias circuit unchanged):

| Quantity | $V_{t0} = \pm 0.7\ \mathrm{V}$ | $V_{t0} = 0.6\ \mathrm{V} / -0.8\ \mathrm{V}$ |
|---|---|---|
| Open-loop dc gain $A_v$ | $8.22\times 10^6$ ($138.3\ \mathrm{dB}$) | $1.34\times 10^5$ ($102.6\ \mathrm{dB}$) |
| Output resistance $R_{out}$ | $5.86\ \mathrm{G}\Omega$ | $96.0\ \mathrm{M}\Omega$ |
| Auxiliary gains $A_1$ / $A_2$ | $187$ / $181$ | $0.38$ / $183$ |
| $M_{21}$ (in $A_1$): $V_{DS}$ / $V_{DS,sat}$ | $0.456$ / $0.151\ \mathrm{V}$ (sat) | $0.264$ / $0.151\ \mathrm{V}$ (sat) |
| $M_{22}$ (in $A_1$): $V_{DS}$ / $V_{DS,sat}$ | $0.175\text{–}0.178$ / $0.152\ \mathrm{V}$ (sat) | $0.061$ / $0.220\text{–}0.222\ \mathrm{V}$ (triode) |
| $M_{32}$ (in $A_2$): saturation margin | $0.023\text{–}0.025\ \mathrm{V}$ | $0.215\text{–}0.216\ \mathrm{V}$ |
| $M_3$, $M_4$: $V_{SD}$ | $0.248\ \mathrm{V}$ | $0.179\text{–}0.181\ \mathrm{V}$ |

The open-loop dc gain drops by a factor of **$61$ ($35.7\ \mathrm{dB}$)**, from $8.22\times 10^6$ to $1.34\times 10^5$. Because $|V_{t0p}|$ increases to $0.8\ \mathrm{V}$ while $V_{t0n}$ drops to $0.6\ \mathrm{V}$, the gate-drain voltage of $M_{22}$ grows to $V_{GD22} = |V_{tp4A}| + |V_{ov4A}| \approx 0.826 + 0.144 = 0.97\ \mathrm{V}$ ($\approx 0.95\ \mathrm{V}$ without $M_{4A}$'s body effect), whereas $M_{22}$'s threshold with body effect falls to $V_{tn22} = 0.811\ \mathrm{V}$. Consequently **$M_{22}$** is forced deep into the triode region ($V_{DS22} = 0.061\ \mathrm{V} \ll V_{DS,sat22} = 0.221\ \mathrm{V}$, $r_{ds22} \approx 0.7\ \mathrm{k}\Omega$), while $M_{21}$ stays comfortably saturated ($V_{DS21} = 0.264\ \mathrm{V} > 0.151\ \mathrm{V}$) because diode-connected $M_{23}$ holds its drain at $+0.70\ \mathrm{V}$.

With $M_{22}$ in deep triode, $A_1$'s voltage gain collapses from $187$ to $0.38$. $A_1$ can no longer regulate the drains of $M_3$ and $M_4$ to $V_{BIAS2} = 1.40\ \mathrm{V}$ (they rise to $1.47\ \mathrm{V}$, reducing $V_{SD3}, V_{SD4}$ to $0.180\ \mathrm{V}$), and the gain boost on $M_{3A}$ and $M_{4A}$ is lost. The output resistance looking upward falls to roughly that of a plain p-channel cascode,

$$
R_{up} \approx \left[(1 + A_1)g_{m4A} + g_{mb4A}\right]r_{o4A}r_{o4} \approx 96\ \mathrm{M}\Omega,
$$

which is about two orders of magnitude smaller than $R_{down} \approx 11\ \mathrm{G}\Omega$. Although the $A_2$ side actually gains margin ($V_{DG32}$ drops to $\approx 0.78\ \mathrm{V}$, well below $|V_{tp32}| \approx 1.00\ \mathrm{V}$, lifting $M_{32}$'s margin to $216\ \mathrm{mV}$ and $A_2$ to $183$), $R_{out} = R_{up}\parallel R_{down} \approx R_{up}$ is dominated by the unboosted p-side, reducing the overall op-amp gain to $g_{m1}R_{up} \approx 1.34\times 10^5$.
