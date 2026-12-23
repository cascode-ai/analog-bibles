# 详细步骤 - grsim-07-42

折叠节点（folding node，即 $M_1$ 漏极 / $M_{1A}$ 源极，以及对称的 $M_2$ 漏极 / $M_{2A}$ 源极）是由多个器件电容负载的低阻节点，因此其产生的次极点远高于由 $g_{m1}$ 和 $C_L$ 决定的单位增益频率。用短路时间常数法估算该极点时，先将折叠节点上并联到交流地的全部电容合并为单个等效节点电容 $C_X$，再将其他所有节点上的电容短路，求从 $C_X$ 两端看进去的电阻 $R_X$。由于两条差分信号支路在输出端并联相加，两个相同的折叠节点极点在总传递函数中合并为单个净极点。随后由 $-\arctan(\omega_u/|p_{nd}|)$ 求出单位增益频率处的相移，并用 ngspice 核对工作点、极点位置和相位分配。

### 第 1 步 — 直流工作点与小信号参数

在折叠节点 $d_1$（$M_1$ 与 $M_{11}$ 的漏极、$M_{1A}$ 的源极）处，两路 $100\ \mu\mathrm{A}$ 偏置电流均向下流入 $d_1$：其中 $100\ \mu\mathrm{A}$ 来自 $p$ 沟道输入管 $M_1$ 的漏极，另 $100\ \mu\mathrm{A}$ 从 $p$ 沟道电流镜（$M_3$–$M_{3A}$）向下经 $n$ 沟道共栅管 $M_{1A}$ 流入 $d_1$，二者汇合为 $200\ \mu\mathrm{A}$ 后由 $n$ 沟道电流沉 $M_{11}$ 向下吸入 $-V_{SS}$。右侧支路（$M_2$、$M_{2A}$、$M_{12}$）完全对称。

所有晶体管工作在饱和区，且 $\lambda=0$、$\gamma=0$，按平方律模型有

$$
|V_{ov}| = \sqrt{\frac{2|I_D|}{\mu C_{ox}(W/L)}}, \qquad g_m = \sqrt{2\mu C_{ox}(W/L)|I_D|}.
$$

代入题给参数可得：

- 输入对管（$M_1$、$M_2$）及电流镜管（$M_3$、$M_{3A}$、$M_4$、$M_{4A}$），$p$ 沟道，$W/L = 10$，$|I_D| = 100\ \mu\mathrm{A}$：
  $$
  |V_{ov1}| = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(30\ \mu\mathrm{A/V^2})(10)}} = 0.8165\ \mathrm{V}, \qquad g_{m1} = \sqrt{2(30\ \mu\mathrm{A/V^2})(10)(100\ \mu\mathrm{A})} = 0.2449\ \mathrm{mA/V}.
  $$
- 尾电流源 $M_5$，$p$ 沟道，$W/L = 10$，$|I_D| = 200\ \mu\mathrm{A}$：
  $$
  |V_{ov5}| = \sqrt{\frac{2(200\ \mu\mathrm{A})}{(30\ \mu\mathrm{A/V^2})(10)}} = 1.1547\ \mathrm{V}.
  $$
- 共栅管（$M_{1A}$、$M_{2A}$），$n$ 沟道，$W/L = 10$，$I_D = 100\ \mu\mathrm{A}$：
  $$
  V_{ov1A} = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(60\ \mu\mathrm{A/V^2})(10)}} = 0.5774\ \mathrm{V}, \qquad g_{m1A} = \sqrt{2(60\ \mu\mathrm{A/V^2})(10)(100\ \mu\mathrm{A})} = 0.3464\ \mathrm{mA/V}, \qquad \frac{1}{g_{m1A}} = 2.887\ \mathrm{k\Omega}.
  $$
- 底部电流沉（$M_{11}$、$M_{12}$），$n$ 沟道，宽度加倍 $W/L = 20$，$I_D = 200\ \mu\mathrm{A}$：
  $$
  V_{ov11} = \sqrt{\frac{2(200\ \mu\mathrm{A})}{(60\ \mu\mathrm{A/V^2})(20)}} = 0.5774\ \mathrm{V}.
  $$

题给条件 $V_{GD11} = V_{GD12} = 0$ 给出 $V_{DS11} = V_{GS11} = V_t + V_{ov11} = 1.2774\ \mathrm{V} > V_{ov11}$，保证 $M_{11}$ 和 $M_{12}$ 处于饱和区，同时唯一确定了 SPICE 仿真中折叠节点的直流电位（进而确定 $V_{\text{BIAS2}}$）。

### 第 2 步 — 折叠节点的电容

由于 $v_i$ 为理想电压驱动，$M_{11}$ 和 $M_{1A}$ 的栅极由低阻抗点偏置，且所有晶体管衬底接至交流地电源轨（$p$ 沟道接 $V_{DD}$，$n$ 沟道接 $-V_{SS}$），因此接在 $M_1$ 漏极（节点 $d_1$）上的每个器件电容都直接接在 $d_1$ 与交流地之间。应用短路时间常数法前，先将这些并联电容合并为单个集中节点电容 $C_X$（避免并联电容构成电容回路）：

| 电容 | 连接方式 | 数值 |
|---|---|---|
| $C_{gd1}$ | $d_1$ 至 $v_{i+}$（交流地） | 3 fF |
| $C_{db1}$ | $d_1$ 至 $V_{DD}$（交流地） | 10 fF |
| $C_{gd11}$（宽度加倍） | $d_1$ 至 $V_{\text{BIAS3}}$（交流地） | 6 fF |
| $C_{db11}$（宽度加倍） | $d_1$ 至 $-V_{SS}$（交流地） | 20 fF |
| $C_{gs1A}$ | $d_1$ 至 $V_{\text{BIAS2}}$（交流地） | 20 fF |
| $C_{sb1A}$ | $d_1$ 至 $-V_{SS}$（交流地） | 10 fF |
| 合计 $C_{X}$ | $d_1$ 至交流地 | 69 fF |

### 第 3 步 — 等效电阻与次极点

对 $C_X$ 应用短路时间常数法：将其他所有节点上的电容（含 $C_L$ 及电流镜电容）短路，求 $C_X$ 两端的小信号电阻 $R_X$。节点 $d_1$ 连接三个器件：

- 由于 $\lambda=0$，$M_1$ 和 $M_{11}$ 的漏极输出电阻均为无穷大（$r_{o1} = r_{o11} = \infty$）。
- 从 $M_{1A}$ 的源极看进去，其栅极为交流地且 $\gamma=0$（无体效应），因此在 $d_1$ 施加测试电压 $v_x$ 时，$v_{gs1A} = -v_x$，吸取电流 $g_{m1A}v_x$（当 $\lambda = 0$ 时，无论 $M_{1A}$ 漏极阻抗如何，从其源极看入的电阻恒为 $1/g_{m1A}$）。

因此

$$
R_X = \infty \parallel \infty \parallel \frac{1}{g_{m1A}} = 2.887\ \mathrm{k\Omega}.
$$

由于 $d_1$ 与其他非地节点之间不存在浮地电容，且 $r_{o1A} = \infty$ 将 $d_1$ 与电流镜解耦，短路时间常数直接给出折叠节点的精确极点：

$$
\tau_X = R_X C_X = (2.887\ \mathrm{k\Omega})(69\ \mathrm{fF}) = 0.1992\ \mathrm{ns}, \qquad |p_{nd}| = \frac{1}{\tau_X} = 5.020\times10^{9}\ \mathrm{rad/s}\ (799.0\ \mathrm{MHz}).
$$

节点 $d_2$（$M_2$ 漏极、$M_{12}$ 漏极、$M_{2A}$ 源极）的器件尺寸、电容和偏置电流完全相同，因此给出相同的极点 $p_{nd} = -5.020\times10^{9}\ \mathrm{rad/s}$。

### 第 4 步 — 单位增益频率与相移

输出节点为高阻节点（$\lambda=0$ 时直流电阻无穷大），主极点位于输出端，在 $\omega_u$ 附近开环增益按 $G_m/(sC_{\text{out}})$ 下降。施加差分输入 $v_{g1} = +v_i/2$、$v_{g2} = -v_i/2$ 时，尾节点为交流虚地，左右两半电路产生等幅小信号电流并在输出端并联相加：

- $M_1$ 向下流入 $d_1$ 的漏极电流减小 $g_{m1}(v_i/2)$，使向下流经 $M_{1A}$ 及共源共栅电流镜（设其电流传递比为 $A_m(s)$，$A_m(0)=1$）的电流增大，从而向输出节点 $v_o$ 注入电流 $+\frac{g_{m1}v_i/2}{1 + s/|p_{nd}|}\,A_m(s)$。
- $M_2$ 向下流入 $d_2$ 的漏极电流增大 $g_{m1}(v_i/2)$，使从 $v_o$ 经 $M_{2A}$ 向下流走的电流减小 $\frac{g_{m1}v_i/2}{1 + s/|p_{nd}|}$，等效向输出节点 $v_o$ 注入电流 $+\frac{g_{m1}v_i/2}{1 + s/|p_{nd}|}$。

将两条并联支路相加（暂忽略极高频的 $C_{gd1,2}$ 前馈零点 $+g_{m1}/C_{gd1}$）：

$$
i_{\text{out}}(s) = \frac{g_{m1} v_i/2}{1 + s/|p_{nd}|}\,A_m(s) + \frac{g_{m1} v_i/2}{1 + s/|p_{nd}|} = \frac{g_{m1} v_i}{1 + s/|p_{nd}|}\cdot\frac{1 + A_m(s)}{2}.
$$

由此立即得到两个关键结论：

1. 在中低频下（$A_m \approx 1$），总跨导为 $G_m = g_{m1}$，单位增益频率为
   $$
   \omega_u = \frac{g_{m1}}{C_L} = \frac{0.2449\ \mathrm{mA/V}}{1\ \mathrm{pF}} = 2.449\times10^{8}\ \mathrm{rad/s}\ (39.0\ \mathrm{MHz}).
   $$
   计入输出端的 $26\ \mathrm{fF}$ 漏极电容（$C_{db4A}+C_{gd4A}+C_{db2A}+C_{gd2A} = 10+3+10+3 = 26\ \mathrm{fF}$）后，略降为 $\omega_u = 2.387\times10^{8}\ \mathrm{rad/s}$（$38.0\ \mathrm{MHz}$）。（在完整电路中，$C_{gd4A}$ 经 $1\text{:}1$ 电流镜反馈使等效电容翻倍至 $6\ \mathrm{fF}$，令 $C_{\text{out,eff}} = 1.029\ \mathrm{pF}$，未计电流镜滚降前对应 $37.9\ \mathrm{MHz}$。）
2. 由于两个相同的折叠节点极点位于**并联**信号支路而非级联关系，公因子 $(1 + s/|p_{nd}|)^{-1}$ 只提出**一次**（另一个重复极点与位于 $p_{nd}$ 的重合零点抵消）。因此两个折叠节点合起来在 $\omega_u$ 处只贡献单个极点的相位滞后：
   $$
   \Delta\phi = -\arctan\!\left(\frac{\omega_u}{|p_{nd}|}\right) = -\arctan\!\left(\frac{2.449\times10^{8}}{5.020\times10^{9}}\right) = -\arctan(0.0488) \approx -2.8^\circ
   $$
   （计入输出寄生电容时为 $-2.7^\circ$）。由于 $\omega_u \ll |p_{nd}|$，折叠节点极点消耗的相位裕度不到 $3^\circ$。

### 第 5 步 — SPICE 检验

取对称电源 $V_{DD} = +3\ \mathrm{V}$、$-V_{SS} = -3\ \mathrm{V}$ 及零输入共模电位（$V_{G1} = V_{G2} = 0$），由第 1 步的过驱动电压与 $V_{GD11} = V_{GD12} = 0$ 可直接求出各偏置电压：

- $V_{\text{BIAS1}} = V_{DD} - (|V_t| + |V_{ov5}|) = 3 - (0.7 + 1.1547) = 1.1453\ \mathrm{V}$，
- $V_{\text{BIAS3}} = -V_{SS} + (V_t + V_{ov11}) = -3 + (0.7 + 0.57735) = -1.72265\ \mathrm{V}$，
- $V_{D1} = V_{D2} = V_{\text{BIAS3}} = -1.72265\ \mathrm{V}$（因为 $V_{GD11} = V_{GD12} = 0$），
- $V_{\text{BIAS2}} = V_{D1} + (V_t + V_{ov1A}) = -1.72265 + (0.7 + 0.57735) = -0.4453\ \mathrm{V}$。

下面的 ngspice 网表使用 level-1 模型（$\lambda = 0$、$\gamma = 0$，未指定 `tox`、`cgso`、`cgdo` 与结电容参数时器件内置电容为零），并显式接入所有器件的偏置点电容（$M_{11}$、$M_{12}$ 取 $W = 20\ \mu\mathrm{m}$ 且各电容加倍）。输出端到地的 $1\ \mathrm{G\Omega}$ 电阻仅用于确定直流输出电位（$V_O \approx 0\ \mathrm{V}$），其主极点位于约 $972\ \mathrm{rad/s}$。

```spice
* grsim-07-42 CMOS folded cascode (complete bias-point capacitances)
.model nm nmos level=1 kp=60u vto=0.7 lambda=0 gamma=0
.model pm pmos level=1 kp=30u vto=-0.7 lambda=0 gamma=0
VDD vdd 0 3
VSS vss 0 -3
VB1 b1 0 1.1453
VB2 b2 0 -0.4453
VB3 b3 0 -1.72265
Vp inp 0 dc 0 ac 0.5
Vn inn 0 dc 0 ac -0.5
M5  t  b1  vdd vdd pm w=10u l=1u
M1  d1 inp t   vdd pm w=10u l=1u
M2  d2 inn t   vdd pm w=10u l=1u
M11 d1 b3  vss vss nm w=20u l=1u
M12 d2 b3  vss vss nm w=20u l=1u
M1A x  b2  d1  vss nm w=10u l=1u
M2A o  b2  d2  vss nm w=10u l=1u
M3  y  y   vdd vdd pm w=10u l=1u
M3A x  x   y   vdd pm w=10u l=1u
M4  z  y   vdd vdd pm w=10u l=1u
M4A o  x   z   vdd pm w=10u l=1u
CL  o  0   1p
Rdc o  0   1G
* Folding nodes d1 and d2 (69 fF each)
Cgd1  inp d1  3f
Cdb1  d1  vdd 10f
Cgd11 b3  d1  6f
Cdb11 d1  vss 20f
Cgs1A b2  d1  20f
Csb1A d1  vss 10f
Cgd2  inn d2  3f
Cdb2  d2  vdd 10f
Cgd12 b3  d2  6f
Cdb12 d2  vss 20f
Cgs2A b2  d2  20f
Csb2A d2  vss 10f
* Tail node t
Cgd5  b1  t   3f
Cdb5  t   vdd 10f
Cgs1  inp t   20f
Csb1  t   vdd 10f
Cgs2  inn t   20f
Csb2  t   vdd 10f
* Cascode mirror nodes y, x, z and output node o
Cgd1A b2  x   3f
Cdb1A x   vss 10f
Cgs3  y   vdd 20f
Cdb3  y   vdd 10f
Cgs3A x   y   20f
Csb3A y   vdd 10f
Cdb3A x   vdd 10f
Cgs4  y   vdd 20f
Cgd4  y   z   3f
Cdb4  z   vdd 10f
Cgs4A x   z   20f
Csb4A z   vdd 10f
Cgd4A x   o   3f
Cdb4A o   vdd 10f
Cgd2A b2  o   3f
Cdb2A o   vss 10f
.ac dec 500 1k 10G
.pz inp inn o 0 vol pz
.end
```

直流工作点显示 $I_{D5} = I_{D11} = I_{D12} = 200.0\ \mu\mathrm{A}$，其余各管漏极电流均为 $100.0\ \mu\mathrm{A}$，$V_{D1} = V_{D2} = -1.7227\ \mathrm{V}$（$V_{GD11} = V_{GD12} = 0\ \mathrm{V}$），$V_t = 1.516\ \mathrm{V}$，$V_y = V_z = 1.484\ \mathrm{V}$，$V_x = -0.033\ \mathrm{V}$，$V_O \approx 0\ \mathrm{V}$，所有器件均处于饱和区（$|V_{DS}| > |V_{ov}|$）。

| 量 | 手算 | ngspice |
|---|---|---|
| 折叠节点极点 $|p_{nd}|$ | $5.02\times10^{9}\ \mathrm{rad/s}$（$799\ \mathrm{MHz}$） | $5.02\times10^{9}\ \mathrm{rad/s}$（$799\ \mathrm{MHz}$） |
| 电流镜主极点 | — | $1.96\times10^{9}\ \mathrm{rad/s}$（$312\ \mathrm{MHz}$） |
| 单位增益频率 $f_u$ | $39.0\ \mathrm{MHz}$（计入输出寄生电容为 $38.0\ \mathrm{MHz}$） | $37.6\ \mathrm{MHz}$ |
| $f_u$ 处总相位 | $-90^\circ - 2.7^\circ$（仅计折叠极点） | $-96.62^\circ$ |
| 去掉折叠节点电容后 $f_u$ 处相位 | $-90^\circ$（忽略电流镜） | $-93.76^\circ$ |

去掉接在 $d_1$ 和 $d_2$ 上的全部 12 个电容后，单位增益频率处的相位从 $-96.62^\circ$ 变为 $-93.76^\circ$，变化量为 $-2.86^\circ$（约 $-2.9^\circ$）。其中净折叠节点极点本身贡献 $-2.70^\circ = -\arctan(37.61/799.0)$，另外 $-0.17^\circ$ 来自 $C_{gd1}$ 和 $C_{gd2}$ 在 $+g_{m1}/C_{gd1} = +8.16\times10^{10}\ \mathrm{rad/s}$（$13.0\ \mathrm{GHz}$）处形成的右半平面前馈零点，与 $2.7^\circ$–$2.8^\circ$ 的手算估计高度一致。其余 $-3.76^\circ$（约 $-3.8^\circ$）的剩余相位，以及 $f_u$ 从 $37.9\ \mathrm{MHz}$ 略降至 $37.6\ \mathrm{MHz}$，均来自承载一半差分信号的共源共栅电流镜（$M_3$–$M_{4A}$）：其主极点位于 $-1.96\times10^{9}\ \mathrm{rad/s}$（$312\ \mathrm{MHz}$），并被位于约 $689\ \mathrm{MHz}$ 的支路叠加复数零点部分补偿。
