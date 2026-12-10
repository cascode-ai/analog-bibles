# Detailed solution - R241

**Approach:** Linearize about the matched operating point and compare the two branches. Their shared gate or source voltages cancel in the current differences.

### Step 1 — Matched bias and device parameters

Assume all other device parameters are matched (with standard CMOS bulk ties). From Table 2.1 (`TOX = 9e-9 m`, PMOS `UO = 100 cm^2/V/s`) with $\varepsilon_{ox}=3.9\varepsilon_0$, $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$, giving $\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$. In the matched saturation solution, $V_{out}=V_F$ and $I_D=I_{D5}/2=0.25\ \mathrm{mA}$ in each branch. The first-order estimates are $g_m\simeq\sqrt{2\mu C_{ox}(W/L)I_D}$ and $r_O\simeq1/(\lambda I_D)$. They neglect channel-length modulation in the dc current used to calculate the transconductance and retain its incremental output conductance. With $W/L=100$,

$$
\begin{aligned}
g_{m4}&\simeq\sqrt{2(38.4\ \mu\mathrm{A/V^2})(100)(0.25\ \mathrm{mA})}\simeq1.386\ \mathrm{mS},\\
r_{O2}&\simeq\frac{1}{(0.1\ \mathrm{V^{-1}})(0.25\ \mathrm{mA})}=40\ \mathrm{k}\Omega,\\
r_{O4}&\simeq\frac{1}{(0.2\ \mathrm{V^{-1}})(0.25\ \mathrm{mA})}=20\ \mathrm{k}\Omega.
\end{aligned}
$$

### Step 2 — Branch difference and sign of the offset

Take PMOS currents as positive magnitudes, and set $\Delta=V_{out}-V_F$ and $\delta=|V_{TH4}|-|V_{TH3}|=1\ \mathrm{mV}$. The NMOS devices share the same gate and source voltages and differ in drain voltage by $\Delta$. The PMOS devices share their gate and source voltages and differ in $V_{SD}$ by $-\Delta$. At fixed $V_{SG}$, increasing the PMOS threshold magnitude reduces its overdrive, so its current changes by $-g_{m4}\delta$ to first order. Therefore

$$I_{D2}-I_{D1}\simeq\frac{\Delta}{r_{O2}},\qquad
|I_{D4}|-|I_{D3}|\simeq-g_{m4}\delta-\frac{\Delta}{r_{O4}}.$$

KCL at F and the output gives $I_{D1}=|I_{D3}|$ and $I_{D2}=|I_{D4}|$. Equating the differences yields

$$\Delta\simeq-g_{m4}\frac{r_{O2}r_{O4}}{r_{O2}+r_{O4}}\delta
\simeq-(1.386\ \mathrm{mS})(13.33\ \mathrm{k}\Omega)(1\ \mathrm{mV})
\simeq-18.5\ \mathrm{mV}.$$

The output falls relative to F. This increases $V_{SD4}$ and lowers $V_{DS2}$, compensating for the decrease in $M_4$'s current at fixed output voltage.

### Step 3 — Dependence on the bias model

The estimate uses the operating region of the current mirror and the input pair in saturation. For a more detailed square-law model, keep $1+\lambda V_D^\ast$ in the dc current, with $V_D^\ast=V_{DS}$ for NMOS and $V_D^\ast=V_{SD}$ for PMOS. Then use $g_m=2I_D/V_{ov}$ and $r_O=(1+\lambda V_D^\ast)/(\lambda I_D)$ at that bias. Using Table 2.1 (`VTO = 0.7 / -0.8 V`, `GAMMA = 0.45 V^{1/2}`, `PHI = 0.9 V`) at the $1.5\ \mathrm{V}$ input common-mode level gives $V_F\simeq1.874\ \mathrm{V}$ and $V_P\simeq0.511\ \mathrm{V}$ with body effect (or $V_P\simeq0.618\ \mathrm{V}$ without body effect), yielding $\Delta\simeq-24.4\ \mathrm{mV}$ (or $-24.3\ \mathrm{mV}$ without body effect) by the same branch-difference equation. Both refined results remain within the full-credit range.
