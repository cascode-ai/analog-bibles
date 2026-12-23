$T = a_v = 1000$，$v_o/v_i = a_v/(1+a_v) = 0.9990$，$R_{in} = R_i(1+a_v) = 1001\ \mathrm{M\Omega} \approx 1.00\ \mathrm{G\Omega}$（均与 $\beta_0$ 无关），且
$$R_{out} = \frac{R_o + \beta_0/g_m}{(\beta_0+1)(1+a_v)} = \frac{10\ \mathrm{k\Omega} + (52\ \Omega)\beta_0}{1001(\beta_0+1)} \approx 0.150\ \Omega \quad (\beta_0 = 100).$$

- $g_m = I_C/V_T = 0.5\ \mathrm{mA}/26\ \mathrm{mV} = (1/52)\ \mathrm{S} \approx 19.23\ \mathrm{mS}$（$1/g_m = 52\ \Omega$），$r_\pi = \beta_0/g_m = (52\ \Omega)\beta_0$（$\beta_0 = 100$ 时为 $5.2\ \mathrm{k\Omega}$）。
- 电压串联反馈网络（从 $v_o$ 连至反相输入端的导线）：$f = h_{12f} = 1$，$h_{11f} = 0$，$h_{22f} = 0$（无负载效应；正向馈通 $|h_{21f}| = 1 \ll |h_{21a}| = a_v R_i/r_{oa} \approx 6.64\times 10^6$，可忽略）。
- 基本放大器：由于 $h_{22f} = 0$、$r_o = \infty$ 且发射极接理想偏置电流源，小信号发射极电流和基极电流均为零，$R_o$ 上无压降，射极跟随器（emitter follower）电压增益恰为 $1$。因此 $a = a_v = 1000$，$T = af = a_v = 1000$，与 $\beta_0$ 无关。
- 闭环增益：$A = v_o/v_i = a/(1+T) = 1000/1001 = 0.99900 \approx 0.9990$（与 $\beta_0$ 无关）。
- 输入电阻：$r_{ia} = R_i + h_{11f} = R_i = 1\ \mathrm{M\Omega}$，故 $R_{in} = R_i(1+T) = (1\ \mathrm{M\Omega})(1001) = 1001\ \mathrm{M\Omega} = 1.001\ \mathrm{G\Omega} \approx 1.00\ \mathrm{G\Omega}$（与 $\beta_0$ 无关）。
- 输出电阻：基本放大器输出电阻 $r_{oa} = (R_o + r_\pi)/(\beta_0+1) = [10\ \mathrm{k\Omega} + (52\ \Omega)\beta_0]/(\beta_0+1) = 150.495\ \Omega \approx 150.5\ \Omega$（$\beta_0 = 100$ 时）；并联采样给出 $R_{out} = r_{oa}/(1+T) = 150.495\ \Omega/1001 = 0.1503\ \Omega \approx 0.150\ \Omega$。

## 评分说明

共求四个量（$T$、$v_o/v_i$、$R_{in}$、$R_{out}$）。+2：采用二端口反馈分析，得到 $T = a_v = 1000$、$v_o/v_i = 0.9990$（接受 $0.999$）、$R_{in} = 1001\ \mathrm{M\Omega} \approx 1.00\ \mathrm{G\Omega}$（接受 $1.0\ \mathrm{G\Omega}$），并给出 $R_{out}$ 关于 $\beta_0$ 的表达式（等价于 $(R_o + \beta_0/g_m)/[(\beta_0+1)(1+a_v)]$ 或 $[10\ \mathrm{k\Omega} + (52\ \Omega)\beta_0]/[1001(\beta_0+1)]$）及 $\beta_0 = 100$ 时的数值 $0.150\ \Omega$（接受 $0.15\ \Omega$），同时说明 $T$、$v_o/v_i$ 和 $R_{in}$ 与 $\beta_0$ 无关。+1：二端口反馈分析框架正确，但有一个量出现轻微算术失误；或者 $\beta_0 = 100$ 时的四个数值均正确但遗漏了 $R_{out}$ 关于 $\beta_0$ 的一般表达式；或者仅在另行假定的其他 $\beta_0$ 下正确求出 $R_{out}$ 数值而未按题要求在 $\beta_0 = 100$ 处求值。0：方法正确且不含 −2 分档所列原理性错误，四个量中答对两个。−1：四个量中仅答对一个，或在三个及以上量中出现算术/代数失误但不涉及 −2 分档所列原理性错误。−2（作为事实断言）：四个量均错误，或出现根本性原理错误，例如断言 $R_{out} = 1/g_m$ 或 $R_{out} = r_{oa} \approx 150.5\ \Omega$（忽略 $R_o$、$r_\pi$ 或漏掉 $1/(1+T)$ 反馈降阻因子），或反馈阻抗缩放方向颠倒（将 $R_{in}$ 除以 $1+T$ 或将 $R_{out}$ 乘以 $1+T$）。
