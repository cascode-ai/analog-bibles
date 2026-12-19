# Golden Solution - G040

## Reference answer

Use the forward-active diffusion model with the textbook room-temperature values $n_i=1.5\times10^{10}\ \mathrm{cm^{-3}}$, $V_T=26\ \mathrm{mV}$, and $q=1.6\times10^{-19}\ \mathrm C$. With the same emitter area and current for both devices,
$$
Q_B=\frac{qA\bar D_n n_i^2}{I_C}e^{V_{BE}/V_T}=(4680\ \mathrm{cm^{-2}})e^{V_{BE}/V_T},\qquad R_\square=\frac{1}{q\bar\mu_p Q_B}.
$$
At punch-through the ionized doses balance, $N_Dx_d=Q_B$. The one-sided depletion approximation gives $V_{PT}=qN_Dx_d^2/(2\epsilon)-\psi_0$, expressed as an applied collector–base reverse voltage.

| Device | $Q_B$ (cm⁻²) | $R_\square$ (kΩ/□) | $x_d$ (μm) | $V_{PT}$ |
|---|---:|---:|---:|---:|
| Super-β, 480 mV | $4.88\times10^{11}$ | 85.5 | 4.88 | 17.7 V |
| Standard, 560 mV | $1.06\times10^{13}$ | 3.94 | 106 | 8.60 kV (formal) |

The standard-device voltage is a one-sided model extrapolation. For a typical integrated collector, avalanche would limit the device well before this value. The problem gives neither the collector thickness nor an avalanche model.

## Grading notes

+2: super-β values $Q_B$ ≈ 4.9×10¹¹ cm⁻², $R_\square$ ≈ 85 kΩ/□, $V_{PT}$ ≈ 18 V, and standard device $Q_B$ ≈ 1.06×10¹³ cm⁻², ≈ 3.9 kΩ/□, with its punch-through voltage recognized as enormous (thousands of volts, i.e. not a limitation); each ±15% (±25% for the punch-through voltage, which scales as $Q_B^2$; this covers kT/q = 25.9 mV). Reporting 18.3 V ($\psi_0 + V_R$) for the super-β case is fine. +1: one slip in one of the six numbers, or the standard device's $V_{PT}$ given numerically without remarking that it is unphysical. 0: super-β part right and standard part wrong or missing (or vice versa). −2 (asserted as fact): $Q_B$ smaller for the standard device, $x_d = Q_B/N_A$ or another misuse of the charge balance, sheet resistance computed with electron mobility, or punch-through voltages off by orders of magnitude.
