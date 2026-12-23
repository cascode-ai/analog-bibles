压摆率 $\approx 333$ V/μs（采用标准波特渐近线结果 $C_L = 1.5$ pF 时）；若采用精确双极点穿越条件对应的 $C_L = g_{m1}/(\sqrt{2}\,|p_2|) \approx 1.06$ pF（未舍入为 $1.0607$ pF），则 $\approx 471$ V/μs。

- 45° 相位裕度设计（$a_0 \gg 1$）：按渐近线条件 $\omega_u \approx g_{m1}/C_L = |p_2|$ 得 $C_L = g_{m1}/|p_2| = 1.5$ pF；计入 $p_2$ 在 $\omega = |p_2|$ 处的 $1/\sqrt{2}$ 幅度衰减则得 $C_L = g_{m1}/(\sqrt{2}\,|p_2|) \approx 1.061$ pF。
- 在单位增益负反馈下发生压摆时，输入差分对一侧截止，全部尾电流 $I_{\text{TAIL}}$ 对 $C_L$ 充放电（$M_1$ 截止时经 $M_2$–$M_{2A}$ 从输出端抽出；$M_2$ 截止时经 $M_1$–$M_{1A}$ 与电流镜 $M_{3A}$–$M_3$–$M_4$–$M_{4A}$ 向输出端注入），上升与下降方向对称：
  - 渐近线 $C_L = 1.5$ pF：$|dV_o/dt|_{\max} = I_{\text{TAIL}}/C_L = 0.5\ \mathrm{mA}/1.5\ \mathrm{pF} \approx 333$ V/μs。
  - 精确穿越 $C_L = 1.5/\sqrt{2}\ \mathrm{pF} \approx 1.0607$ pF：$|dV_o/dt|_{\max} = I_{\text{TAIL}}/C_L = \sqrt{2}\,I_{\text{TAIL}}|p_2|/g_{m1} \approx 471$ V/μs。

## 评分说明

+2：$\mathrm{SR} = I_{\text{TAIL}}/C_L \approx 333$ V/μs（对应 $C_L = 1.5$ pF）或 $\approx 471$ V/μs（对应精确穿越 $C_L \approx 1.06$ pF），允许 ±5% 误差。+1：压摆率公式 $\mathrm{SR} = I_{\text{TAIL}}/C_L$ 正确，但 $C_L$ 计算有轻微算术疏漏。0：$C_L$ 正确，但仅用一半尾电流计算压摆率（$C_L = 1.5$ pF 时约 $167$ V/μs，$C_L \approx 1.06$ pF 时约 $236$ V/μs）。−2（作为事实断言）：忽略尾电流限流而把压摆率当作仅由 $g_{m1}$ 或 $|p_2|$ 直接决定的小信号带宽量（未使用 $I_{\text{TAIL}}/C_L$），或用 $I_{\text{TAIL}}$ 除以内部寄生电容而非 $C_L$。
