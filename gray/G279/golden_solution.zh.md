$\mathcal{R} \approx 838$，$v_o/v_i \approx 0.9988$，$R_{in} \approx 839\ \mathrm{M\Omega}$，$R_{out} \approx 0.235\ \Omega$（精确值）。

- $g_m = \sqrt{2k'(W/L)I_D} = 4.2426\ \mathrm{mS} \approx 4.243\ \mathrm{mS}$，$g_{mb} = g_m\gamma/(2\sqrt{2|\phi_f|+V_{SB}})\big|_{V_{SB}=0} = 0.8216\ \mathrm{mS} \approx 0.822\ \mathrm{mS}$。
- $\mathcal{R}$（$v_i = 0$）：用测试电压 $v_t$ 代替受控源 $a_v v_x$；栅极无电流，故 $R_o$ 中没有信号电流，$v_g = v_t$；输出节点 KCL 为 $g_m(v_t - v_o) = (g_{mb} + 1/R_i)v_o \Rightarrow v_o = v_t\,g_m/(g_m+g_{mb}+1/R_i) = 0.8376\,v_t$；$v_x = -v_o$；$\mathcal{R} = a_v\,g_m/(g_m+g_{mb}+1/R_i) = 837.6$。
- $A_\infty = 1$；$d$（$a_v = 0$）：栅极接地，$v_i$ 只能经 $R_i$ 到达输出端，故 $d = (1/R_i)/(g_m+g_{mb}+1/R_i) = 1.974\times10^{-4} \approx 1.97\times10^{-4}$。
- $A = A_\infty\frac{\mathcal{R}}{1+\mathcal{R}} + \frac{d}{1+\mathcal{R}} = \frac{837.6}{838.6} + \frac{1.974\times10^{-4}}{838.6} = 0.99881 \approx 0.9988$。
- $R_{in}$：$R_{in}(a_v{=}0) = R_i + 1/(g_m+g_{mb}) = 1.0002\ \mathrm{M\Omega}$；$\mathcal{R}$（输入短路）$= 837.6$，$\mathcal{R}$（输入开路）$= 0 \Rightarrow R_{in} = 1.0002\ \mathrm{M\Omega}\cdot(1+837.6)/(1+0) = 838.8\ \mathrm{M\Omega} \approx 839\ \mathrm{M\Omega}$。
- $R_{out}$：$R_{out}(a_v{=}0) = [1/(g_m+g_{mb})]\|R_i = 197.4\ \Omega$；$\mathcal{R}$（输出短路）$= 0$，$\mathcal{R}$（输出开路）$= 837.6 \Rightarrow R_{out} = 197.4\ \Omega\cdot(1+0)/(1+837.6) = 0.2354\ \Omega \approx 0.235\ \Omega$。

## 评分说明

共四个所求量。+2：$\mathcal{R}$ 在 820–855，闭环增益在 0.9987–0.9989，$R_{in}$ 在 0.82–0.86 GΩ（820–860 MΩ），$R_{out}$ 在 0.230–0.240 Ω，且计入体效应并使用正确的布莱克曼端口条件。+1：其余分析均正确，但因算术笔误导致其中一个数值偏离容差范围。0：方法正确且四个量中答对两个；或回归比与布莱克曼分析其余部分均正确，但忽略了体效应（得 $\mathcal{R} \approx 1000$、$R_{in} \approx 1.00\ \mathrm{G\Omega}$、增益 $\approx 0.9990$，仅 $R_{out} \approx 0.235\ \Omega$ 在容差内），或用错 $g_{mb}$ 公式（例如用 $\gamma/(2\sqrt{|\phi_f|})$ 代替 $\gamma/(2\sqrt{2|\phi_f|})$，得 $\mathcal{R} \approx 785$、$R_{in} \approx 786\ \mathrm{M\Omega}$）。−2（作为事实断言）：将输入开路时的回归比误取为非零值（导致 $R_{in} \approx 1\ \mathrm{M\Omega}$）、未将输出电阻按反馈系数减小，或得出错误的 $A_\infty$。
