# 参考答案 - G110

$R_1 = R_2 = 0$、器件面积相等且忽略基极电流时，$Q_3$–$Q_2$ 电流镜确定的静态偏置电流为

$$
I_Q = I_R = \frac{0 - (-V_{CC} + V_{BE(\text{on})})}{R_3} = \frac{15\ \mathrm{V} - 0.7\ \mathrm{V}}{5\ \mathrm{k\Omega}} = 2.86\ \mathrm{mA}.
$$

静态时 $V_o = 0$，两条负载线都经过静态工作点 $Q = (V_{ce1}, I_{c1}) = (15\ \mathrm{V}, 2.86\ \mathrm{mA})$。在 $Q_1$ 与 $Q_2$ 均处于正向有源区时，$I_{c1} = I_Q + V_o/R_L$ 且 $V_{ce1} = V_{CC} - V_o$，消去 $V_o$ 得负载线方程

$$
V_{ce1} = V_{CC} - (I_{c1} - I_Q)R_L \qquad \left(\text{斜率 } \frac{dI_{c1}}{dV_{ce1}} = -\frac{1}{R_L}\right).
$$

- **$R_L = 2\ \mathrm{k\Omega}$：** 斜率 $-1/R_L = -0.5\ \mathrm{mA/V}$。
  - 上端点（$Q_1$ 饱和，$V_{ce1} = 0.2\ \mathrm{V}$，$V_o = 14.8\ \mathrm{V}$）：$(0.2\ \mathrm{V}, 10.26\ \mathrm{mA})$，因 $I_{c1} = 2.86 + 14.8/2 = 10.26\ \mathrm{mA}$。
  - 下端点（$Q_1$ 截止，$I_{c1} = 0$）：$(20.72\ \mathrm{V}, 0)$，因 $I_QR_L = 5.72\ \mathrm{V} < V_{CC} - V_{CE(\text{sat})} = 14.8\ \mathrm{V}$，输出停在 $V_o = -I_QR_L = -5.72\ \mathrm{V}$（$Q_2$ 仍处于有源区，$V_{ce2} = 9.28\ \mathrm{V}$），故 $V_{ce1} = V_{CC} + I_QR_L = 20.72\ \mathrm{V}$。该负载线终止于 $V_{ce1}$ 轴上。
- **$R_L = 10\ \mathrm{k\Omega}$：** 斜率 $-1/R_L = -0.1\ \mathrm{mA/V}$。
  - 上端点（$Q_1$ 饱和，$V_{ce1} = 0.2\ \mathrm{V}$，$V_o = 14.8\ \mathrm{V}$）：$(0.2\ \mathrm{V}, 4.34\ \mathrm{mA})$，因 $I_{c1} = 2.86 + 14.8/10 = 4.34\ \mathrm{mA}$。
  - 有源区负载线下端点（$Q_2$ 饱和，$V_o = -V_{CC} + V_{CE(\text{sat})} = -14.8\ \mathrm{V}$，因 $I_QR_L = 28.6\ \mathrm{V} > V_{CC} - V_{CE(\text{sat})} = 14.8\ \mathrm{V}$）：$(29.8\ \mathrm{V}, 1.38\ \mathrm{mA})$，因 $V_{ce1} = 15 - (-14.8) = 29.8\ \mathrm{V}$、$I_{c1} = 2.86 - 1.48 = 1.38\ \mathrm{mA}$。带斜率的有源区负载线到不了 $V_{ce1}$ 轴（其不可达线性延长线与该轴交于 $43.6\ \mathrm{V}$）。若 $V_i$ 继续向下过驱动至 $-14.1\ \mathrm{V}$ 以下，$Q_2$ 进入更深饱和、$V_o$ 钳位在 $-14.8\ \mathrm{V}$ 附近，$I_{c1}$ 将在 $V_{ce1} \approx 29.8\ \mathrm{V}$ 处近乎竖直下降至 $0$，此时 $Q_1$ 截止。

![Q1 在 Ic–Vce 平面上 RL = 2 kΩ 和 10 kΩ 时的负载线，两线均经过静态工作点 Q(15 V, 2.86 mA)，标出 Q1 饱和、Q1 截止及 Q2 饱和端点](/q/G110/solution-curves.zh.svg)

## 评分说明

- +2：正确求得 $I_Q = 2.86\ \mathrm{mA}$，两条负载线均经过 $Q(15\ \mathrm{V}, 2.86\ \mathrm{mA})$ 且斜率分别为 $-0.5\ \mathrm{mA/V}$（$2\ \mathrm{k\Omega}$）和 $-0.1\ \mathrm{mA/V}$（$10\ \mathrm{k\Omega}$），四个有源区端点均在 ±3% 以内：$2\ \mathrm{k\Omega}$ 从 $(0.2\ \mathrm{V}, 10.26\ \mathrm{mA})$ 到 $(20.72\ \mathrm{V}, 0)$；$10\ \mathrm{k\Omega}$ 从 $(0.2\ \mathrm{V}, 4.34\ \mathrm{mA})$ 到 $(29.8\ \mathrm{V}, 1.38\ \mathrm{mA})$。若忽略 $V_{BE(\text{on})}$ 取 $I_Q = 3.0\ \mathrm{mA}$，且相应端点自洽并在 ±3% 以内——$2\ \mathrm{k\Omega}$ 从 $(0.2\ \mathrm{V}, 10.40\ \mathrm{mA})$ 到 $(21.0\ \mathrm{V}, 0)$、$10\ \mathrm{k\Omega}$ 从 $(0.2\ \mathrm{V}, 4.48\ \mathrm{mA})$ 到 $(29.8\ \mathrm{V}, 1.52\ \mathrm{mA})$——同样给 +2。若在 $10\ \mathrm{k\Omega}$ 负向过驱动进入 $Q_2$ 饱和时额外画出从 $(29.8\ \mathrm{V}, 1.38\ \mathrm{mA})$ 竖直下降到 $(29.8\ \mathrm{V}, 0)$ 的轨迹，物理上正确，同样给满分。
- +1：静态工作点和斜率正确，但有一个端点错误或缺失（例如把 $10\ \mathrm{k\Omega}$ 的斜线直接画到 $V_{ce1}$ 轴上的 $43.6\ \mathrm{V}$，或把 $2\ \mathrm{k\Omega}$ 线延伸超过 $20.72\ \mathrm{V}$）。
- 0：只给出静态工作点 $Q$ 与斜率而无端点，或只给出上端点（$Q_1$ 饱和）而缺失两个下端点（$2\ \mathrm{k\Omega}$ 的 $Q_1$ 截止端点与 $10\ \mathrm{k\Omega}$ 的 $Q_2$ 饱和端点）。
- −2（当作确定结果断言时）：静态工作点不在 $V_{ce1} = V_{CC}$，斜率符号或大小错误（例如误作 $-1/(R_L + R_3)$），或将负载线画成经过原点。
