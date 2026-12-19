# Detailed solution - G044

Use the effective channel length in the square-law expressions for $g_m$, $g_{mb}$ and $r_o$; take the gate capacitances from the channel charge in the active region plus the overlaps; and evaluate the source and drain junction capacitances from their area and field-oxide periphery at the reverse biases $V_{SB}=1$ V and $V_{DB}=V_{DS}+V_{SB}=3$ V.

### Step 1 — Geometry and process constants

The layout gives a drawn gate length of 1 μm and a width of 10 μm, with a 1-μm drawn diffusion on each side of the gate. The effective length in saturation is $L_{\mathrm{drwn}}-2L_d-X_d$, where $X_d$ is the additional lateral shortening due to depletion near the drain. For the first-order numerical estimates take $X_d\simeq0$ in the length, while retaining its local derivative for the output conductance. The tabulated derivative gives a local slope and leaves the absolute $X_d$ unspecified. If a separate estimate of $X_d$ is used, substitute the resulting length in the formulas below. At the same current, the square-law $g_m$ scales inversely with the square root of that length. At fixed local slope, $r_o$ scales with length, as does the channel contribution to $C_{gs}$.

With $\epsilon_{ox}=3.9\epsilon_0\approx3.45\times10^{-13}\ \mathrm{F/cm}$ and $t_{ox}=80$ Å,
$$
C_{ox}=\frac{\epsilon_{ox}}{t_{ox}}=4.32\times10^{-7}\ \mathrm{F/cm^2}=4.32\ \mathrm{fF/\mu m^2},\qquad
k'=\mu_nC_{ox}\approx194\ \mu\mathrm{A/V^2}.
$$

$$
L_{\text{eff}}\simeq L_{\text{drwn}}-2L_d=1\ \mu\mathrm m-2(0.09\ \mu\mathrm m)=0.82\ \mu\mathrm m,\qquad \frac W{L_{\text{eff}}}=\frac{10}{0.82}=12.2 .
$$

### Step 2 — $g_m$, $g_{mb}$ and $r_o$

From $I_D=\tfrac12k'(W/L)V_{ov}^2$, $g_m=k'(W/L)V_{ov}=\sqrt{2k'(W/L)I_D}$:

$$
g_m=\sqrt{2(194\ \mu\mathrm{A/V^2})(12.2)(20\ \mu\mathrm A)}=308\ \mu\mathrm{A/V},\qquad V_{ov}=\frac{2I_D}{g_m}=0.13\ \mathrm V
$$

Since $V_{ov}=0.13$ V is below $V_{DS}=2$ V, the assumed saturation region is consistent. If the constant-$\lambda$ multiplier $1+\lambda V_{DS}$ is included in the square-law current, the corresponding $g_m$ is about 315 μA/V.

For the background-doping body-effect approximation, use $\epsilon_{Si}\approx1.03\times10^{-12}\ \mathrm{F/cm}$, $q=1.6\times10^{-19}\ \mathrm C$, $V_T=26$ mV and $n_i=1.5\times10^{10}\ \mathrm{cm^{-3}}$. Then $\gamma=\sqrt{2q\epsilon_{Si}N_A}/C_{ox}=0.094\ \mathrm{V^{1/2}}$ and $2\phi_f=2V_T\ln(N_A/n_i)=0.66$ V. The magnitude of body transconductance is $g_{mb}=\chi g_m$ with $\chi=\partial V_t/\partial V_{SB}$.

$$
\chi=\frac{\gamma}{2\sqrt{2\phi_f+V_{SB}}}=\frac{0.094\ \mathrm{V^{1/2}}}{2\sqrt{1.66\ \mathrm V}}=0.036,\qquad g_{mb}=(0.036)(308\ \mu\mathrm{A/V})=11.2\ \mu\mathrm{A/V}.
$$

To resolve the vertical box implant, let $N_1=N_A+N_{si}$ to depth $X_i$ and $N_2=N_A$ below. The depletion potential needed to reach the bottom of the implant is $qN_1X_i^2/(2\epsilon_{Si})\approx0.90$ V. The operating depletion potential $2\phi_f+V_{SB}=1.66$ V exceeds this, so the depletion edge is in the substrate. With $w_b$ denoting the vertical depletion depth, the first moment of the depletion charge gives
$$
2\phi_f+V_{SB}=\frac{q}{2\epsilon_{Si}}\left[N_1X_i^2+N_2(w_b^2-X_i^2)\right],\qquad w_b\approx0.47\ \mu\mathrm m .
$$
Differentiating this potential and the depletion charge per area $q[N_1X_i+N_2(w_b-X_i)]$ with respect to $w_b$ gives $\chi=\epsilon_{Si}/(C_{ox}w_b)\approx0.050$. This gives $g_{mb}\approx15.5\ \mu\mathrm{A/V}$ under the same channel-length approximation.

For the output resistance,

$$
\lambda=\frac{dX_d/dV_{DS}}{L_{\text{eff}}}=\frac{0.02\ \mu\mathrm m/\mathrm V}{0.82\ \mu\mathrm m}=0.0244\ \mathrm{V^{-1}},\qquad r_o=\frac1{\lambda I_D}=\frac1{(0.0244\ \mathrm{V^{-1}})(20\ \mu\mathrm A)}=2.05\ \mathrm{M\Omega}
$$

(2.15 MΩ with $(1+\lambda V_{DS})/(\lambda I_D)$).

### Step 3 — Gate capacitances

In the active region the channel charge gives $\tfrac23WL_{\text{eff}}C_{ox}$ to $C_{gs}$ and nothing to $C_{gd}$; each side adds the overlap $WC_{ol}=(10\ \mu\mathrm m)(0.35\ \mathrm{fF/\mu m})=3.5$ fF:

$$
C_{gs}=\frac23(10\ \mu\mathrm m)(0.82\ \mu\mathrm m)(4.32\ \mathrm{fF/\mu m^2})+3.5\ \mathrm{fF}=23.6+3.5=27.1\ \mathrm{fF},\qquad C_{gd}=3.5\ \mathrm{fF}.
$$

### Step 4 — Junction capacitances

Each diffusion has a bottom area of $1\times10=10\ \mu$m², giving $C_{j0}A=2.0$ fF, and a field-oxide periphery of $10+1+1=12\ \mu$m (the edge under the gate is not counted), giving $C_{jsw0}P=14.4$ fF. With the grading coefficients 0.5 and 0.4,

$$
C=\frac{C_{j0}A}{(1+V_R/\psi_0)^{0.5}}+\frac{C_{jsw0}P}{(1+V_R/\psi_0)^{0.4}} .
$$

For the source at $V_{SB}=1$ V, $1+1/0.7=2.43$:

$$
C_{sb}=\frac{2.0\ \mathrm{fF}}{2.43^{0.5}}+\frac{14.4\ \mathrm{fF}}{2.43^{0.4}}=1.28+10.1=11.4\ \mathrm{fF}.
$$

For the drain at $V_{DB}=3$ V, $1+3/0.7=5.29$: $C_{db}=0.87+7.4=8.3$ fF. Counting the full 22-µm perimeter instead gives 19.8 fF and 14.4 fF. This estimate covers the source and drain diffusion junctions. Channel-to-substrate depletion capacitance is omitted.

### Step 5 — Summary

| Parameter | Value |
|---|---|
| $g_m$ | 308 µA/V |
| $g_{mb}$ | 11.2 µA/V (background doping) or 15.5 µA/V (box implant) |
| $r_o$ | 2.05 MΩ |
| $C_{gs}$ | 27.1 fF |
| $C_{gd}$ | 3.5 fF |
| $C_{sb}$ | 11.4 fF |
| $C_{db}$ | 8.3 fF |
