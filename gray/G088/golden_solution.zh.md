# 参考答案 - G088

$R_o \approx 25\ \mathrm{M\Omega}$，$v_o/v_i \approx +2.3\times10^4$。

- **偏置与饱和区检验**：每个晶体管流过 $I_D = I_{TAIL}/2 = 50\ \mu\mathrm{A}$。采用题给工艺参数（$k'_n = 127\ \mu\mathrm{A/V^2}$，$k'_p = 57.6\ \mu\mathrm{A/V^2}$，$L_{\text{eff},n} = 0.76\ \mu\mathrm{m}$，$L_{\text{eff},p} = 0.64\ \mu\mathrm{m}$，$\lambda_n = 0.105\ \mathrm{V^{-1}}$，$\lambda_p = 0.0625\ \mathrm{V^{-1}}$）并保留未舍入中间值：
  - n 沟道（$M_1$–$M_4$）：$W_n/L_{\text{eff},n} = 65.79$，$V_{ov,n} = 0.109\ \mathrm{V}$，$g_{mn} = 0.914\ \mathrm{mS}$，$r_{on} = 190.5\ \mathrm{k\Omega}$，$g_{mn}r_{on} = 174.1$。由 $V_{GS3,4} = V_{tn} + V_{ov,n} = 0.809\ \mathrm{V}$，1.3 V 电池使 $V_{DS1,2} = 1.3 - 0.809 = 0.491\ \mathrm{V} > V_{ov,n}$，保证 $M_1$、$M_2$ 处于饱和区（电源电压余量充足时其余各管亦均工作在饱和区）。
  - p 沟道（$M_5$–$M_8$）：$W_p/L_{\text{eff},p} = 156.25$，$V_{ov,p} = 0.105\ \mathrm{V}$，$g_{mp} = 0.949\ \mathrm{mS}$，$r_{op} = 320\ \mathrm{k\Omega}$，$g_{mp}r_{op} = 303.6$。
- **向下看进 $M_4$ 的电阻**：由于尾电流源理想（$i_{d1} + i_{d2} = 0$，$i_{d3} = i_{d1} = -i_{d2} = -i_{d4}$），且匹配的 NMOS 四管组（$M_1$–$M_4$）忽略体效应，其差模电流方程中尾节点电压 $v_s$ 与共源共栅管公共栅极电压 $v_{g34} = v_s$ 完全抵消，故 1.3 V 电池接法给出的 $R_o$ 与 $v_o/v_i$ 和共源共栅管栅极交流接地时完全相同。与不加共源共栅的有源负载级相同，流入 $M_2$ 的测试电流经 $M_1$、$M_3$ 后由 $M_5$–$M_8$ 镜像回输出端，抵消了 $M_1$ 源极电阻使 $r_{o2}$ 加倍的效应：
  $$R_{\text{down}} \approx r_{o4}(1 + g_{m4}r_{o2}) + r_{o2} \approx 33.5\ \mathrm{M\Omega}.$$
- **向上看进 $M_6$ 的电阻**：$M_5$–$M_8$ 构成共源共栅电流镜，其中 $M_7$、$M_5$ 为二极管连接，故
  $$R_{\text{up}} \approx r_{o6}(1 + g_{m6}r_{o8}) + r_{o8} \approx 97.8\ \mathrm{M\Omega}.$$
- **输出电阻与电压增益**：
  $$R_o = R_{\text{down}}\,\|\,R_{\text{up}} \approx 25.0\ \mathrm{M\Omega}\quad(\text{完整节点解：}24.98\ \mathrm{M\Omega}),$$
  $$\frac{v_o}{v_i} \approx g_{m1}R_o \approx (0.914\ \mathrm{mS})(24.98\ \mathrm{M\Omega}) \approx +2.28\times10^4\quad(\text{完整节点解：}+2.27\times10^4).$$
- *（工艺参数舍入说明：若直接用未舍入的 $k'_n = \mu_n\varepsilon_{ox}/t_{ox} = 126.6\ \mu\mathrm{A/V^2}$、$k'_p = 57.55\ \mu\mathrm{A/V^2}$ 及 $\lambda_n = 0.08/0.76 = 0.1053\ \mathrm{V^{-1}}$ 计算，则 $g_{mn} = 0.913\ \mathrm{mS}$、$r_{on} = 190\ \mathrm{k\Omega}$、$g_{mp} = 0.948\ \mathrm{mS}$、$r_{op} = 320\ \mathrm{k\Omega}$，$R_{\text{down}} = 33.3\ \mathrm{M\Omega}$，$R_{\text{up}} = 97.7\ \mathrm{M\Omega}$，$R_o = 24.9\ \mathrm{M\Omega}$，$v_o/v_i \approx +2.27\times10^4$（完整节点解 $+2.26\times10^4$）；两种口径均得到 $R_o \approx 25\ \mathrm{M\Omega}$、$v_o/v_i \approx +2.3\times10^4$。）*

## 评分说明

+2：$R_o$ 在 22–28 MΩ 内且增益在 $+(2.0\text{–}2.55)\times10^4$ 内，上下两支路均正确按共源共栅计算（$g_mr_o^2$ 量级电阻；略去 $+r_o$ 项，或采用题给 $k'$、$\lambda$ 抑或未舍入的 $\mu C_{ox}$ 与 $(dX_d/dV_{DS})/L_{\text{eff}}$ 均可）。+1：共源共栅结构与电流镜抵消分析正确，但存在一处轻微失误（如符号错误，或其中一半电阻有轻度算术/舍入偏差）导致一项结果略超出 +2 范围。0：将 $M_2$ 等效电阻加倍而未计入电流镜抵消（$R_{\text{down}} \approx 66\text{–}67\ \mathrm{M\Omega}$，$R_o \approx 39\text{–}40\ \mathrm{M\Omega}$，增益 $\approx 3.6\times10^4$），或 $R_o$ 正确而缺失增益，或在其余共源共栅分析正确的情况下用画图沟长 $L = 1\ \mu\mathrm{m}$ 而非 $L_{\text{eff}}$ 计算 $g_m$（$R_o \approx 21.2\text{–}21.3\ \mathrm{M\Omega}$，增益 $\approx 1.69\text{–}1.70\times10^4$），无论是否同时附带了按 $L_{\text{eff}}$ 计算的条件性备选结果。-2（作为事实断言）：给出无共源共栅的结果（$R_o = r_{on}\|r_{op} \approx 119\ \mathrm{k\Omega}$，增益 $\approx 109$），将增益误算为 $g_mR_o/2$，或仅取上半支路或下半支路作为输出电阻。
