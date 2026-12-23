# 参考答案 - G089

$I_{IN} \approx 0.977$ mA，$R_2 \approx 27.4$ kΩ，$R_o \approx 160$ MΩ。

- 从 $V_{BE1} \approx 0.7$ V 出发得 $I_{IN} = (30\ \mathrm{V} - 0.7\ \mathrm{V})/30\ \mathrm{k\Omega} = 0.9767$ mA；迭代一次得 $V_{BE1} = V_T\ln(I_{IN}/I_S) \approx 0.676$ V，故 $I_{IN} = (30\ \mathrm{V} - 0.676\ \mathrm{V})/30\ \mathrm{k\Omega} = 0.9775\ \mathrm{mA} \approx 0.977$ mA（取 $V_{BE} = 0.7$ V 时也是 0.977 mA）。
- 沿基极-发射极回路列 KVL（忽略基极电流及直流厄利效应，因未给出 $V_{CE2}$）：$V_{BE1} - V_{BE2} = I_{OUT}R_2$，故 $R_2 = \dfrac{V_T}{I_{OUT}}\ln\dfrac{I_{IN}}{I_{OUT}} = \dfrac{26\ \mathrm{mV}}{5\ \mu\mathrm{A}}\ln(195.5) = (5.2\ \mathrm{k\Omega})(5.2755) = 27.43\ \mathrm{k\Omega} \approx 27.4$ kΩ（计入有限 $\beta_F = 200$，即 $I_{C1} \approx 0.973$ mA、发射极电流 $I_{E2} = I_{OUT}(\beta_F+1)/\beta_F$ 时得 $27.27\ \mathrm{k\Omega} \approx 27.3$ kΩ；仅对 $I_{E2}$ 计入 $(\beta_F+1)/\beta_F$ 亦四舍五入为 $27.3$ kΩ）。
- 输出电阻（带发射极负反馈的共射输出，基极由二极管连接 $Q_1$ 的低小信号电阻 $\approx 1/g_{m1} \approx 27\ \Omega \ll r_{\pi2}$ 驱动）：$R_o \approx r_{o2}[1 + g_{m2}(R_2\|r_{\pi2})]$，其中 $g_{m2} = 5\ \mu\mathrm{A}/26\ \mathrm{mV} = 0.1923$ mA/V，$r_{\pi2} = \beta_0/g_{m2} = 1.04$ MΩ，$R_2\|r_{\pi2} = 26.73$ kΩ，$r_{o2} = V_A/I_{OUT} = 26$ MΩ：$R_o \approx (26\ \mathrm{M\Omega})(6.140) = 159.6\ \mathrm{M\Omega} \approx 160$ MΩ（忽略 $r_{\pi2}$ 得 $163$ MΩ；采用 $R_2 = 27.27$ kΩ 得 $159$ MΩ）。

## 评分说明

+2：$R_2$ 在 26.5–28.3 kΩ 内且 $R_o$ 在 150–170 MΩ 内，并给出有效的 Widlar 回路 KVL 与带发射极负反馈输出电阻推导（允许计入有限 $\beta_F$ 修正得 $R_2 \approx 27.3$ kΩ、$R_o \approx 159$ MΩ，取 $I_{IN} \approx V_{CC}/R_1 = 1$ mA 得 $R_2 \approx 27.6$ kΩ、$R_o \approx 160$ MΩ，或忽略 $r_{\pi2}$ 得 $R_o \approx 163$ MΩ）。+1：$R_2$ 与 $R_o$ 的方法均正确，但存在一处轻微算术或舍入失误使其中一项超出 +2 范围。0：两问中仅一问基本正确（例如 $R_2$ 正确——含取 $I_{IN} \approx 1$ mA 的情况——而 $R_o$ 缺失或所用公式错误，或 $R_o$ 方法与数值正确而 $R_2$ 错误）。-2（作为事实断言）：由 $V_{BE}/I_{OUT}$ 求 $R_2$（≈ 135–140 kΩ）或将电路当作简单电流镜、对数分子分母颠倒，或将 $R_o$ 取作 $r_{o2}$（26 MΩ）或 $\beta_0 r_{o2}$（5.2 GΩ）。
