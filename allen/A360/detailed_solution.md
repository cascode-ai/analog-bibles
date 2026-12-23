# Detailed solution - A360

Write the two device-imposed limits of the input common-mode range (ICMR) in terms of the MOSFET saturation voltages and the input threshold, intersect that interval with the supply rails $[0, V_{DD}]$, and find the lowest supply voltage at which the intersection shrinks to a single point.

### Step 1 — Saturation voltages

Neglecting channel-length modulation and the body effect ($\lambda = 0$, $\gamma = 0$), the square-law saturation drain current is $I_D = \frac{1}{2}K'_N(W/L)[V_{DS}(\mathrm{sat})]^2$ for NMOS and $I_D = \frac{1}{2}K'_P(W/L)[V_{SD}(\mathrm{sat})]^2$ for PMOS, where $V_{DS}(\mathrm{sat}) = V_{GS} - V_{TN}$ and $V_{SD}(\mathrm{sat}) = V_{SG} - |V_{TP}|$ (often denoted $V_{ON}$). Therefore,

$$
V_{DS}(\mathrm{sat}) = \sqrt{\frac{2I_D}{K'(W/L)}}.
$$

All five transistors have $W/L = 100\ \mu\mathrm{m}/1\ \mu\mathrm{m} = 100$. By symmetry, $I_{D5} = 100\ \mu\mathrm{A}$ and $I_{D1} = I_{D2} = I_{D3} = I_{D4} = 50\ \mu\mathrm{A}$:

$$
V_{DS5}(\mathrm{sat}) = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(100)}} = 0.1348\ \mathrm{V} \approx 0.135\ \mathrm{V},
$$
$$
V_{DS1}(\mathrm{sat}) = V_{DS2}(\mathrm{sat}) = \sqrt{\frac{2(50\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(100)}} = 0.0953\ \mathrm{V} \approx 0.095\ \mathrm{V},
$$
$$
V_{SD3}(\mathrm{sat}) = V_{SD4}(\mathrm{sat}) = \sqrt{\frac{2(50\ \mu\mathrm{A})}{(50\ \mu\mathrm{A/V^2})(100)}} = 0.1414\ \mathrm{V} \approx 0.141\ \mathrm{V}.
$$

### Step 2 — Limits of the input common-mode range

Because the two halves of the stage are symmetric under common-mode excitation ($V_{G1} = V_{G2} = v_{icm}$, $V_{S1} = V_{S2} = V_{D5}$, and $V_{D1} = V_{D2} = V_{D3} = V_{D4}$), keeping M1, M3, and M5 in saturation simultaneously keeps M2 and M4 in saturation.

- **Lower limit**: M5 requires $V_{DS5} = V_{S1} \ge V_{DS5}(\mathrm{sat})$, while the input gate sits one $V_{GS1} = V_{T1} + V_{DS1}(\mathrm{sat})$ above the common source ($V_{T1} = V_{TN} = 0.7\ \mathrm{V}$):

$$
v_{icm} \ge V_{DS5}(\mathrm{sat}) + V_{T1} + V_{DS1}(\mathrm{sat}) = 0.1348 + 0.7 + 0.0953 = 0.9302\ \mathrm{V} \approx 0.930\ \mathrm{V}.
$$

- **Upper limit**: M3 and M4 are current-source loads with drains at $V_{D1} = V_{DD} - V_{SD3}$. Saturation of M3 requires $V_{SD3} \ge V_{SD3}(\mathrm{sat})$, i.e., $V_{D1} \le V_{DD} - V_{SD3}(\mathrm{sat})$. Saturation of M1 requires $V_{DS1} = V_{D1} - V_{S1} \ge V_{GS1} - V_{T1}$, equivalently $V_{D1} \ge v_{icm} - V_{T1}$. A valid drain voltage exists if and only if $v_{icm} - V_{T1} \le V_{DD} - V_{SD3}(\mathrm{sat})$, giving:

$$
v_{icm} \le V_{DD} - V_{SD3}(\mathrm{sat}) + V_{T1} = V_{DD} - 0.1414 + 0.7 = V_{DD} + 0.5586\ \mathrm{V} \approx V_{DD} + 0.559\ \mathrm{V}.
$$

Because this upper device limit always lies above $V_{DD}$, clipping to the supply rails $[0, V_{DD}]$ sets the upper end of the usable in-rail range to $V_{DD}$ itself.

### Step 3 — Minimum supply and sanity check

Intersecting the device limits with $[0, V_{DD}]$ yields the usable in-rail ICMR:

$$
0.930\ \mathrm{V} \le v_{icm} \le V_{DD}.
$$

This interval shrinks to a single point (zero ICMR) at $v_{icm} = V_{DD}$ when

$$
V_{DD}(\min) = 0.9302\ \mathrm{V} \approx 0.93\ \mathrm{V}.
$$

**Operating-point check at $V_{DD} = v_{icm} = 0.9302\ \mathrm{V}$**: the common source sits at $V_{S1} = V_{D5} = 0.1348\ \mathrm{V} = V_{DS5}(\mathrm{sat})$ (M5 at the edge of saturation), the drain node $V_{D1} = V_{D2}$ has a wide saturation window $[v_{icm} - V_{T1},\, V_{DD} - V_{SD3}(\mathrm{sat})] = [0.230\ \mathrm{V},\, 0.789\ \mathrm{V}]$, and the gate bias voltages $V_{G5} = V_{TN} + V_{DS5}(\mathrm{sat}) = 0.835\ \mathrm{V}$ and $V_{G3} = V_{DD} - (|V_{TP}| + V_{SD3}(\mathrm{sat})) = 0.089\ \mathrm{V}$ both lie inside $[0, V_{DD}]$.

**Why equating the two device limits fails here**: setting $V_{DD} - V_{SD3}(\mathrm{sat}) + V_{T1} = V_{DS5}(\mathrm{sat}) + V_{T1} + V_{DS1}(\mathrm{sat})$ yields only the stacked saturation-voltage sum $V_{DD} = V_{SD3}(\mathrm{sat}) + V_{DS1}(\mathrm{sat}) + V_{DS5}(\mathrm{sat}) = 0.1414 + 0.0953 + 0.1348 = 0.3716\ \mathrm{V} \approx 0.372\ \mathrm{V}$. At $V_{DD} = 0.372\ \mathrm{V}$, however, that single common-mode point still lies at $v_{icm} = 0.930\ \mathrm{V}$, far outside $[0, V_{DD}]$; the condition is not sufficient within the rails. With enhancement input devices, the lower limit ($\approx V_T + 2V_{ON}$) sets the minimum supply.

(Optional note on the body effect: if the body effect were included with the NMOS bulk grounded and the textbook's typical parameters $\gamma_N = 0.4\ \mathrm{V}^{1/2}$ and $2\phi_F = 0.7\ \mathrm{V}$, then $V_{SB1} = V_{DS5}(\mathrm{sat}) = 0.1348\ \mathrm{V}$ raises $V_{T1}$ to $0.7 + 0.4(\sqrt{0.7 + 0.1348} - \sqrt{0.7}) = 0.731\ \mathrm{V} \approx 0.73\ \mathrm{V}$ and $V_{DD}(\min)$ to $0.961\ \mathrm{V} \approx 0.96\ \mathrm{V}$.)
