# 详细步骤 - R289

### 偏置与器件电容

源极和衬底接地，漏极直流电压为 $V_{DD}-I_DR_D=1\ \mathrm V$。以长沟道饱和平方律估算跨导。由 $C_{ox}=\epsilon_{ox}/t_{ox}$、$\epsilon_{ox}\simeq3.9\epsilon_0$ 和题给 $t_{ox}=9$ nm，得 $C_{ox}=3.84\ \mathrm{fF/\mu m^2}$、$\mu_nC_{ox}\simeq134\ \mathrm{\mu A/V^2}$。直接使用题给有效沟道长度。

$$
g_m=\sqrt{2\mu_nC_{ox}(W/L)I_D}
=\sqrt{2(134\ \mathrm{\mu A/V^2})(100)(1\ \mathrm{mA})}
\simeq 5.18\ \mathrm{mS}.
$$

过驱动电压约为 $2I_D/g_m=0.386\ \mathrm V$，小于 $V_{DS}=1\ \mathrm V$，满足饱和条件。若计入一阶输出电导，取 $r_O\simeq1/(\lambda I_D)=10\ \mathrm{k\Omega}$。

题给单位宽度的栅漏交叠电容为 $C_{GDO}=0.4\ \mathrm{fF/\mu m}$。源侧未给，按对称交叠取 $C_{GSO}\simeq C_{GDO}$。饱和区电容为

$$
C_{GS}=\tfrac23 WLC_{ox}+WC_{GSO}\simeq64+20=84\ \mathrm{fF},\qquad
C_{GD}=WC_{GDO}=20\ \mathrm{fF}.
$$

漏体结反偏为 $V_R$ 时，用下面的面积与侧壁模型。题面未给漏扩散区几何，数值示例采用长度 $E=1.5\ \mathrm{\mu m}$ 的矩形扩散区。

$$
C_{DB}(V_R)=
\frac{A_d C_J}{(1+V_R/P_B)^{M_J}}+
\frac{P_d C_{JSW}}{(1+V_R/P_B)^{M_{JSW}}},\qquad
A_d=WE,\quad P_d=2(W+E).
$$

此时 $A_d=75\ \mathrm{\mu m^2}$、$P_d=103\ \mathrm{\mu m}$。因此 $C_{DB}(0)=(75)(0.56)+(103)(0.0035)=42.0+0.36\simeq42.4\ \mathrm{fF}$，两项电容密度的单位分别为 $\mathrm{fF/\mu m^2}$ 和 $\mathrm{fF/\mu m}$。在本电路的 $V_R=1\ \mathrm V$ 下，代入 $P_B=0.9\ \mathrm V$、$M_J=0.45$、$M_{JSW}=0.2$，两项修正因子分别为 $(1+1/0.9)^{0.45}\simeq1.400$ 与 $(1+1/0.9)^{0.2}\simeq1.161$，得

$$
C_{DB}(1\ \mathrm V)=\frac{42.0\ \mathrm{fF}}{(1+1/0.9)^{0.45}}+\frac{0.36\ \mathrm{fF}}{(1+1/0.9)^{0.2}}\simeq30.0+0.31=30.3\ \mathrm{fF}.
$$

### 两节点的传递函数

令 $R$ 为漏极对交流地的总电阻，$C_D=C_{DB}$。按题图的小信号模型，$R=R_D$；计入器件输出电阻时，$R=R_D\parallel r_O$。

<!-- diagram: diagram-01.cir -->

分别在栅极 X 和输出节点列 KCL。

$$
\frac{V_X-V_{in}}{R_S}+sC_{GS}V_X+sC_{GD}(V_X-V_{out})=0,
\quad
g_mV_X+\frac{V_{out}}{R}+sC_DV_{out}+sC_{GD}(V_{out}-V_X)=0.
$$

联立消去 $V_X$。二次项的电容因子为 $(C_{GS}+C_{GD})(C_D+C_{GD})-C_{GD}^2$，因为两条交叉耦合项均含 $C_{GD}$。以分母的直流项归一，得

$$
H(s)=\frac{R(sC_{GD}-g_m)}{1+bs+as^2},\qquad
a=R_SR[C_{GS}C_{GD}+(C_{GS}+C_{GD})C_D],
$$

$$
b=R_S[C_{GS}+(1+g_mR)C_{GD}]+R(C_{GD}+C_D),\qquad
s_{1,2}=\frac{-b\pm\sqrt{b^2-4a}}{2a}.
$$

由分子得到 $s_z=+g_m/C_{GD}=+(5.18\ \mathrm{mS})/(20\ \mathrm{fF})=+2.59\times10^{11}\ \mathrm{s^{-1}}$（$f_z\simeq41.2\ \mathrm{GHz}$）。电容前馈电流与晶体管漏电流在输出端作用相反，因此零点位于右半平面。

### 极点估算

把 $R=2\ \mathrm{k\Omega}$、$C_D=42.4\ \mathrm{fF}$ 代入 $a$、$b$，得 $a\simeq1.22\times10^{-20}\ \mathrm{s^2}$、$b\simeq4.36\times10^{-10}\ \mathrm{s}$。替换电阻或 1 V 反偏结电容（$C_D=30.3\ \mathrm{fF}$：$R=R_D$ 时 $a\simeq9.66\times10^{-21}\ \mathrm{s^2}$、$b\simeq4.12\times10^{-10}\ \mathrm{s}$；$R=R_D\parallel r_O$ 时 $a\simeq8.05\times10^{-21}\ \mathrm{s^2}$、$b\simeq3.61\times10^{-10}\ \mathrm{s}$）后解同一二次方程，极点及其对应频率 $f_{pk}=|s_k|/(2\pi)$ 如下。

| 模型 | $s_1$（$\mathrm{s^{-1}}$） | $f_{p1}$（MHz） | $s_2$（$\mathrm{s^{-1}}$） | $f_{p2}$（GHz） |
|---|---:|---:|---:|---:|
| 题图的 $R_D=2\ \mathrm{k\Omega}$，零偏结电容估算 | $-2.46\times10^9$ | 392 | $-3.34\times10^{10}$ | 5.31 |
| 题图的 $R_D=2\ \mathrm{k\Omega}$，结反偏 1 V | $-2.59\times10^9$ | 411 | $-4.00\times10^{10}$ | 6.37 |
| $R_D\parallel r_O=1.67\ \mathrm{k\Omega}$，零偏结电容估算 | $-2.84\times10^9$ | 452 | $-3.47\times10^{10}$ | 5.52 |
| $R_D\parallel r_O=1.67\ \mathrm{k\Omega}$，结反偏 1 V | $-2.97\times10^9$ | 473 | $-4.18\times10^{10}$ | 6.66 |

在此小信号近似下，仅改变 $R$ 或结电压时，分子零点保持不变。
