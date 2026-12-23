手算估计（仿真结果应在寄生电容估计的精度范围内与之一致，极点频率和 $R_x$ 大致相差 1.5–2 倍以内）：

开环（前向）增益，输出负载约 $R_F + R_x \approx 1\ \mathrm{M\Omega}$（串联-并联反馈结构中，输出端负载为 $1\ \mathrm{M\Omega} + R_x \approx 1\ \mathrm{M\Omega}$，输入端负载 $R_x \| 1\ \mathrm{M\Omega}$ 在直流下不汲取栅极电流，因此低频前向电压增益等于 1 MΩ 负载下的开环增益）：
- 手算：$g_{m1}R_1 = 207$（$R_1 = 2.13\ \mathrm{M\Omega}$）；$g_{m6}(R_2 \| 1\ \mathrm{M\Omega}) = 194\ \mu\mathrm{A/V} \times 516\ \mathrm{k\Omega} = 100$；$a_0 \approx 2.1 \times 10^4$（约 $86\ \mathrm{dB}$）。Level-1 ngspice 仿真得 $a_0 = 2.55 \times 10^4$（$88.1\ \mathrm{dB}$），主极点 $f_{p1} = 15.7\ \mathrm{kHz}$，$-135^\circ$ 位于 $6.84\ \mathrm{MHz}$（$|a| = 46.7$），$-180^\circ$ 位于 $29.1\ \mathrm{MHz}$（$|a| = 3.21$）。
- 寄生电容（2 μm 宽的扩散区，结电容按偏置电压计算）：节点 X（$M_6$ 的栅极）处 $C_1 \approx 0.58\ \mathrm{pF}$（$C_{gs6} \approx 0.40\ \mathrm{pF}$，加上 $M_2$、$M_4$ 的漏结电容和交叠电容）；输出端 $C_2 \approx 0.19\ \mathrm{pF}$；二者之间 $C_{gd6} = 35\ \mathrm{fF}$。
- 双极点响应，$C_{gd6}$ 引起极点分裂（pole splitting）：$p_1 \approx 18\ \mathrm{kHz}$，$p_2 \approx 9\ \mathrm{MHz}$，右半平面零点（right-half-plane zero）$g_{m6}/(2\pi C_{gd6}) \approx 0.9\ \mathrm{GHz}$，另有一个约在 $30/60\ \mathrm{MHz}$ 的电流镜零极点对。相位在约 $7\text{–}9\ \mathrm{MHz}$ 处经过 $-135^\circ$。仅按纯双极点近似，单位反馈相位裕度约 $10^\circ$；而计入电流镜零极点对和右半平面零点后，相位在约 $27\text{–}29\ \mathrm{MHz}$ 处越过 $-180^\circ$ 时仍有 $|a| > 1$，因此单位增益反馈不稳定。

![1 MΩ 负载下未补偿 CMOS 运放在 1 kHz 至 1 GHz 内的开环幅值与相位仿真曲线：直流增益 88.1 dB，主极点 15.7 kHz，−135° 位于 6.84 MHz，−180° 位于 29.1 MHz 且此时 |a| = +10.1 dB](/q/grsim-09-27/solution-open-loop.zh.svg)

手算估计的给定相位裕度对应的 $R_x$（反馈系数 $\beta = R_x/(1\ \mathrm{M\Omega} + R_x)$，闭环增益约为 $1/\beta$）：

| 相位裕度 | $\beta$ | $R_x$ | 闭环增益 | 环路穿越频率 |
|---|---|---|---|---|
| 80° | $\approx 0.004\text{–}0.005$ | $\approx 4\text{–}5\ \mathrm{k\Omega}$ | $\approx 210\text{–}250$（47 dB） | $\approx 1.5\text{–}1.7\ \mathrm{MHz}$ |
| 60° | $\approx 0.013\text{–}0.016$ | $\approx 13\text{–}17\ \mathrm{k\Omega}$ | $\approx 60\text{–}75$（36 dB） | $\approx 4.5\text{–}5.3\ \mathrm{MHz}$ |
| 45° | $\approx 0.025\text{–}0.034$ | $\approx 26\text{–}36\ \mathrm{k\Omega}$ | $\approx 30\text{–}40$（30 dB） | $\approx 7\text{–}9\ \mathrm{MHz}$ |
| 20° | $\approx 0.075\text{–}0.17$ | $\approx 80\text{–}210\ \mathrm{k\Omega}$ | $\approx 6\text{–}13$（16–22 dB） | $\approx 14\text{–}24\ \mathrm{MHz}$ |

（每个范围中较小的 $R_x$ 计入了电流镜零极点对。）这些值来自开环数据，其中 $M_1$ 的栅极由理想源驱动。在反馈电路中它由 $R_x \| 1\ \mathrm{M\Omega}$ 驱动，其穿越频率附近约 $0.3\text{–}0.4\ \mathrm{pF}$ 的等效输入电容引入一个极点（对这些 $R_x$ 约为 $5\text{–}22\ \mathrm{MHz}$），使裕度降低。在接有反馈网络的情况下（在 $M_1$ 栅极用双注入法仿真真实环路增益）确定 $R_x$，得到 $80^\circ$、$60^\circ$、$45^\circ$ 和 $20^\circ$ 分别对应 $R_x = 3.69$、$10.3$、$15.1$ 和 $23.6\ \mathrm{k\Omega}$（闭环直流增益分别为 $269$、$97.7$、$67.0$、$43.3$；$-3\ \mathrm{dB}$ 带宽 $1.83$、$7.06$、$9.63$、$11.7\ \mathrm{MHz}$；峰化 $0$、$0.07$、$2.5$、$10.0\ \mathrm{dB}$；阶跃过冲 $0\%$、$8.1\%$、$23.5\%$、$50.9\%$）；而直接按仿真开环数据读出的值（$3.79$、$12.1$、$21.9$ 和 $68.6\ \mathrm{k\Omega}$）实际给出 $79.7^\circ$、$54.5^\circ$、$24.7^\circ$ 和 $-37^\circ$ 的相位裕度（最后一个使环路振荡）。

由二阶系统理论预期的闭环特性：相位裕度 80° $\to$ 阻尼比约 $1.2$，无峰化，无过冲；60° $\to$ 约 $0.3\ \mathrm{dB}$ 峰化，约 $9\%$ 过冲；45° $\to$ 约 $2.4\ \mathrm{dB}$ 峰化，约 $23\%$ 过冲；20° $\to$ 穿越频率附近约 $9\ \mathrm{dB}$ 峰化，约 $55\text{–}57\%$ 过冲，并伴有持续较长的振铃。随着闭环增益降低，$-3\ \mathrm{dB}$ 带宽增大，但响应的峰化越来越明显，阶跃响应的振荡也越来越强。

![四种相位裕度下闭环增益幅值（dB）随频率的变化：80° 时平坦于 48.6 dB 无峰值，之后增益逐步降低，6–8 MHz 附近的峰值逐渐增大，20° 时达 10.0 dB](/q/grsim-09-27/solution-closed-loop.zh.svg)

![对 100 mV 输出阶跃的闭环瞬态响应：80° 时平滑稳定无过冲（0%），60° 时过冲 8.1%，45° 时 23.5%，20° 时 50.9% 并伴随长时间振铃](/q/grsim-09-27/solution-step.zh.svg)

## 评分说明

未补偿运放的正确仿真应给出约 $85\text{–}89\ \mathrm{dB}$ 的直流增益、$10\text{–}30\ \mathrm{kHz}$ 范围内的主极点、数 MHz 至约 $15\ \mathrm{MHz}$ 范围内的第二极点，以及相位在数十 MHz 处达到 $-180^\circ$ 且此时 $|a| > 1$。应明确指出反馈结构的前向电压增益（因 $R_F + R_x \approx 1\ \mathrm{M\Omega}$）等于 1 MΩ 负载下的开环增益，并说明反馈网络 $R_x \| 1\ \mathrm{M\Omega}$ 驱动 $M_1$ 栅极电容所引入的高频输入极点。$R_x$ 须随所需相位裕度减小而单调增大（80° 约 $3\text{–}6\ \mathrm{k\Omega}$，60° 约 $10\text{–}20\ \mathrm{k\Omega}$，45° 约 $15\text{–}40\ \mathrm{k\Omega}$，20° 约 $20\ \mathrm{k\Omega}$ 至数百 $\mathrm{k\Omega}$），数值应在手算估计的约 2 倍以内，或者采用在反馈网络就位条件下由真实环路增益求得的较小阻值（约 $3.7$、$10.3$、$15.1$、$23.6\ \mathrm{k\Omega}$，已计入 $M_1$ 栅电容极点）；并须在闭环电路中验证相位裕度。闭环幅频曲线应体现 80° 无峰化、60° 极轻微峰化、45° 约 $2\text{–}3\ \mathrm{dB}$ 峰化、20° 强峰化（约 $8\text{–}10\ \mathrm{dB}$）；100 mV 输出阶跃响应的过冲应分别约为 $0\%$、$5\text{–}12\%$、$20\text{–}28\%$ 和 $50\text{–}60\%$。评述应将频域峰化、时域过冲以及带宽—增益权衡与相位裕度联系起来。若出现相反趋势（相位裕度越大过冲反而越大）或得出单位增益组态稳定的结论，均属错误。
