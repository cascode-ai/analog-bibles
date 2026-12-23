次极点 $p_{nd} = -5.02\times10^9\ \mathrm{rad/s}$（约 $-5.0\times10^9\ \mathrm{rad/s}$，$f_{nd} = 799\ \mathrm{MHz} \approx 800\ \mathrm{MHz}$）；在单位增益频率处的相位贡献约 $2.8^\circ$（计入输出寄生电容时约 $2.7^\circ$）。

- $M_1$ 漏极处的电容（$M_1$、$M_{11}$、$M_{1A}$ 的栅极与所有衬底均为交流地，因此该节点上的六个器件电容均并联到交流地）：$C_X = C_{gd1} + C_{db1} + C_{gd11} + C_{db11} + C_{gs1A} + C_{sb1A} = 3 + 10 + 6 + 20 + 20 + 10 = 69\ \mathrm{fF}$。
- 与 $C_X$ 并联的电阻（将其他所有节点上的电容短路）：由于 $\lambda = 0$ 且 $\gamma = 0$，$M_1$ 和 $M_{11}$ 的漏极为开路，$M_{1A}$ 的源极呈现 $R_X = 1/g_{m1A}$，其中 $g_{m1A} = \sqrt{2(60\ \mu\mathrm{A/V^2})(10)(100\ \mu\mathrm{A})} = 0.3464\ \mathrm{mA/V} \to R_X = 2.887\ \mathrm{k\Omega} \approx 2.89\ \mathrm{k\Omega}$。
- 短路时间常数与极点：$\tau_X = R_X C_X = (2.887\ \mathrm{k\Omega})(69\ \mathrm{fF}) = 0.1992\ \mathrm{ns} \to |p_{nd}| = 1/\tau_X = 5.02\times10^9\ \mathrm{rad/s}$（$799\ \mathrm{MHz}$）。$M_2$ 漏极节点给出相同极点；由于两条差分信号支路在输出端并联相加，该相同极点只提出一次（另一个极点被位于 $p_{nd}$ 的重合零点抵消），在总传递函数中只表现为单个净次极点 $-5.02\times10^9\ \mathrm{rad/s}$。
- 单位增益频率：$\omega_u = g_{m1}/C_L$，其中 $g_{m1} = \sqrt{2(30\ \mu\mathrm{A/V^2})(10)(100\ \mu\mathrm{A})} = 0.2449\ \mathrm{mA/V} \to 2.45\times10^8\ \mathrm{rad/s}$（$39.0\ \mathrm{MHz}$）；计入输出端 $26\ \mathrm{fF}$ 漏极电容（$C_{db4A} + C_{gd4A} + C_{db2A} + C_{gd2A}$，若再计入 $C_{gd4A}$ 经 $1\text{:}1$ 电流镜反馈产生的等效倍增则为 $29\ \mathrm{fF}$）后，$\omega_u \approx 2.39\times10^8\ \mathrm{rad/s}$（$38.0\ \mathrm{MHz}$）。
- $\omega_u$ 处的相移：$\Delta\phi = -\arctan(\omega_u/|p_{nd}|) = -\arctan(0.0488) \approx -2.8^\circ$（相位滞后 $2.8^\circ$；计入输出寄生电容时约 $2.7^\circ$）。
- 预期的 SPICE 仿真结果：单位增益频率 $f_u \approx 37.6\ \mathrm{MHz}$，总相位约 $-96.6^\circ$（主输出极点贡献 $-90^\circ$，位于 $799\ \mathrm{MHz}$ 的净折叠节点极点贡献 $-2.7^\circ$，叠加 $C_{gd1,2}$ 在 $13.0\ \mathrm{GHz}$ 处右半平面前馈零点贡献的 $-0.17^\circ$，折叠节点电容合计贡献 $-2.86^\circ \approx -2.9^\circ$；其余约 $-3.8^\circ$ 来自主极点位于 $312\ \mathrm{MHz}$ 的共源共栅电流镜）。

## 评分说明

手算部分：+2 需给出节点电容约 $69\ \mathrm{fF}$（计入加倍的 $M_{11}$ 电容）、等效电阻 $1/g_{m1A} \approx 2.89\ \mathrm{k\Omega}$、极点约 $-5.0\times10^9\ \mathrm{rad/s}$（约 $800\ \mathrm{MHz}$，$\pm 10\%$）、单位增益频率约 $38$–$39\ \mathrm{MHz}$，以及相位滞后约 $2.7^\circ$–$2.9^\circ$（正确识别两条并联折叠支路只产生一个净极点，而非将相移翻倍至约 $5.6^\circ$）。正确的仿真应在 $\pm 10\%$ 内验证单位增益频率，并确认总剩余相位只有数度（合计约 $6^\circ$–$7^\circ$，其中约 $2.7^\circ$–$2.9^\circ$ 来自折叠节点，其余来自共源共栅电流镜）。−2（作为事实断言）：用大电阻（如输出电阻）计算该极点、用共栅管的 $g_m$ 计算单位增益频率，或得出数十度的相位贡献。
