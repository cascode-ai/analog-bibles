# Detailed solution - R177

**Approach:** (1) With PMOS current-source loads, each output sees only output resistances, so the half-circuit gain is $g_{m1}(r_{O1}\parallel r_{O3})$. (2) The minimum input common-mode level stacks the 0.4-V tail headroom, the overdrive of $M_1$ and its body-affected threshold. (3) Each output may move between the point where $M_1$ leaves saturation (bottom) and the point where $M_3$ leaves saturation (top).

### Step 1 — Small-signal parameters

From Table 2.1 ($t_{ox}=9\ \mathrm{nm}$, $\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$, $\mu_p=100\ \mathrm{cm^2/(V\cdot s)}$), $C_{ox}=\varepsilon_{ox}/t_{ox}=3.9(8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm{m})\approx3.84\ \mathrm{fF/\mu m^2}$, giving $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$ and $\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$. Let $\beta_n=\mu_nC_{ox}(W/L)_1=13.4\ \mathrm{mA/V^2}$ and $\beta_p=\mu_pC_{ox}(W/L)_3=(38.4\ \mu\mathrm{A/V^2})(50/1)=1.92\ \mathrm{mA/V^2}$. Assume standard CMOS bulk connections (NMOS bulks tied to ground, PMOS bulks tied to $V_{DD}$), and use the saturation square law $I_D=\beta V_{ov}^2/2$ for DC bias, giving $V_{ov}=\sqrt{2I_D/\beta}$ and $g_m=\sqrt{2\beta I_D}$. Account for channel-length modulation in the small-signal model with $r_O\approx1/(\lambda I_D)$. Currents and overdrives are magnitudes.

At DC equilibrium the gate bias $V_b$ sets each saturated PMOS current-source load to supply $I_{SS}/2 = 0.5$ mA, matching each input branch.

Input devices ($\beta_n = 13.4\ \mathrm{mA/V^2}$):

$$
\begin{aligned}
g_{m1} &= \sqrt{2(13.4\ \mathrm{mA/V^2})(0.5\ \mathrm{mA})} = 3.66\ \mathrm{mS},\\
r_{O1} &= \frac{1}{\lambda_nI_D} = \frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 20\ \mathrm{k}\Omega .
\end{aligned}
$$

PMOS loads (using the Table 2.1 Level 1 constant $\lambda_p = 0.2\ \mathrm{V^{-1}}$ directly):

$$r_{O3} = \frac{1}{\lambda_pI_D} = \frac{1}{(0.2\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 10\ \mathrm{k}\Omega .$$

### Step 2 — Differential voltage gain

Let $v_{in}$ be the voltage difference between the input terminals. In differential mode the two branch-current increments are opposite, so the common source node $P$ is at ac ground and the NMOS source-to-bulk voltage has no small-signal change. With $G_X$ the total small-signal load conductance at $X$, KCL gives $G_Xv_X+g_{m1}v_{in}/2=0$. Since $v_Y=-v_X$, $A_v=(v_X-v_Y)/v_{in}=-g_{m1}/G_X$. Here $G_X=1/r_{O1}+1/r_{O3}$.

With $P$ at ac ground, each half is a common-source stage. The gate ($V_b$) and source ($V_{DD}$) of $M_3$ are ac grounds, so it contributes only $r_{O3}$, in parallel with $r_{O1}$:

$$
\begin{aligned}
|A_v| = \left|\frac{v_X - v_Y}{v_{in}}\right| &= g_{m1}(r_{O1}\parallel r_{O3}),\\
r_{O1}\parallel r_{O3} &= \frac{(20)(10)}{20 + 10}\ \mathrm{k}\Omega = 6.67\ \mathrm{k}\Omega,\\
|A_v| &= (3.66\ \mathrm{mS})(6.67\ \mathrm{k}\Omega) = 24.4 .
\end{aligned}
$$

This is about ten times the gain obtained with diode-connected loads of the same size, whose resistance is only $1/g_{m3}$. If $\lambda_p$ is instead scaled inversely with channel length from $L=0.5\ \mu\mathrm{m}$ to $L=1\ \mu\mathrm{m}$ ($\lambda_p=0.1\ \mathrm{V^{-1}}$), then $r_{O3}=20\ \mathrm{k}\Omega$, $r_{O1}\parallel r_{O3}=10\ \mathrm{k}\Omega$, and $|A_v|=(3.66\ \mathrm{mS})(10\ \mathrm{k}\Omega)\approx36.6\ \mathrm{V/V}$.

### Step 3 — Minimum input common-mode level

The tail needs $V_P \ge 0.4$ V, and the input devices sit $V_{GS1} = V_{TH1} + V_{ov1}$ above $P$:

$$V_{ov1} = \sqrt{\frac{2(0.5\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}} = 0.273\ \mathrm{V}.$$

The source of $M_1$ is 0.4 V above its grounded bulk, so

$$
V_{TH1}(V_{SB1})=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB1}}-\sqrt{2|\phi_F|}\right),
$$

$$
V_{TH1}(0.4\ \mathrm V)
=0.7\ \mathrm V+(0.45\ \mathrm{V}^{1/2})\left(\sqrt{1.3\ \mathrm V}-\sqrt{0.9\ \mathrm V}\right)
\approx0.786\ \mathrm V.
$$

$$V_{in,CM,min} = V_P+V_{TH1}+V_{ov1} =(0.4+0.273+0.786)\ \mathrm V\approx1.46\ \mathrm V.$$

(Without body effect: 1.37 V.)

### Step 4 — Output saturation window

Estimate the output headroom at the balanced bias from Step 3. For the NMOS, $V_{DS1}\ge V_{ov1}$ implies $V_X\ge V_P+V_{ov1}$. Treat the changes in terminal voltages due to the differential input as small to obtain the lower limit.

$$V_{\mathrm{out,min}}\approx V_P+V_{ov1}=0.4\ \mathrm V+0.273\ \mathrm V=0.673\ \mathrm V.$$

For the fixed-gate PMOS, $V_{SD3}=V_{DD}-V_X$ and saturation requires $V_{SD3}\ge V_{ov3}$. At the balanced current $I_{D3}=0.5\ \mathrm{mA}$, the square law from Step 1 gives

$$V_{ov3}=\sqrt{\frac{2I_{D3}}{\beta_p}}
=\sqrt{\frac{2(0.5\ \mathrm{mA})}{1.92\ \mathrm{mA/V^2}}}
=0.722\ \mathrm V.$$

Thus $V_{\mathrm{out,max}}=V_{DD}-V_{ov3}=3.0\ \mathrm V-0.722\ \mathrm V=2.278\ \mathrm V$. The same window applies to the other side at this level of approximation.

### Step 5 — Maximum symmetric swing

The single-ended peak-to-peak span is $V_{\mathrm{out,max}}-V_{\mathrm{out,min}}\approx1.61\ \mathrm V$. If the output common-mode level is set at the midpoint $(V_{\mathrm{out,max}}+V_{\mathrm{out,min}})/2\approx1.48\ \mathrm V$, the two outputs can approach opposite limits. Exchanging the outputs reverses the sign of their difference, so the peak-to-peak differential swing is $2(V_{\mathrm{out,max}}-V_{\mathrm{out,min}})\approx3.21\ \mathrm V$.

These values estimate saturation headroom at the balanced bias. The quiescent output common mode depends on the load bias and the device output conductances. To hold it near the midpoint, common-mode feedback or biasing for the given operating condition can be used. For actual limits under large differential drive, recheck saturation and tail headroom with the shifted gate voltages, common source voltage and branch currents.

**Common mistake:** Using the diode-load gain formula $g_{m1}/g_{m3}$. The gates of $M_3$ and $M_4$ are at fixed bias $V_b$, so the small-signal load is set by each device's output resistance.

**Common mistake:** Taking the upper output limit as $V_{DD}$ or $V_{DD} - |V_{THP}|$. The PMOS current source stays saturated only while its source–drain voltage exceeds its *overdrive* (0.72 V), so the output can rise to 2.28 V and no further.

**Common mistake:** Computing the PMOS overdrive with $\mu_nC_{ox}$ instead of $\mu_pC_{ox} = 38.4\ \mu\mathrm{A/V^2}$.
