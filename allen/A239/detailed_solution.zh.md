# 详细步骤 - A239

输入为 $0.5\ \mathrm{V}$ 时输出远离静态工作点，因此直接求解大信号电路。先假设各管工作状态，利用平方律电流公式列写输出节点 KCL 并求解，最后检验工作区假设。

### 第 1 步 — 栅极电压与可能的工作状态

当 $v_{IN}=0.5\ \mathrm{V}$ 时，两只 $0.7\ \mathrm{V}$ 偏置电池使两个栅极电压分别为

$$
V_{G1}=0.5+0.7=1.2\ \mathrm{V},\qquad V_{G2}=0.5-0.7=-0.2\ \mathrm{V}.
$$

M2 为 p 沟道管且源极接 $v_{OUT}$，因此只有满足下式时 M2 才导通：

$$
V_{SG2}=v_{OUT}-V_{G2}=v_{OUT}-(-0.2\ \mathrm{V})>|V_{TP}|=0.5\ \mathrm{V}
\quad\Longleftrightarrow\quad
v_{OUT}>0.3\ \mathrm{V}.
$$

由于在 $500\ \Omega$ 负载下正输入使输出上升的幅度小于 $v_{IN}$，先假设 M2 截止、由 M1 在饱和区单独驱动负载 $R_L$。

### 第 2 步 — M1 饱和时的输出节点 KCL

在 M2 截止且 $\lambda=0$ 时，M1 的饱和漏极电流全部流入 $R_L$：

$$
\frac{K'_N}{2}\frac{W_1}{L_1}(V_{G1}-v_{OUT}-V_{TN})^2=\frac{v_{OUT}}{R_L}.
$$

代入 $\frac{K'_N}{2}\frac{W_1}{L_1}=\frac{100\ \mu\mathrm{A/V^2}}{2}\cdot 50=2.5\ \mathrm{mA/V^2}$ 与 $V_{G1}-V_{TN}=1.2-0.5=0.7\ \mathrm{V}$，得

$$
(2.5\ \mathrm{mA/V^2})(0.7\ \mathrm{V}-v_{OUT})^2=\frac{v_{OUT}}{500\ \Omega}.
$$

两边同乘 $500\ \Omega$（注意 $(2.5\ \mathrm{mA/V^2})(500\ \Omega)=1.25\ \mathrm{V^{-1}}$），并以伏为单位记 $v=v_{OUT}$：

$$
1.25(0.7-v)^2=v\quad\Rightarrow\quad 1.25v^2-2.75v+0.6125=0,
$$

$$
v=\frac{2.75-\sqrt{2.75^2-4(1.25)(0.6125)}}{2(1.25)}=\frac{2.75-\sqrt{4.5}}{2.5}=0.2515,
$$

即 $v_{OUT}=0.2515\ \mathrm{V}$。另一个根 $v=(2.75+\sqrt{4.5})/2.5=1.9485\ \mathrm{V}\approx 1.95\ \mathrm{V}$ 会导致 $V_{GS1}=1.2-1.95=-0.75\ \mathrm{V}<V_{TN}$（且高于 $+1.5\ \mathrm{V}$ 电源电压），应舍去。

### 第 3 步 — 工作区检验与对比

- **M2 截止检验：** $v_{OUT}=0.2515\ \mathrm{V}<0.3\ \mathrm{V}$，故 $V_{SG2}=0.2515-(-0.2)=0.4515\ \mathrm{V}\approx 0.45\ \mathrm{V}<|V_{TP}|=0.5\ \mathrm{V}$，M2 确实截止。
- **M1 饱和检验：** $V_{GS1}=1.2-0.2515=0.9485\ \mathrm{V}>V_{TN}=0.5\ \mathrm{V}$，过驱动电压 $V_{GS1}-V_{TN}=0.4485\ \mathrm{V}\approx 0.45\ \mathrm{V}$，且 $V_{DS1}=1.5-0.2515=1.2485\ \mathrm{V}\approx 1.25\ \mathrm{V}>0.4485\ \mathrm{V}$，故 M1 处于饱和区。
- **负载电流：** $I_L=I_{D1}=0.2515\ \mathrm{V}/500\ \Omega=0.503\ \mathrm{mA}\approx 0.50\ \mathrm{mA}$，全部由 M1 提供。

因此

$$
v_{OUT}\approx 0.25\ \mathrm{V}\quad(0.2515\ \mathrm{V}).
$$

**与静态小信号增益的对比：** 在 $v_{IN}=0\ \mathrm{V}$ 静态工作点，由对称性得 $v_{OUT}=0\ \mathrm{V}$、$V_{GS1}=V_{SG2}=0.7\ \mathrm{V}$、$\frac{1}{2}K'_N(W_1/L_1)=\frac{1}{2}K'_P(W_2/L_2)=2.5\ \mathrm{mA/V^2}$、$I_{DQ}=(2.5\ \mathrm{mA/V^2})(0.2\ \mathrm{V})^2=100\ \mu\mathrm{A}$、$g_{m1}=g_{m2}=2(2.5\ \mathrm{mA/V^2})(0.2\ \mathrm{V})=1.0\ \mathrm{mS}$，因而静态小信号增益为 $A_v=(g_{m1}+g_{m2})R_L/[1+(g_{m1}+g_{m2})R_L]=0.5$。由于对称器件的平方项在两管同时导通时恰好抵消，$v_{OUT}=0.5\,v_{IN}$ 严格成立，直至 $v_{IN}=0.4\ \mathrm{V}$（$v_{OUT}=0.2\ \mathrm{V}$）时 M2 截止。在 $v_{IN}=0.5\ \mathrm{V}$ 处电路刚进入单管工作区，因此大信号增益 $0.2515/0.5\approx 0.503$ 仍与 $0.5$ 非常接近。
