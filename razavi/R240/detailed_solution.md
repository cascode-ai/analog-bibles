# Detailed solution - R240

### 1. Find the branch currents

Treat $I_{SS}$ and $I_1$ as ideal current sources, assume standard CMOS bulk connections (NMOS bulks to ground, PMOS bulks to $V_{DD}=3\ \mathrm{V}$), and neglect channel-length modulation ($\lambda$) in this first-order DC bias calculation (retaining Table 2.1's $\lambda_n=0.1\ \mathrm{V^{-1}}$ and $\lambda_p=0.2\ \mathrm{V^{-1}}$ shifts the upper limit by only $+12\ \mathrm{mV}$). The drain of $M_1$ connects directly to $V_{DD}$. The independent source $I_1$ biases diode-connected $M_3$. With the saturation square law and the given data, matched $M_4$ copies $I_1$. With no external output load, KCL at the output and at common source P gives $I_{D2}=I_{D4}=I_1=0.25$ mA and $I_{D1}=I_{SS}-I_{D2}=0.25$ mA.

### 2. Use the overdrives to find the upper limit

From Table 2.1 (`UO` $=350$ and $100\ \mathrm{cm^2/V/s}$ for NMOS and PMOS, `TOX` $=9\times10^{-9}\ \mathrm{m}$) and $\varepsilon_{ox}=3.9\varepsilon_0\approx3.453\times10^{-11}\ \mathrm{F/m}$, $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.837\ \mathrm{mF/m^2}$, giving $\mu_n C_{ox}\approx134.3\ \mu\mathrm{A/V^2}\approx134\ \mu\mathrm{A/V^2}$ and $\mu_p C_{ox}\approx38.37\ \mu\mathrm{A/V^2}\approx38.4\ \mu\mathrm{A/V^2}$. With $(W/L)_{1-4}=50/0.5=100$, let $k_n=\mu_n C_{ox}(W/L)_2\approx13.4\ \mathrm{mA/V^2}$ and $k_p=\mu_p C_{ox}(W/L)_4\approx3.84\ \mathrm{mA/V^2}$. The saturation current $I_D=kV_{ov}^2/2$ gives

$$
|V_{ov4}|=\sqrt{\frac{2I_1}{k_p}}\approx0.361\ \mathrm V,\qquad
V_{ov2}=\sqrt{\frac{2I_1}{k_n}}\approx0.193\ \mathrm V.
$$

The source and bulk of $M_4$ are both at $V_{DD}$, so there is no body effect. The PMOS saturation condition gives

$$
V_{SD4}=V_{DD}-V_{out}\ge|V_{ov4}|
\quad\Longrightarrow\quad V_{out,\max}=V_{DD}-|V_{ov4}|\approx2.639\ \mathrm V.
$$

### 3. Include body effect to find the lower limit

The source of $M_2$ is at $V_P$ above its grounded bulk. The NMOS saturation condition gives

$$
V_{DS2}=V_{out}-V_P\ge V_{ov2}
\quad\Longrightarrow\quad V_{out,\min}=V_P+V_{ov2}=V_{in,CM}-V_{TH2}(V_P).
$$

To find $V_P$, use the body-effect threshold in $V_{GS2}=V_{in,CM}-V_P$. Set $\Phi=2|\phi_F|$ and $u=\sqrt{\Phi+V_P}$, so that $V_P=u^2-\Phi$.

$$
\begin{aligned}
V_{TH2}(V_P)&=V_{TH0}+\gamma\left(\sqrt{\Phi+V_P}-\sqrt{\Phi}\right),\\
V_P&=V_{in,CM}-V_{TH2}(V_P)-V_{ov2},\\
u^2+\gamma u&=\Phi+V_{in,CM}-V_{TH0}-V_{ov2}+\gamma\sqrt{\Phi}.
\end{aligned}
$$

With $\Phi=0.90$ V, $V_{in,CM}=1.30$ V, $V_{TH0}=0.70$ V, $V_{ov2}\approx0.193$ V, and $\gamma=0.45\ \mathrm{V^{1/2}}$, the right-hand side is about 1.734 V. The positive root is $u\approx1.111\ \mathrm{V^{1/2}}$, giving $V_P\approx0.334$ V and $V_{TH2}\approx0.773$ V, so the lower limit is 0.527 V. The drain-source voltage of $M_1$ is about $3-0.334=2.666$ V, above its overdrive. The conducting, diode-connected $M_3$ also satisfies its saturation condition.

### 4. Find the peak-to-peak swing

$V_{out,\max}-V_{out,\min}\approx2.639-0.527=2.112$ V. If body effect is omitted, $V_{TH2}=0.70$ V and the lower limit moves to 0.60 V. The upper limit stays at 2.639 V and the swing is about 2.04 V peak-to-peak.
