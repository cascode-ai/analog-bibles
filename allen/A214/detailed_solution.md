# Detailed solution - A214

During a negative slew the n-channel source follower cannot pull its source down: it turns off, leaving only the current sink and the load resistor connected to $C_L$. We verify M1's cutoff condition and apply KCL at the output node at $v_{OUT} = 0\ \mathrm{V}$.

### Step 1 — M1 turns off for a large negative step

To obtain the fastest fall, $v_{IN}$ steps to its lower limit, $-2.5\ \mathrm{V}$, while the load capacitor $C_L = 50\ \mathrm{pF}$ prevents an instantaneous jump in $v_{OUT}$, holding $v_{OUT} = 0\ \mathrm{V}$. At that instant, M1's drain is at $+2.5\ \mathrm{V}$ ($V_{DS1} = +2.5\ \mathrm{V} > 0$) and its gate-to-source voltage is

$$
V_{GS1} = v_{IN} - v_{OUT} = -2.5\ \mathrm{V} < 0 < V_T,
$$

where $V_T > 0$ for an enhancement-mode n-channel MOSFET. Hence M1 is cut off and carries no drain current ($i_{D1} = 0$). In fact, any input step satisfying $v_{IN} < v_{OUT} + V_T$ cuts M1 off: with its drain fixed at $+2.5\ \mathrm{V} > v_{OUT}$, an n-channel source follower can only source current into the load ($i_{D1} \ge 0$), never sink it.

### Step 2 — Discharge current and slew rate

Apply KCL at the output node $v_{OUT}$, with M1 supplying $i_{D1} = 0$, the ideal current sink drawing $I_Q = 200\ \mu\mathrm{A}$ out of the node toward $-2.5\ \mathrm{V}$, and the load resistor $R_L = 10\ \mathrm{k\Omega}$ carrying $i_{R_L} = v_{OUT}/R_L$ from the output node to ground:

$$
C_L\frac{dv_{OUT}}{dt} = i_{D1} - I_Q - \frac{v_{OUT}}{R_L} = 0 - 200\ \mu\mathrm{A} - \frac{0\ \mathrm{V}}{10\ \mathrm{k\Omega}} = -200\ \mu\mathrm{A}.
$$

At $v_{OUT} = 0\ \mathrm{V}$ the resistor current vanishes, so the $200\ \mu\mathrm{A}$ current sink alone discharges $C_L$:

$$
SR^- = \left.\frac{dv_{OUT}}{dt}\right|_{v_{OUT}=0} = -\frac{I_Q}{C_L} = -\frac{200\ \mu\mathrm{A}}{50\ \mathrm{pF}} = -4\times10^{6}\ \mathrm{V/s} = -4\ \mathrm{V/\mu s}.
$$

Because the fall is limited by the fixed $200\ \mu\mathrm{A}$ bias sink rather than M1's large sourcing current, $|SR^-|$ is much smaller than the positive slew rate (about $1/88$ of the $\approx 352\ \mathrm{V/\mu s}$ positive slew rate in part (c) for the companion process parameters $K'_N = 110\ \mu\mathrm{A/V^2}$ and $V_T = 0.7\ \mathrm{V}$). Notice also that this result is independent of M1's $W/L$, $V_T$, and $K'_N$ (assuming device capacitances are negligible compared with $C_L = 50\ \mathrm{pF}$). For $v_{OUT} < 0\ \mathrm{V}$, the resistor current reverses and flows from ground into the output node with magnitude $|v_{OUT}|/R_L = -v_{OUT}/R_L$, opposing $I_Q$ and slowing the fall further until $v_{OUT}$ approaches $-I_Q R_L = -2.0\ \mathrm{V}$.
