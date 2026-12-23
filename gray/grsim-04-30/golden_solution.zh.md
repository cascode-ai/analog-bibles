# 参考答案 - grsim-04-30

目标值：在与绝对温度成正比（PTAT）的电流下，采用题给模型时零温度系数输出为 $V_{OUT} = V_{G0} + (\gamma - 1)V_T \approx 1.205 + 2.2(0.0257) \approx 1.2615\ \mathrm{V} \approx 1.26\ \mathrm{V}$。仿真器默认的双极晶体管温度模型（$\mathrm{EG} = 1.11\ \mathrm{eV}$，$\mathrm{XTI} = 3$）起同样的作用，相当于 $V_{G0} \to \mathrm{EG}$、$\gamma \to \mathrm{XTI}$，给出 $\approx 1.11 + 2(0.0257) \approx 1.16\ \mathrm{V}$。$A = 10^4$ 的有限开环增益使题给模型的目标值降低约 $1.5\ \mathrm{mV}$ 至 $1.26005\ \mathrm{V}$（默认模型降低约 $1.1\ \mathrm{mV}$ 至 $1.16025\ \mathrm{V}$），主要原因是放大器输入差值 $V_{OUT}/A \approx 0.126\ \mathrm{mV}$ 被放大了 $1 + R_2/R_3$ 倍。电阻选取示例：取 $R_1 = R_2$、$R_3 = 1\ \mathrm{k\Omega}$，于是 $\Delta V_{EB} = V_T\ln8 = 53.4\ \mathrm{mV}$（PTAT），微调至 $R_1 = R_2 = 9.626\ \mathrm{k\Omega}$ 使 $25\ ^\circ\mathrm{C}$ 时 $dV_{OUT}/dT = 0$；所需比值取决于所选的电流大小，但得到的输出就是上述目标值。

将两个 $I_S$ 加倍并重新微调增益使 $25\ ^\circ\mathrm{C}$ 时 $V_{OUT}$ 回到目标值（例如 $R_1 = R_2 = 9.960\ \mathrm{k\Omega}$）后：$dV_{OUT}/dT \approx 0$（在 $A = 10^4$ 的 ngspice 仿真中为 $+0.14\ \mu\mathrm{V}/^\circ\mathrm{C}$）。$I_S$ 加倍使 $V_{EB}$ 降低 $(kT/q)\ln2$，这恰好是一个 PTAT 量；在 $25\ ^\circ\mathrm{C}$ 恢复 $V_{OUT}$ 时，通过增益恰好把这个 PTAT 量补了回来，因此整条曲线回到标称曲线。若不重新微调，$V_{OUT}$ 下降 $V_T\ln2 \approx 17.8\ \mathrm{mV}$（至 $1.24227\ \mathrm{V}$），斜率变为 $dV_{OUT}/dT = -(k/q)\ln2 \approx -59.7\ \mu\mathrm{V}/^\circ\mathrm{C} \approx -60\ \mu\mathrm{V}/^\circ\mathrm{C}$，因此微调到目标电压就消除了由 $I_S$ 引起的温度系数误差。

## 评分说明

正确答案需给出：采用题给模型时目标值 $\approx 1.26\ \mathrm{V}$（若使用并注明仿真器默认的 $\mathrm{EG} = 1.11\ \mathrm{eV}$ / $\mathrm{XTI} = 3$，则 $\approx 1.15\text{–}1.20\ \mathrm{V}$ 均可接受），重新微调后 $dV_{OUT}/dT \approx 0$（$|dV_{OUT}/dT| \lesssim 5\ \mu\mathrm{V}/^\circ\mathrm{C}$），并与未重新微调时的 $\approx -60\ \mu\mathrm{V}/^\circ\mathrm{C}$ 形成对比。认为重新微调后斜率仍为 $\approx -60\ \mu\mathrm{V}/^\circ\mathrm{C}$，或给出接近 $0.6\ \mathrm{V}$ 或 $2.4\ \mathrm{V}$ 的目标值，均属错误。
