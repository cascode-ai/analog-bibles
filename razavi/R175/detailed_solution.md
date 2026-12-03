# Detailed solution - R175

**Approach:** The input devices are matched, so a common-mode input changes both branch currents equally; those equal currents flow into unequal diode loads, $1/g_{m3} \neq 1/g_{m4}$, producing a differential output. Compute the load resistances (equal currents, different widths), the differential gain and the common-mode-to-differential gain with the tail degeneration $1 + 2g_mR_{SS}$, and take their ratio.

### Step 1 — Currents and transconductances

As specified, neglect channel-length modulation and body effect in $M_1$–$M_4$. With $\beta=\mu C_{ox}(W/L)$ and overdrive magnitude $V_{ov}$, the saturation square law $I_D=\beta V_{ov}^2/2$ gives $g_m=\beta V_{ov}=\sqrt{2\beta I_D}$, where $I_D$ denotes the current magnitude.

Each side carries $0.25$ mA, and a diode-connected load carries the current of its own branch, so both loads carry 0.25 mA; the width mismatch changes their $V_{GS}$, not their current.

Input devices ($\mu_nC_{ox}W/L = 13.4\ \mathrm{mA/V^2}$):

$$g_{m1} = g_{m2} = \sqrt{2(13.4\ \mathrm{mA/V^2})(0.25\ \mathrm{mA})} = 2.59\ \mathrm{mS}.$$

Loads ($L = 0.5\ \mu$m):

$$
\begin{aligned}
g_{m3} &= \sqrt{2(38.4\ \mu\mathrm{A/V^2})\left(\tfrac{10}{0.5}\right)(0.25\ \mathrm{mA})} = \sqrt{3.84\times10^{-7}}\ \mathrm{S} = 0.620\ \mathrm{mS}, & \frac{1}{g_{m3}} &= 1.614\ \mathrm{k}\Omega,\\
g_{m4} &= \sqrt{2(38.4\ \mu\mathrm{A/V^2})\left(\tfrac{11}{0.5}\right)(0.25\ \mathrm{mA})} = \sqrt{4.224\times10^{-7}}\ \mathrm{S} = 0.650\ \mathrm{mS}, & \frac{1}{g_{m4}} &= 1.539\ \mathrm{k}\Omega .
\end{aligned}
$$

Load mismatch

$$\Delta R = \frac{1}{g_{m3}} - \frac{1}{g_{m4}} = 1.614 - 1.539 = 0.075\ \mathrm{k}\Omega = 75\ \Omega ,$$

about 4.8 % of the average load (1.576 kΩ), roughly *half* of the 10 % width mismatch, because at equal current $1/g_m \propto 1/\sqrt{W}$ ($\sqrt{1.1} = 1.049$).

Tail impedance ($\lambda = 0.1\ \mathrm{V^{-1}}$, 0.5 mA):

$$R_{SS} = \frac{1}{\lambda I_{SS}} = \frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 20\ \mathrm{k}\Omega .$$

### Step 2 — Differential gain

Define $v_d=v_{in1}-v_{in2}$ and apply $\pm v_d/2$. Write KCL at the common source node $P$.

$$
v_P/R_{SS}=g_{m1}(v_d/2-v_P)+g_{m1}(-v_d/2-v_P)=-2g_{m1}v_P.
$$

Thus $v_P=0$ and the branch current increments are $\pm g_{m1}v_d/2$. Use each to find the corresponding voltage change across its load.

$$
\begin{aligned}
v_X &= -\frac{g_{m1}v_d}{2}\cdot\frac{1}{g_{m3}}, \qquad v_Y = +\frac{g_{m1}v_d}{2}\cdot\frac{1}{g_{m4}},\\
|A_{DM}| &= \left|\frac{v_X - v_Y}{v_d}\right| = g_{m1}\,\frac{1/g_{m3} + 1/g_{m4}}{2} = (2.59\ \mathrm{mS})(1.576\ \mathrm{k}\Omega) = 4.08 .
\end{aligned}
$$

### Step 3 — Common-mode to differential gain

For a common-mode input $v_{cm}$: two equal current sources $g_{m1}(v_{cm} - v_P)$ from $X$ and $Y$ to $P$, $R_{SS}$ from $P$ to ground, and loads $1/g_{m3}$ at $X$ and $1/g_{m4}$ at $Y$.

<!-- diagram: diagram-01.cir -->

Both transistors carry the same current $i$, and $R_{SS}$ carries $2i$:

$$
\begin{aligned}
v_P &= 2iR_{SS}, \qquad i = g_{m1}(v_{cm} - 2iR_{SS}),\\
i &= \frac{g_{m1}v_{cm}}{1 + 2g_{m1}R_{SS}} .
\end{aligned}
$$

The equal currents flow through unequal loads:

$$
\begin{aligned}
v_X - v_Y &= -\frac{i}{g_{m3}} + \frac{i}{g_{m4}} = -i\,\Delta R,\\
|A_{CM-DM}| &= \frac{g_{m1}\Delta R}{1 + 2g_{m1}R_{SS}} .
\end{aligned}
$$

Numerically:

$$
\begin{aligned}
1 + 2g_{m1}R_{SS} &\approx 104.5,\\
g_{m1}\Delta R &= (2.59\ \mathrm{mS})(75.1\ \Omega) = 0.194,\\
|A_{CM-DM}| &= \frac{0.194}{104.5} = 1.86\times10^{-3}.
\end{aligned}
$$

### Step 4 — CMRR

Divide the differential gain magnitude by the common-mode-to-differential gain magnitude and convert the voltage gain ratio to decibels.

$$
\mathrm{CMRR}=\frac{|A_{DM}|}{|A_{CM-DM}|}
\approx\frac{4.08}{1.86\times10^{-3}}\approx2.19\times10^3,
\qquad
20\log_{10}(\mathrm{CMRR})\approx66.8\ \mathrm{dB}.
$$

Canceling the explicit $g_{m1}$ in the gain ratio gives the inverse relative load mismatch times the tail degeneration factor $1+2g_{m1}R_{SS}$.

**Common mistake:** Taking the load mismatch equal to the 10 % width mismatch, which halves the CMRR (≈ 1,050–1,100). At equal current $1/g_m \propto 1/\sqrt{W}$, so a 10 % width error gives only about a 4.8 % resistance error.

**Common mistake:** Assuming that the wider load $M_4$ carries 10 % more current. The current of a diode-connected load is set by the input device below it; only its $V_{GS}$ adjusts.

**Common mistake:** Omitting $1+2g_{m1}R_{SS}$ overestimates the common-mode current. Finite tail resistance and unequal loads give a finite CMRR.
