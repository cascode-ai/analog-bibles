# Detailed solution - G010

Compute each element of the hybrid-π model from the bias point: the intrinsic elements $g_m$, $r_\pi$, $r_o$ and $r_\mu$ from $I_C$; the base-charging capacitance from $\tau_F$; and the junction capacitances from their bias voltages. Then add the ohmic resistances $r_b$, $r_c$ and $r_{ex}$ between the internal nodes and the terminals.

### Step 1 — Transconductance and input resistance

At fixed collector bias in forward-active operation, $I_C$ varies as $\exp(V_{BE}/V_T)$. Use the thermal voltage $V_T=kT/q\approx26\,\mathrm{mV}$ at room temperature. Differentiate with respect to $V_{BE}$ for the transconductance and use $\beta_0$ to relate the small changes in collector and base currents.

$$
g_m=\frac{dI_C}{dV_{BE}}=\frac{I_C}{V_T}=\frac{0.2\ \mathrm{mA}}{26\ \mathrm{mV}}=7.69\ \mathrm{mA/V},\qquad
r_\pi=\frac{\beta_0}{g_m}=\frac{100}{7.69\ \mathrm{mA/V}}=13.0\ \mathrm{k\Omega}.
$$

### Step 2 — Output resistance and collector–base resistance

In the first-order Early model used here, $\eta$ is the ratio of output conductance to transconductance, so $g_o=\eta g_m$. The equivalent Early voltage is $V_A=V_T/\eta$, which gives 26 V.

$$
r_o=\frac1{\eta g_m}=\frac{V_A}{I_C}=\frac{26\ \mathrm V}{0.2\ \mathrm{mA}}=130\ \mathrm{k\Omega},\qquad
r_\mu=5\beta_0r_o=5(100)(130\ \mathrm{k\Omega})=65\ \mathrm{M\Omega}.
$$

$r_\mu$ models the base-width modulation of the base recombination current. It is so large that it is usually negligible.

### Step 3 — Emitter–base capacitance $C_\pi$

$C_\pi$ is the sum of the base-charging (diffusion) capacitance and the forward-biased emitter–base depletion capacitance. The stored base charge is $Q_F=\tau_FI_C$, so

$$
C_b=\frac{dQ_F}{dV_{BE}}=\tau_Fg_m=(15\ \mathrm{ps})(7.69\ \mathrm{mA/V})\approx 0.115\ \mathrm{pF}.
$$

Use the model approximation $C_{je}\approx2C_{je0}$ for forward-biased depletion capacitance. An explicit bias-dependent value would require $V_{BE}$ and the forward-junction capacitance model.

$$
C_\pi=C_b+C_{je}\approx0.115\ \mathrm{pF}+2(20\ \mathrm{fF})=0.155\ \mathrm{pF}.
$$

### Step 4 — Reverse-biased junction capacitances

The collector–base and collector–substrate junctions are reverse biased by $V_{CB}=3$ V and $V_{CS}=4$ V. Use the one-sided abrupt-junction model $C=C_0/(1+V_R/\psi_0)^{1/2}$:

$$
\begin{aligned}
C_\mu&=\frac{10\ \mathrm{fF}}{\sqrt{1+3\ \mathrm V/0.55\ \mathrm V}}\approx 3.94\ \mathrm{fF},\\
C_{cs}&=\frac{20\ \mathrm{fF}}{\sqrt{1+4\ \mathrm V/0.55\ \mathrm V}}\approx 6.95\ \mathrm{fF}.
\end{aligned}
$$

### Step 5 — Assemble the equivalent circuit

The intrinsic transistor sits between internal nodes B′, E′ and C′; the parasitic resistances connect these to the terminals B, E and C:

- $r_b=200\ \Omega$ from the base terminal B to the internal base B′;
- $r_\pi\parallel C_\pi$ from B′ to the internal emitter E′; the control voltage is $v_1=v_{B'}-v_{E'}$;
- $r_\mu\parallel C_\mu$ from B′ to the internal collector C′ (the collector–base junction);
- the controlled source $g_mv_1$ and $r_o$ in parallel between C′ and E′, with the source arrow pointing from C′ to E′;
- $r_{ex}=4\ \Omega$ from E′ to the emitter terminal E;
- $r_c=100\ \Omega$ from C′ to the collector terminal C;
- $C_{cs}$ from C′ to the substrate, which is an ac ground.

![Hybrid-π circuit with internal nodes, current-source direction and element values](/q/G010/solution-hybrid-pi.svg)

| Element | Value |
|---|---|
| $g_m$ | 7.69 mA/V |
| $r_\pi$ | 13.0 kΩ |
| $r_o$ | 130 kΩ |
| $r_\mu$ | 65 MΩ |
| $C_\pi$ | 0.155 pF ($C_b=0.115$ pF, $C_{je}=40$ fF) |
| $C_\mu$ | 3.94 fF |
| $C_{cs}$ | 6.95 fF |
| $r_b$, $r_c$, $r_{ex}$ | 200 Ω, 100 Ω, 4 Ω |

$C_{cs}$ is drawn at C′ because the collector–substrate junction lies under the collector region; connecting it at the terminal C instead changes little here, since $r_cC_{cs}\approx0.7$ ps.
