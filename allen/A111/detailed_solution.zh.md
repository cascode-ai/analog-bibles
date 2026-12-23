# 详细步骤 - A111

M1 向三条支路供电：两条带隙支路的电流为 PTAT，$R_4$ 中的电流为 $V_{REF}/R_4$。保留给定的带隙比值 $R_2/R_1 = 9.39$，使 $V_{REF}$ 在 $T_0$ 处与温度无关；由于 $R_4$ 具有正温度系数，$R_4$ 中的电流随温度上升而下降，正好可以抵消两条 PTAT 支路电流的上升。零温度系数条件确定 $R_4/R_1$，目标电流 $I_{REF}$ 的大小确定整体阻抗标度（$R_1$）。

### 第 1 步 — 带隙支路电流

$R_2$ 和 $R_3$ 的上端都接节点 $V_{REF}$，理想运放使它们的下端电位相等（$V_+ = V_-$）。*（关于 [图 1] 的注记：由于共源 p 沟道晶体管 M1 具有反相增益，实际电路中需将运放的 `+` 与 `−` 输入端相对教材画法对调才能构成负反馈；按题干设定，本文直接采用理想运放虚短条件。）* 由于 $R_2 = R_3$，两支路压降相等，故电流相等，$I_1 = I_2$。

Q1 和 Q2 为同工艺二极管接法的衬底 PNP 晶体管，基极与集电极均接地且发射极电流相等（$I_{E1} = I_1 = I_2 = I_{E2}$）。由指数关系 $I_E \propto A_E\exp(V_{EB}/V_t)$（$\alpha_F$ 匹配）及 $A_{E1} = 10A_{E2}$，发射结电压之差落在 $R_1$ 上：

$$
V_{R1} = V_{EB2} - V_{EB1} = V_t\ln\!\left(\frac{I_{E2}A_{E1}}{I_{E1}A_{E2}}\right) = V_t\ln 10,
\qquad
I_1 = I_2 = \frac{V_t\ln 10}{R_1}.
$$

在室温 $T_0 = 300\ \mathrm{K}$、$V_{t0} = 0.026\ \mathrm{V}$ 时，

$$
V_{t0}\ln 10 = (0.026\ \mathrm{V})\ln 10 \approx 59.87\ \mathrm{mV},
\qquad
2V_{t0}\ln 10 \approx 0.11973\ \mathrm{V}.
$$

由于 $R_1$ 的温度系数为零且 $V_t(T) = V_{t0}(T/T_0)$，$I_1$ 和 $I_2$ 均为严格 PTAT 电流（$\alpha = 1$），与题给 $\gamma - \alpha = 2.2$ 一致。

### 第 2 步 — 基准电压及其温度斜率

节点 $V_{REF}$ 比 Q2 的发射极高 $I_2 R_3 = I_1 R_2$：

$$
V_{REF}(T) = V_{EB2}(T) + \frac{R_2}{R_1}V_t(T)\ln 10.
$$

将题给 $V_{EB}(T)$ 模型在 $T = T_0$ 处对 $T$ 求导（利用 $\frac{k}{q} = \frac{V_{t0}}{T_0}$ 与 $\left.\frac{d}{dT}\left(T\ln\frac{T}{T_0}\right)\right|_{T_0} = 1$）：

$$
\left.\frac{dV_{EB2}}{dT}\right|_{T_0}
= -\frac{V_{G0} - V_{EB2}(T_0) + (\gamma - \alpha)V_{t0}}{T_0}
= -\frac{1.205 - 0.7 + 2.2(0.026)}{300}\ \mathrm{V/K}
= -1.874\ \mathrm{mV/K}.
$$

于是 $V_{REF}(T)$ 在 $T_0$ 处的温度斜率为

$$
\left.\frac{dV_{REF}}{dT}\right|_{T_0}
= \frac{1}{T_0}\left[\frac{R_2}{R_1}V_{t0}\ln 10 - \Big(V_{G0} + (\gamma - \alpha)V_{t0} - V_{EB2}(T_0)\Big)\right]
= \frac{V_{REF}(T_0) - \big[V_{G0} + (\gamma - \alpha)V_{t0}\big]}{T_0}.
$$

令 $\left.\frac{dV_{REF}}{dT}\right|_{T_0} = 0$，得到带隙零温漂比值

$$
\frac{R_2}{R_1} = \frac{V_{G0} + (\gamma - \alpha)V_{t0} - V_{EB2}(T_0)}{V_{t0}\ln 10}
= \frac{0.5622\ \mathrm{V}}{0.059867\ \mathrm{V}} \approx 9.391,
$$

与题给设计值 $R_2/R_1 = 9.39$ 一致。取 $R_2/R_1 = 9.39$ 时，

$$
V_{REF}(T_0) = 0.7\ \mathrm{V} + 9.39(0.059867\ \mathrm{V}) \approx 1.2622\ \mathrm{V} \approx 1.262\ \mathrm{V},
\qquad
\left.\frac{dV_{REF}}{dT}\right|_{T_0} \approx 0
$$

（严格计算为 $-0.16\ \mu\mathrm{V/K}$，即 $-0.12\ \mathrm{ppm/K}$）。

### 第 3 步 — M1 的总电流与输出电流 $I_{REF}$

M1 的漏极电流流入顶端节点 $V_{REF}$，并在 $R_2$、$R_3$ 和 $R_4$ 三条支路间分配。M2 与 M1 完全相同且栅压、源压相同（均工作在饱和区并忽略沟道长度调制，如题干所述），因此 M2 以 1:1 镜像 M1 的漏极电流：

$$
I_{REF}(T) = I_1(T) + I_2(T) + \frac{V_{REF}(T)}{R_4(T)}
= \frac{2V_t(T)\ln 10}{R_1} + \frac{V_{REF}(T)}{R_4(T)}.
$$

### 第 4 步 — $T_0$ 处的零温度系数条件

写出 $R_4(T) = R_4(T_0)\left[1 + TC_{R4}(T - T_0)\right]$，其中 $TC_{R4} = +1500\ \mathrm{ppm/^\circ C} = 0.0015\ \mathrm{K^{-1}}$，而 $R_1$、$R_2$、$R_3$ 的温度系数为零。利用 $\left.\frac{d}{dT}\!\left(\frac{1}{R_4(T)}\right)\right|_{T_0} = -\frac{TC_{R4}}{R_4(T_0)}$ 对 $I_{REF}(T)$ 在 $T = T_0$ 处求导（下文简记 $R_4 = R_4(T_0)$）：

$$
\left.\frac{dI_{REF}}{dT}\right|_{T_0}
= \frac{2V_{t0}\ln 10}{R_1 T_0} + \frac{1}{R_4}\left.\frac{dV_{REF}}{dT}\right|_{T_0} - \frac{V_{REF}(T_0)\,TC_{R4}}{R_4} = 0.
$$

保留 $R_2/R_1 = 9.39$ 使 $\left.\frac{dV_{REF}}{dT}\right|_{T_0} = 0$，此时仅 $R_4$ 的正温度系数使 $R_4$ 支路电流随温度下降，以抵消 $I_1 + I_2$ 的 PTAT 上升：

$$
\frac{2V_{t0}\ln 10}{R_1 T_0} - \frac{V_{REF}(T_0)\,TC_{R4}}{R_4} = 0
\quad\Rightarrow\quad
\frac{R_4}{R_1} = \frac{V_{REF}(T_0)\,TC_{R4}\,T_0}{2V_{t0}\ln 10}.
$$

代入未舍入数值：

$$
\frac{R_4}{R_1}
= \frac{(1.2622\ \mathrm{V})(0.0015\ \mathrm{K^{-1}})(300\ \mathrm{K})}{0.11973\ \mathrm{V}}
\approx 4.7436 \approx 4.74.
$$

（若把 $R_2/R_1 = 9.39$ 对应的极小斜率 $-0.16\ \mu\mathrm{V/K}$ 一并计入，则 $R_4/R_1 \approx 4.7440$，保留三位有效数字仍为 $4.74$。）

### 第 5 步 — 用 $I_{REF}$ 表示各电阻

由第 4 步可知，在零温漂点处 $R_4$ 支路电流为 $\frac{V_{REF}(T_0)}{R_4} = \frac{2V_{t0}\ln 10}{R_1\,TC_{R4}\,T_0} = \frac{0.11973\ \mathrm{V}}{0.45\,R_1} \approx \frac{0.26608\ \mathrm{V}}{R_1}$（即 $\frac{1.2622\ \mathrm{V}}{4.7436\,R_1}$）。代入第 3 步：

$$
I_{REF} = \frac{1}{R_1}\left(0.11973\ \mathrm{V} + \frac{1.2622\ \mathrm{V}}{4.7436}\right)
= \frac{0.11973\ \mathrm{V} + 0.26608\ \mathrm{V}}{R_1}
= \frac{0.3858\ \mathrm{V}}{R_1} \approx \frac{0.386\ \mathrm{V}}{R_1}.
$$

因此（以未舍入中间值计算并保留三位有效数字）：

$$
R_1 = \frac{0.386\ \mathrm{V}}{I_{REF}},\qquad
R_2 = R_3 = 9.39\,R_1 = \frac{3.62\ \mathrm{V}}{I_{REF}},\qquad
R_4 = 4.74\,R_1 = \frac{1.83\ \mathrm{V}}{I_{REF}}.
$$

例如 $I_{REF} = 100\ \mu\mathrm{A}$ 时，$R_1 = 3.86\ \mathrm{k\Omega}$，$R_2 = R_3 = 36.2\ \mathrm{k\Omega}$，$R_4 = 18.3\ \mathrm{k\Omega}$。

### 第 6 步 — 温度漂移检验与一般零温漂解族

采用完整的 $V_{EB}(T)$ 模型与线性 $R_4(T)$ 模型，取 $R_2/R_1 = 9.39$、$R_4/R_1 = 4.744$ 计算，可得 $I_{REF}$ 在 $0\ ^\circ\mathrm{C}$（$273.15\ \mathrm{K}$）时比 $300\ \mathrm{K}$ 值高 $+0.10\%$，在 $70\ ^\circ\mathrm{C}$（$343.15\ \mathrm{K}$）时高 $+0.24\%$。此时仅剩下二阶曲率；$I_{REF}(T)$ 在 $T_0$ 两侧略微向上弯曲，是因为 $1/R_4(T) \propto [1 + TC_{R4}(T - T_0)]^{-1}$ 的正二阶导数主导了 $V_{EB2}(T)$ 较小的负曲率。

其他电阻组合同样可行。将第 2 步中一般化的 $\left.\frac{dV_{REF}}{dT}\right|_{T_0}$ 代入第 4 步零温漂方程，并两边同乘 $R_4 T_0$，可得

$$
2V_{t0}\ln 10\,\frac{R_4}{R_1} = V_{G0} + (\gamma - \alpha)V_{t0} - V_{REF}(T_0)\left(1 - TC_{R4}T_0\right),
$$

其中 $V_{REF}(T_0) = V_{EB2}(T_0) + \frac{R_2}{R_1}V_{t0}\ln 10$。为保证 $R_4/R_1 > 0$（鉴于 $1 - TC_{R4}T_0 = 0.55 > 0$），须满足 $V_{REF}(T_0) < (1.2622\ \mathrm{V})/0.55 \approx 2.295\ \mathrm{V}$，即要求 $0 < R_2/R_1 < 26.64$（约为 $R_2/R_1 < 26.6$）。
