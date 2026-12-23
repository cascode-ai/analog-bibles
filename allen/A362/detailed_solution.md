# Detailed solution - A362

With depletion input devices ($V_{T1} = V_{T2} = -1\ \mathrm{V}$ instead of the enhancement threshold $V_{TN} = 0.7\ \mathrm{V}$), the entire device input common-mode range (ICMR) shifts downward by $1.7\ \mathrm{V}$ relative to the enhancement case. Compute the saturation voltages of all five devices, derive both ICMR limits, intersect the resulting interval with the supply rails $[0,\, V_{DD}]$, and find the minimum $V_{DD}$ for which the intersection shrinks to a single point; here the lower rail $v_{icm} = 0\ \mathrm{V}$, not the lower device limit, is binding.

### Step 1 — Saturation voltages

Neglecting channel-length modulation and the body effect, the square-law saturation current $I_D = \tfrac{1}{2}K'(W/L)V_{DS}(\mathrm{sat})^2$ gives $V_{DS}(\mathrm{sat}) = \sqrt{2I_D/[K'(W/L)]}$ (and analogously $V_{SD}(\mathrm{sat})$ for the p-channel loads). With $W/L = 100/1 = 100$, $I_{D5} = 100\ \mu\mathrm{A}$, and $I_{D1} = I_{D2} = I_{D3} = I_{D4} = 50\ \mu\mathrm{A}$:

$$
V_{DS5}(\mathrm{sat}) = \sqrt{\frac{2 \times 100\ \mu\mathrm{A}}{110\ \mu\mathrm{A/V^2} \times 100}} = 0.1348\ \mathrm{V} \approx 0.135\ \mathrm{V},
$$

$$
V_{DS1}(\mathrm{sat}) = V_{DS2}(\mathrm{sat}) = \sqrt{\frac{2 \times 50\ \mu\mathrm{A}}{110\ \mu\mathrm{A/V^2} \times 100}} = 0.0953\ \mathrm{V} \approx 0.095\ \mathrm{V},
$$

$$
V_{SD3}(\mathrm{sat}) = V_{SD4}(\mathrm{sat}) = \sqrt{\frac{2 \times 50\ \mu\mathrm{A}}{50\ \mu\mathrm{A/V^2} \times 100}} = 0.1414\ \mathrm{V} \approx 0.141\ \mathrm{V}.
$$

### Step 2 — Limits of the input common-mode range

**Lower limit (M5 at the edge of saturation):** For M1 and M2 in saturation with $V_{T1} = V_{T2} = -1\ \mathrm{V}$, the gate-source voltage is $V_{GS1} = V_{T1} + V_{DS1}(\mathrm{sat}) = -1 + 0.0953 = -0.9047\ \mathrm{V}$, so the common-source node sits at $V_{S1} = v_{icm} - V_{GS1}$. Keeping M5 saturated requires $V_{DS5} = V_{S1} \ge V_{DS5}(\mathrm{sat})$:

$$
v_{icm} \ge V_{DS5}(\mathrm{sat}) + V_{T1} + V_{DS1}(\mathrm{sat}) = 0.1348 - 1 + 0.0953 = -0.7698\ \mathrm{V} \approx -0.770\ \mathrm{V},
$$

which lies below ground: the device ICMR extends below the negative rail.

**Upper limit (M1/M2 and M3/M4 simultaneously in saturation):** Keeping M1 (and M2) pinched off at the drain requires $V_{DS1} \ge V_{GS1} - V_{T1}$, or equivalently $V_{D1} \ge v_{icm} - V_{T1}$ (since $V_{T1} = -1\ \mathrm{V}$, the drain must stay at least $1\ \mathrm{V}$ above the gate). Keeping the current-source load M3 (and M4) in saturation requires $V_{SD3} = V_{DD} - V_{D1} \ge V_{SD3}(\mathrm{sat})$, i.e., $V_{D1} \le V_{DD} - V_{SD3}(\mathrm{sat})$. A valid drain voltage $V_{D1}$ exists if and only if

$$
v_{icm} - V_{T1} \le V_{D1} \le V_{DD} - V_{SD3}(\mathrm{sat}) \implies v_{icm} \le V_{DD} - V_{SD3}(\mathrm{sat}) + V_{T1} = V_{DD} - 1.1414\ \mathrm{V} \approx V_{DD} - 1.141\ \mathrm{V}.
$$

### Step 3 — Minimum supply voltage within the rails

Intersecting the device ICMR $[-0.770\ \mathrm{V},\, V_{DD} - 1.141\ \mathrm{V}]$ with the power-supply rails $[0,\, V_{DD}]$ gives the usable in-rail range

$$
0 \le v_{icm} \le V_{DD} - 1.141\ \mathrm{V},
$$

which shrinks to zero width (a single common-mode point) when the upper bound reaches $0\ \mathrm{V}$:

$$
V_{DD}(\min) = V_{SD3}(\mathrm{sat}) - V_{T1} = 0.1414 - (-1) = 1.1414\ \mathrm{V} \approx 1.14\ \mathrm{V},
$$

with the unique operating point at $v_{icm} = 0\ \mathrm{V}$ (the lower rail). Equating the two unconstrained device limits would give $V_{DD} = V_{DS5}(\mathrm{sat}) + V_{DS1}(\mathrm{sat}) + V_{SD3}(\mathrm{sat}) = 0.3716\ \mathrm{V} \approx 0.372\ \mathrm{V}$, but the common-mode point would sit at $v_{icm} = -0.770\ \mathrm{V}$, outside the rails (and the required bias voltages $V_{GS5} = 0.835\ \mathrm{V}$ and $V_{SG3} = 0.841\ \mathrm{V}$ would also exceed $V_{DD}$).

### Step 4 — Check at the operating point

At $V_{DD} = 1.1414\ \mathrm{V}$ and $v_{icm} = 0\ \mathrm{V}$:

- $V_{GS1} = -1 + 0.0953 = -0.9047\ \mathrm{V} \approx -0.905\ \mathrm{V}$, so the common source is at $V_{S1} = +0.9047\ \mathrm{V} \approx +0.905\ \mathrm{V}$ and $V_{DS5} = 0.905\ \mathrm{V} > V_{DS5}(\mathrm{sat}) = 0.135\ \mathrm{V}$ (M5 is well in saturation).
- The drains sit at $V_{D1} = V_{DD} - V_{SD3}(\mathrm{sat}) = 1.000\ \mathrm{V}$, so $V_{DS1} = 1.000 - 0.9047 = 0.0953\ \mathrm{V} = V_{DS1}(\mathrm{sat})$ and $V_{SD3} = 0.1414\ \mathrm{V} = V_{SD3}(\mathrm{sat})$: M1–M4 are all exactly at the edge of saturation.
- Both current-source gate biases lie comfortably within the rails: $V_{G5} = V_{TN} + V_{DS5}(\mathrm{sat}) = 0.7 + 0.135 = 0.835\ \mathrm{V} < V_{DD}$ and $V_{G3} = V_{DD} - (|V_{TP}| + V_{SD3}(\mathrm{sat})) = 1.141 - 0.841 = 0.300\ \mathrm{V} > 0$.

A strongly negative threshold voltage therefore does not lower the minimum supply below the enhancement case ($V_{DD}(\min) \approx 0.93\ \mathrm{V}$): it shifts the ICMR below ground so that the upper limit, $V_{DD} - V_{SD3}(\mathrm{sat}) - |V_{T1}|$, intersected with the lower rail becomes binding. *(If the body effect were included with the bulk tied to ground and standard parameters $\gamma = 0.4\ \mathrm{V}^{1/2}$, $2|\phi_F| = 0.7\ \mathrm{V}$, the positive source voltage $V_{S1} \approx 0.76\ \mathrm{V}$ would raise $V_{T1}$ to $\approx -0.85\ \mathrm{V}$ and lower $V_{DD}(\min)$ to $\approx 0.99$–$1.00\ \mathrm{V}$.)*
