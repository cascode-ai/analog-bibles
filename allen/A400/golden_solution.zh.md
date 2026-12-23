$\tau_L \approx 0.0496\ \mathrm{ns}$（$\approx 0.050\ \mathrm{ns}$）。记 $x = \Delta V_i/(V_{OH}-V_{OL})$：
- $\Delta V_i = 0.01(V_{OH}-V_{OL})$（$x = 0.01$）时：达到满摆幅的时间 $t = 0.229\ \mathrm{ns}$（$\approx 0.23\ \mathrm{ns}$）；传播延迟 $t_p = 0.194\ \mathrm{ns}$。
- $\Delta V_i = 0.1(V_{OH}-V_{OL})$（$x = 0.1$）时：达到满摆幅的时间 $t = 0.114\ \mathrm{ns}$；传播延迟 $t_p = 0.0799\ \mathrm{ns}$（$\approx 0.080\ \mathrm{ns}$）。

关键中间结果（采用未舍入中间值计算）：
- 在平衡工作点（$v_{o1} = v_{o2}$）处，两只 NMOS 管均工作在饱和区且 $I_D = 50\ \mu\mathrm{A}$：$g_m = \sqrt{2K'_N(W/L)I_D} = \sqrt{2(110)(10)(50)}\ \mu\mathrm{S} = 331.7\ \mu\mathrm{S} \approx 332\ \mu\mathrm{S}$；$R = r_{ds} = 1/(\lambda_N I_D) = 1/(0.04\ \mathrm{V^{-1}}\cdot 50\ \mu\mathrm{A}) = 500\ \mathrm{k\Omega}$，因此 $g_mR = 165.8 \approx 166 \gg 1$。
- 节点电容：$C \approx \tfrac{2}{3}WLC_{ox} = \tfrac{2}{3}(10\ \mu\mathrm{m})(1\ \mu\mathrm{m})(24.7\times10^{-4}\ \mathrm{F/m^2}) = 16.47\ \mathrm{fF} \approx 16.5\ \mathrm{fF}$。
- 锁存时间常数：$\tau_L \approx C/g_m = 16.47\ \mathrm{fF}/331.7\ \mu\mathrm{S} = 0.04965\ \mathrm{ns} \approx 0.0496\ \mathrm{ns}$（若保留有限的 $-1/R$ 项，则 $\tau_L = C/(g_m - 1/R) = 0.04995\ \mathrm{ns} \approx 0.0500\ \mathrm{ns}$，对应四个时间为 $0.230$、$0.195$、$0.115$ 与 $0.0804\ \mathrm{ns}$，差异仅 $0.6\%$）。
- 满摆幅（$\Delta V_{out} = V_{OH}-V_{OL}$）：$t = \tau_L\ln(1/x)$，分别得 $\tau_L\ln 100 = 4.605\,\tau_L = 0.229\ \mathrm{ns}$ 和 $\tau_L\ln 10 = 2.303\,\tau_L = 0.114\ \mathrm{ns}$。
- 传播延迟（$\Delta V_{out} = 0.5(V_{OH}-V_{OL})$）：$t_p = \tau_L\ln(0.5/x)$，分别得 $\tau_L\ln 50 = 3.912\,\tau_L = 0.194\ \mathrm{ns}$ 和 $\tau_L\ln 5 = 1.609\,\tau_L = 0.0799\ \mathrm{ns}$。

## 评分说明

+2：$\tau_L \approx 0.0496\text{–}0.050\ \mathrm{ns}$（$\pm 5\%$ 以内，接受 $C/g_m = 0.0496\ \mathrm{ns}$、未近似的 $C/(g_m - 1/R) = 0.0500\ \mathrm{ns}$ 或 $0.67\,WLC_{ox}/g_m = 0.0499\ \mathrm{ns}$），且四个时间均在 $\pm 5\%$ 以内（$0.229$、$0.194$、$0.114$、$0.080\ \mathrm{ns}$，或保留 $1/R$ / 采用舍入值 $\tau_L = 0.050\ \mathrm{ns}$ 时的 $0.230$、$0.195$、$0.115$、$0.080\ \mathrm{ns}$）。+1：再生模型与 $\tau_L$ 正确，但仅求对传播延迟而遗漏满摆幅时间（或反之），或存在一处轻微参数/系数疏漏并一致代入后续计算（例如漏掉 $C_{gs}$ 中的 $2/3$ 因子得 $\tau_L \approx 0.0745\ \mathrm{ns}$，或单次算术笔误）。0：指数再生公式 $t = \tau_L\ln(\Delta V_{out}/\Delta V_i)$ 正确，但 $\tau_L$ 中存在明显参数或单位换算错误并一致传递到结果（例如漏掉 $g_m$ 中的因子 $2$、代入错误偏置电流，或量级/词头换算错位如将 $0.0496\ \mathrm{ns}$ 误算为 $49.6\ \mathrm{ns}$）。−2（作为事实断言）：对正反馈锁存器使用指数衰减模型、将 $\tau_L$ 取为 $RC$（$\approx 8.2\ \mathrm{ns}$）、声称强反型下 $\tau_L$ 按 $1/I_D$ 缩放或随偏置电流增大而增大，或因电路模型错误（而非单纯单位换算笔误）导致时间结果偏差数个数量级。
