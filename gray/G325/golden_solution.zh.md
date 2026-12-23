按标准波特渐近线法则 $\omega_u \approx g_{m1}/C_L = |p_2|$，得 $C_L = 1.5\ \mathrm{pF}$；按精确双极点单位增益穿越条件（$a_0 \gg 1$），得 $C_L = g_{m1}/(\sqrt{2}\,|p_2|) \approx 1.06\ \mathrm{pF}$（未舍入为 $1.061\ \mathrm{pF}$）。

- 输入差分对 $M_1$–$M_2$ 匹配且 PMOS 共源共栅电流镜 $M_3$–$M_4$ 为 1:1 比例时，短路跨导为 $G_m = g_{m1}$，输出电阻为 $R_o$，从而直流增益 $a_0 = g_{m1}R_o \gg 1$，输出端主极点为 $p_1 \approx -1/(R_o C_L)$。
- 在单位增益负反馈（$f = 1$）下，环路增益为 $T(s) = f\,a(s) = a(s) = a_0/[(1 - s/p_1)(1 - s/p_2)]$，渐近单位增益频率为 $\omega_u \approx a_0|p_1| = g_{m1}/C_L$。
- 在 $\omega \gg |p_1|$ 时，45° 相位裕度要求增益穿越频率位于 $\omega_{gc} = |p_2| = 200\ \mathrm{Mrad/s}$：
  - 波特渐近线法则（$\omega_u = |p_2|$）：$C_L = g_{m1}/|p_2| = (0.3 \times 10^{-3}\ \mathrm{A/V})/(2 \times 10^8\ \mathrm{rad/s}) = 1.5\ \mathrm{pF}$（此时精确双极点穿越频率 $\omega_{gc} \approx 157\ \mathrm{Mrad/s}$，实际相位裕度 $\mathrm{PM} \approx 51.8^\circ$）。
  - 精确双极点穿越条件（$a_0 \gg 1$）：$|T(j|p_2|)| \approx g_{m1}/(\sqrt{2}\,C_L|p_2|) = 1 \Rightarrow C_L = g_{m1}/(\sqrt{2}\,|p_2|) = 1.5/\sqrt{2}\ \mathrm{pF} \approx 1.06\ \mathrm{pF}$。

## 评分说明

+2：按标准波特渐近线法则 $\omega_u = g_{m1}/C_L = |p_2|$ 得 $C_L \approx 1.5\ \mathrm{pF}$（±5%），或明确给出精确双极点穿越推导（$|T(j|p_2|)| = 1$）并得 $C_L \approx 1.06\ \mathrm{pF}$（±5%，未舍入为 $1.061\ \mathrm{pF}$）。+1：方法正确但有轻微算术疏漏。0：思路正确但引入 $2\pi$ 因子错误（将 $200\ \mathrm{Mrad/s}$ 当作 $200\ \mathrm{MHz}$），得出 $\approx 0.24\ \mathrm{pF}$（若同时采用精确穿越 $\sqrt{2}$ 因子则得 $\approx 0.17\ \mathrm{pF}$），其余推导合理。−2（作为事实断言）：用 $g_{m1}/(2|p_2|)$ 或其他错误的相位裕度/跨导判据求 $C_L$，或将主极点误归因于内部共源共栅/电流镜节点而非输出节点。
