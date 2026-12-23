# Detailed solution - alsim-07-1-03

The crossover stage consists of two common-source inverters, M1–M3 (driving the gate of NMOS M5) and M2–M4 (driving the gate of PMOS M6), both driven by the same input $v_{in}'$. Each inverter combines an n-channel driver with a p-channel current-source load mirrored from M7. Because M1–M3 and M2–M4 have different aspect ratios and load currents, their transfer curves are horizontally offset. In [Fig. 2], $V_A$ is the input voltage $v_{in}'$ at which the M1–M3 output $v_{G5}$ falls to the cutoff threshold of M5 ($V_{SS} + V_{TN}$), and $V_B$ is the input voltage at which the M2–M4 output $v_{G6}$ crosses the cutoff/turn-on threshold of M6 ($V_{DD} - |V_{TP}|$); the crossover voltage $V_C = V_B - V_A$ is the resulting dead band where both output transistors are cut off. We first compute the bias currents and switching/cutoff voltages analytically using the LEVEL 1 equations, then verify the complete voltage-transfer characteristics in SPICE.

### Step 1 — Bias mirror and load currents

Every NMOS source is tied to $V_{SS} = -6$ V and every PMOS source is tied to $V_{DD} = +6$ V (same as their bulk rails), so $V_{SB} = 0$ and no body effect occurs anywhere in the circuit.

Diode-connected M7 ($W/L = 240/14$) operates in saturation ($V_{SD7} = V_{SG7} > V_{SG7} - |V_{TP}|$) and carries $I_{\text{ref}} = 100\ \mu$A:

$$
I_{D7} = \frac{K'_P}{2}\left(\frac{W}{L}\right)_7 (V_{SG7} - |V_{TP}|)^2 (1 + \lambda_P V_{SD7}).
$$

Substituting $K'_P = 17\ \mu\mathrm{A/V^2}$, $(W/L)_7 = 240/14$, $|V_{TP}| = 0.9$ V, and $\lambda_P = 0.04\ \mathrm{V^{-1}}$ gives

$$
100\ \mu\mathrm{A} = \frac{17\ \mu\mathrm{A/V^2}}{2}\left(\frac{240}{14}\right)(V_{SG7} - 0.9)^2 (1 + 0.04\,V_{SG7}) \;\Rightarrow\; V_{SG7} = 1.702\ \mathrm{V},
$$

so $V_{G7} = V_{DD} - V_{SG7} = 4.298$ V (without $\lambda_P$, $V_{SG7} = 1.728$ V). Since $|V_{OV}| = V_{SG7} - |V_{TP}| = 0.802$ V, M3 and M4 remain in saturation whenever their $V_{SD} \ge 0.802$ V (i.e., whenever $v_{G5}, v_{G6} \le 5.20$ V).

M3 ($144/14$) and M4 ($240/14$) share $V_{SG} = V_{SG7}$, so without channel-length modulation they mirror

$$
I_{3,0} = \frac{144}{240}(100\ \mu\mathrm{A}) = 60\ \mu\mathrm{A}, \qquad I_{4,0} = \frac{240}{240}(100\ \mu\mathrm{A}) = 100\ \mu\mathrm{A}.
$$

Including $\lambda_P = 0.04\ \mathrm{V^{-1}}$ in saturation multiplies each mirrored current by $(1 + \lambda_P V_{SD})/(1 + \lambda_P V_{SG7})$:
- At mid-supply ($v_{G5} = 0$ V or $v_{G6} = 0$ V, so $V_{SD} = 6$ V):
  $$
  I_3(0\ \mathrm{V}) = 60\ \mu\mathrm{A}\cdot\frac{1 + 0.04(6)}{1 + 0.04(1.702)} = 69.7\ \mu\mathrm{A}, \qquad I_4(0\ \mathrm{V}) = 100\ \mu\mathrm{A}\cdot\frac{1.24}{1.068} = 116.1\ \mu\mathrm{A}.
  $$
- At M5 cutoff ($v_{G5} = V_{SS} + V_{TN} = -5.3$ V, so $V_{SD3} = 11.3$ V):
  $$
  I_3(-5.3\ \mathrm{V}) = 60\ \mu\mathrm{A}\cdot\frac{1 + 0.04(11.3)}{1 + 0.04(1.702)} = 81.6\ \mu\mathrm{A}.
  $$
- At M6 cutoff/turn-on ($v_{G6} = V_{DD} - |V_{TP}| = +5.1$ V, so $V_{SD4} = 0.9$ V $> 0.802$ V, still saturated):
  $$
  I_4(+5.1\ \mathrm{V}) = 100\ \mu\mathrm{A}\cdot\frac{1 + 0.04(0.9)}{1 + 0.04(1.702)} = 97.0\ \mu\mathrm{A}.
  $$

### Step 2 — Analytical switching points and crossover voltage $V_C$

Equating the saturated NMOS driver current $I_{Dn} = \frac{1}{2}K'_N(W/L)_n(v_{in}' - V_{SS} - V_{TN})^2(1 + \lambda_N V_{DSn})$ to its PMOS load current gives the input voltage $v_{in}'$ for any output level where both transistors are saturated:

$$
v_{in}' - V_{SS} = V_{TN} + \sqrt{\frac{2 I_{Dp}(V_{SDp})}{K'_N (W/L)_n (1 + \lambda_N V_{DSn})}}.
$$

**1. Ideal ($\lambda = 0$) vertical-transition reference and $0$ V midpoints.**
Setting $\lambda_N = \lambda_P = 0$ makes both transitions vertical steps at

$$
v_{in,1}' - V_{SS}\Big|_{\lambda=0} = 0.7 + \sqrt{\frac{2(60\ \mu\mathrm{A})}{(47\ \mu\mathrm{A/V^2})(460/7.5)}} = 0.9040\ \mathrm{V} \quad (v_{in,1}' = -5.096\ \mathrm{V}),
$$

$$
v_{in,2}' - V_{SS}\Big|_{\lambda=0} = 0.7 + \sqrt{\frac{2(100\ \mu\mathrm{A})}{(47\ \mu\mathrm{A/V^2})(360/7.5)}} = 0.9977\ \mathrm{V} \quad (v_{in,2}' = -5.002\ \mathrm{V}),
$$

with a $\lambda = 0$ offset of $93.7$ mV. M1 ($460/7.5$) is wider and carries less load current than M2 ($360/7.5$), so the M1–M3 inverter switches first.

With $\lambda_N = 0.05\ \mathrm{V^{-1}}$ and $\lambda_P = 0.04\ \mathrm{V^{-1}}$, at the $0$ V mid-supply crossings ($V_{DSn} = V_{SDp} = 6$ V), NMOS channel-length modulation increases the driver current factor by $1 + \lambda_N(6) = 1.30$, which **exceeds** the PMOS mirror boost of $(1 + 0.04\cdot 6)/(1 + 0.04\cdot 1.702) = 1.161$. The overdrive therefore scales by $\sqrt{1.161/1.30} = 0.9450$, pulling both $0$ V midpoints **lower** (by $11.2$ mV and $16.4$ mV):

$$
v_{in,1}'(0\ \mathrm{V}) - V_{SS} = 0.7 + 0.9450(0.2040) = 0.8928\ \mathrm{V} \quad (v_{in,1}' = -5.1072\ \mathrm{V}),
$$

$$
v_{in,2}'(0\ \mathrm{V}) - V_{SS} = 0.7 + 0.9450(0.2977) = 0.9814\ \mathrm{V} \quad (v_{in,2}' = -5.0186\ \mathrm{V}),
$$

a midpoint spacing of $0.9814 - 0.8928 = 0.0886$ V ($88.6$ mV). Each inverter has a finite small-signal voltage gain $A_v = -g_{mn}/(g_{dsn} + g_{dsp})$ of order $-100$ to $-150$ V/V, so each transition has a finite negative slope just as in [Fig. 2].

**2. Cutoff points $V_A$, $V_B$, and crossover voltage $V_C = V_B - V_A$ (per [Fig. 2]).**
NMOS M5 (source at $V_{SS} = -6$ V) cuts off when $v_{G5} = V_{SS} + V_{TN} = -5.3$ V ($V_{DS1} = 0.7$ V, $V_{SD3} = 11.3$ V). PMOS M6 (source at $V_{DD} = +6$ V) cuts off (or begins to conduct) when $v_{G6} = V_{DD} - |V_{TP}| = +5.1$ V ($V_{DS2} = 11.1$ V, $V_{SD4} = 0.9$ V). Evaluating the exact LEVEL 1 formula at these two thresholds:

$$
V_A - V_{SS} = 0.7 + \sqrt{\frac{2(81.57\ \mu\mathrm{A})}{(47\ \mu\mathrm{A/V^2})(460/7.5)(1 + 0.05\cdot 0.7)}} = 0.9338\ \mathrm{V} \;\Rightarrow\; V_A = -5.0662\ \mathrm{V},
$$

$$
V_B - V_{SS} = 0.7 + \sqrt{\frac{2(97.00\ \mu\mathrm{A})}{(47\ \mu\mathrm{A/V^2})(360/7.5)(1 + 0.05\cdot 11.1)}} = 0.9352\ \mathrm{V} \;\Rightarrow\; V_B = -5.0648\ \mathrm{V}.
$$

(Consistency check: $V_{OV1} = 0.234\ \mathrm{V} < V_{DS1} = 0.7$ V and $V_{OV2} = 0.235\ \mathrm{V} < V_{DS2} = 11.1$ V, and $|V_{OV3,4}| = 0.802\ \mathrm{V} < 0.9$ V, so all four crossover transistors are indeed saturated at $V_A$ and $V_B$.) Hence the crossover voltage is

$$
V_C = V_B - V_A = (-5.0648) - (-5.0662) = +0.0013\ \mathrm{V} = +1.3\ \mathrm{mV}.
$$

This reveals why the two inverters are sized with an $88.6$ mV midpoint offset: finite inverter gain shifts the M1–M3 cutoff point $+41.0$ mV above its $0$ V midpoint while shifting the M2–M4 cutoff point $-46.2$ mV below its $0$ V midpoint, canceling $87.2$ mV of the offset so that $V_C = +1.3$ mV sits barely above zero.

### Step 3 — SPICE netlist

The input stage is replaced by a dc voltage source `VIN` driving $v_{in}'$ across the switching region ($-5.2$ V to $-4.9$ V, corresponding to $v_{in}' - V_{SS} = 0.8$ V to $1.1$ V). The output stage (M5, M6, $R_L$) and compensation capacitors ($C_1$, $C_2$) are included so that $v_{\text{out}}$ and the output dead band can be verified directly alongside $v_{G5}$ and $v_{G6}$ (at dc, the gates of M5–M6 and $C_1, C_2$ draw zero current and do not load `g5` or `g6`).

```spice
* alsim-07-1-03 crossover and output stage
VDD vdd 0 DC 6
VSS vss 0 DC -6
IREF g7 0 DC 100U
M7 g7 g7 vdd vdd PCH W=240U L=14U
M3 g5 g7 vdd vdd PCH W=144U L=14U
M4 g6 g7 vdd vdd PCH W=240U L=14U
M1 g5 vin vss vss NCH W=460U L=7.5U
M2 g6 vin vss vss NCH W=360U L=7.5U
C1 vin g5 8P
C2 vin g6 5P
M5 out g5 vss vss NCH W=1400U L=14U
M6 out g6 vdd vdd PCH W=2400U L=7.5U
RL out 0 100
VIN vin 0 DC -5
.MODEL NCH NMOS LEVEL=1 KP=47U VTO=0.7 GAMMA=0.85 PHI=0.62 LAMBDA=0.05
.MODEL PCH PMOS LEVEL=1 KP=17U VTO=-0.9 GAMMA=0.25 PHI=0.62 LAMBDA=0.04
.DC VIN -5.2 -4.9 0.1M
.PRINT DC V(G5) V(G6) V(OUT)
.END
```

### Step 4 — Simulated transfer curves and verification

![Simulated gate voltages vG5 (M1–M3), vG6 (M2–M4), and output voltage vout versus crossover-stage input v'in, marking cutoff points VA, VB, the 1.3 mV dead band VC, and the 0 V midpoints](/q/alsim-07-1-03/solution-vtc.svg)

| Quantity | M1–M3 ($v_{G5}$, gate of M5) | M2–M4 ($v_{G6}$, gate of M6) |
|---|---|---|
| Output transistor cutoff threshold | $v_{G5} = V_{SS} + V_{TN} = -5.3$ V | $v_{G6} = V_{DD} - |V_{TP}| = +5.1$ V |
| Cutoff input voltage $v_{in}'$ ($v_{in}' - V_{SS}$) | $V_A = -5.066$ V ($0.934$ V) | $V_B = -5.065$ V ($0.935$ V) |
| Slope at cutoff threshold | $-113$ V/V | $-120$ V/V |
| Mid-supply ($0$ V) crossing $v_{in}'$ ($v_{in}' - V_{SS}$) | $-5.107$ V ($0.893$ V) | $-5.019$ V ($0.981$ V) |
| Slope at $0$ V crossing | $-147$ V/V | $-101$ V/V |
| Swing from $+5$ V to $-5$ V ($v_{in}' - V_{SS}$) | $0.862$ to $0.931$ V ($69.5$ mV) | $0.936$ to $1.037$ V ($101.4$ mV) |

Both simulated inverter curves are inverting and swing virtually rail to rail ($+5.82$ V to $-5.92$ V for $v_{G5}$, and $+5.92$ V to $-5.80$ V for $v_{G6}$ over $[-5.2, -4.9]$ V; reaching $\pm 6.0$ V over a wider sweep), with M2–M4 shifted to the right of M1–M3 exactly as depicted in [Fig. 2]. Every simulated value agrees with the closed-form LEVEL 1 calculation in Step 2 to better than $0.1$ mV:

$$
V_A = -5.0662\ \mathrm{V}, \qquad V_B = -5.0648\ \mathrm{V}, \qquad V_C = V_B - V_A = +1.3\ \mathrm{mV}.
$$

The dotted $v_{\text{out}}$ trace confirms the output-stage handoff directly: for $v_{in}' < V_A$, M5 conducts and pulls $v_{\text{out}}$ negative (down to $-5.04$ V at $v_{in}' = -5.2$ V; M5 is in triode for $v_{G5} > -2.09$ V and saturation for $-5.3\ \mathrm{V} < v_{G5} \le -2.09$ V); across the $1.3$ mV dead band $V_A \le v_{in}' \le V_B$, both M5 and M6 are cut off and $v_{\text{out}}$ exhibits a short flat plateau at $0$ V; for $v_{in}' > V_B$, M6 turns on and drives $v_{\text{out}}$ positive (up to $+5.13$ V at $v_{in}' = -4.9$ V; M6 is in saturation for $+2.01\ \mathrm{V} \le v_{G6} < +5.1$ V and triode for $v_{G6} < +2.01$ V). Thus the crossover stage achieves near-zero quiescent output current ($V_C > 0$) with only a $\sim 1.3$ mV input dead band.
