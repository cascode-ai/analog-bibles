# Detailed solution - R176

**Approach:** (1) The gain follows from the half circuit: $M_1$ drives the diode load $1/g_{m3}$, in parallel with $r_{O1}$ and $r_{O3}$. (2) The minimum input common-mode level stacks the 0.4-V tail headroom, the overdrive of $M_1$ and its body-affected threshold. (3) For the swing, compare the limit set by the input devices staying saturated with the range a diode load can actually reach while carrying between 0 and $I_{SS}$; the tighter limit wins.

### Step 1 — Small-signal parameters

Use standard CMOS bulk connections: NMOS bulks tied to ground and PMOS bulks tied to $V_{DD}$ (so $M_{3,4}$ have $V_{BS3,4}=0$ and $|V_{THP}|=0.8\ \mathrm{V}$). First convert the Table 2.1 oxide thickness $t_{ox}=9\ \mathrm{nm}$ and mobilities $\mu_n=350\ \mathrm{cm^2/(V\cdot s)}=0.035\ \mathrm{m^2/(V\cdot s)}$, $\mu_p=100\ \mathrm{cm^2/(V\cdot s)}=0.010\ \mathrm{m^2/(V\cdot s)}$ into process transconductance parameters:

$$
C_{ox} = \frac{\varepsilon_{ox}}{t_{ox}} = \frac{3.9\varepsilon_0}{t_{ox}} = \frac{3.9(8.854\times 10^{-12}\ \mathrm{F/m})}{9\times 10^{-9}\ \mathrm{m}} \approx 3.84\times 10^{-3}\ \mathrm{F/m^2} = 3.84\ \mathrm{fF/\mu m^2},
$$

$$
\mu_n C_{ox} \approx 134\ \mu\mathrm{A/V^2}, \qquad \mu_p C_{ox} \approx 38.4\ \mu\mathrm{A/V^2}.
$$

Let $\beta_n=\mu_nC_{ox}(W/L)_1$ and $\beta_p=\mu_pC_{ox}(W/L)_3$. Use the saturation square law $I_D=\beta V_{ov}^2/2$ for DC bias, giving $V_{ov}=\sqrt{2I_D/\beta}$ and $g_m=\sqrt{2\beta I_D}$. Account for channel-length modulation in the small-signal model with $r_O\approx1/(\lambda I_D)$; because Table 2.1 does not specify a reference channel length for $\lambda$, apply $\lambda_n=0.1\ \mathrm{V^{-1}}$ and $\lambda_p=0.2\ \mathrm{V^{-1}}$ directly to the given device lengths (note that scaling $\lambda_p\propto 1/L$ for $L_{3,4}=1\ \mu\mathrm{m}$ to $\lambda_p=0.1\ \mathrm{V^{-1}}$ gives $r_{O3}=20\ \mathrm{k}\Omega$ and $|A_v|\approx 2.47\ \mathrm{V/V}$). Currents and overdrives are magnitudes.

At equilibrium each side carries $I_{SS}/2 = 0.5$ mA.

Input devices ($\mu_nC_{ox}(W/L) = (134\ \mu\mathrm{A/V^2})(100) = 13.4\ \mathrm{mA/V^2}$):

$$g_{m1} = \sqrt{2(13.4\ \mathrm{mA/V^2})(0.5\ \mathrm{mA})} = 3.66\ \mathrm{mS}, \qquad r_{O1} = \frac{1}{\lambda_nI_D} = \frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 20\ \mathrm{k}\Omega .$$

PMOS loads ($\beta_p = \mu_pC_{ox}(W/L) = (38.4\ \mu\mathrm{A/V^2})(50/1) = 1.92\ \mathrm{mA/V^2}$):

$$g_{m3} = \sqrt{2(1.92\ \mathrm{mA/V^2})(0.5\ \mathrm{mA})} = 1.386\ \mathrm{mS}\ \ \left(\frac{1}{g_{m3}} = 722\ \Omega\right), \qquad r_{O3} = \frac{1}{(0.2\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 10\ \mathrm{k}\Omega .$$

### Step 2 — Differential voltage gain

Let $v_{in}$ be the voltage difference between the input terminals. In differential mode the two branch-current increments are opposite, so the common source node $P$ is at ac ground and the NMOS source-to-bulk voltage has no small-signal change. With $G_X$ the total small-signal load conductance at $X$, KCL gives $G_Xv_X+g_{m1}v_{in}/2=0$. Since $v_Y=-v_X$, $A_v=(v_X-v_Y)/v_{in}=-g_{m1}/G_X$. Here $G_X=g_{m3}+1/r_{O1}+1/r_{O3}$.

With the tail node at ac ground, each half is a common-source stage loaded by the diode $M_3$ ($1/g_{m3}\parallel r_{O3}$) and by $r_{O1}$:

$$
\begin{aligned}
|A_v| &= g_{m1}\left(\frac{1}{g_{m3}}\parallel r_{O1}\parallel r_{O3}\right) = \frac{g_{m1}}{g_{m3} + 1/r_{O1} + 1/r_{O3}}\\
&= \frac{3.66\ \mathrm{mS}}{1.386\ \mathrm{mS} + 0.05\ \mathrm{mS} + 0.1\ \mathrm{mS}} = \frac{3.66}{1.536} = 2.38 .
\end{aligned}
$$

Neglecting channel-length modulation, $|A_v| = g_{m1}/g_{m3} = \sqrt{\mu_n(W/L)_1/[\mu_p(W/L)_3]} = 3.66/1.386 = 2.64$. The gain is low because the diode load is only about $1/g_{m3}$.

### Step 3 — Minimum input common-mode level

The tail needs $V_P \ge 0.4$ V, and the input devices sit $V_{GS1} = V_{TH1} + V_{ov1}$ above $P$:

$$V_{ov1} = \sqrt{\frac{2(0.5\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}} = 0.273\ \mathrm{V}.$$

With the NMOS bulks tied to ground, $V_{SB1} = V_P = 0.4$ V:

$$
V_{TH1}(V_{SB1})=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB1}}-\sqrt{2|\phi_F|}\right),
$$

$$
V_{TH1}(0.4\ \mathrm V)
=0.7\ \mathrm V+(0.45\ \mathrm{V}^{1/2})\left(\sqrt{1.3\ \mathrm V}-\sqrt{0.9\ \mathrm V}\right)
\approx0.786\ \mathrm V.
$$

Therefore

$$V_{in,CM,min} = V_P + V_{ov1} + V_{TH1} =(0.4+0.273+0.786)\ \mathrm V\approx1.46\ \mathrm V.$$

(Without body effect: $0.4 + 0.273 + 0.7 = 1.37$ V.)

### Step 4 — Check input-device saturation

Hold $V_{in,CM}$ at the value from Step 3. Assume that the conducting input devices remain saturated, then verify the assumption against the output voltages. Until one device just cuts off, the two devices share the tail current, so
$$
V_{ov1}=\sqrt{2I_{D1}/\beta_n},\qquad V_{ov2}=\sqrt{2I_{D2}/\beta_n},
\qquad V_{ov1}^2+V_{ov2}^2=2I_{SS}/\beta_n .
$$

The input devices share $V_P$ and the same threshold voltage. Averaging their gate relations $V_{in,k}=V_P+V_{TH1}(V_P)+V_{ovk}$ gives
$$
V_P+V_{TH1}(V_P)=V_{in,CM}-\frac{V_{ov1}+V_{ov2}}{2}.
$$

As current shifts from balance toward one side, the sum of the overdrives decreases because the sum of their squares is fixed. The left side of the equation is increasing in $V_P$, so the tail voltage rises from 0.4 V. The more heavily conducting side also has the larger overdrive, so the minimum drain voltage for saturation, $V_P+V_{ov}$, is highest at the onset of full steering.

Let $M_1$ carry the entire tail current. Then $V_{ov2}=0$ and $V_{ov1}=\sqrt{2I_{SS}/\beta_n}=0.386\ \mathrm V$, which is also the differential input at the onset of full steering. Substituting into the tail equation and using the body-effect formula from Step 3 gives
$$
V_P+V_{TH1}(V_P)
\approx 1.459\ \mathrm V-\frac{0.386\ \mathrm V}{2},
\qquad V_P\approx0.467\ \mathrm V .
$$

From $V_{DS}\ge V_{ov}$, the conducting device needs $V_X\ge V_P+V_{ov1}\approx0.853\ \mathrm V$. At balance the corresponding lower limit is $0.4+0.273=0.673\ \mathrm V$.

### Step 5 — Diode-connected loads and output swing

A conducting diode-connected PMOS satisfies saturation because $V_{SD}=V_{SG}\ge V_{ov}$. Substitute $I_D=\beta_p V_{ov}^2/2$ into $V_{\mathrm{out}}=V_{DD}-|V_{THP}|-V_{ov}$ to get
$$
V_{\mathrm{out}}=V_{DD}-|V_{THP}|-\sqrt{\frac{2I_D}{\beta_p}} .
$$

- At $I_D=I_{SS}$, $V_{\mathrm{out}}=2.20\ \mathrm V-\sqrt{2(1.0\ \mathrm{mA})/(1.92\ \mathrm{mA/V^2})}\approx1.18\ \mathrm V$.
- As $I_D\to0^+$, the output approaches $V_{DD}-|V_{THP}|=2.20\ \mathrm V$, the limit as the load approaches cutoff from conduction.
- At balance, $I_D=I_{SS}/2$. The same relation gives a quiescent output common-mode voltage of about 1.48 V.

The lowest attainable output, 1.18 V, is above the highest saturation limit from Step 4, 0.853 V. This verifies saturation of the conducting input devices and at least 0.4 V of tail headroom up to full steering. Each output spans $2.20-1.18\approx1.02\ \mathrm V$ peak-to-peak. Reversing the steering direction exchanges the outputs, so the differential output reaches $\pm1.02\ \mathrm V$, or about $2.04\ \mathrm V$ peak-to-peak.

**Common mistake:** Using the gain formula of a current-source load, $g_{m1}(r_{O1}\parallel r_{O3}) \approx 24$. A diode-connected load presents only $1/g_{m3} \approx 0.72$ kΩ, so the gain is about 2.4.

**Common mistake:** Using $V_{DD}$ or the input devices' saturation limit as a swing endpoint. Use the diode-connected relation from Step 5 at $I_D\to0^+$ and $I_D=I_{SS}$ to find the two endpoints.

**Common mistake:** Computing the minimum common-mode level without the 0.4-V tail headroom (giving only $V_{GS1} \approx 1.0$ V), or without the body effect on $V_{TH1}$, which raises it by 86 mV.
