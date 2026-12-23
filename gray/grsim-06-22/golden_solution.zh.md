手算设计（$L_{\text{eff}} = 1 - 2(0.09) = 0.82\ \mu\mathrm{m}$；n 沟道 $\lambda_n = 0.02/0.82 \approx 0.0244\ \mathrm{V}^{-1}$，p 沟道 $\lambda_p = 0.04/0.82 \approx 0.0488\ \mathrm{V}^{-1}$）：

由摆幅确定过驱动电压：
- 输出最高可升至 $V_{DD} - V_{SD4} - |V_{ov}|$，其中 $V_{SD4} = V_{DD} - V_{BIAS2} = |V_{ov}| + 0.1\ \mathrm{V}$；最低可降至 $-V_{SS} + (|V_{ov}| + 0.1\ \mathrm{V}) + |V_{ov}|$。
- 摆幅 $= 3.3 - 4|V_{ov}| - 0.2 \ge 2.5\ \mathrm{V}$，得 $|V_{ov}| \le 0.15\ \mathrm{V}$。对所有有源器件选取摆幅允许的最大过驱动电压 $|V_{ov}| = 0.15\ \mathrm{V}$，此时输出范围为 $\pm 1.25\ \mathrm{V}$（峰峰值 $2.50\ \mathrm{V}$）。

器件尺寸（$W/L_{\text{eff}} = 2I_D/(\mu C_{ox}V_{ov}^2)$，在 $L = 1\ \mu\mathrm{m}$ 时版图宽度 $W = 0.82\ \mu\mathrm{m} \times W/L_{\text{eff}}$）：
- $100\ \mu\mathrm{A}$ 的 n 沟道管：$W/L_{\text{eff}} = 45.8$，$W = 37.6\ \mu\mathrm{m}$（$M_{1A}$、$M_{2A}$、$M_{21}$、$M_{22}$、$M_{33}$、$M_{34}$）。
- $200\ \mu\mathrm{A}$ 的 n 沟道管：$W/L_{\text{eff}} = 91.6$，$W = 75.1\ \mu\mathrm{m}$（$M_{11}$、$M_{12}$、$M_{25}$）。
- $100\ \mu\mathrm{A}$ 的 p 沟道管：$W/L_{\text{eff}} = 137$，$W = 112.7\ \mu\mathrm{m}$（$M_1$、$M_2$、$M_3$、$M_4$、$M_{3A}$、$M_{4A}$、$M_{23}$、$M_{24}$、$M_{31}$、$M_{32}$）。
- $200\ \mu\mathrm{A}$ 的 p 沟道管：$W/L_{\text{eff}} = 275$，$W = 225.3\ \mu\mathrm{m}$（$M_5$、$M_{35}$）。
- 偏置电路（每条支路 $25\ \mu\mathrm{A}$）：n 沟道 $W/L_{\text{eff}} = 11.5$，$W = 9.39\ \mu\mathrm{m}$（$M_{101}$–$M_{104}$、$M_{109}$、$M_{110}$、$M_{113}$）；p 沟道 $W/L_{\text{eff}} = 34.3$，$W = 28.2\ \mu\mathrm{m}$（$M_{105}$、$M_{107}$、$M_{108}$、$M_{111}$、$M_{112}$）。

线性区（triode region）器件与偏置电压：
- 在 $M_{105}$ 以 $|V_{ov}| = 0.15\ \mathrm{V}$ 饱和且 $V_{SD106} = |V_{ov}| + 0.1 = 0.25\ \mathrm{V}$ 的条件下，忽略体效应可得 $\tfrac{1}{2}(W/L)_{105}V_{ov}^2 = (W/L)_{106}\left(V_{ov}V_{DS} + \tfrac{1}{2}V_{DS}^2\right)$，因此 $(W/L)_{106}/(W/L)_{105} = 0.164$，手算估算 $(W/L)_{106} \approx 5.6$（$W_{106} \approx 4.61\ \mu\mathrm{m}$）、$(W/L)_{114} \approx 1.9$（$W_{114} \approx 1.54\ \mu\mathrm{m}$）。
- 在 SPICE 中（$\gamma = 0.25\ \mathrm{V}^{1/2}$，$2\phi_F = 0.66\ \mathrm{V}$），$M_{105}$ 和 $M_{113}$ 的体效应（$|V_{SB}| = 0.25\ \mathrm{V}$，$\Delta|V_t| \approx 35\ \mathrm{mV}$）增大了 $M_{106}$ 和 $M_{114}$ 的过驱动电压，使所需宽度比降至 $0.145$：$W_{106} = 4.08\ \mu\mathrm{m}$（$(W/L_{\text{eff}})_{106} = 4.98$），$W_{114} = 1.36\ \mu\mathrm{m}$（$(W/L_{\text{eff}})_{114} = 1.66$）。
- 偏置电压：$V_{BIAS1} = V_{DD} - 0.85 = +0.80\ \mathrm{V}$，$V_{BIAS2} = V_{DD} - 0.25 = +1.40\ \mathrm{V}$，$V_{BIAS3} = -V_{SS} + 0.25 = -1.40\ \mathrm{V}$，$V_{BIAS4} = -V_{SS} + 0.85 = -0.80\ \mathrm{V}$。

增益（手算估算与 SPICE 验证）：
- $G_m = g_{m1} = 1.33\ \mathrm{mS}$；$r_{on}(100\ \mu\mathrm{A}) = 410\ \mathrm{k}\Omega$，$r_{op}(100\ \mu\mathrm{A}) = 205\ \mathrm{k}\Omega$，$r_{on}(200\ \mu\mathrm{A}) = 205\ \mathrm{k}\Omega$。
- 辅助放大器（auxiliary amplifier）增益 $A_1 \approx A_2 \approx g_m(r_{on}\parallel r_{op}) \approx 1.33\ \mathrm{mS}\times 137\ \mathrm{k}\Omega \approx 182$。
- $R_{up} \approx (A_1+1)g_{m4A}r_{o4A}r_{o4} \approx 183\times 56.0\ \mathrm{M}\Omega \approx 10.3\ \mathrm{G}\Omega$，类似地 $R_{down} \approx (A_2+1)g_{m2A}r_{o2A}(r_{o2}\parallel r_{o12}) \approx 10.3\ \mathrm{G}\Omega$，故 $R_{out} \approx 5.1\ \mathrm{G}\Omega$。
- 手算直流增益：$A_v \approx 1.33\ \mathrm{mS}\times 5.13\ \mathrm{G}\Omega \approx 6.8\times 10^6$（$137\ \mathrm{dB}$），而没有有源共源共栅时约为 $3.7\times 10^4$（$91\ \mathrm{dB}$）。
- 空载 SPICE 开环直流增益（采用交流阻抗 $\gg R_{out}$ 的直流反馈环路）：$A_v = 8.22\times 10^6$（$138.3\ \mathrm{dB}$），$R_{out} = 5.86\ \mathrm{G}\Omega$，$A_1 = 187$，$A_2 = 181$（略高于手算值，源于沟道长度调制对 $g_{m1}, r_o$ 的影响以及 $M_{2A}, M_{4A}$ 的体跨导 $g_{mb}$）。$M_{2A}$、$M_{4A}$ 保持饱和的输出范围为 $-1.25\ \mathrm{V}$ 至 $+1.25\ \mathrm{V}$（峰峰值 $2.50\ \mathrm{V}$）。

$A_1$/$A_2$ 输入对（$M_{22}$ 与 $M_{32}$）的裕量分析：
- $A_1$ 的输入端位于 $V_{BIAS2} = V_{DD} - 0.25\ \mathrm{V}$，其输出（$M_{4A}$ 的栅极）低一个 $V_{SG4A}$，因此 $V_{GD22} = |V_{tp4A}| + |V_{ov4A}| \approx 0.735 + 0.144 = 0.879\ \mathrm{V}$（计入 $M_{4A}$ 的体效应）。$M_{22}$ 之所以保持饱和，只是因为其较大的 $V_{SB} \approx 2.00\ \mathrm{V}$ 使 $V_{tn22}$ 升高到约 $0.904\ \mathrm{V}$，在 SPICE 中留出 $V_{DS22} - V_{ov22} = V_{tn22} - |V_{tp4A}| - |V_{ov4A}| \approx 23\text{–}26\ \mathrm{mV}$ 的饱和裕量（若忽略体效应，手算分析会把 $M_{22}$ 置于线性区）。$A_2$ 中的 $M_{32}$ 是 p 沟道镜像对称情形（裕量约 $23\text{–}25\ \mathrm{mV}$）。
- 因此，在摆幅限制下的 $|V_{ov}| = 0.15\ \mathrm{V}$ 处，除 $M_{22}$ 和 $M_{32}$ 外所有有源晶体管都满足 $100\ \mathrm{mV}$ 裕量。由于两者的裕量为 $V_{tn22} - |V_{tp4A}| - |V_{ov}|$，若要在过驱动电压相等的前提下使全部 43 只工作在有源区的晶体管同时严格满足 $\ge 100\ \mathrm{mV}$ 裕量，需将 $|V_{ov}|$ 降低至 $\le 0.089\ \mathrm{V}$（例如取 $|V_{ov}| = 0.08\ \mathrm{V}$，可得 $M_{22}/M_{32}$ 裕量约 $111\ \mathrm{mV}$、输出摆幅 $2.78\ \mathrm{V}$，但代价是器件宽度增大约 $3.5$ 倍且更接近中/弱反型区）。

取 $V_{t0} = 0.6\ \mathrm{V}$（n 沟道）/ $-0.8\ \mathrm{V}$（p 沟道）时：
- $M_{22}$ 的栅漏电压升至 $|V_{tp4A}| + |V_{ov4A}| \approx 0.97\ \mathrm{V}$（忽略 $M_{4A}$ 体效应约 $0.95\ \mathrm{V}$），而计入体效应后其阈值降至 $V_{tn22} \approx 0.81\ \mathrm{V}$。**$M_{22}$** 被推入深度线性区（$V_{DS22} = 0.061\ \mathrm{V} < V_{DS,sat22} = 0.221\ \mathrm{V}$）；而 $M_{21}$ 因二极管连接的 $M_{23}$ 使其漏极电位更高，仍处于饱和区（$V_{DS21} = 0.264\ \mathrm{V} > 0.151\ \mathrm{V}$）。
- $A_1$ 的增益从 $187$ 崩溃至 $0.38$，$V_{SD3}/V_{SD4}$ 从 $0.248\ \mathrm{V}$ 降至 $0.180\ \mathrm{V}$，$M_{3A}/M_{4A}$ 的增益提升（gain boosting）作用丧失。
- 运放开环直流增益大约下降 $61$ 倍（$35.7\ \mathrm{dB}$），从 $8.22\times 10^6$（$138.3\ \mathrm{dB}$）降至 $1.34\times 10^5$（$102.6\ \mathrm{dB}$），由退化后的 p 侧共源共栅输出电阻 $R_{up} \approx [(1+A_1)g_{m4A} + g_{mb4A}]r_{o4A}r_{o4} \approx 96\ \mathrm{M}\Omega$ 决定（当 $A_1 \ll 1$ 时约为 $g_{m1}g_{m4A}r_{o4A}r_{o4} \sim 10^5$）。$A_2$ 一侧实际上有所改善（$M_{32}$ 的栅漏电压降至约 $0.78\ \mathrm{V}$，远低于 $|V_{tp32}| \approx 1.00\ \mathrm{V}$，裕量升至 $216\ \mathrm{mV}$），但 $R_{out} = R_{up}\parallel R_{down}$ 受较弱的 p 侧限制。

## 评分说明

正确的 SPICE 验证（测试电路的交流反馈阻抗须 $\gg R_{out}$，避免负载效应）应显示：
- 在 $V_{t0} = \pm 0.7\ \mathrm{V}$、$\gamma = 0.25\ \mathrm{V}^{1/2}$ 且 $|V_{ov}| = 0.15\ \mathrm{V}$ 时：微调 $W_{106} \approx 4.08\ \mu\mathrm{m}$、$W_{114} \approx 1.36\ \mu\mathrm{m}$（约为 $W_{105}$、$W_{113}$ 的 $0.145$ 倍；手算比值为 $0.164$）后，除 $M_{106}/M_{114}$ 外所有晶体管处于饱和区，除 $M_{22}/M_{32}$ 外处处满足 $\ge 100\ \mathrm{mV}$ 裕量（$M_{22}/M_{32}$ 裕量约 $20\text{–}30\ \mathrm{mV}$，如实报告该结果即为正确），峰峰值输出摆幅 $\ge 2.5\ \mathrm{V}$，空载开环直流增益约 $7\text{–}9\times 10^6$（约 $137\text{–}138\ \mathrm{dB}$）。若采用更小的统一过驱动电压（$|V_{ov}| \le 0.089\ \mathrm{V}$）以使 $M_{22}/M_{32}$ 也严格满足 $100\ \mathrm{mV}$ 裕量（从而得到更大摆幅与相应更高的直流增益），同样完全可接受。
- 在 $V_{t0} = 0.6\ \mathrm{V} / -0.8\ \mathrm{V}$ 时：增益大幅下降（近两个数量级，$|V_{ov}| = 0.15\ \mathrm{V}$ 时约降 $60$ 倍至约 $1.3\times 10^5$），并归因于 $A_1$ 中的 $M_{22}$ 进入线性区导致 $A_1$ 增益崩溃、p 侧共源共栅失去增益提升作用。

分档标准：
- `+2`：器件尺寸与 $|V_{ov}| = 0.15\ \mathrm{V}$（或合理的更小统一过驱动 $|V_{ov}| \le 0.089\ \mathrm{V}$）及给定电流一致，SPICE 正确微调 $W_{106}$ 和 $W_{114}$，空载开环增益量级正确（$|V_{ov}| = 0.15\ \mathrm{V}$ 时约 $8\times 10^6$），且正确指出阈值偏移下是 $A_1$ 中的 $M_{22}$ 进入线性区导致增益骤降。
- `+1`：设计与 SPICE 尺寸正确，但对阈值变化的解释笼统（例如仅称“裕量减小”）而未定位到 $A_1$ 的 $M_{22}$ 进入线性区；或测试电路对 $\mathrm{G}\Omega$ 级输出端产生了一定负载效应，但仍正确反映增益崩溃机制。
- `0`：过驱动电压选择有误（例如取 $0.2\ \mathrm{V}$，在保留 $100\ \mathrm{mV}$ 裕量时违背 $2.5\ \mathrm{V}$ 摆幅要求）或缺少 SPICE 验证/微调，但其余手算分析与阈值偏移机制基本自洽。
- `-1`：尺寸/偏置设计或阈值偏移分析中存在重大错误（例如判错失效的辅助放大器，或多条支路电流/尺寸算错）。
- `-2`：器件尺寸与电流/过驱动严重矛盾（相差很大倍数），或声称换用新阈值后增益不变甚至增大。
