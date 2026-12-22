$\overline{v_i^2}/\Delta f = 4kT\left(r_b + \frac{1}{2g_m}\right) + \frac{4kT}{g_m^2R_L} = 4kT(100 + 1000 + 400)\ \Omega = 2.49\times10^{-17}\ \mathrm{V^2/Hz} \approx 2.5\times10^{-17}$ V²/Hz（≈ 5.0 nV/√Hz；不计负载项时为 $1.83\times10^{-17}$ V²/Hz）；$\overline{i_i^2}/\Delta f = 2q\left(I_B + \frac{I_C}{\beta^2}\right) + \frac{4kT}{\beta^2R_L} \approx 8.55\times10^{-26}$ A²/Hz（不计可忽略的负载项时为 $8.49\times10^{-26}\ \mathrm{A^2/Hz} \approx 8.5\times10^{-26}$ A²/Hz；≈ 0.29 pA/√Hz）。

- $g_m = 0.5$ mS（$1/2g_m = 1$ kΩ），$r_\pi = 100$ kΩ（它决定了输入电阻 $r_b + r_\pi \approx 100$ kΩ），$I_B = 0.26\ \mu$A。
- 增益较低（$g_mR_L = 5$），使 10-kΩ 负载的噪声不可忽略：$4kT R_L/25 = 4kT\cdot400\ \Omega$（$6.64\times10^{-18}$ V²/Hz，占 $\overline{v_i^2}/\Delta f$ 的 27%）。
- $\overline{i_i^2}/\Delta f = 2q(0.26\ \mu\mathrm{A} + 5.2\ \mathrm{nA}) + 6.64\times10^{-28}\ \mathrm{A^2/Hz} = 8.55\times10^{-26}$ A²/Hz（基极散粒噪声 $2qI_B = 8.32\times10^{-26}$ A²/Hz 占主导；负载项 $4kT/(\beta^2R_L)$ 不足 1%，可忽略）。

## 评分说明

+2：$\overline{v_i^2}/\Delta f$ 在 $1.8\times10^{-17}$（不计负载）至 $2.5\times10^{-17}$ V²/Hz（计入负载）之间，且指出 $1/2g_m = 1$ kΩ 项占主导；$\overline{i_i^2}/\Delta f$ 约在 $8.3$–$8.6\times10^{-26}$ A²/Hz 之间（涵盖仅计 $2qI_B = 8.32\times10^{-26}$、仅计晶体管项 $8.49\times10^{-26}$ 及计入负载项 $8.55\times10^{-26}$ A²/Hz）。给出 $\overline{i_i^2}/\Delta f = 2qI_B = 8.3\times10^{-26}$ A²/Hz 而省略 $2qI_C/\beta^2$ 项（约 2%）完全可给 +2，不视为遗漏。若 $g_m$ 笔误写错但下游各量（$r_\pi$、增益、各项噪声）均正确，视为笔误而不按 0 分档处理。+1：某个次要项有一处失误。0：思路结构正确但 $g_m$ 或 $I_B$ 因疏漏算错。−2（将错误结论当作确定结果）：把 $1/2g_m$ 算成 26 Ω（沿用了 0.5 mA）、取 $\overline{i_i^2}/\Delta f = 2qI_C$，或把 $r_\pi$ 当作热噪声源。
