$T \approx 838$，$v_o/v_i \approx 0.9988$，$R_{in} \approx 839\ \mathrm{M\Omega}$，$R_{out} \approx 0.235\ \Omega$。

- $g_m = \sqrt{2k'(W/L)I_D} = \sqrt{2(180\ \mu\mathrm{A/V^2})(100)(0.5\ \mathrm{mA})} = 4.2426\ \mathrm{mS} \approx 4.243\ \mathrm{mS}$；$g_{mb} = g_m\,\gamma/(2\sqrt{2|\phi_f| + V_{SB}})\big|_{V_{SB}=0} = (4.2426\ \mathrm{mS})(0.3\ \mathrm{V^{1/2}})/(2\sqrt{0.6\ \mathrm{V}}) = 0.8216\ \mathrm{mS} \approx 0.822\ \mathrm{mS}$；$1/(g_m+g_{mb}) = 197.46\ \Omega \approx 197.5\ \Omega$。
- 反馈网络就是从输出端到反相输入端的直连导线（串联-并联 / 电压串联反馈）：$f = h_{12f} = 1$，$h_{11f} = 0$，$h_{22f} = 0$（对基本放大器无负载效应；反馈网络前向传输 $|h_{21f}| = 1 \ll |h_{21a}| = g_m a_v R_i \approx 4.24\times 10^6$，可忽略）。
- 基本放大器：MOS 栅极无电流，故 $R_o$ 中没有信号电流，$v_g = a_v(v_+ - v_-)$，$a = a_v\,g_m/(g_m+g_{mb}) = 1000\times 0.83777 = 837.8 \approx 838$；$T = af = 837.8 \approx 838$。
- $A = v_o/v_i = a/(1+T) = 837.77/838.77 = 0.99881 \approx 0.9988$（增益误差 $1/(1+T) \approx 0.12\%$）。
- $R_{in} = R_i(1+T) = (1\ \mathrm{M\Omega})(838.77) = 838.8\ \mathrm{M\Omega} \approx 839\ \mathrm{M\Omega}$；$R_{out} = [1/(g_m+g_{mb})]/(1+T) = 197.46\ \Omega/838.77 = 0.2354\ \Omega \approx 0.235\ \Omega$。

## 评分说明

共四个所求量。+2：$T$ 在 820–855，闭环增益在 0.9987–0.9989（或写为「$\approx 0.999$，误差 $\approx 0.12\%$」），$R_{in}$ 在 0.82–0.86 GΩ（820–860 MΩ），$R_{out}$ 在 0.230–0.240 Ω，且计入体效应。+1：其余二端口反馈分析方法均正确，但忽略了体效应（得 $T = 1000$、增益 $\approx 0.9990$、$R_{in} \approx 1.00\ \mathrm{G\Omega}$、$R_{out} \approx 0.235\ \Omega$），或仅有一个数值算错。0：方法正确且四个量中答对两个。−2（作为事实断言）：输出电阻取 $1/g_m$ 而未除以反馈系数、将 $R_{in}$ 除以 $(1+T)$，或假设 $R_o$ 上存在压降（栅极取电流）。
