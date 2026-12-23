# 详细步骤 - G338

乘法器位于反相运放电路的反馈通路中。先假设为负反馈，利用虚地求出 $Z$ 与 $V_{\text{in}}$ 的关系，再由乘法器方程解出 $V_{\text{out}}$，最后检查 $V_{\text{ref}}$ 取何值时反馈确实为负。

### 第 1 步 — 虚地节点方程

理想运放处于负反馈环路中时，差分输入电压为零，输入端不吸取电流。同相输入端接地，因此反相节点为 $0\ \mathrm{V}$ 的虚地（virtual ground）。两个相等的电阻 $R$ 分别把该节点接到 $V_{\text{in}}$ 和乘法器输出 $Z$；对反相节点列 KCL：

$$
\frac{V_{\text{in}}-0}{R}+\frac{Z-0}{R}=0\quad\Longrightarrow\quad Z=-V_{\text{in}} .
$$

因此运放会把输出驱动到使乘法器恰好输出 $-V_{\text{in}}$ 的值。

### 第 2 步 — 乘法器方程与传输特性

乘法器的输入为 $X=V_{\text{out}}$（运放输出）和 $Y=V_{\text{ref}}$，故

$$
Z=0.1\,XY=0.1\,V_{\text{out}}V_{\text{ref}} .
$$

与第 1 步的结果联立：

$$
0.1\,V_{\text{out}}V_{\text{ref}}=-V_{\text{in}}\quad\Longrightarrow\quad
V_{\text{out}}=-\frac{10\,V_{\text{in}}}{V_{\text{ref}}},
$$

其中所有电压均以 $\mathrm{V}$ 为单位（由于乘法器比例常数为 $0.1\ \mathrm{V}^{-1}$，系数 $-10$ 带有 $\mathrm{V}$ 的量纲）。

该电路是模拟除法器：以 $-10\ \mathrm{V}$ 的比例因子计算 $V_{\text{in}}/V_{\text{ref}}$。当 $V_{\text{ref}} > 0$ 固定时，直流传输特性 $V_{\text{out}}$–$V_{\text{in}}$ 是一条过原点、斜率为 $-10/V_{\text{ref}}$ 的直线；例如 $V_{\text{ref}}=10\ \mathrm{V}$ 时斜率为 $-1$，$V_{\text{ref}}=1\ \mathrm{V}$ 时斜率为 $-10$。

### 第 3 步 — 负反馈条件与工作范围

第 1 步假设了负反馈，因此必须检验环路极性。保持 $V_{\text{in}}$ 不变，设 $V_{\text{out}}$ 升高一个小增量 $\delta$。乘法器输出升高 $0.1\,V_{\text{ref}}\,\delta$，经两个等值电阻 $R$–$R$ 分压后，反相节点升高其一半，即 $0.05\,V_{\text{ref}}\,\delta$。因此返回到反相输入端的反馈系数为 $f = \partial v_-/\partial V_{\text{out}} = 0.05\,V_{\text{ref}}$；若运放具有有限开环增益 $A_0$，则环路增益为 $T = A_0 f = 0.05\,A_0 V_{\text{ref}}$（闭环增益为 $V_{\text{out}}/V_{\text{in}} = -(A_0/2)/(1 + 0.05\,A_0 V_{\text{ref}})$，仅当 $T > 0$ 时在 $A_0 \to \infty$ 极限下收敛到 $-10/V_{\text{ref}}$）。由于该节点接运放反相输入端，只有当 $0.05\,V_{\text{ref}}\,\delta$ 与 $\delta$ 同号时，运放才会压低输出以抵消原扰动：

$$
V_{\text{ref}}>0 .
$$

当 $V_{\text{ref}}<0$ 时，乘法器使反馈信号反相，导致 $T < 0$（正反馈），平衡点不稳定，输出锁定在电源极限，上述除法公式不再适用。当 $V_{\text{ref}}=0$ 时，$Z \equiv 0$，反馈通路断开，运放处于开环状态，任意 $V_{\text{in}}\ne 0$ 均会使输出饱和。当 $V_{\text{ref}}\to0^+$ 时，反馈系数 $0.05\,V_{\text{ref}}$（以及任意有限 $A_0$ 下的环路增益 $T = 0.05\,A_0 V_{\text{ref}}$）趋于零，同时所需输出 $-10\,V_{\text{in}}/V_{\text{ref}}$ 无限增大，输出饱和。在各端口均为典型 $\pm10\ \mathrm{V}$ 信号范围下，保持 $|V_{\text{out}}|\le10\ \mathrm{V}$ 要求 $|V_{\text{in}}|\le V_{\text{ref}}$（且 $0 < V_{\text{ref}} \le 10\ \mathrm{V}$，此时同时满足 $|Z| = |V_{\text{in}}| \le 10\ \mathrm{V}$）。
