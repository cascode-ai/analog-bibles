# Detailed solution - R215

**Approach:** A common-mode input produces a differential output only through an asymmetry, here a threshold mismatch $\Delta V$ between the current sources $M_5$ and $M_6$. Use the saturation square-law model with $\lambda=\gamma=0$ for $M_1$–$M_6$ and keep the specified tail resistance $R_{SS}$. In this model the fixed-bias $M_5$ and $M_6$ carry no signal current, so the mismatch acts indirectly: it changes their dc currents, hence the dc currents left for the diode loads $M_3$, $M_4$, so the diodes end up with different load resistances $1/g_{m3} \ne 1/g_{m4}$. Find that load mismatch, the common-mode-to-differential gain (including $R_{SS}$), the differential gain, and their ratio.

### Step 1 — Nominal bias currents

Call the left output (drains of $M_1$, $M_3$, $M_5$) X, the right output Y and the common source node of $M_1$, $M_2$ P. Take the differential output across the two terminals in Fig. 4.39(a) as $v_X-v_Y$. Each input device carries $I_{D1} = I_{D2} = I_{SS}/2$, supplied jointly by the current source and the diode at its output. The figure labels each nominal PMOS source current as $0.8(I_{SS}/2)$, leaving each diode with

$$I_0 = I_{D1} - |I_{D5,\mathrm{nom}}| = \frac{I_{SS}}{2} - 0.8\frac{I_{SS}}{2} = 0.2\frac{I_{SS}}{2}.$$

### Step 2 — DC current shift from threshold mismatch

Let $\Delta V=|V_{TH5}|-|V_{TH6}|$, split as $\pm\Delta V/2$ about the nominal threshold magnitude. Let $I_P=|I_{D5,\mathrm{nom}}|=|I_{D6,\mathrm{nom}}|$ be the nominal current magnitude of either PMOS current source. The PMOS saturation current magnitude is $|I_D|=\beta_p(V_{SG}-|V_{TH}|)^2/2$, where $\beta_p=\mu_pC_{ox}(W/L)$. Its derivative with respect to threshold magnitude at fixed $V_{SG}$ is $-g_m$. At equal DC gate voltages each saturated input device still carries $I_{SS}/2$ because $\lambda=0$. KCL at the outputs then gives the PMOS source currents and the diode current magnitudes $I_3$ and $I_4$.

$$
|I_{D5}|\approx I_P-\frac{\Delta I}{2},\qquad
|I_{D6}|\approx I_P+\frac{\Delta I}{2},\qquad
\Delta I=g_{m5}\Delta V.
$$

$$
I_3\approx I_0+\frac{\Delta I}{2},\qquad I_4\approx I_0-\frac{\Delta I}{2}.
$$

The first-order model requires the threshold difference to be small relative to the current-source overdrive and $|\Delta I|\ll 2I_0$, so that both diode-connected loads remain on.

### Step 3 — The resulting load mismatch

The square law gives $g_m=\sqrt{2\beta_p|I_D|}$. Thus the diode-connected resistance $1/g_m$ scales as $|I_D|^{-1/2}$. Its first-order expansion gives

$$
\begin{aligned}
\frac{1}{g_{m3}} &\approx \frac{1}{g_{m0}}\left(1 + \frac{\Delta I}{2I_0}\right)^{-1/2} \approx \frac{1}{g_{m0}}\left(1 - \frac{\Delta I}{4I_0}\right),\\
\frac{1}{g_{m4}} &\approx \frac{1}{g_{m0}}\left(1 + \frac{\Delta I}{4I_0}\right),\\
\frac{1}{g_{m4}} - \frac{1}{g_{m3}} &\approx \frac{1}{g_{m0}}\cdot\frac{\Delta I}{2I_0}, \qquad \frac{1}{g_{m3}} + \frac{1}{g_{m4}} \approx \frac{2}{g_{m0}},
\end{aligned}
$$

where $g_{m0}$ is the nominal diode transconductance at $I_0$. $M_5$ and $M_6$ (gates at a fixed bias, $\lambda = 0$) are open circuits for signals.

### Step 4 — Common-mode gain (common-mode input to differential output)

For $v_{in1} = v_{in2} = v_{CM}$, the matched pair carries equal signal currents $i$, both flowing into $R_{SS}$, so $v_P = 2iR_{SS}$ and

$$
\begin{aligned}
i &= g_{m1}(v_{CM} - v_P) = g_{m1}(v_{CM} - 2iR_{SS})\\
i &= \frac{g_{m1}v_{CM}}{1 + 2g_{m1}R_{SS}} .
\end{aligned}
$$

Each output is $-i$ times its load resistance, $v_X = -i/g_{m3}$ and $v_Y = -i/g_{m4}$, so

$$A_{CM\text{-}DM} = \frac{v_X - v_Y}{v_{CM}} = -\frac{g_{m1}}{1 + 2g_{m1}R_{SS}}\left(\frac{1}{g_{m3}} - \frac{1}{g_{m4}}\right),\qquad |A_{CM\text{-}DM}| \approx \frac{g_{m1}}{1 + 2g_{m1}R_{SS}}\cdot\frac{1}{g_{m0}}\cdot\frac{|\Delta I|}{2I_0}.$$

<!-- diagram: diagram-01.cir -->

### Step 5 — Differential gain

Let $v_d=v_{in1}-v_{in2}$. At the common source node KCL gives $v_P/R_{SS}=-2g_{m1}v_P$, so $v_P=0$. The input current increments depend on the gate-to-source voltages alone in this model, so the unequal loads do not affect this node equation.

For $v_{in1} = +v_d/2$, $v_{in2} = -v_d/2$, the matched pair gives $i_1 = g_{m1}v_d/2 = -i_2$ and P does not move, so

$$
\begin{aligned}
v_X - v_Y &= -\frac{i_1}{g_{m3}} + \frac{i_2}{g_{m4}} = -\frac{g_{m1}v_d}{2}\left(\frac{1}{g_{m3}} + \frac{1}{g_{m4}}\right),\\
|A_{DM}| &\approx \frac{g_{m1}}{g_{m0}} .
\end{aligned}
$$

### Step 6 — CMRR

$$
\begin{aligned}
\mathrm{CMRR} &= \left|\frac{A_{DM}}{A_{CM\text{-}DM}}\right| \approx \frac{g_{m1}/g_{m0}}{\dfrac{g_{m1}}{1 + 2g_{m1}R_{SS}}\cdot\dfrac{1}{g_{m0}}\cdot\dfrac{|\Delta I|}{2I_0}}\\
&= (1 + 2g_{m1}R_{SS})\,\frac{2I_0}{|\Delta I|} = (1 + 2g_{m1}R_{SS})\,\frac{2\,(I_{D1} - I_P)}{g_{m5}|\Delta V|}.
\end{aligned}
$$

For the given nominal split $I_P = 0.8I_{D1}$, $I_0 = 0.2I_{D1} = I_P/4$ and $g_{m5} = 2I_P/|V_{GS5} - V_{TH5}|$, so

$$\frac{2I_0}{g_{m5}|\Delta V|} = \frac{2\,I_P/4}{\left(2I_P/|V_{GS5} - V_{TH5}|\right)|\Delta V|} = \frac{|V_{GS5} - V_{TH5}|}{4\,|\Delta V|},$$

$$\mathrm{CMRR} \approx (1 + 2g_{m1}R_{SS})\,\frac{|V_{GS5} - V_{TH5}|}{4\,|\Delta V|}.$$

The current error $\Delta I = g_{m5}\Delta V$ is a small fraction of $I_P$, but it lands entirely on the diodes, which carry only 20 % of the branch current, so relative to $I_0$ it is four times larger: starving the diode loads boosts the differential gain but also the sensitivity to load mismatch.

For a numerical check, take $|V_{GS5} - V_{TH5}| = 0.3$ V, $\Delta V = 5$ mV, $g_{m1} = 3.66$ mS and $R_{SS} = 10\ \mathrm{k}\Omega$:

$$\mathrm{CMRR} \approx (1 + 73.2)\times\frac{0.3\ \mathrm V}{4(5\ \mathrm{mV})}=1113,\qquad 20\log_{10}(1113)\approx60.9\ \mathrm{dB}.$$

**Common mistake:** Declaring the CMRR infinite because $M_5$ and $M_6$ are "just current sources". They carry no signal current, but their *dc* mismatch changes the bias, and hence the $g_m$, of the diode loads.

**Common mistake:** Using $|\Delta I|/I_P$ for the fractional load-resistance mismatch. The diode-connected loads are biased at $I_0$, and expanding the square-law resistance gives $|\Delta I|/(2I_0)$.

**Common mistake:** Forgetting the factor $1/2$ from $g_m \propto \sqrt{I}$, i.e. writing $\Delta(1/g_m)/(1/g_m) = \Delta I/I_0$, which makes the CMRR too small by a factor of 2.
