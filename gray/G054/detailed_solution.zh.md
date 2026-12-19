# 详细步骤 - G054

### 第 1 步 — 电路模型与小信号参数

假设 npn 晶体管在给定的直流集电极电流 $I_C$ 下工作于正向放大区。图 1 中，发射极接地，基极由输入电压源驱动，集电极通过 $R_C$ 接到 $V_{CC}$。输出电压为集电极对地电压。

在低频小信号等效电路中，理想直流电源 $V_{CC}$ 为交流地。混合 π 模型中，$r_\pi$ 是基极与发射极之间的电阻，$r_o$ 是计及厄利效应的集电极与发射极之间的电阻，受控电流源 $g_mv_{be}$ 的方向从集电极指向发射极。由于 $r_b=0$ 且发射极接地，小信号基极－发射极电压为 $v_{be}=v_i$。

在指定的偏置下，晶体管跨导 $g_m$ 和输入电阻参数 $r_\pi$ 分别为

$$
g_m=\frac{I_C}{V_T}
=\frac{250\ \mu\mathrm{A}}{26\ \mathrm{mV}}
=9.62\ \mathrm{mA/V},
$$

$$
r_\pi=\frac{\beta_0}{g_m}
=\frac{200}{9.62\ \mathrm{mA/V}}
=20.8\ \mathrm{k\Omega}.
$$

采用常用的厄利效应近似，晶体管输出电阻为

$$
r_o\approx\frac{V_A}{I_C}
=\frac{130\ \mathrm{V}}{250\ \mu\mathrm{A}}
=520\ \mathrm{k\Omega}.
$$

### 第 2 步 — 输入电阻

设 $i_i$ 为流入基极的小信号输入电流。输入电流通过 $r_\pi$ 流向地，由欧姆定律得

$$
i_i=\frac{v_{be}}{r_\pi}=\frac{v_i}{r_\pi}.
$$

输入电阻等于输入电压与输入电流之比。

$$
R_i=\frac{v_i}{i_i}=r_\pi=20.8\ \mathrm{k\Omega}.
$$

### 第 3 步 — 跨导

测量该级跨导时，将小信号输出对地短路（$v_o=0$）。定义 $i_o$ 为从集电极输出端口流入放大器的小信号电流，由外部短路线或测试源提供。

根据集电极节点的基尔霍夫电流定律，有

$$
i_o=g_mv_{be}+\frac{v_o}{R_C}+\frac{v_o}{r_o}.
$$

当 $v_o=0$ 时，$R_C$ 和 $r_o$ 均无小信号电流。因此 $i_o=g_mv_i$，短路跨导为

$$
G_m=\left.\frac{i_o}{v_i}\right|_{v_o=0}
=g_m=9.62\ \mathrm{mA/V}.
$$

### 第 4 步 — 输出电阻

将小信号输入电压源置零，在集电极施加测试电压 $v_o$。由于 $v_i=0$，所以 $v_{be}=0$，受控电流源的电流为零。

根据第 3 步的集电极节点电流方程，测试电流为

$$
i_o=\frac{v_o}{R_C}+\frac{v_o}{r_o}.
$$

因此输出电阻为

$$
R_o=\left.\frac{v_o}{i_o}\right|_{v_i=0}
=\left(\frac{1}{R_C}+\frac{1}{r_o}\right)^{-1}
=R_C\parallel r_o.
$$

代入题给的 $R_C$ 和第 1 步求得的 $r_o$，得

$$
R_o=\frac{(20\ \mathrm{k\Omega})(520\ \mathrm{k\Omega})}
{20\ \mathrm{k\Omega}+520\ \mathrm{k\Omega}}
\approx19.3\ \mathrm{k\Omega}.
$$

由于 $r_o$ 是 $R_C$ 的 26 倍，晶体管的有限输出电阻使该级输出电阻相对于 $R_C$ 降低约 4%。

### 结果

$$
R_i=20.8\ \mathrm{k\Omega},\qquad
G_m=9.62\ \mathrm{mA/V},\qquad
R_o\approx19.3\ \mathrm{k\Omega}.
$$
