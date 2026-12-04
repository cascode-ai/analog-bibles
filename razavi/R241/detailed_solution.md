# Detailed solution - R241

**Approach:** Linearize about the matched operating point and compare the two branches. Their shared gate or source voltages cancel in the current differences.

### Step 1 — Matched bias and device parameters

In the matched saturation solution, $V_{out}=V_F$ and $I_D=I_{D5}/2=0.25\ \mathrm{mA}$ in each branch. The first-order estimates are $g_m\simeq\sqrt{2\mu C_{ox}(W/L)I_D}$ and $r_O\simeq1/(\lambda I_D)$. They neglect channel-length modulation in the dc current used to calculate the transconductance and retain its incremental output conductance. With $W/L=100$,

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

The estimate uses the operating region of the current mirror and the input pair in saturation. For a more detailed square-law model, keep $1+\lambda V_D^\ast$ in the dc current, with $V_D^\ast=V_{DS}$ for NMOS and $V_D^\ast=V_{SD}$ for PMOS. Then use $g_m=2I_D/V_{ov}$ and $r_O=(1+\lambda V_D^\ast)/(\lambda I_D)$ at that bias. For example, taking $V_{THn}=0.7\ \mathrm{V}$ and $|V_{THp}|=0.8\ \mathrm{V}$ and omitting body effect with $V_F\simeq1.874\ \mathrm{V}$ and $V_P\simeq0.618\ \mathrm{V}$ gives about $-24.3\ \mathrm{mV}$ by the same branch-difference equation. The absolute thresholds and body-effect data needed to fix such a refined bias are absent from the problem.
