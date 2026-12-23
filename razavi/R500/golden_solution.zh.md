$R_z \approx 0.49$ kΩ。
- 补偿后 $M_1$ 这一级的零点：$s_z = 1/[C_C(1/g_{m1} - R_z)]$，其中 $1/g_{m1} = 193\ \Omega$；当 $R_z > 1/g_{m1}$ 时进入左半平面，位于 $\omega_z = 1/[C_C(R_z - 1/g_{m1})]$。
- 第一个次极点：输出节点，$\omega_{p2} \approx 1/[r_{O2}(C_L + C_{GD2} + C_{GS3} + C_{GD3})] = 1/(5\ \mathrm{k}\Omega \times 0.525\ \mathrm{pF}) \approx 3.8\times10^8$ rad/s（完整模型中为 $3.75\times10^8$ rad/s）。
- 令 $s_z = -\omega_{p2}$，得 $R_z = 1/g_{m1} + 1/(\omega_{p2}C_C) = 193\ \Omega + 1/(3.75\times10^8\ \mathrm{rad/s} \times 9\ \mathrm{pF}) \approx 193 + 296 \approx 489\ \Omega \approx 0.49\ \mathrm{k}\Omega$（按逐节点估算 $\omega_{p2} = 3.8\times10^8$ rad/s 得 $485\ \Omega$）。
- 采用这个 $R_z$ 时，完整模型给出 PM ≈ 89°：输出极点被抵消，而剩余的高频极点相距很远（$\approx 3.1\times10^{10}$ rad/s）。

## 评分说明

+2：给出正确公式 $R_z = 1/g_{m1} + 1/(\omega_{p2}C_C)$ 且采用输出节点极点，得到 $0.44\text{–}0.53$ kΩ。（上述数值容差基于标准的 $g_m = \sqrt{2\mu C_{ox}(W/L)I_D}$ 与 $r_O = 1/(\lambda I_D)$ 模型；若明确采用并一贯使用包含 $(1 + \lambda V_{DS})$ 的完整模型，应按该模型核对数值，对应 $R_z \approx 0.60\text{–}0.61$ kΩ。）+1：公式正确且识别出输出节点极点，但 $\omega_{p2}$ 估算较粗，使 $R_z$ 落在 $0.40\text{–}0.60$ kΩ 内（但在 +2 容差之外）。0：以 $R_z = 1/g_{m1}$（$\approx 193\ \Omega$，仅将零点移至无穷远而非落在 $\omega_{p2}$ 上）作为最终答案；或公式正确且采用输出节点极点，但因算术或近似失误使 $R_z$ 超出 $0.40\text{–}0.60$ kΩ（仍满足 $R_z > 1/g_{m1}$）。-2（作为事实断言）：取 $R_z < 1/g_{m1}$（零点留在右半平面）、将零点对准节点 B 的极点或输入节点的主极点，或因公式错误得到 $0.30\text{–}0.80$ kΩ 之外的数值。
