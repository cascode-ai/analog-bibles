# 参考答案 - G230

$t_r \approx 2.20\,T_0 \approx 3.0\ \mathrm{ns}$（等价于 $0.35/f_{-3\mathrm{dB}}$，其中 $f_{-3\mathrm{dB}} = 1/(2\pi T_0) \approx 118\ \mathrm{MHz}$；精确的三极点一零点计算给出 $t_r = 2.41\ \mathrm{ns} \approx 2.4\ \mathrm{ns}$）。

- **增益与零值时间常数：** $g_{m1} = g_{m2} = 1.94\ \mathrm{mA/V}$（$1/g_m = 516\ \Omega$），由 $\lambda = 0$ 得 $r_{o1} = r_{o2} = \infty$，由 $\gamma = 0$ 得 $g_{mb2} = 0$，故低频增益 $A_0 = -g_{m1}R_L = -38.7$。取 $C_{gs} = 74.7\ \mathrm{fF}$、$C_{gd} = 14\ \mathrm{fF}$，零值时间常数之和为 $T_0 = 1.35\ \mathrm{ns}$（分别为 $C_{gs1}R_S = 0.747\ \mathrm{ns}$、$C_{gd1}(2R_S + 1/g_{m2}) = 0.287\ \mathrm{ns}$、$C_{gd2}R_L = 0.280\ \mathrm{ns}$ 和 $C_{gs2}/g_{m2} = 0.039\ \mathrm{ns}$）。
- **输出波形（1 mV 阶跃输入）：** $v_o(t) \approx -38.7\ \mathrm{mV}\,(1 - e^{-t/1.35\ \mathrm{ns}})$，为反相阶跃响应，在 $6.2\ \mathrm{ns}$（单极点）或 $5.1\ \mathrm{ns}$（精确）内进入终值 $-38.7\ \mathrm{mV}$ 的 $1\%$ 以内（即约 $6\text{–}7\ \mathrm{ns}$ 内建立）。在题目要求的 $0\text{–}300\ \mathrm{ns}$ 时间轴上，它表现为几乎瞬间跳变至 $-38.7\ \mathrm{mV}$ 的阶跃，此后保持平坦。

![1 mV 阶跃输入下 0 到 300 ns 内的输出电压波形，在约 6–7 ns 内几乎瞬间阶跃下降到 −38.7 mV 并保持平坦](/q/G230/solution-waveform.zh.svg)

## 评分说明

+2：$t_r \approx 2.4\text{–}3.3\ \mathrm{ns}$（涵盖精确值 $2.41\ \mathrm{ns}$ 与零值时间常数估算值 $2.97\ \mathrm{ns}$），且画出在约 $6\text{–}10\ \mathrm{ns}$ 内建立至 $\approx -38.7\ \mathrm{mV}$、此后直至 $300\ \mathrm{ns}$ 保持平坦的反相阶跃波形。+1：波形定性正确（反相且快速建立）但 $t_r$ 略有偏差（在 $2.4\text{–}3.0\ \mathrm{ns}$ 范围的 $\pm 30\%$ 内，即约 $1.7\text{–}3.9\ \mathrm{ns}$），或 $t_r$ 与反相快速建立形状均正确但未注明终值。0：$t_r$ 正确但波形错误（例如在数十或数百 ns 内仍在明显上升），或波形正确（极性、终值与约 $6\text{–}10\ \mathrm{ns}$ 的建立时间尺度正确）而缺少 $t_r$ 或 $t_r$ 偏差超过 $\pm 30\%$（但未出现概念性定义错误）。−2（作为事实断言）：给出非反相终值、终值偏离正确值很大倍数、将普通共源级的上升时间（约 $15\ \mathrm{ns}$）当作共源共栅级结果，或将 $T_0$（约 $1.35\ \mathrm{ns}$，漏乘 $2.2$ 系数）或 $1/f_{-3\mathrm{dB}}$（约 $8.5\ \mathrm{ns}$，漏乘 $0.35$ 系数）直接当作 10%～90% 上升时间。
