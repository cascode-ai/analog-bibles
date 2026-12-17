当 $V_{SB} = 2\ \mathrm{V}$ 时，$V_T \approx 0.763\ \mathrm{V}$（室温 $T = 300\ \mathrm{K}$ 下 $V_{T0} \approx 0.306\ \mathrm{V}$，$\gamma \approx 0.578\ \mathrm{V^{1/2}}$）。

- 费米势与功函数差（$V_t = 0.0259\ \mathrm{V}$，$n_i = 1.45\times10^{10}\ \mathrm{cm^{-3}}$）：$\phi_F(\text{衬底}) = -V_t\ln(N_A/n_i) = -0.377\ \mathrm{V}$（$2|\phi_F| = 0.753\ \mathrm{V}$），$\phi_F(\text{栅}) = V_t\ln(N_D/n_i) = 0.563\ \mathrm{V}$，故 $\phi_{MS} = \phi_F(\text{衬底}) - \phi_F(\text{栅}) = -0.940\ \mathrm{V}$。
- 氧化层电容：$C_{ox} = \varepsilon_{ox}/t_{ox} = 3.9(8.854\times10^{-14})/(200\times10^{-8}) = 1.727\times10^{-7}\ \mathrm{F/cm^2}$。
- 电荷项（$\varepsilon_{Si} = 11.7\varepsilon_0 = 1.036\times10^{-12}\ \mathrm{F/cm}$，$q = 1.6\times10^{-19}\ \mathrm{C}$）：$Q_{b0} = -\sqrt{2q\varepsilon_{Si}N_A(2|\phi_F|)} = -8.66\times10^{-8}\ \mathrm{C/cm^2}$ $\Rightarrow -Q_{b0}/C_{ox} = 0.501\ \mathrm{V}$；$Q_{ss}/C_{ox} = qN_{ss}/C_{ox} = 1.6\times10^{-9}/(1.727\times10^{-7}) = 0.0093\ \mathrm{V}$。
- 零偏阈值与体效应系数：$V_{T0} = \phi_{MS} - 2\phi_F - Q_{b0}/C_{ox} - Q_{ss}/C_{ox} = -0.9397 + 0.7533 + 0.5013 - 0.0093 = 0.306\ \mathrm{V}$；$\gamma = \sqrt{2q\varepsilon_{Si}N_A}/C_{ox} = 0.578\ \mathrm{V^{1/2}}$。
- $V_{SB} = 2\ \mathrm{V}$ 时的阈值：$V_T = V_{T0} + \gamma\left(\sqrt{2|\phi_F| + V_{SB}} - \sqrt{2|\phi_F|}\right) = 0.306 + 0.578\left(\sqrt{2.753} - \sqrt{0.753}\right) = 0.306 + 0.457 = 0.763\ \mathrm{V}$。

## 评分说明

+2：得出 $V_T = 0.74\text{–}0.78\ \mathrm{V}$，且 $V_{T0} \approx 0.31\ \mathrm{V}$、$\gamma \approx 0.58\ \mathrm{V^{1/2}}$（或采用直接计算总耗尽电荷增量的等价方法）。+1：方法正确，但有一处小疏漏导致 $V_T$ 偏差小于约 $0.05\ \mathrm{V}$（例如 $Q_{ss}$ 项符号写反）。0：$V_{T0}$ 与 $\gamma$ 正确但体效应步骤错误，或体效应计算正确但 $V_{T0}$ 严重错误。−2（作为事实断言）：把 $V_{SB}$ 当成降低 $V_T$、用 $|\phi_{MS}| = 0.94\ \mathrm{V}$（得 $0.736\ \mathrm{V}$）或 $|\phi_F|$ 代替 $2|\phi_F|$，或因 $\phi_{MS}$、$Q_{b0}$ 符号错误导致结果偏差超过 $0.1\ \mathrm{V}$。
