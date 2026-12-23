# Golden Solution - G347

## Reference answer

With $R_E = 1$ kΩ: $\overline{v_i^2}/\Delta f \approx 4kT\left(r_b + \frac{1}{2g_m} + R_E\right) + 2qI_BR_E^2 = 4kT(1126\ \Omega) + 1.60\times10^{-18}\ \mathrm{V^2/Hz} \approx 2.03\times10^{-17}$ V²/Hz ($\approx 2.0\times10^{-17}$ V²/Hz, or $4.5$ nV/√Hz), rising to $\approx 2.21\times10^{-17}$ V²/Hz with the 10-kΩ load noise and $2.27\times10^{-17}$ V²/Hz ($\approx 4.8$ nV/√Hz) when correlation and exact gain are included; $\overline{i_i^2}/\Delta f = 2q\left(I_B + \frac{I_C}{\beta^2}\right) + \frac{4kT}{\beta^2 R_L} \approx 2qI_B = 1.60\times10^{-24}$ A²/Hz ($\approx 1.3$ pA/√Hz; exact $1.62\times10^{-24}$ A²/Hz).

- $g_m = 19.23$ mS ($1/2g_m = 26\ \Omega$), $r_\pi = 5.2$ kΩ, $I_B = 5\ \mu$A; input resistance $r_b + r_\pi + (\beta+1)R_E = 106.3$ kΩ ($\approx 106$ kΩ).
- Series (emitter) feedback: splitting $i_{ia}$ across ground and applying a Norton-to-Thévenin transformation across $R_E$ yields the exact relation (excluding $R_L$) $v_i = v_{ia} + i_{ia}R_E - v_{RE}$ and $i_i = i_{ia}$. Neglecting correlation between $v_{ia}$ and $i_{ia}$ gives $\overline{v_i^2}/\Delta f \approx \overline{v_{ia}^2}/\Delta f + (\overline{i_{ia}^2}/\Delta f)R_E^2 + 4kTR_E$ and $\overline{i_i^2}/\Delta f = \overline{i_{ia}^2}/\Delta f$.
- Load: exact gain $|A_v| = \beta R_L / [r_b + r_\pi + (\beta+1)R_E] = 9.41$ ($\approx R_L/(R_E + 1/g_m) = 9.51$), so $R_L$ adds $4kT R_L/A_v^2 = 4kT(113\ \Omega) = 1.88\times10^{-18}$ V²/Hz (or $4kT(111\ \Omega) = 1.84\times10^{-18}$ V²/Hz using the approximate gain, $\approx 9\%$ of the $2.03\times10^{-17}$ V²/Hz estimate).
- $R_E$ thermal noise ($4kTR_E = 1.66\times10^{-17}$ V²/Hz) is the largest single term ($\approx 82\%$ of the uncorrelated estimate without $R_L$, $\approx 73\%$ of the exact total).

## Grading notes

+2: an expression with $r_b$, $1/2g_m$, $R_E$, and (optionally) $(\overline{i_i^2}/\Delta f)R_E^2$ or $2qI_B(r_b+R_E)^2$ terms, value $\overline{v_i^2}/\Delta f$ in $1.85$–$2.4\times10^{-17}$ V²/Hz (covering omitting both $R_L$ and $2qI_BR_E^2$ at $1.87\times10^{-17}$ through the exact $2.27\times10^{-17}$ V²/Hz), and $\overline{i_i^2}/\Delta f \approx 2qI_B \approx 1.6\times10^{-24}$ A²/Hz ($1.60$–$1.62\times10^{-24}$ A²/Hz). Including or omitting the load-resistor term and the small $2qI_BR_E^2$ term is acceptable. +1: correct structure with a slip in one term. 0: $R_E$ thermal noise omitted ($\approx 4kT\cdot126\ \Omega$) with an otherwise sound method. −2 (asserted as fact): $R_E$ claimed to reduce the input noise voltage (e.g., dividing by $1+g_mR_E$), the current generator multiplied by $(\beta+1)$, or $\overline{i_i^2}/\Delta f = 2qI_C$.
