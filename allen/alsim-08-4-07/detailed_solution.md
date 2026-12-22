# Detailed solution - alsim-08-4-07

Read the trip points from [Fig. 2], verify the switching-point derivation, recompute the trip points with the correct transconductance parameter $\beta$, and re-simulate the comparator in SPICE. The large gap between $\pm 0.136\text{ V}$ and [Fig. 2] comes from an arithmetic slip in the given hand calculation, not from a breakdown of the switching theory. Once $\beta$ is fixed, only small ($\sim 5\text{ mV}$) second-order effects remain.

### Step 1 — Reading the simulation data in [Fig. 2]

In [Fig. 2], $v_{o2}$ remains at $2.5\text{ V}$ for negative inputs and drops to $\approx 1.18\text{–}1.20\text{ V}$ for positive inputs.
- On the rising sweep, $v_{o2}$ curves gently down to $\approx 2.3\text{ V}$ near $+0.08\text{ V}$ and then drops steeply to $1.24\text{ V}$ by $+0.094\text{ V}$, placing the midpoint transition at $V_{TRP}^+ \approx +0.09\text{ V}$.
- On the falling sweep, $v_{o2}$ rises along the diode-connected M4 curve to $\approx 1.53\text{ V}$ at $-0.08\text{ V}$ and then jumps steeply to $2.49\text{ V}$ at $-0.10\text{ V}$, placing the midpoint near $-0.09\text{ V}$ (upper corner at $-0.10\text{ V}$).

The simulated loop is nearly symmetric around $\pm 0.09\text{ V}$ (or $+0.09\text{ V}$ / $-0.10\text{ V}$ read at the transition endpoints), whereas the given hand analysis predicts $\pm 0.136\text{ V}$—an overestimate of roughly $40\text{–}50\%$.

### Step 2 — Reviewing the switching-point derivation

Consider $v_{in}$ starting strongly negative ($v_{in} \ll 0$):
- M1 carries the entire tail current $i_5 = 20\ \mu\mathrm{A}$ through diode-connected M3, while M2 is off ($i_2 = 0$).
- M6 mirrors M3 with ratio $(W/L)_6 / (W/L)_3 = 10/2 = 5$, trying to source up to $5i_3$ into node $v_{o2}$. Because $i_2 = 0$, M6 is forced deep into triode ($v_{SD6} \approx 0$), pulling $v_{o2}$ up to $V_{DD} = 2.5\text{ V}$.
- Since $v_{SG4} = v_{SG7} = V_{DD} - v_{o2} \approx 0 < |V_{TP}| = 0.7\text{ V}$, both M4 and M7 are cut off ($i_4 = i_7 = 0$).

As $v_{in}$ increases, M2 begins drawing current ($i_2 > 0$) and $i_1 = i_5 - i_2$ decreases. As long as $i_2 < i_{6,\mathrm{sat}} = 5i_1$, M6 stays in triode and holds $v_{o2}$ high. Neglecting channel-length modulation, M6 enters saturation when $i_2 = i_6 = 5i_3 = 5i_1$. Using $i_1 + i_2 = i_5 = 20\ \mu\mathrm{A}$:

$$
i_1 = i_3 = \frac{i_5}{1 + 5} = \frac{20}{6} = 3.33\ \mu\mathrm{A}, \qquad
i_2 = i_6 = \frac{5i_5}{6} = \frac{100}{6} = 16.67\ \mu\mathrm{A}.
$$

At this point, with $\beta_3 = K'_P (W_3/L_3) = (50)(2) = 100\ \mu\mathrm{A/V^2}$, M3 has $v_{OV3} = \sqrt{2(3.333)/100} = 0.258\text{ V}$ ($v_{o1} = 2.5 - 0.958 = 1.54\text{ V}$), so M6 saturates at $v_{o2} = V_{DD} - v_{OV3} \approx 2.24\text{ V}$. Any further infinitesimal rise in $v_{in}$ makes $i_2 > i_{6,\mathrm{sat}}$, pulling $v_{o2}$ abruptly down through $V_{DD} - |V_{TP}| = 1.80\text{ V}$, where M4 and M7 turn on and close the cross-coupled PMOS positive-feedback loop to latch $v_{o2}$ low. Once latched with $i_2 = i_5 = 20\ \mu\mathrm{A}$ flowing through diode-connected M4, the square-law output low level is

$$
v_{o2,\mathrm{low}} = V_{DD} - \left(|V_{TP}| + \sqrt{\frac{2i_5}{K'_P(W_4/L_4)}}\right)
= 2.5 - \left(0.7 + \sqrt{\frac{40}{100}}\right) = 1.17\ \mathrm{V},
$$

matching [Fig. 2]. Since the gate of M1 is grounded and $v_{in}$ drives the gate of M2,

$$
V_{TRP}^+ = v_{in} = v_{GS2} - v_{GS1},
$$

and by symmetry of M7 and M4, $V_{TRP}^- = -V_{TRP}^+$. Moreover, M1 and M2 share the same source node ($V_{SB1} = V_{SB2}$), so their body-effected threshold voltages are identical ($V_{TN1} = V_{TN2}$) and cancel exactly in $v_{GS2} - v_{GS1}$. Thus the switching-point derivation itself is sound.

### Step 3 — Locating the error: $\beta$ was halved

In the saturation square-law relation $i_D = \tfrac{1}{2}\beta(v_{GS} - V_{TN})^2$, solving for $v_{GS}$ gives

$$
v_{GS} = V_{TN} + \sqrt{\frac{2i_D}{\beta}}, \qquad
\beta = K'_N\frac{W}{L}.
$$

For M1 and M2, $W/L = 10\ \mu\mathrm{m}/1\ \mu\mathrm{m} = 10$ and $K'_N = 110\ \mu\mathrm{A/V^2}$, so

$$
\beta = (110\ \mu\mathrm{A/V^2})(10) = 1100\ \mu\mathrm{A/V^2}.
$$

The given hand calculation substituted $(5)(110) = 550\ \mu\mathrm{A/V^2}$ instead of $(10)(110) = 1100\ \mu\mathrm{A/V^2}$—effectively applying the factor of $1/2$ twice (or substituting $W/L = 5$ instead of $10$). Halving $\beta$ inflates both overdrive voltages by $\sqrt{2}$. Recomputing with $\beta = 1100\ \mu\mathrm{A/V^2}$ and unrounded currents $i_1 = 20/6\ \mu\mathrm{A}$ and $i_2 = 100/6\ \mu\mathrm{A}$:

$$
v_{GS1} - V_{TN} = \sqrt{\frac{2(20/6)}{1100}} = 0.0778\ \mathrm{V} \approx 0.078\ \mathrm{V}, \qquad
v_{GS2} - V_{TN} = \sqrt{\frac{2(100/6)}{1100}} = 0.1741\ \mathrm{V} \approx 0.174\ \mathrm{V},
$$

$$
V_{TRP}^{\pm} = \pm(0.1741 - 0.0778) = \pm 0.0962\ \mathrm{V} \approx \pm 0.096\ \mathrm{V}.
$$

Correcting this single slip brings the hand analysis from $\pm 0.136\text{ V}$ to $\pm 0.096\text{ V}$, within $\approx 0.01\text{ V}$ of [Fig. 2].

### Step 4 — Re-simulation verification

Because the problem statement provides $K'$ and $V_T$ but omits $\lambda$, $\gamma$, $\phi$, and capacitances, the comparator of [Fig. 1] was re-simulated in ngspice using a slow quasi-static triangular input $v_{in} \in [-0.5\text{ V}, +0.5\text{ V}]$ ($T = 200\text{ ms}$) under two LEVEL-1 configurations:
1. **Ideal square-law LEVEL 1** ($\lambda = 0$, ideal $i_5 = 20\ \mu\mathrm{A}$, tested with both $\gamma = 0$ and $\gamma_N = 0.4\ \mathrm{V}^{1/2}$, $\gamma_P = 0.57\ \mathrm{V}^{1/2}$): yields $V_{TRP}^\pm = \pm 0.096\text{ V}$ ($\pm 0.0962\text{ V}$) and $v_{o2,\mathrm{low}} = 1.17\text{ V}$ in both cases, confirming both the corrected formula and exact body-effect cancellation.
2. **Standard Allen & Holberg $0.8\ \mu\mathrm{m}$ LEVEL 1** ($\lambda_N = 0.04\ \mathrm{V}^{-1}$, $\lambda_P = 0.05\ \mathrm{V}^{-1}$, $\gamma_N = 0.4\ \mathrm{V}^{1/2}$, $\gamma_P = 0.57\ \mathrm{V}^{1/2}$, $\phi_N = 0.7\text{ V}$, $\phi_P = 0.8\text{ V}$, typical overlap/junction capacitances, with matched mirror $W_5 = W_8 = 10\ \mu\mathrm{m}$ and $I_{\mathrm{BIAS}} = 20\ \mu\mathrm{A}$): yields $V_{TRP}^\pm = \pm 0.091\text{ V}$ ($\pm 0.0911\text{ V}$) and $v_{o2,\mathrm{low}} = 1.18\text{ V}$ (using an ideal $20\ \mu\mathrm{A}$ tail source instead of M5–M8 gives $\pm 0.090\text{ V}$ and $1.19\text{ V}$).

![Simulated hysteresis loop of vo2 versus vin for i5 = 20 µA (LEVEL-1 quasi-static sweep), comparing simulated ±0.091 V trip points against corrected (±0.096 V) and given (±0.136 V) hand values](/q/alsim-08-4-07/solution-hysteresis.svg)

| Quantity | Given hand | Corrected hand ($\lambda=0$) | LEVEL 1 ($\lambda=0$) | LEVEL 1 (Allen $0.8\ \mu\mathrm{m}$) | [Fig. 2] |
|---|---|---|---|---|---|
| $V_{TRP}^+$ | $+0.136\text{ V}$ | $+0.096\text{ V}$ | $+0.096\text{ V}$ | $+0.091\text{ V}$ | $\approx +0.09\text{ V}$ |
| $V_{TRP}^-$ | $-0.136\text{ V}$ | $-0.096\text{ V}$ | $-0.096\text{ V}$ | $-0.091\text{ V}$ | $\approx -0.09\text{ to }-0.10\text{ V}$ |
| $v_{o2}$ high | $2.50\text{ V}$ | $2.50\text{ V}$ | $2.50\text{ V}$ | $2.50\text{ V}$ | $\approx 2.50\text{ V}$ |
| $v_{o2}$ low | — | $1.17\text{ V}$ | $1.17\text{ V}$ | $1.18\text{ V}$ | $\approx 1.18\text{–}1.20\text{ V}$ |

For reference, simulating the same circuit with the textbook's corresponding $0.8\ \mu\mathrm{m}$ LEVEL-3 model (where $\mu_{0N}C_{ox} \approx 163\ \mu\mathrm{A/V^2}$ is larger than $110\ \mu\mathrm{A/V^2}$) shifts the trip points slightly further to $\approx \pm 0.08\text{ V}$.

### Step 5 — Explaining the remaining few-millivolt difference

Once $\beta = 1100\ \mu\mathrm{A/V^2}$ is used, the remaining $\sim 5\text{ mV}$ shift from $\pm 0.096\text{ V}$ to $\pm 0.091\text{ V}$ (and [Fig. 2]) comes from well-understood second-order effects:

- **Channel-length modulation in M1–M2 (dominant LEVEL-1 shift):** Near switching, $v_S \approx -1.03\text{ V}$, $v_{o1} \approx 1.54\text{ V}$, and $v_{o2} \approx 1.80\text{ V}$, giving $v_{DS1} \approx 2.57\text{ V}$ and $v_{DS2} \approx 2.83\text{ V}$. With $\lambda_N = 0.04\ \mathrm{V}^{-1}$, the factor $(1 + \lambda_N v_{DS}) \approx 1.10\text{–}1.11$ increases the effective $\beta$ of M1 and M2 by $\sim 11\%$, scaling down both overdrives by $1/\sqrt{1.11} \approx 0.95$ ($\approx -4.8\text{ mV}$). In addition, $v_{DS2} > v_{DS1}$ lowers $v_{OV2}$ slightly more than $v_{OV1}$ ($\approx -0.6\text{ mV}$).
- **Channel-length modulation in M3/M6 and the tail mirror M5–M8:** At switching, $v_{SD6} \approx 0.70\text{ V} < v_{SD3} \approx 0.96\text{ V}$, so $i_6/i_3 = 5(1+\lambda_P v_{SD6})/(1+\lambda_P v_{SD3}) \approx 4.94 < 5$, reducing $V_{TRP}^+$ by $\approx -0.6\text{ mV}$. Conversely, in the M5–M8 mirror, $v_{DS5} \approx 1.47\text{ V} > v_{DS8} \approx 0.89\text{ V}$ increases the mirrored tail current from $20\ \mu\mathrm{A}$ to $\approx 20.45\ \mu\mathrm{A}$, adding $\approx +1.0\text{ mV}$ back. Together these terms account cleanly for $96.2 - 4.8 - 0.6 - 0.6 + 1.0 \approx 91.2\text{ mV}$ (simulated $91.1\text{ mV}$).
- **Finite-$\lambda$ switching transition and latch turn-on:** For $v_{o2} > V_{DD} - |V_{TP}| = 1.80\text{ V}$, M4 and M7 are cut off ($g_{m7} = 0$), so positive feedback does not begin before M6 saturates. With finite $\lambda$, M6 enters saturation around $v_{o2} \approx 2.24\text{ V}$ ($v_{in} \approx +89\text{ mV}$), after which $v_{o2}$ falls steeply across $r_{o2} \parallel r_{o6}$ to $1.80\text{ V}$ ($v_{in} \approx +91\text{ mV}$), where M4 and M7 turn on and close the positive-feedback loop ($T = (g_{m6} R_{o2})(g_{m7} R_{o1}) \ge 1$) to snap the output.
- **Higher-order device models and plot resolution:** A higher-level SPICE model (such as LEVEL 3) includes short-channel effects, mobility degradation, and subthreshold conduction beyond the quadratic law; and the coarse sweep step in [Fig. 2] gives the vertical transitions a slight tilt between the pre-switch knee ($\approx \pm 0.08\text{ V}$) and post-switch point ($+0.094\text{ V}$ / $-0.10\text{ V}$).

In summary, the body effect of M1 and M2 plays no direct role because it cancels across the common-source pair; the poor match in the original comparison was caused almost entirely by using $\beta = 550$ instead of $1100\ \mu\mathrm{A/V^2}$.
