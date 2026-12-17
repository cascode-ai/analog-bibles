# 标准答案 - A029

## 参考答案

$V_{T0} \approx 0.650$ V，$\gamma \approx 0.882\ \mathrm{V^{1/2}}$。

在 $T = 300$ K（$kT/q = 0.0259$ V，$n_i = 1.45\times10^{10}\ \mathrm{cm^{-3}}$，$\varepsilon_{Si} = 11.7\varepsilon_0$，$\varepsilon_{ox} = 3.9\varepsilon_0$）下：

- 费米势与功函数差：$\phi_F(\text{衬底}) = -V_t\ln(N_A/n_i) = -0.399$ V，$\phi_F(\text{栅}) = V_t\ln(N_D/n_i) = 0.527$ V，$\phi_{MS} = \phi_F(\text{衬底}) - \phi_F(\text{栅}) = -0.926$ V，$-2\phi_F(\text{衬底}) = 0.797$ V。
- 氧化层电容：$C_{ox} = \varepsilon_{ox}/t_{ox} = 1.727\times10^{-7}\ \mathrm{F/cm^2}$。
- 电荷项：$Q_{b0} = -\sqrt{2q\varepsilon_{Si}N_A|-2\phi_F(\text{衬底})|} = -1.36\times10^{-7}\ \mathrm{C/cm^2} \Rightarrow -Q_{b0}/C_{ox} = 0.788$ V；$Q_{ss} = qN_{ss} = 1.6\times10^{-9}\ \mathrm{C/cm^2} \Rightarrow Q_{ss}/C_{ox} = 0.0093$ V。
- 零偏阈值电压：$V_{T0} = \phi_{MS} - 2\phi_F(\text{衬底}) - Q_{b0}/C_{ox} - Q_{ss}/C_{ox} = -0.926 + 0.797 + 0.788 - 0.0093 = 0.650$ V。
- 体效应系数：$\gamma = \sqrt{2q\varepsilon_{Si}N_A}/C_{ox} = 1.523\times10^{-7}/1.727\times10^{-7} = 0.882\ \mathrm{V^{1/2}}$。

## 评分说明

+2：$V_{T0}$ = 0.63–0.67 V 且 $\gamma$ = 0.86–0.90 $\mathrm{V^{1/2}}$。+1：两者之一正确，另一个仅因单处笔误偏离（例如 $Q_{ss}$ 符号写反得出 0.668 V）。0：方法正确但两项均有计算错误，或仅算出正确的 $\gamma$。−2（作为事实断言）：$\phi_{MS}$ 或 $Q_{b0}$ 符号错误导致数值偏离超过 0.2 V（例如得出负的 $V_{T0}$），或在计算 $\gamma$ 时误用栅掺杂浓度代替 $N_A$。
