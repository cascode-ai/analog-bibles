# 详细步骤 - G112

该输出级工作在 A 类：$Q_2$ 从负电源吸收恒定的 $I_Q$，$Q_1$ 吸收 $I_Q$ 加上平均值为零的信号电流。因此电源功率与信号无关。效率等于不削波时的最大负载功率除以这一固定的电源功率。负载功率由各负载的削波条件求得。

### 第 1 步 — 电源功率

在 $R_1 = R_2 = 0$、$R_3$ 上端接地、器件面积相等且基极电流可忽略的条件下，$Q_3$–$Q_2$ 电流镜设定的偏置电流为

$$
I_Q = I_R = \frac{0 - (-V_{CC} + V_{BE(\text{on})})}{R_3} = \frac{V_{CC} - V_{BE(\text{on})}}{R_3} = \frac{15\ \mathrm V - 0.7\ \mathrm V}{5\ \mathrm{k\Omega}} = 2.86\ \mathrm{mA}.
$$

静态时 $V_o = 0$，$Q_1$ 与 $Q_2$ 均处于正向有源区（$V_{CE1} = V_{CE2} = 15\ \mathrm V$）。对零均值的不削波正弦波 $V_o$，$Q_1$ 的集电极电流 $I_{C1} = I_Q + V_o/R_L$ 的平均值为 $I_Q$，而 $Q_2$ 持续流过 $I_Q$。按题意不计参考支路（$Q_3$、$R_3$），两个电源提供的总平均功率为

$$
P_{supply} = V_{CC}I_Q + V_{CC}I_Q = 2V_{CC}I_Q = (30\ \mathrm V)(2.86\ \mathrm{mA}) = 85.8\ \mathrm{mW}.
$$

### 第 2 步 — 最大负载功率

对于以 $V_o = 0$ 为中心的正弦输出，最大不削波幅值 $\hat V_{om}$ 取正向摆幅限制（$Q_1$ 饱和，$V_{CC} - V_{CE(\text{sat})} = 15\ \mathrm V - 0.2\ \mathrm V = 14.8\ \mathrm V$）与负向摆幅限制（$Q_1$ 截止，即 $I_{C1} = I_Q + V_o/R_L = 0$ 对应 $|V_o| = I_QR_L$，或 $Q_2$ 饱和，对应 $V_{CC} - V_{CE(\text{sat})} = 14.8\ \mathrm V$）中的较小者：

| $R_L$ | 限制机理 | $\hat V_{om}$ | $P_L = \hat V_{om}^2/(2R_L)$ |
|---|---|---|---|
| 2 kΩ | $Q_1$ 截止（$I_QR_L = 5.72\ \mathrm V < 14.8\ \mathrm V$） | 5.72 V | 8.18 mW |
| 10 kΩ | $Q_1$/$Q_2$ 饱和（$I_QR_L = 28.6\ \mathrm V > 14.8\ \mathrm V$） | 14.8 V | 10.95 mW |

由 $P_L = \hat V_{om}^2/(2R_L)$ 得：2 kΩ 时 $P_L = (5.72\ \mathrm V)^2/(4\ \mathrm{k\Omega}) = 8.180\ \mathrm{mW} \approx 8.18\ \mathrm{mW}$；10 kΩ 时 $P_L = (14.8\ \mathrm V)^2/(20\ \mathrm{k\Omega}) = 10.952\ \mathrm{mW} \approx 10.95\ \mathrm{mW}$。

### 第 3 步 — 效率

使用未舍入的负载功率中间值计算：

$$
\eta = \frac{P_L}{P_{supply}}:\qquad
\eta_{2\,\mathrm{k\Omega}} = \frac{8.180\ \mathrm{mW}}{85.8\ \mathrm{mW}} = 9.53\% \approx 9.5\%,\qquad
\eta_{10\,\mathrm{k\Omega}} = \frac{10.952\ \mathrm{mW}}{85.8\ \mathrm{mW}} = 12.76\% \approx 12.8\% .
$$

两者都远低于 A 类射极跟随器 25% 的理想效率上限。2 kΩ 负载受偏置电流限制；10 kΩ 负载与 $I_Q$ 匹配很差（其满摆幅只需 2.86 mA 偏置中的 1.48 mA）。作为功率守恒验证，对 $p_{Q1} = (V_{CC}-V_o)(I_Q+V_o/R_L)$ 和 $p_{Q2} = (V_{CC}+V_o)I_Q$ 在一个周期内取平均，得 $P_{Q1} = V_{CC}I_Q - P_L$ 和 $P_{Q2} = V_{CC}I_Q = 42.90$ mW。2 kΩ 时 $P_{Q1} = 42.90 - 8.18 = 34.72$ mW，满足 $34.72 + 42.90 + 8.18 = 85.80$ mW；10 kΩ 时 $P_{Q1} = 42.90 - 10.95 = 31.95$ mW，满足 $31.95 + 42.90 + 10.95 = 85.80$ mW。
