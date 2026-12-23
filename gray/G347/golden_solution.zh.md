取 $R_E = 1$ kΩ：$\overline{v_i^2}/\Delta f \approx 4kT\left(r_b + \frac{1}{2g_m} + R_E\right) + 2qI_BR_E^2 = 4kT(1126\ \Omega) + 1.60\times10^{-18}\ \mathrm{V^2/Hz} \approx 2.03\times10^{-17}$ V²/Hz（$\approx 2.0\times10^{-17}$ V²/Hz，或 $4.5$ nV/√Hz），计入 10-kΩ 负载噪声后升至 $\approx 2.21\times10^{-17}$ V²/Hz，再计入相关性与精确增益则得 $2.27\times10^{-17}$ V²/Hz（$\approx 4.8$ nV/√Hz）；$\overline{i_i^2}/\Delta f = 2q\left(I_B + \frac{I_C}{\beta^2}\right) + \frac{4kT}{\beta^2 R_L} \approx 2qI_B = 1.60\times10^{-24}$ A²/Hz（$\approx 1.3$ pA/√Hz；精确值 $1.62\times10^{-24}$ A²/Hz）。

- $g_m = 19.23$ mS（$1/2g_m = 26\ \Omega$），$r_\pi = 5.2$ kΩ，$I_B = 5\ \mu$A；输入电阻 $r_b + r_\pi + (\beta+1)R_E = 106.3$ kΩ（$\approx 106$ kΩ）。
- 串联（发射极）反馈：将 $i_{ia}$ 经地节点拆分并对并联于 $R_E$ 的一支作诺顿-戴维南等效变换，在不计 $R_L$ 时精确得到 $v_i = v_{ia} + i_{ia}R_E - v_{RE}$ 与 $i_i = i_{ia}$；忽略 $v_{ia}$ 与 $i_{ia}$ 的相关性，得 $\overline{v_i^2}/\Delta f \approx \overline{v_{ia}^2}/\Delta f + (\overline{i_{ia}^2}/\Delta f)R_E^2 + 4kTR_E$、$\overline{i_i^2}/\Delta f = \overline{i_{ia}^2}/\Delta f$。
- 负载：精确增益 $|A_v| = \beta R_L / [r_b + r_\pi + (\beta+1)R_E] = 9.41$（近似值 $R_L/(R_E + 1/g_m) = 9.51$），因此 $R_L$ 贡献 $4kT R_L/A_v^2 = 4kT(113\ \Omega) = 1.88\times10^{-18}$ V²/Hz（用近似增益则为 $4kT(111\ \Omega) = 1.84\times10^{-18}$ V²/Hz，约为 $2.03\times10^{-17}$ V²/Hz 估算值的 9%）。
- $R_E$ 的热噪声（$4kTR_E = 1.66\times10^{-17}$ V²/Hz）是最大的单项（约占不计负载且忽略相关估算值的 82%，占精确总值的 73%）。

## 评分说明

+2：给出包含 $r_b$、$1/2g_m$、$R_E$ 及（可选）$(\overline{i_i^2}/\Delta f)R_E^2$ 或 $2qI_B(r_b+R_E)^2$ 项的表达式，数值 $\overline{v_i^2}/\Delta f$ 在 $1.85$–$2.4\times10^{-17}$ V²/Hz 之间（涵盖同时省略 $R_L$ 与 $2qI_BR_E^2$ 所得的 $1.87\times10^{-17}$ 至精确值 $2.27\times10^{-17}$ V²/Hz），且 $\overline{i_i^2}/\Delta f \approx 2qI_B \approx 1.6\times10^{-24}$ A²/Hz（$1.60$–$1.62\times10^{-24}$ A²/Hz）。计入或省略负载电阻项及较小的 $2qI_BR_E^2$ 项均可接受。+1：整体结构正确但某一项有失误。0：其余方法合理但漏掉 $R_E$ 的热噪声（仅得 $\approx 4kT\cdot126\ \Omega$）。−2（将错误结论当作确定结果）：声称 $R_E$ 会减小等效输入噪声电压（例如除以 $1+g_mR_E$）、把电流噪声源乘以 $(\beta+1)$，或取 $\overline{i_i^2}/\Delta f = 2qI_C$。
