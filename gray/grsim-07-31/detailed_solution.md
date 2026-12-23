# Detailed solution - grsim-07-31

First determine the dc operating point (including the base current loading of $Q_2, Q_3$ on the $10\text{-}\mu\mathrm{A}$ emitter followers) and verify forward-active operation. Next extract $\tau_F$ from $f_T$ and evaluate all hybrid-$\pi$ elements and junction capacitances. Using the symmetric differential-mode (DM) half-circuit, compute the low-frequency gain and the zero-value time-constant (ZVTC) bandwidth estimate. Finally, simulate the full transistor circuit in `ngspice` for $r_b = 0$ and $r_b = 200\ \Omega$, and explain the differences between ZVTC and SPICE in terms of the circuit poles and zeros.

### Step 1 — DC bias, operating region, and small-signal elements

With $v_i = 0$ the circuit is left–right symmetric, so the $1\text{-mA}$ tail source divides equally between $Q_2$ and $Q_3$:
$$I_{E2} = I_{E3} = 0.5\ \mathrm{mA}, \qquad I_{C2} = I_{C3} = \frac{\beta}{\beta+1}I_{E2} = \frac{200}{201}(0.5\ \mathrm{mA}) = 0.4975\ \mathrm{mA},$$
$$I_{B2} = I_{B3} = \frac{I_{E2}}{\beta+1} = \frac{0.5\ \mathrm{mA}}{201} = 2.488\ \mu\mathrm{A}.$$

Applying KCL at the emitter of $Q_1$ (and symmetrically $Q_4$), the follower must supply both its $10\text{-}\mu\mathrm{A}$ bias source and the base current $I_{B2}$ of the differential pair—an extra $25\%$ that cannot be neglected:
$$I_{E1} = I_{E4} = 10\ \mu\mathrm{A} + I_{B2} = 12.488\ \mu\mathrm{A}, \qquad I_{C1} = I_{C4} = \frac{\beta}{\beta+1}I_{E1} = 12.425\ \mu\mathrm{A},$$
$$I_{B1} = I_{B4} = \frac{I_{C1}}{\beta} = 0.0621\ \mu\mathrm{A}.$$

Using $V_{BE(\text{on})} = 0.7\ \mathrm{V}$ for the hand bias check:
- $V_{B1} = V_{B4} = -I_{B1}R_S = -(0.0621\ \mu\mathrm{A})(10\ \mathrm{k\Omega}) = -0.62\ \mathrm{mV} \approx 0\ \mathrm{V}$;
- $V_{E1} = V_{B2} = V_{B1} - V_{BE(\text{on})} \approx -0.70\ \mathrm{V}$, $V_{\text{tail}} \approx -1.40\ \mathrm{V}$;
- $V_{C1} = V_{C4} = +6\ \mathrm{V}$, $V_{C2} = V_{C3} = 6\ \mathrm{V} - I_{C2}R_C = 6 - (0.4975\ \mathrm{mA})(5\ \mathrm{k\Omega}) = 3.512\ \mathrm{V}$.

Checking operating regions: $V_{CB1} = 6.00\ \mathrm{V} > 0$ and $V_{CB2} = 3.512 - (-0.701) = 4.213\ \mathrm{V} > 0$, while the current sources have $5.3\ \mathrm{V}$ ($10\ \mu\mathrm{A}$) and $4.6\ \mathrm{V}$ ($1\ \mathrm{mA}$) of headroom above $-6\ \mathrm{V}$. All transistors operate in the forward-active region.

With $V_T = 26\ \mathrm{mV}$ and $\beta = 200$ ($r_o = \infty$):

| Parameter | $Q_1, Q_4$ ($I_C = 12.43\ \mu\mathrm{A}$) | $Q_2, Q_3$ ($I_C = 0.4975\ \mathrm{mA}$) |
|---|---|---|
| $g_m = I_C/V_T$ | $0.4779\ \mathrm{mA/V}$ | $19.135\ \mathrm{mA/V}$ |
| $r_\pi = \beta/g_m$ | $418.5\ \mathrm{k\Omega}$ | $10.45\ \mathrm{k\Omega}$ |
| $C_\pi = \tau_F g_m + C_{je}$ | $4.124\ \mathrm{pF}$ | $8.972\ \mathrm{pF}$ |
| $C_\mu$ | $0.1449\ \mathrm{pF}$ ($V_{CB1} = 6.00\ \mathrm{V}$) | $0.1699\ \mathrm{pF}$ ($V_{CB2} = 4.21\ \mathrm{V}$) |
| $C_{cs}$ | shorted (ac ground) | $0.4676\ \mathrm{pF}$ ($V_{CS2} = 9.51\ \mathrm{V}$) |

Here $\tau_F$ is extracted at $I_C = 2\ \mathrm{mA}$, where $g_m = 2\ \mathrm{mA}/26\ \mathrm{mV} = 76.923\ \mathrm{mA/V}$ and $C_\pi + C_\mu = g_m/\omega_T = 76.923\ \mathrm{mA/V} / (2\pi \times 500\ \mathrm{MHz}) = 24.485\ \mathrm{pF}$:
$$\tau_F = \frac{24.485\ \mathrm{pF} - 0.5\ \mathrm{pF} - 4\ \mathrm{pF}}{76.923\ \mathrm{mA/V}} = 259.8\ \mathrm{ps} \approx 260\ \mathrm{ps}.$$

The reverse-biased junction capacitances follow $C = C_0/\sqrt{1 + V_R/0.55\ \mathrm{V}}$ with $V_{CS2} = V_{C2} - (-6\ \mathrm{V}) = 9.512\ \mathrm{V}$. Since $Q_1$ and $Q_4$ have collectors at $+6\ \mathrm{V}$ and substrate at $-6\ \mathrm{V}$, $C_{cs1}$ and $C_{cs4}$ are connected between ac grounds and have no ac effect. *(Note: adopting the standard $\alpha \approx 1$ hand shortcut $I_{C2} = 0.5\ \mathrm{mA}$, $I_{B2} = 2.5\ \mu\mathrm{A}$, $I_{C1} = 12.5\ \mu\mathrm{A}$ shifts every subsequent result by at most $0.5\%$.)*

### Step 2 — (a) Low-frequency voltage gain

Decompose the single-ended input $(v_i, 0)$ into a differential-mode part $(+v_i/2, -v_i/2)$ and a common-mode part $(+v_i/2, +v_i/2)$. Because the stage is completely symmetric, the common-mode input produces identical voltages at both collectors ($v_{c2,\text{cm}} = v_{c3,\text{cm}}$), so its contribution to $v_o = v_{c2} - v_{c3}$ is identically zero at all frequencies. The differential output therefore equals the DM half-circuit gain times $v_i$:
$$\frac{v_o}{v_i} = \frac{v_{c2,\text{dm}} - v_{c3,\text{dm}}}{v_i} = \frac{2 v_{c2,\text{dm}}}{v_i} = \frac{v_{c2,\text{dm}}}{v_i/2} = A_{\text{dm}}.$$

In the DM half-circuit (with $r_b = 0$), the shared tail node is an ac ground, so $Q_1$ sees an emitter load $r_{\pi2}$. Looking into the base of $Q_1$, the input resistance is $R_{i1} = r_{\pi1} + (\beta + 1)r_{\pi2} = 418.5\ \mathrm{k\Omega} + 201(10.45\ \mathrm{k\Omega}) = 2.519\ \mathrm{M\Omega}$. The fraction of the half-circuit input reaching $Q_2$'s base is
$$\frac{v_{b2,\text{dm}}}{v_{i,\text{dm}}} = \frac{(\beta + 1)r_{\pi2}}{R_S + r_{\pi1} + (\beta + 1)r_{\pi2}} = \frac{2.101\ \mathrm{M\Omega}}{2.529\ \mathrm{M\Omega}} = 0.8306.$$

A positive $v_i$ raises $v_{b2}$, which increases $i_{c2}$ and pulls $v_{c2}$ (the $+$ terminal of $v_o$) downward while pulling $v_{c3}$ upward, so $v_o/v_i < 0$:
$$\frac{v_o}{v_i} = -g_{m2}R_C \cdot \frac{(\beta + 1)r_{\pi2}}{R_S + r_{\pi1} + (\beta + 1)r_{\pi2}} = -(95.68)(0.8306) = -79.5\ (38.00\ \mathrm{dB}).$$

The low-current emitter followers attenuate the signal by about $17\%$ because $r_{\pi1} = 418.5\ \mathrm{k\Omega}$ is a significant fraction of $(\beta+1)r_{\pi2} = 2.10\ \mathrm{M\Omega}$.

### Step 3 — (b) Zero-value time constants of the DM half-circuit

In the DM half-circuit with $v_{i,\text{dm}} = 0$ and $r_b = 0$, find the port resistance seen by each capacitor while all other capacitors are open-circuited (using unrounded intermediate values):

- **$C_{\pi1}$** (across $b_1$–$e_1$): Applying a test current across $b_1$–$e_1$ with $r_{\pi1}$ separated gives $v_x/i_x' = (R_S + r_{\pi2})/(1 + g_{m1}r_{\pi2})$; placing $r_{\pi1}$ back in parallel yields
  $$R_{\pi10} = r_{\pi1} \parallel \frac{R_S + r_{\pi2}}{1 + g_{m1}r_{\pi2}} = 418.5\ \mathrm{k\Omega} \parallel \frac{20.45\ \mathrm{k\Omega}}{1 + 4.995} = 418.5\ \mathrm{k\Omega} \parallel 3.411\ \mathrm{k\Omega} = 3.384\ \mathrm{k\Omega}.$$
- **$C_{\mu1}$** (from $b_1$ to ac ground):
  $$R_{\mu10} = R_S \parallel [r_{\pi1} + (\beta + 1)r_{\pi2}] = 10\ \mathrm{k\Omega} \parallel 2.519\ \mathrm{M\Omega} = 9.960\ \mathrm{k\Omega}.$$
- **$C_{\pi2}$** (from $e_1 = b_2$ to ac ground): $r_{\pi2}$ in parallel with the follower output resistance $R_{\text{out1}} = (R_S + r_{\pi1})/(\beta + 1) = 428.5\ \mathrm{k\Omega}/201 = 2.132\ \mathrm{k\Omega}$:
  $$R_{\pi20} = R_{b2} = r_{\pi2} \parallel R_{\text{out1}} = 10.45\ \mathrm{k\Omega} \parallel 2.132\ \mathrm{k\Omega} = 1.771\ \mathrm{k\Omega}.$$
- **$C_{\mu2}$** (between $b_2$ and $c_2$, with $Q_2$ having base resistance $R_{b2}$ and load $R_C$):
  $$R_{\mu20} = R_{b2} + R_C + g_{m2}R_C R_{b2} = 1.771 + 5.000 + (95.68)(1.771) = 176.2\ \mathrm{k\Omega}.$$
- **$C_{cs2}$** (from $c_2$ to ac ground):
  $$R_{cs20} = R_C = 5.000\ \mathrm{k\Omega}.$$

| Capacitor | $C\ (\mathrm{pF})$ | $R\ (\mathrm{k\Omega})$ | $RC\ (\mathrm{ns})$ |
|---|---|---|---|
| $C_{\pi1}$ | $4.124$ | $3.384$ | $13.96$ |
| $C_{\mu1}$ | $0.1449$ | $9.960$ | $1.44$ |
| $C_{\pi2}$ | $8.972$ | $1.771$ | $15.89$ |
| $C_{\mu2}$ | $0.1699$ | $176.2$ | $29.93$ |
| $C_{cs2}$ | $0.4676$ | $5.000$ | $2.34$ |
| **Sum $T_0$** | | | **$63.56$** |

$$f_{-3\text{dB}} \approx \frac{1}{2\pi T_0} = \frac{1}{2\pi (63.56\ \mathrm{ns})} = 2.50\ \mathrm{MHz}.$$

The Miller-multiplied $C_{\mu2}$ contributes nearly half ($47\%$) of $T_0$, followed by $C_{\pi2}$ ($25\%$) and $C_{\pi1}$ ($22\%$).

### Step 4 — (c) SPICE simulation ($r_b = 0$)

To capture the exact dc operating point (including $I_{E1} = 10\ \mu\mathrm{A} + I_{B2}$) and voltage-dependent junction capacitances, simulate the full four-transistor schematic of Fig. 1 directly in `ngspice`. Setting `temp=tnom=28.567` sets $V_T = kT/q = 26.00\ \mathrm{mV}$, `IS=1.018e-15` sets $V_{BE2} = 0.700\ \mathrm{V}$ at $I_{C2} = 0.498\ \mathrm{mA}$, and `CJE=4p MJE=0` holds the emitter-base depletion capacitance at the stated bias-point value $C_{je} = 4\ \mathrm{pF}$ while retaining the exact $n = 0.5$, $\psi_0 = 0.55\ \mathrm{V}$ voltage laws for $C_\mu$ (`CJC`) and $C_{cs}$ (`CJS`, with substrate tied to `vee`).

```spice
* grsim-07-31 full-circuit BJT simulation (RB = 0; set RB = 200 for part d)
.option temp=28.567 tnom=28.567
VCC vcc 0 DC 6
VEE vee 0 DC -6
Vi  s 0 DC 0 AC 1
RS1 s b1 10k
RS4 b4 0 10k
Q1  vcc b1 e1 vee qnpn
Q4  vcc b4 e4 vee qnpn
I1  e1 vee DC 10u
I4  e4 vee DC 10u
Q2  c2 e1 tail vee qnpn
Q3  c3 e4 tail vee qnpn
IEE tail vee DC 1m
RC2 vcc c2 5k
RC3 vcc c3 5k

.model qnpn npn(IS=1.018e-15 BF=200 RB=0 TF=259.81p
+ CJE=4p VJE=0.55 MJE=0 CJC=0.5p VJC=0.55 MJC=0.5 CJS=2p VJS=0.55 MJS=0.5)

.control
op
ac dec 400 1k 1G
let vo = v(c2) - v(c3)
let mag = abs(vo)
let magdb = db(vo)
let ph = cph(vo)*180/pi
let target = magdb[0] - 3.0103
meas ac f3db when magdb=target fall=1
meas ac mag100 find mag at=100meg
meas ac db100 find magdb at=100meg
meas ac ph100 find ph at=100meg
print mag[0] magdb[0]
quit
.endc
.end
```

The `op` solution confirms $I_{C1} = 12.43\ \mu\mathrm{A}$, $I_{C2} = 0.4975\ \mathrm{mA}$, and $I_{B2} = 2.49\ \mu\mathrm{A}$. Because $I_{C2}/I_{C1} \approx 40$, the actual $V_{BE1}$ in SPICE is $V_T \ln(40) \approx 96\ \mathrm{mV}$ lower than $V_{BE2}$ ($0.604\ \mathrm{V}$ vs. $0.700\ \mathrm{V}$), making $V_{CB2} = 4.117\ \mathrm{V}$ instead of $4.213\ \mathrm{V}$ and raising $C_{\mu2}$ by $1\%$ ($0.1716\ \mathrm{pF}$ vs. $0.1699\ \mathrm{pF}$).

| Quantity | Hand (Step 1–3) | `ngspice` BJT ($r_b = 0$) |
|---|---|---|
| Low-frequency gain $v_o/v_i$ | $-79.5$ ($38.00\ \mathrm{dB}$) | $-79.5$ ($38.00\ \mathrm{dB}$) |
| $-3\text{-dB}$ bandwidth | $2.50\ \mathrm{MHz}$ (ZVTC) | $3.66\ \mathrm{MHz}$ ($3.67\ \mathrm{MHz}$ fixed-$V_{BE}$ linear model) |
| $\lvert v_o/v_i\rvert$ at $100\ \mathrm{MHz}$ | — | $0.467$ ($-6.61\ \mathrm{dB}$) |
| Phase at $100\ \mathrm{MHz}$ | — | $+46.8^\circ$ (lag of $133.2^\circ$ from low-frequency $180^\circ$) |

*(Sensitivity check: at the default SPICE temperature $27^\circ\mathrm{C}$ where $V_T = 25.85\ \mathrm{mV}$, the gain is $-79.9$ and $f_{-3\text{dB}} = 3.66\ \mathrm{MHz}$; using a voltage-dependent `MJE=0.5` calibrated to $C_{je} = 4\ \mathrm{pF}$ at $0.7\ \mathrm{V}$ gives $3.72\ \mathrm{MHz}$, or $3.48\ \mathrm{MHz}$ if `CJE=2p, MJE=0.5` is used directly.)*

**Why ZVTC is $\approx 1.46\times$ conservative:** Exact small-signal pole–zero analysis of the DM half-circuit gives a complex-conjugate dominant pole pair at $-2.59 \pm j2.54\ \mathrm{MHz}$ ($f_n = 3.63\ \mathrm{MHz}$, damping ratio $\zeta = 0.714$, virtually maximally flat Butterworth), a third real pole at $-141\ \mathrm{MHz}$, a left-half-plane (LHP) feedforward zero from $C_{\pi1}$ at $-f_{z1} = -(g_{m1} + 1/r_{\pi1})/(2\pi C_{\pi1}) = -18.5\ \mathrm{MHz}$, and a high-frequency RHP zero from $C_{\mu2}$ at $+17.7\ \mathrm{GHz}$. Because the follower's inductive output impedance interacts with $Q_2$'s capacitive Miller input to place the dominant poles at $\zeta \approx 0.714$, the actual $-3\text{-dB}$ frequency is close to $f_n \approx 3.63\ \mathrm{MHz}$ rather than the single-pole ZVTC estimate $f_n/(2\zeta) \approx 2.54\ \mathrm{MHz}$. At $100\ \mathrm{MHz}$, the LHP zero at $18.5\ \mathrm{MHz}$ adds $+79.5^\circ$ of phase lead against the $-177^\circ$ (complex pair) and $-35.4^\circ$ ($141\text{-MHz}$ pole), leaving a net lag of $133.2^\circ$ (absolute phase $+46.8^\circ$).

### Step 5 — (d) Influence of base resistance ($r_b = 200\ \Omega$)

Adding $r_b = 200\ \Omega$ in series with each transistor base replaces $R_S$ by $R_{S,\text{eff}} = R_S + r_b = 10.2\ \mathrm{k\Omega}$ and places $r_b$ in series with $r_{\pi2}$ ($R_{L1} = r_b + r_{\pi2} = 10.65\ \mathrm{k\Omega}$):
- **Low-frequency gain:** Only the internal voltage $v_{\pi2} = v_{e1}\cdot r_{\pi2}/(r_b + r_{\pi2})$ controls $g_{m2}v_{\pi2}$, so
  $$\frac{v_o}{v_i} = -g_{m2}R_C \cdot \frac{(\beta + 1)r_{\pi2}}{R_S + r_b + r_{\pi1} + (\beta + 1)(r_b + r_{\pi2})} = -95.68 \times 0.8175 = -78.2\ (37.87\ \mathrm{dB}).$$
- **ZVTC resistances:** $R_{\pi10} = 3.40\ \mathrm{k\Omega}$ ($14.01\ \mathrm{ns}$), $R_{\mu10} = 10.16\ \mathrm{k\Omega}$ ($1.47\ \mathrm{ns}$), $R_{\text{out1}} = (R_S + r_b + r_{\pi1})/(\beta + 1) = 2.133\ \mathrm{k\Omega}$, so $R_{\pi20} = r_{\pi2} \parallel (r_b + R_{\text{out1}}) = 1.907\ \mathrm{k\Omega}$ ($17.11\ \mathrm{ns}$), $R_{\mu20} = 189.4\ \mathrm{k\Omega}$ ($32.18\ \mathrm{ns}$), and $R_{cs20} = 5.00\ \mathrm{k\Omega}$ ($2.34\ \mathrm{ns}$). Summing gives $T_0 = 67.10\ \mathrm{ns} \implies f_{-3\text{dB}} \approx 2.37\ \mathrm{MHz}$.

Re-running the `ngspice` BJT netlist with `RB=200` gives:

| Quantity | $r_b = 0$ | $r_b = 200\ \Omega$ | Change |
|---|---|---|---|
| Low-frequency gain (hand / SPICE) | $-79.5$ / $-79.5$ ($38.00\ \mathrm{dB}$) | $-78.2$ / $-78.2$ ($37.87\ \mathrm{dB}$) | $-1.6\%$ ($-0.14\ \mathrm{dB}$) |
| Hand ZVTC estimate | $2.50\ \mathrm{MHz}$ | $2.37\ \mathrm{MHz}$ | $-5.3\%$ |
| Simulated $-3\text{-dB}$ bandwidth | $3.66\ \mathrm{MHz}$ ($3.67\ \mathrm{MHz}$ linear) | $3.45\ \mathrm{MHz}$ ($3.47\ \mathrm{MHz}$ linear) | $-5.6\%$ |
| At $100\ \mathrm{MHz}$: $\lvert v_o/v_i\rvert$ | $0.467$ ($-6.61\ \mathrm{dB}$) | $0.448$ ($-6.97\ \mathrm{dB}$) | $-4.0\%$ ($-0.35\ \mathrm{dB}$) |
| At $100\ \mathrm{MHz}$: phase (lag) | $+46.8^\circ$ ($133.2^\circ$) | $+45.9^\circ$ ($134.1^\circ$) | $+0.9^\circ$ extra lag |

The impact of $r_b = 200\ \Omega$ is small across every metric. Gain falls by only $1.6\%$ because the $200\text{-}\Omega$ divider against $r_{\pi2} = 10.45\ \mathrm{k\Omega}$ ($\approx 1.9\%$ loss) is slightly offset by the higher input impedance of $Q_1$. Bandwidth drops by only $5.6\%$ because $r_{b1} = 200\ \Omega$ is negligible beside $R_S = 10\ \mathrm{k\Omega}$, while $r_{b2} = 200\ \Omega$ adds only $7.7\%$ to the $1.77\text{-k}\Omega$ driving resistance $R_{b2}$ seen by $C_{\pi2}$ and the Miller capacitance $C_{\mu2}$.
