# Detailed solution - R235

**Approach:** $M_2$ copies $I_{REF}$ exactly only if its drain–source voltage $V_Y$ equals that of $M_1$, $V_X$. A change of $V_b$ moves $V_Y$ almost one-for-one, because $M_3$ acts as a source follower with an essentially fixed current, while $V_X$ does not move. Through channel-length modulation, the resulting $V_{DS}$ difference gives the mismatch $(1 + \lambda V_{DS2})/(1 + \lambda V_{DS1})$.

### Step 1 — Nominal operating point

From Table 2.1 (`UO` $=350\ \mathrm{cm^2/V/s}$, `TOX` $=9\times10^{-9}\ \mathrm{m}$) and $\varepsilon_{ox}=3.9\varepsilon_0\approx3.453\times10^{-11}\ \mathrm{F/m}$, $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.837\ \mathrm{mF/m^2}$ and $\mu_n C_{ox}\approx134.3\ \mu\mathrm{A/V^2}\approx134\ \mu\mathrm{A/V^2}$. Let $\beta=\mu_nC_{ox}(W/L)$. Estimate the bias using the saturation square law $I_{REF}=\beta(V_X-V_{TH})^2/2$ for the diode-connected $M_1$, omitting channel-length modulation in this estimate. Here $W/L=40/0.5=80$ and $\beta\approx(134\ \mu\mathrm{A/V^2})(80)=10.72\ \mathrm{mA/V^2}$, so
$$
V_X\approx V_{TH}+\sqrt{2I_{REF}/\beta}\approx0.937\ \mathrm V.
$$
The stated nominal point has $V_Y=V_X$. Because $M_1$ and $M_2$ then have equal dimensions, gate-to-source voltages and drain-to-source voltages, $I_{out}=I_{REF}$ even with channel-length modulation. An exact nominal $V_b$ with modulation would also require the DC drain-to-source voltage of $M_3$.

### Step 2 — How $V_Y$ responds to a change of $V_b$

$V_X = V_{GS1}$ is set by $I_{REF}$ alone. $M_2$, with its gate fixed at $V_X$, sinks an almost fixed current, so $M_3$ works as a source follower: $V_Y = V_b - V_{GS3}$ with $V_{GS3}$ almost constant, and

$$\Delta V_Y \approx \Delta V_b = \pm100\ \mathrm{mV} .$$

To check how good "almost" is, hold P fixed: $M_2$ is just $r_{O2}$ from Y to ground, and $M_3$ is $g_{m3}v_{gs3}$ with $r_{O3}$ in parallel. KCL at Y:

$$g_{m3}(\Delta V_b - \Delta V_Y) - \frac{\Delta V_Y}{r_{O3}} = \frac{\Delta V_Y}{r_{O2}} \quad\Longrightarrow\quad \frac{\Delta V_Y}{\Delta V_b} = \frac{g_{m3}}{g_{m3} + 1/r_{O3} + 1/r_{O2}} .$$

At the estimated bias, use $g_m\approx\sqrt{2\beta I_D}$ and $r_O\approx1/(\lambda I_D)$. This gives $g_{m3}\approx2.54\ \mathrm{mS}$ and $1/r_{O2}\approx1/r_{O3}\approx0.030\ \mathrm{mS}$.

$$\frac{\Delta V_Y}{\Delta V_b} = \frac{2.54}{2.54 + 0.03 + 0.03} = 0.977 ,$$

so $V_Y$ moves by about 98 mV; taking the full 100 mV is accurate to about 2 %.

### Step 3 — Mismatch from channel-length modulation

Use the saturation model $I_D=\tfrac12\beta(V_{GS}-V_{TH})^2(1+\lambda V_{DS})$. The dimensions, threshold and gate-source voltage agree for $M_1$ and $M_2$. Only the drain-voltage factors remain in the current ratio. With $V_Y=V_X+\Delta V_Y$,
$$
\frac{I_{out}-I_{REF}}{I_{REF}}
=\frac{\lambda\Delta V_Y}{1+\lambda V_X}.
$$
Using $\Delta V_Y\approx\pm0.100\ \mathrm V$ gives $\pm0.91\%$. With $\Delta V_Y\approx\pm0.0977\ \mathrm V$ from Step 2,
$$
\frac{I_{out}-I_{REF}}{I_{REF}}
\approx\frac{(0.1\ \mathrm{V^{-1}})(\pm0.0977\ \mathrm V)}
{1+(0.1\ \mathrm{V^{-1}})(0.937\ \mathrm V)}
\approx\pm0.89\%.
$$
Multiplying by $I_{REF}=0.3\ \mathrm{mA}$ gives $\Delta I\approx\pm2.7\ \mu\mathrm A$. The sign is positive when $V_b$ is high.

For the negative shift, $V_Y$ is still about $0.84\ \mathrm V$, greater than the $M_2$ overdrive $V_X-V_{TH}\approx0.237\ \mathrm V$. Saturation of $M_3$ requires $V_P\ge V_b-V_{TH}$. This example holds P fixed. If P also moves, add $\Delta V_P/r_{O3}$ to the drive in the Step 2 node equation.

**Common mistake:** Treating the 100-mV error as a change of the gate–source voltage of $M_2$ (tens of percent). The gate of $M_2$ is tied to $V_X$; $V_b$ only shifts the *drain* voltage of $M_2$, which matters only through $\lambda$.

**Common mistake:** Claiming no mismatch "because the cascode shields $M_2$." The cascode shields $M_2$ from changes at P, but $V_b$ drives node Y directly through the follower $M_3$.

**Common mistake:** Using the PMOS value $\lambda = 0.2\ \mathrm{V^{-1}}$, or assuming $V_Y$ moves only a few millivolts. All devices are NMOS ($\lambda = 0.1\ \mathrm{V^{-1}}$), and the follower gain from $V_b$ to $V_Y$ is about 0.98.
