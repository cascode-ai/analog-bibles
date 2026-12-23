# 详细步骤 - G395

$V_{cms}$ 节点是一个 RC 节点，其电阻为 $1/g_{m23}$（二极管连接的 $M_{23}$），电容为 $C_{gs23}$ 加上固定的 90 fF，因此 $|p|=g_{m23}/(C_{gs23}+90\ \mathrm{fF})$。分别在两种电流下计算，再根据固定过驱动电压下各项随电流的标度关系解释其比值。

### 第 1 步 — 极点表达式

输入差分对平衡时，$M_{23}$ 流过 $I_{D23}=|I_{D25}|/2$。二极管连接的器件工作在饱和区，且 $r_o\gg1/g_m$，节点电阻为 $1/g_{m23}$，故该单一 RC 节点的极点为

$$
|p|=\frac{g_{m23}}{C_{gs23}+C_F},\qquad
g_{m23}=\frac{2I_{D23}}{V_{ov23}},\qquad
C_{gs23}=\tfrac23W_{23}LC_{ox},\qquad C_F=90\ \mathrm{fF}.
$$

宽度由平方律 $I_D=\tfrac12k'_n(W/L)V_{ov}^2$ 求得：

$$
W_{23}=\frac{2I_{D23}L}{k'_nV_{ov23}^2}.
$$

### 第 2 步 — $|I_{D25}|=0.4$ mA 时的数值

$I_{D23}=0.2$ mA，故

$$
\begin{aligned}
g_{m23}&=\frac{2(0.2\ \mathrm{mA})}{0.2\ \mathrm V}=2\ \mathrm{mA/V},\\
W_{23}&=\frac{2(0.2\ \mathrm{mA})(0.8\ \mu\mathrm m)}{(127\ \mu\mathrm{A/V^2})(0.2\ \mathrm V)^2}=63.0\ \mu\mathrm m,\\
C_{gs23}&=\tfrac23(63.0\ \mu\mathrm m)(0.8\ \mu\mathrm m)(2.30\ \mathrm{fF/\mu m^2})=77.3\ \mathrm{fF},\\
|p|&=\frac{2\ \mathrm{mA/V}}{77.3\ \mathrm{fF}+90\ \mathrm{fF}}=1.20\times10^{10}\ \mathrm{rad/s}\quad(1.90\ \mathrm{GHz}).
\end{aligned}
$$

### 第 3 步 — $|I_{D25}|=0.1$ mA 时的数值

以 $I_{D23}=0.05$ mA 代入同一组公式：

| $\lvert I_{D25}\rvert$ | $g_{m23}$ | $W_{23}$ | $C_{gs23}$ | $C$ | $\lvert p\rvert$ (rad/s) | $\lvert p\rvert/2\pi$ |
|---|---|---|---|---|---|---|
| 0.4 mA | 2 mA/V | 63.0 µm | 77.3 fF | 167.3 fF | $1.20\times10^{10}$ | 1.90 GHz |
| 0.1 mA | 0.5 mA/V | 15.7 µm | 19.3 fF | 109.3 fF | $4.57\times10^{9}$ | 0.728 GHz |

电流降为四分之一时，极点降低 $(1.20\times10^{10})/(4.57\times10^{9})\approx 2.6$ 倍。

### 第 4 步 — 为何极点降幅小于 4 倍但不保持不变

$V_{ov23}$ 固定时，$g_{m23}=2I_{D23}/V_{ov23}$ 与 $W_{23}\propto I_{D23}$ 都与电流成正比，因此仅 $g_{m23}/C_{gs23}$ 与电流无关（它由 $V_{ov}$ 和 $L$ 决定，与 $f_T$ 类似）。而 90 fF 负载，即 $M_{23}$ 所镜像的晶体管的栅极，并不随之缩放：

$$
\frac{|p|_{0.1}}{|p|_{0.4}}=\frac{g_{m,0.1}}{g_{m,0.4}}\cdot\frac{C_{0.4}}{C_{0.1}}
=\frac14\cdot\frac{167.3\ \mathrm{fF}}{109.3\ \mathrm{fF}}\approx\frac{0.25}{0.654}\approx 0.38.
$$

因此电容只降到原值的 0.654，而 $g_m$ 降到 0.25，极点约降低 2.6 倍。只有当固定电容可以忽略时，极点才保持不变；由于 $C_{gs23}$ 确实减小，极点也不会降低整整 4 倍。所以降低共模检测放大器的功耗，会使共模反馈（CMFB）环路中的这一次极点下移，减小该环路的相位裕度。
