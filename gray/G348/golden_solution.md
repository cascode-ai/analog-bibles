# Golden Solution - G348

## Reference answer

$\overline{v_i^2}/\Delta f = 4kT\left(r_b + \frac{1}{2g_m}\right) + \frac{4kT}{g_m^2R_L} = 4kT(100 + 1000 + 400)\ \Omega = 2.49\times10^{-17}\ \mathrm{V^2/Hz} \approx 2.5\times10^{-17}$ V²/Hz (≈ 5.0 nV/√Hz; $1.83\times10^{-17}$ V²/Hz without the load term); $\overline{i_i^2}/\Delta f = 2q\left(I_B + \frac{I_C}{\beta^2}\right) + \frac{4kT}{\beta^2R_L} \approx 8.55\times10^{-26}$ A²/Hz ($8.49\times10^{-26}\ \mathrm{A^2/Hz} \approx 8.5\times10^{-26}$ A²/Hz without the negligible load term; ≈ 0.29 pA/√Hz).

- $g_m = 0.5$ mS ($1/2g_m = 1$ kΩ), $r_\pi = 100$ kΩ (this sets the input resistance $r_b + r_\pi \approx 100$ kΩ), $I_B = 0.26\ \mu$A.
- The low gain ($g_mR_L = 5$) makes the 10-kΩ load significant: $4kT R_L/25 = 4kT\cdot400\ \Omega$ ($6.64\times10^{-18}$ V²/Hz, 27% of $\overline{v_i^2}/\Delta f$).
- $\overline{i_i^2}/\Delta f = 2q(0.26\ \mu\mathrm{A} + 5.2\ \mathrm{nA}) + 6.64\times10^{-28}\ \mathrm{A^2/Hz} = 8.55\times10^{-26}$ A²/Hz (base shot noise $2qI_B = 8.32\times10^{-26}$ A²/Hz dominates; the load term $4kT/(\beta^2R_L)$ is $<1\%$ and negligible).

## Grading notes

+2: $\overline{v_i^2}/\Delta f$ between $1.8\times10^{-17}$ (load ignored) and $2.5\times10^{-17}$ V²/Hz (load included) with the $1/2g_m = 1$ kΩ term identified as dominant, and $\overline{i_i^2}/\Delta f$ ≈ $8.3$–$8.6\times10^{-26}$ A²/Hz (covering $2qI_B = 8.32\times10^{-26}$, transistor-only $8.49\times10^{-26}$, and with the load term $8.55\times10^{-26}$ A²/Hz). Giving $\overline{i_i^2}/\Delta f = 2qI_B = 8.3\times10^{-26}$ A²/Hz without the $2qI_C/\beta^2$ term (about 2%) is fully acceptable for +2 and is not an omission. A misprinted $g_m$ whose downstream values ($r_\pi$, gain, noise terms) are all correct is a typo, not the 0-level slip. +1: one slip in a minor term. 0: $g_m$ or $I_B$ wrong by a slip with the right structure. −2 (asserted as fact): $1/2g_m$ computed as 26 Ω (using 0.5 mA), $\overline{i_i^2}/\Delta f = 2qI_C$, or $r_\pi$ treated as a thermal noise source.
