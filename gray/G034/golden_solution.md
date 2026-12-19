# Golden Solution - G034

## Reference answer

The forward-active diffusion model gives $I_C=(qA\bar D_n n_i^2/Q_B)e^{V_{BE}/V_T}$. With $A=(100\ \mu\mathrm m)^2$ and $V_T=kT/q$, this gives $Q_B=(4680\ \mathrm{cm^{-2}})e^{V_{BE}/V_T}$. For the same active-base layer, neglecting depletion widths, $R_\square=1/(q\mu_p Q_B)$.

| $V_{BE}$ (mV) | $Q_B$ (cm⁻²) | $R_\square$ (kΩ/□) |
|---:|---:|---:|
| 520 | $2.27\times10^{12}$ | 18.4 |
| 580 | $2.28\times10^{13}$ | 1.83 |

## Grading notes

+2: $Q_B$ ≈ 2.3×10¹² to 2.3×10¹³ cm⁻² and $R_\square$ ≈ 18 kΩ/□ to 1.8 kΩ/□ (each ±15%, which covers $kT/q$ = 25.9 mV or $n_i = 1.45\times10^{10}$), with the correct pairing (low $V_{BE}$ ↔ small $Q_B$ ↔ high $R_\square$). +1: correct method and one endpoint off by a slip, or values right but the pairing of the endpoints not stated. 0: $Q_B$ range right but sheet resistance wrong or missing. −2 (asserted as fact): $Q_B$ decreasing with $V_{BE}$, $R_\square$ computed with the electron diffusivity or an epi/emitter layer, area taken as 100 μm² or another unit error giving order-of-magnitude errors.
