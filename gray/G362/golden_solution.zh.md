在 500 Hz 处：$R_{S(\text{opt})} \approx 215\ \Omega$，$F_{\text{opt}} \approx 1.99$，即 $\approx 3.0\ \text{dB}$（按噪声发生器互不相关的标准分析）。若保留相关性以及 $r_b$ 中的闪烁基极电流噪声，则得到 $R_{S(\text{opt})} \approx 238\ \Omega$ 和 $F_{\text{opt}} \approx 2.59$（$\approx 4.1\ \text{dB}$）。

- 由 $I_B = I_C/\beta_F = 40\ \mu\text{A}$、$g_m = I_C/(kT/q) = 76.9\ \text{mS}$（$1/(2g_m) = 6.5\ \Omega$），在 500 Hz 处基极电流噪声谱密度为 $\overline{i_b^2}/\Delta f = 2qI_B(1 + 1000/500) = 3\cdot 2qI_B = 3.84\times 10^{-23}\ \text{A}^2/\text{Hz}$。
- 在不相关噪声发生器的标准模型中，$\overline{i_i^2}/\Delta f = 3\cdot 2qI_C/\beta_F = 3.84\times 10^{-23}\ \text{A}^2/\text{Hz}$，而 $\overline{v_i^2}/\Delta f = 4kT(r_b + 1/(2g_m)) = 1.77\times 10^{-18}\ \text{V}^2/\text{Hz}$ 保持不变。
- $R_{S(\text{opt})} = \sqrt{\overline{v_i^2}/\overline{i_i^2}} \approx 215\ \Omega$（等价于 $372/\sqrt{3}\ \Omega$，其中 $372\ \Omega$ 为无闪烁噪声时的 $(\sqrt{\beta_F}/g_m)\sqrt{1+2g_mr_b}$）。
- $F_{\text{opt}} = 1 + 2\sqrt{\overline{v_i^2}\,\overline{i_i^2}}/(4kT\,\Delta f) \approx 1.99$（等价于 $1 + \sqrt{3}\times 0.572$），对应 $2.99\ \text{dB} \approx 3.0\ \text{dB}$（无闪烁噪声时为 $1.97\ \text{dB}$）。

## 评分说明

+2：得到 $\approx 215\ \Omega$ / $\approx 3.0\ \text{dB}$（标准方法）或 $\approx 238\ \Omega$ / $\approx 4.1\ \text{dB}$（计入相关性且闪烁噪声也流经 $r_b$），并正确给出 500 Hz 处基极电流噪声增大为 3 倍。+1：因子 3 正确，但两个结果中有一项计算笔误，或未换算为 dB。0：将闪烁噪声倍增因子误取为 2（仅取 $f_c/f$）或 1.5，其余方法正确。−2（作为事实断言）：将闪烁噪声作为集电极 $1/f$ 项放入 $\overline{v_i^2}$、断言噪声系数与频率无关，或认为闪烁噪声会使 $R_{S(\text{opt})}$ 增大。
