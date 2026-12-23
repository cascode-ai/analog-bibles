1 kHz 带宽内约为 $62.9\ \mu\mathrm{V}\ \mathrm{rms}$（$\approx 63\ \mu\mathrm{V}\ \mathrm{rms}$；白噪声点频谱密度 $\overline{v_{eq}^2}/\Delta f \approx 3.96\times 10^{-12}\ \mathrm{V^2/Hz}$，即 $1.99\ \mu\mathrm{V}/\sqrt{\mathrm{Hz}}$）。

- **偏置与本级噪声源**（正向放大区，理想无噪声尾电流源 $I_{EE}$ 对称分流且 $\alpha = \beta/(\beta+1) \approx 1$）：$I_C \approx I_{EE}/2 = 0.5\ \mu\mathrm{A}$，$I_B = I_C/\beta = 0.1\ \mathrm{nA}$，$g_m = I_C/(kT/q) \approx 19.2\ \mu\mathrm{A/V}$（$1/(2g_m) = 26\ \mathrm{k\Omega}$）。忽略闪烁噪声、电容效应以及 $I_C/\beta^2 = 20\ \mathrm{fA} \ll I_B$：
  $$\frac{\overline{v^2}}{\Delta f} = 2\cdot 4kT\left(r_b + \frac{1}{2g_m}\right) = 4kT(53\ \mathrm{k\Omega}) \approx 8.80\times 10^{-16}\ \mathrm{V^2/Hz}, \qquad \frac{\overline{i^2}}{\Delta f} \approx 2qI_B = 3.20\times 10^{-29}\ \mathrm{A^2/Hz},$$
  其中 $\overline{v^2}$ 与 $Q_1$ 基极串联，每个基极到地各有一个 $\overline{i^2}$。
- **折算到 $v_s$ 的总等效输入噪声谱密度**（对两基极处做诺顿–戴维南变换，与有限输入电阻 $r_\pi = \beta/g_m = 260\ \mathrm{M\Omega}$ 无关，并忽略微小的 $v$–$i$ 相关性）：
  $$\frac{\overline{v_{eq}^2}}{\Delta f} = 2\cdot 4kTR_S + 2\,\frac{\overline{i^2}}{\Delta f}R_S^2 + \frac{\overline{v^2}}{\Delta f} = 3.32\times 10^{-12} + 6.40\times 10^{-13} + 8.80\times 10^{-16} \approx 3.96\times 10^{-12}\ \mathrm{V^2/Hz}.$$
- **$\Delta f = 1\ \mathrm{kHz}$ 内的总噪声**：$\overline{v_{eq}^2} = (3.961\times 10^{-12}\ \mathrm{V^2/Hz})(10^3\ \mathrm{Hz}) \approx 3.96\times 10^{-9}\ \mathrm{V^2} \implies v_{eq,\mathrm{rms}} \approx 62.9\ \mu\mathrm{V}$（$\approx 63\ \mu\mathrm{V}$）。两个源电阻自身的热噪声占主导（$\approx 84\%$），两基极电流散粒噪声在 $R_S$ 上的贡献约占 $16\%$，本级 $\overline{v^2}$ 可忽略（$0.02\%$）。

## 评分说明

+2：给出 61–65 µV rms（标称值 $62.9\ \mu\mathrm{V}\ \mathrm{rms}$，$\approx 63\ \mu\mathrm{V}\ \mathrm{rms}$，或点频谱密度 $\approx 3.96\times 10^{-12}\ \mathrm{V^2/Hz}$ 在 $1\ \mathrm{kHz}$ 带宽内积分），且正确计入两个源电阻的热噪声（$2\cdot 4kTR_S$）与两个基极电流噪声在各自 $R_S$ 上的贡献（$2(\overline{i^2}/\Delta f)R_S^2$）；保留精确集电极散粒噪声相关项同样得 $62.9\ \mu\mathrm{V}\ \mathrm{rms}$，记 +2。+1：仅计入单个基极的电流噪声项（$\approx 60.3\ \mu\mathrm{V}\ \mathrm{rms}$），或模型正确但有轻微算术/舍入疏漏。0：仅计入单个 $R_S$ 的热噪声（$\approx 48.0\ \mu\mathrm{V}\ \mathrm{rms}$，若同时漏掉另一侧的 $R_S$ 与 $\overline{i^2}$ 则 $\approx 44.5\ \mu\mathrm{V}\ \mathrm{rms}$），或遗漏全部基极电流噪声项（$\approx 57.6\ \mu\mathrm{V}\ \mathrm{rms}$），但其余推导合理。−2（将错误结论当作确定结果）：未计入源电阻噪声而仅报告本级 $\overline{v^2}$（$\approx 0.94\ \mu\mathrm{V}\ \mathrm{rms}$），误按 $I_C$ 计算基极电流噪声或将其乘以 $\beta$，或因基本模型/偏置错误导致结果偏离超过 3 倍。
