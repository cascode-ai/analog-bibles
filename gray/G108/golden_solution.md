# Golden Solution - G108

## Reference answer

$|V_{OS}| \approx 5.3$ mV (≈ 5.0–5.1 mV if the $\beta$ term is kept as $\ln(1 + 2/\beta_F)$; exact nonlinear solution $5.03$ mV), down from ≈ 6.1 mV without the resistors.

- With $V_{CE3} = V_{CE4}$ and $V_{CE1} = V_{CE2}$, all devices are forward-active and the Early effect cancels. Global KCL (neglecting npn base currents and dc output load current) gives $I_{E3} + I_{E4} = I_{C1} + I_{C2} = 100\ \mu\mathrm{A}$, so nominally $I_E = 50\ \mu\mathrm{A}$, $\alpha_F = 15/16 = 0.9375$, $I_{C3} = I_{C4} = \alpha_F I_E = 46.875\ \mu\mathrm{A}$, $I_ER = (50\ \mu\mathrm{A})(2\ \mathrm{k}\Omega) = 100$ mV, and $g_mR/\alpha_F = I_ER/V_T = 100\ \mathrm{mV}/26\ \mathrm{mV} = 3.85$. (Approximating $I_C \approx 50\ \mu\mathrm{A}$ gives $g_mR/\alpha_F \approx 4.10$, load mismatch $0.0188$, and the same $5.3$ mV total.)
- Load mismatch with degeneration: $\dfrac{\Delta I_C}{I_C} = \dfrac{1}{1 + g_mR/\alpha_F}\dfrac{\Delta I_S}{I_S} + \dfrac{g_mR/\alpha_F}{1 + g_mR/\alpha_F}\left(-\dfrac{\Delta R}{R} + \dfrac{\Delta\alpha_F}{\alpha_F}\right)$, with $\Delta\alpha_F/\alpha_F = (\Delta\beta_F/\beta_F)/(1+\beta_F) = 0.10/16 = 0.00625$.
- Worst case (using unrounded $I_ER/V_T = 3.846$): $0.05/4.846 + (3.846/4.846)(0.005 + 0.00625) = 0.0103 + 0.0089 = 0.0192$.
- Base-current term unchanged to first order ($1/\beta_{F3} + 1/\beta_{F4} \approx 2/\beta_F = 0.1333$; $\ln(1 + 2/\beta_F) = 0.1252$); input-pair term $0.05$.
- $V_{OS} \approx V_T(0.05 + 0.0192 + 0.1333) = (26\ \mathrm{mV})(0.2026) = 5.27\ \mathrm{mV} \approx 5.3$ mV (or $5.05$ mV with $\ln(1 + 2/\beta_F)$). The resistors reduce the load's contribution from $0.05$ to $0.019$, but the offset is dominated by the finite pnp $\beta_F$.

## Grading notes

+2: 4.9–5.5 mV, with the load mismatch reduced by the degeneration factor, the resistor (and $\alpha$) mismatch weighted by $(g_mR/\alpha_F)/(1+g_mR/\alpha_F) = (I_ER/V_T)/(1+I_ER/V_T)$ (or $g_mR/(1+g_mR)$), and the $2/\beta_F$ term retained. +1: $\alpha$ mismatch omitted (≈ 5.1 mV) or a small slip. 0: degeneration analysed correctly but the $\beta$ term dropped (≈ 1.8 mV), or the $\beta$ term kept but the load term left at 0.05 (≈ 6.1 mV) without using the resistors. -2 (asserted as fact): emitter resistors claimed to remove the $2/\beta_F$ term, resistor mismatch added unweighted to the $I_S$ term so the offset increases, or the offset multiplied by a gain. An exact numerical solution gives 5.03 mV (worst corner $I_{S1} < I_{S2}$, $I_{S3} > I_{S4}$, $R_3 < R_4$, $\beta_3 > \beta_4$). If the emitter-resistor loop is written with the wrong sign (e.g. $V_{EB3} - V_{EB4} = R_3I_{E3} - R_4I_{E4}$ instead of $R_4I_{E4} - R_3I_{E3}$, so the resistors act regeneratively and the pnp $I_S$ corner is chosen backwards), the result (≈ 5.36 mV) can still fall inside the +2 band: score such an answer 0 (a setup error confined to the small load term, with the dominant $2/\beta_F$ and input-pair terms right), neither +2 nor −2.
