# Golden Solution - G117

## Reference answer

About 81.8 µW (≈ 82 µW) for $R_L = 2\ \mathrm{k\Omega}$ and 109.5 µW (≈ 110 µW) for $R_L = 10\ \mathrm{k\Omega}$; the power gain is $\approx \beta_F = 100$ (20 dB) in both cases.
- $I_Q = (V_{CC} - V_{BE(\text{on})})/R_3 = 2.86$ mA (neglecting base currents of $Q_2, Q_3$). Maximum unclipped amplitudes: $\hat V_o = \min(V_{CC} - V_{CE(\text{sat})},\ I_QR_L) = 5.72$ V for $2\ \mathrm{k\Omega}$ ($Q_1$ cutoff) and $14.8$ V for $10\ \mathrm{k\Omega}$ ($Q_1$/$Q_2$ saturation); load powers $P_L = \hat V_o^2/(2R_L) = 8.18$ mW and $10.95$ mW.
- The follower's voltage gain is $\approx 1$, so the driver's signal voltage amplitude is $\hat V_i \approx \hat V_o$; taking $i_{c1} \approx i_{e1} = i_o$, the signal base current amplitude is $\hat I_b \approx (\hat V_o/R_L)/\beta_F$ ($28.6$ µA and $14.8$ µA).
- Average signal power from the driver $P_i = \tfrac{1}{2}\hat V_i\hat I_b \approx P_L/\beta_F$: $\tfrac{1}{2}(5.72\ \mathrm V)(28.6\ \mu\mathrm{A}) = 81.8$ µW; $\tfrac{1}{2}(14.8\ \mathrm V)(14.8\ \mu\mathrm{A}) = 109.5$ µW.
- Power gain $G_P = P_L/P_i \approx \beta_F = 100$ (20 dB); using the exact emitter relation $i_{e1} = (\beta_F+1)i_{b1}$ gives $P_i = 81.0$ µW and $108.4$ µW, and $G_P = \beta_F + 1 = 101$ (20.0 dB).
- If the base currents of $Q_2$ and $Q_3$ are also included with $\beta_F = 100$, $I_Q = 2.86/(1 + 2/100) = 2.804$ mA ($\approx 2.80$ mA), so at $2\ \mathrm{k\Omega}$ $\hat V_o = 5.61$ V and $P_i = 78.6$ µW (or $77.8$ µW with $\beta_F+1$); the $10\ \mathrm{k\Omega}$ case and the power gain are unchanged.

## Grading notes

+2: both input signal powers within ±5% (≈ 81.8 µW and ≈ 109.5 µW) and power gain ≈ 100 (or 101). Taking $\beta_F = 100$ for $Q_2$ and $Q_3$ as well ($I_Q \approx 2.80$ mA, $P_i \approx 78.6$ µW — or $77.8$ µW with $\beta_F + 1$ — at $2\ \mathrm{k\Omega}$) is also correct, since the question gives $\beta_F$ only for $Q_1$. +1: power gain right and one input power off by a slip. 0: correct idea (gain $\approx \beta_F$) without the input powers, or input powers computed with the dc base current instead of the signal component but labelled. −2 (asserted as fact): power gain equal to the voltage gain ($\approx 1$), power gain $\beta_F^2$ or a value off by more than a factor 2, or the driver power taken as the load power.
