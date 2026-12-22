# 详细步骤 - alsim-08-4-07

从 [图 2] 读出仿真翻转点，核验开关点推导过程，改用正确的跨导参数 $\beta$ 重新计算翻转点，并通过 SPICE 重新仿真加以验证。题给手算值 $\pm 0.136\text{ V}$ 与 [图 2] 之间的较大偏差源于手算中的一处算术失误，而非开关理论本身失效；修正 $\beta$ 后，只剩下约 $5\text{ mV}$ 的二阶效应差异。

### 第 1 步 — 从 [图 2] 读取仿真结果

在 [图 2] 中，输入为负时 $v_{o2}$ 保持在 $2.5\text{ V}$，输入为正时降至约 $1.18\text{–}1.20\text{ V}$。
- 上升扫描时，$v_{o2}$ 在 $+0.08\text{ V}$ 附近缓慢弯曲降至约 $2.3\text{ V}$，随后陡降并在 $+0.094\text{ V}$ 到达 $1.24\text{ V}$，中点翻转约在 $V_{TRP}^+ \approx +0.09\text{ V}$。
- 下降扫描时，$v_{o2}$ 沿二极管连接的 M4 特性上升，在 $-0.08\text{ V}$ 达到约 $1.53\text{ V}$ 后陡升，在 $-0.10\text{ V}$ 回到 $2.49\text{ V}$，中点约在 $-0.09\text{ V}$（上拐角在 $-0.10\text{ V}$）。

仿真回线在 $\pm 0.09\text{ V}$ 附近基本对称（若按过渡端点读数则为 $+0.09\text{ V}$ 与 $-0.10\text{ V}$），而题给手算给出 $\pm 0.136\text{ V}$，偏大达约 $40\text{–}50\%$。

### 第 2 步 — 核验开关点推导

考察 $v_{in}$ 从很负的值开始上升（$v_{in} \ll 0$）：
- M1 经二极管连接的负载 M3 承载全部尾电流 $i_5 = 20\ \mu\mathrm{A}$，而 M2 截止（$i_2 = 0$）。
- M6 与 M3 的宽长比之比为 $(W/L)_6 / (W/L)_3 = 10/2 = 5$，试图向 $v_{o2}$ 节点提供最大 $5i_3$ 的电流。由于 $i_2 = 0$，M6 被深压入线性区（$v_{SD6} \approx 0$），将 $v_{o2}$ 拉高至 $V_{DD} = 2.5\text{ V}$。
- 此时 $v_{SG4} = v_{SG7} = V_{DD} - v_{o2} \approx 0 < |V_{TP}| = 0.7\text{ V}$，故 M4 和 M7 均处于截止区（$i_4 = i_7 = 0$）。

随着 $v_{in}$ 上升，M2 开始分流（$i_2 > 0$），$i_1 = i_5 - i_2$ 相应减小。只要 $i_2 < i_{6,\mathrm{sat}} = 5i_1$，M6 便保持在线性区并将 $v_{o2}$ 维持在高电平。忽略沟道长度调制时，当 $i_2 = i_6 = 5i_3 = 5i_1$ 时 M6 进入饱和区。结合 $i_1 + i_2 = i_5 = 20\ \mu\mathrm{A}$：

$$
i_1 = i_3 = \frac{i_5}{1 + 5} = \frac{20}{6} = 3.33\ \mu\mathrm{A}, \qquad
i_2 = i_6 = \frac{5i_5}{6} = \frac{100}{6} = 16.67\ \mu\mathrm{A}.
$$

此时由 $\beta_3 = K'_P (W_3/L_3) = (50)(2) = 100\ \mu\mathrm{A/V^2}$ 可得 M3 的过驱动电压 $v_{OV3} = \sqrt{2(3.333)/100} = 0.258\text{ V}$（$v_{o1} = 2.5 - 0.958 = 1.54\text{ V}$），故 M6 在 $v_{o2} = V_{DD} - v_{OV3} \approx 2.24\text{ V}$ 进入饱和。$v_{in}$ 再略微增大便有 $i_2 > i_{6,\mathrm{sat}}$，$v_{o2}$ 迅速下拉穿过 $V_{DD} - |V_{TP}| = 1.80\text{ V}$，使 M4 和 M7 导通并闭合交叉耦合 PMOS 正反馈环路，将 $v_{o2}$ 锁存至低电平。完全翻转后，全部尾电流 $i_2 = i_5 = 20\ \mu\mathrm{A}$ 流经二极管连接的 M4，平方律下的输出低电平为

$$
v_{o2,\mathrm{low}} = V_{DD} - \left(|V_{TP}| + \sqrt{\frac{2i_5}{K'_P(W_4/L_4)}}\right)
= 2.5 - \left(0.7 + \sqrt{\frac{40}{100}}\right) = 1.17\ \mathrm{V},
$$

与 [图 2] 吻合。由于 M1 栅极接地、$v_{in}$ 加在 M2 栅极，有

$$
V_{TRP}^+ = v_{in} = v_{GS2} - v_{GS1},
$$

由 M7 与 M4 的对称性得 $V_{TRP}^- = -V_{TRP}^+$。此外，M1 和 M2 共用源极节点（$V_{SB1} = V_{SB2}$），考虑体效应后的阈值电压仍严格相等（$V_{TN1} = V_{TN2}$），在 $v_{GS2} - v_{GS1}$ 中完全相消。因此，题给推导中的开关条件本身是正确的。

### 第 3 步 — 定位错误：$\beta$ 被减半

由饱和区平方律公式 $i_D = \tfrac{1}{2}\beta(v_{GS} - V_{TN})^2$ 反解 $v_{GS}$ 得

$$
v_{GS} = V_{TN} + \sqrt{\frac{2i_D}{\beta}}, \qquad
\beta = K'_N\frac{W}{L}.
$$

对 M1 与 M2，有 $W/L = 10\ \mu\mathrm{m}/1\ \mu\mathrm{m} = 10$ 且 $K'_N = 110\ \mu\mathrm{A/V^2}$，因此

$$
\beta = (110\ \mu\mathrm{A/V^2})(10) = 1100\ \mu\mathrm{A/V^2}.
$$

题给手算却在根号分母中代入了 $(5)(110) = 550\ \mu\mathrm{A/V^2}$ 而非 $(10)(110) = 1100\ \mu\mathrm{A/V^2}$，相当于把因子 $1/2$ 重复用了两次（或错将 $W/L = 5$ 代入）。将 $\beta$ 减半使两个过驱动电压都偏大 $\sqrt{2}$ 倍。改用 $\beta = 1100\ \mu\mathrm{A/V^2}$ 与未舍入电流 $i_1 = 20/6\ \mu\mathrm{A}$、$i_2 = 100/6\ \mu\mathrm{A}$ 重新计算：

$$
v_{GS1} - V_{TN} = \sqrt{\frac{2(20/6)}{1100}} = 0.0778\ \mathrm{V} \approx 0.078\ \mathrm{V}, \qquad
v_{GS2} - V_{TN} = \sqrt{\frac{2(100/6)}{1100}} = 0.1741\ \mathrm{V} \approx 0.174\ \mathrm{V},
$$

$$
V_{TRP}^{\pm} = \pm(0.1741 - 0.0778) = \pm 0.0962\ \mathrm{V} \approx \pm 0.096\ \mathrm{V}.
$$

仅修正这一处错误，手算结果便由 $\pm 0.136\text{ V}$ 变为 $\pm 0.096\text{ V}$，与 [图 2] 仅差约 $0.01\text{ V}$。

### 第 4 步 — 重新仿真验证

题干给出了 $K'$ 与 $V_T$，但未给出 $\lambda$、$\gamma$、$\phi$ 及寄生电容参数。为此，在 ngspice 中按 [图 1] 搭建电路，施加准静态慢三角波 $v_{in} \in [-0.5\text{ V}, +0.5\text{ V}]$（周期 $T = 200\text{ ms}$），对比两组 LEVEL-1 仿真设置：
1. **理想平方律 LEVEL-1**（$\lambda = 0$，理想尾电流 $i_5 = 20\ \mu\mathrm{A}$，分别测试 $\gamma = 0$ 与 $\gamma_N = 0.4\ \mathrm{V}^{1/2}$、$\gamma_P = 0.57\ \mathrm{V}^{1/2}$）：两种情况下均得到 $V_{TRP}^\pm = \pm 0.096\text{ V}$（$\pm 0.0962\text{ V}$）及 $v_{o2,\mathrm{low}} = 1.17\text{ V}$，直接验证了修正公式以及体效应的严格相消。
2. **Allen & Holberg 典型 $0.8\ \mu\mathrm{m}$ LEVEL-1 模型**（$\lambda_N = 0.04\ \mathrm{V}^{-1}$，$\lambda_P = 0.05\ \mathrm{V}^{-1}$，$\gamma_N = 0.4\ \mathrm{V}^{1/2}$，$\gamma_P = 0.57\ \mathrm{V}^{1/2}$，$\phi_N = 0.7\text{ V}$，$\phi_P = 0.8\text{ V}$ 及典型重叠/结电容，配匹配电流镜 $W_5 = W_8 = 10\ \mu\mathrm{m}$、$I_{\mathrm{BIAS}} = 20\ \mu\mathrm{A}$）：得到 $V_{TRP}^\pm = \pm 0.091\text{ V}$（$\pm 0.0911\text{ V}$）与 $v_{o2,\mathrm{low}} = 1.18\text{ V}$（若用理想 $20\ \mu\mathrm{A}$ 尾电流源代替 M5–M8，则为 $\pm 0.090\text{ V}$ 与 $1.19\text{ V}$）。

![i5 = 20 µA 时 vo2 随 vin 变化的 LEVEL-1 准静态仿真迟滞回线，对比仿真翻转点（±0.091 V）、修正手算（±0.096 V）与题给手算（±0.136 V）](/q/alsim-08-4-07/solution-hysteresis.zh.svg)

| 参数 | 题给手算 | 修正手算（$\lambda=0$） | LEVEL-1（$\lambda=0$） | LEVEL-1（Allen $0.8\ \mu\mathrm{m}$） | [图 2] |
|---|---|---|---|---|---|
| $V_{TRP}^+$ | $+0.136\text{ V}$ | $+0.096\text{ V}$ | $+0.096\text{ V}$ | $+0.091\text{ V}$ | $\approx +0.09\text{ V}$ |
| $V_{TRP}^-$ | $-0.136\text{ V}$ | $-0.096\text{ V}$ | $-0.096\text{ V}$ | $-0.091\text{ V}$ | $\approx -0.09\text{ 至 }-0.10\text{ V}$ |
| $v_{o2}$ 高电平 | $2.50\text{ V}$ | $2.50\text{ V}$ | $2.50\text{ V}$ | $2.50\text{ V}$ | $\approx 2.50\text{ V}$ |
| $v_{o2}$ 低电平 | — | $1.17\text{ V}$ | $1.17\text{ V}$ | $1.18\text{ V}$ | $\approx 1.18\text{–}1.20\text{ V}$ |

作为对照，若采用教材对应的 $0.8\ \mu\mathrm{m}$ LEVEL-3 模型（其本征 $\mu_{0N}C_{ox} \approx 163\ \mu\mathrm{A/V^2}$ 高于 $110\ \mu\mathrm{A/V^2}$），翻转点会进一步略移至 $\approx \pm 0.08\text{ V}$。

### 第 5 步 — 解释剩余的数毫伏差异

将 $\beta$ 修正为 $1100\ \mu\mathrm{A/V^2}$ 后，修正手算值 $\pm 0.096\text{ V}$ 与仿真值 $\pm 0.091\text{ V}$（以及 [图 2]）之间仅剩约 $5\text{ mV}$ 的差异，主要来自以下二阶效应：

- **M1–M2 的沟道长度调制（LEVEL-1 下的主导项）：** 翻转附近 $v_S \approx -1.03\text{ V}$、$v_{o1} \approx 1.54\text{ V}$、$v_{o2} \approx 1.80\text{ V}$，对应 $v_{DS1} \approx 2.57\text{ V}$、$v_{DS2} \approx 2.83\text{ V}$。在 $\lambda_N = 0.04\ \mathrm{V}^{-1}$ 下，$(1 + \lambda_N v_{DS}) \approx 1.10\text{–}1.11$ 使 M1、M2 的等效 $\beta$ 提高约 $11\%$，从而使两个过驱动电压均缩小 $1/\sqrt{1.11} \approx 0.95$ 倍（约 $-4.8\text{ mV}$）；此外，$v_{DS2} > v_{DS1}$ 使 $v_{OV2}$ 的减小略大于 $v_{OV1}$（约 $-0.6\text{ mV}$）。
- **M3/M6 与尾电流镜 M5–M8 的沟道长度调制：** 翻转处 $v_{SD6} \approx 0.70\text{ V} < v_{SD3} \approx 0.96\text{ V}$，故镜像比 $i_6/i_3 = 5(1+\lambda_P v_{SD6})/(1+\lambda_P v_{SD3}) \approx 4.94 < 5$，使 $V_{TRP}^+$ 再减小约 $-0.6\text{ mV}$。相反，在尾电流镜 M5–M8 中，$v_{DS5} \approx 1.47\text{ V} > v_{DS8} \approx 0.89\text{ V}$ 使镜像尾电流由 $20\ \mu\mathrm{A}$ 略增至约 $20.45\ \mu\mathrm{A}$，回补约 $+1.0\text{ mV}$。上述几项合计为 $96.2 - 4.8 - 0.6 - 0.6 + 1.0 \approx 91.2\text{ mV}$，与仿真结果 $91.1\text{ mV}$ 高度吻合。
- **有限 $\lambda$ 下的翻转过渡与锁存开启：** 在 $v_{o2} > V_{DD} - |V_{TP}| = 1.80\text{ V}$ 时，M4 和 M7 均截止（$g_{m7} = 0$），正反馈并不会在 M6 饱和之前起作用。存在有限 $\lambda$ 时，M6 在 $v_{o2} \approx 2.24\text{ V}$（$v_{in} \approx +89\text{ mV}$）处进入饱和，随后 $v_{o2}$ 经高阻节点（$r_{o2} \parallel r_{o6}$）快速跌至 $1.80\text{ V}$（$v_{in} \approx +91\text{ mV}$），此时 M4 与 M7 导通并闭合正反馈环路（$T = (g_{m6} R_{o2})(g_{m7} R_{o1}) \ge 1$），触发输出跳变锁存。
- **更高阶器件模型与曲线步长：** 更高阶 SPICE 模型（如 LEVEL 3）引入短沟道效应、迁移率退化及亚阈值导电；此外，[图 2] 较粗的扫描步长使跳变段在翻转前拐点（约 $\pm 0.08\text{ V}$）与翻转后电平（$+0.094\text{ V}$ / $-0.10\text{ V}$）之间呈现轻微倾斜。

综上，M1 和 M2 的体效应在共源差分对中严格相消，不起直接作用；原比较中吻合度差，几乎完全是由错用 $\beta = 550$ 而非 $1100\ \mu\mathrm{A/V^2}$ 所致。
