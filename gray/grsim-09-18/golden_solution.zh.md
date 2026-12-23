新的补偿电容 $C' \approx 2.06\ \mathrm{pF}$（未舍入为 $2.0635\ \mathrm{pF}$）；压摆率 $\mathrm{SR}' \approx 9.7\ \mathrm{V/\mu s}$（未舍入为 $9.69\ \mathrm{V/\mu s}$），改善为原来的 $1 + g_{m1}R_E \approx 4.85$ 倍（未舍入为 $4.846$ 倍）。

- 原电路：$|I_{C1}| = I_{EE}/2 = 10\ \mu\mathrm{A}$，$g_{m1} = 10\ \mu\mathrm{A}/26\ \mathrm{mV} = 0.385\ \mathrm{mA/V}$（$0.3846\ \mathrm{mA/V}$），$\omega_u = g_{m1}/C = 3.85 \times 10^7\ \mathrm{rad/s}$（$f_u = 6.12\ \mathrm{MHz} \approx 6.1\ \mathrm{MHz}$），$\mathrm{SR} = I_{EE}/C = 2\ \mathrm{V/\mu s}$。
- 加发射极负反馈（每个发射极加入 $R_E = 10\ \mathrm{k\Omega}$）后：$G_{m1}' = g_{m1}/(1 + g_{m1}R_E) = 0.3846/(1 + 3.846) = 0.0794\ \mathrm{mA/V}$。
- 保持相同 $\omega_u$：$C' = G_{m1}'/\omega_u = C/(1 + g_{m1}R_E) = 10\ \mathrm{pF}/4.846 = 2.06\ \mathrm{pF}$（$2.0635\ \mathrm{pF}$）。
- 新压摆率：$\mathrm{SR}' = I_{EE}/C' = 20\ \mu\mathrm{A}/2.0635\ \mathrm{pF} = 9.69\ \mathrm{V/\mu s} \approx 9.7\ \mathrm{V/\mu s}$（$\times 4.85$）。
- SPICE 仿真检验（$\beta = 100$，$V_A = 130\ \mathrm{V}$，$I_S = 10^{-15}\ \mathrm{A}$，$V_T = 26\ \mathrm{mV}$）：取 $C' = 2.0635\ \mathrm{pF}$（$\approx 2.06\ \mathrm{pF}$）时，开环单位增益频率仍保持在 $f_u = 6.02\ \mathrm{MHz}$（与原电路的 $6.02\ \mathrm{MHz}$ 一致）；在单位增益跟随器中（将 $V_o$ 接回 $Q_1$ 基极，尽管 [图 1] 标有 $+$ 与 $-$，但相对 $V_o$ 而言 $Q_1$ 基极才是反相输入端，并在 $Q_2$ 基极施加 $\pm 10\ \mathrm{V}$ 阶跃），双向大阶跃压摆率由 $1.97\ \mathrm{V/\mu s}$ 提升至 $9.53\ \mathrm{V/\mu s}$（$\times 4.85$，因有限 $\beta$ 引起的基极电流而略低于手算值 $9.69\ \mathrm{V/\mu s}$ 约 $1.6\%$）。输入级的线性范围扩大到约 $\pm(I_{EE}R_E + 4V_T) \approx \pm 0.3\ \mathrm{V}$，因此在跟随器中压摆阶段结束得更早（在 $1.11\ \mu\mathrm{s}$ 时进入 $+5\ \mathrm{V}$ 的 $10\ \mathrm{mV}$ 以内，原电路需 $5.11\ \mu\mathrm{s}$），而线性建立时间常数（$\tau = 1/\omega_u \approx 26\ \mathrm{ns}$）不变。

## 评分说明

手算结果需满足：$C' \approx 2.06\ \mathrm{pF}$（$\pm 5\%$），改善倍数 $\approx 4.85\times$（$\pm 5\%$），$\mathrm{SR}' \approx 9.7\ \mathrm{V/\mu s}$（$\pm 5\%$）。正确的仿真应给出接近原设计的开环单位增益频率约 $6\ \mathrm{MHz}$（$\pm 10\%$），以及双向约 $9\text{–}10\ \mathrm{V/\mu s}$ 的大阶跃跟随器压摆率；仿真值略低于手算值（约 $1.6\%$）源于有限 $\beta$（$Q_1$–$Q_2$ 基极电流、$Q_3$–$Q_4$ 电流镜误差约 $2/\beta$ 以及 $Q_5$ 基极电流），并被 $Q_4$ 的厄利效应调制略微抵消（匹配的发射极电阻 $R_E$ 对称抬高公共发射极电位，并不会破坏电流镜平衡）。若仿真压摆率仍停留在约 $2\ \mathrm{V/\mu s}$，说明未减小补偿电容；若输出闩锁到电源轨，说明误将 $V_o$ 接回 $Q_2$ 基极构成正反馈而非接回 $Q_1$ 基极。
