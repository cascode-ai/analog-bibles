# 详细步骤 - R291

### 小信号模型与定尺寸条件

NMOS 的源极和衬底接地。PMOS 的源极和衬底接电源，栅极由偏置源固定，这三处都是交流地。两只晶体管均贡献漏极电导，PMOS 的跨导电流源没有小信号驱动。它的 $C_{GD2}$ 和 $C_{DB2}$ 都从输出接至交流地，栅源电容两端的小信号电压为零。NMOS 的 $C_{GD1}$ 仍跨接栅极和输出。

偏置用饱和平方律，一阶沟道电导用 $r_{Oi}\simeq1/(\lambda_i I_D)$。由参数表得 $C_{ox}=\epsilon_{ox}/t_{ox}\simeq3.84\ \mathrm{fF/\mu m^2}$、$\mu_nC_{ox}\simeq134\ \mathrm{\mu A/V^2}$、$\mu_pC_{ox}\simeq38.4\ \mathrm{\mu A/V^2}$。于是

$$
g_{m1}=\sqrt{2\mu_nC_{ox}(W/L)_1 I_D}\simeq5.18\ \mathrm{mS},\quad
R_{out}=r_{O1}\parallel r_{O2}=(10\ \mathrm{k\Omega})\parallel(5\ \mathrm{k\Omega})\simeq3.33\ \mathrm{k\Omega}.
$$

输出位于上限时，PMOS 饱和边界给出 $V_{ov,2}=3.0-2.6=0.40$ V。由平方律得 $(W/L)_2=2I_D/(\mu_p C_{ox}V_{ov,2}^2)\simeq326$。仅凭宽长比无法确定 $W_2$，电容计算示例取 $L_2=0.5\ \mathrm{\mu m}$，故 $W_2\simeq163\ \mathrm{\mu m}$。

### 电容与偏置的关系

采用饱和区公式 $C_{GS1}=\tfrac23W_1 L_1 C_{ox}+W_1 C_{GSO1}$、$C_{GDi}=W_i C_{GDOi}$，未给的源侧交叠按对称近似取 $C_{GSO1}=C_{GDO1}$。于是

$$
C_{GS1}\simeq64+20=84\ \mathrm{fF},\qquad C_{GD1}=20\ \mathrm{fF},\qquad
C_{GD2}\simeq(163\ \mathrm{\mu m})(0.3\ \mathrm{fF/\mu m})=48.9\ \mathrm{fF}.
$$

两管的漏扩散区均以长度 $E=1.5\ \mathrm{\mu m}$ 的矩形作示例。反偏电压为 $V_R$ 时，结电容为

$$
C_{DB}(V_R)=
\frac{A_d C_J}{(1+V_R/P_B)^{M_J}}+
\frac{P_d C_{JSW}}{(1+V_R/P_B)^{M_{JSW}}},\qquad
A_d=WE,\quad P_d=2(W+E).
$$

NMOS 和 PMOS 的漏体结反偏分别为 $V_{R1}=V_{out,Q}$ 与 $V_{R2}=V_{DD}-V_{out,Q}$（两管均饱和时满足 $V_{R1}+V_{R2}=V_{DD}=3\ \mathrm V$）。先按零偏近似，示例给出 NMOS 的 $C_{DB1}(0)=(75)(0.56)+(103)(0.0035)=42.0+0.36\simeq42.4\ \mathrm{fF}$，面积和侧壁电容密度的单位分别为 $\mathrm{fF/\mu m^2}$ 和 $\mathrm{fF/\mu m}$。用同一公式代入 PMOS 参数（$A_{d2}=244.5\ \mathrm{\mu m^2}$、$P_{d2}=329\ \mathrm{\mu m}$），得 $C_{DB2}(0)\simeq(163)(1.5)(0.94)+2(164.5)(0.0032)=229.8+1.05\simeq231\ \mathrm{fF}$。因此输出节点对地总电容为 $C_{out}=C_{DB1}+C_{DB2}+C_{GD2}\simeq42.4+231+48.9\simeq322\ \mathrm{fF}$。

以饱和静态工作点 $V_{out,Q}=1.5\ \mathrm V$ 为例，两管的过驱动估算分别为 $V_{ov,1}=2I_D/g_{m1}\simeq0.386\ \mathrm V$ 和 $V_{ov,2}=0.40\ \mathrm V$，均处在饱和区。此时 $V_{R1}=V_{R2}=1.5\ \mathrm V$，$1+V_R/P_B=1+1.5/0.9=2.667$，故

$$
\begin{aligned}
C_{DB1}(1.5\ \mathrm V)&=\frac{42.0\ \mathrm{fF}}{2.667^{0.45}}+\frac{0.36\ \mathrm{fF}}{2.667^{0.2}}\simeq27.0+0.30=27.3\ \mathrm{fF},\\
C_{DB2}(1.5\ \mathrm V)&=\frac{229.8\ \mathrm{fF}}{2.667^{0.5}}+\frac{1.05\ \mathrm{fF}}{2.667^{0.3}}\simeq140.7+0.78=141.5\ \mathrm{fF},
\end{aligned}
$$

总输出电容 $C_{out}(1.5\ \mathrm V)=27.3+141.5+48.9\simeq218\ \mathrm{fF}$。

### 传递函数与零极点

在下述小信号等效电路中，输出支路的归并电阻为 $R_{out}=r_{O1}\parallel r_{O2}$、归并电容为 $C_{out}=C_{DB1}+C_{DB2}+C_{GD2}$。为简写节点方程，令 $g_m=g_{m1}$、$C_{GS}=C_{GS1}$、$C_{GD}=C_{GD1}$。

<!-- diagram: diagram-01.cir -->

在 X 和输出节点列 KCL。

$$
\frac{V_X-V_{in}}{R_S}+sC_{GS}V_X+sC_{GD}(V_X-V_{out})=0,
\quad
g_mV_X+\frac{V_{out}}{R_{out}}+sC_{out}V_{out}+sC_{GD}(V_{out}-V_X)=0.
$$

消去 $V_X$ 并以节点系数行列式的直流值归一，得到

$$
H(s)=\frac{R_{out}(sC_{GD}-g_m)}{1+bs+as^2},\qquad
a=R_SR_{out}[C_{GS}C_{GD}+(C_{GS}+C_{GD})C_{out}],
$$

$$
b=R_S[C_{GS}+(1+g_mR_{out})C_{GD}]+R_{out}(C_{GD}+C_{out}),\qquad
s_{1,2}=\frac{-b\pm\sqrt{b^2-4a}}{2a}.
$$

取零偏示例 $C_{out}\simeq322\ \mathrm{fF}$，代入得 $a\simeq1.17\times10^{-19}\ \mathrm{s^2}$、$b\simeq1.59\times10^{-9}\ \mathrm{s}$；解二次方程得左半平面极点 $-6.61\times10^8$ 和 $-1.29\times10^{10}\ \mathrm{s^{-1}}$（105 MHz 和 2.05 GHz）。保持一阶电导不变，把 $C_{out}$ 改为 $V_{out,Q}=1.5\ \mathrm V$ 反偏时的约 $218\ \mathrm{fF}$，代入得 $a\simeq8.12\times10^{-20}\ \mathrm{s^2}$、$b\simeq1.24\times10^{-9}\ \mathrm{s}$，解得极点 $-8.53\times10^8$ 和 $-1.45\times10^{10}\ \mathrm{s^{-1}}$（136 MHz 和 2.30 GHz）。两种电容取值下，分子都给出右半平面零点 $s_z=+g_m/C_{GD}=+(5.18\ \mathrm{mS})/(20\ \mathrm{fF})\simeq+2.59\times10^{11}\ \mathrm{s^{-1}}$（$f_z\simeq41.2\ \mathrm{GHz}$）。

若令两管的 $\lambda$ 都为零，先将分母除以 $R_{out}$，再令 $R_{out}\to\infty$。常数项消失，因此一个极点位于原点（$s_1=0$），另一个是 $-[R_Sg_mC_{GD}+C_{GD}+C_{out}]/[R_S(C_{GS}C_{GD}+(C_{GS}+C_{GD})C_{out})]$。代入 $C_{out}\simeq322\ \mathrm{fF}$ 时约为 $-1.27\times10^{10}\ \mathrm{s^{-1}}$（2.02 GHz），代入 $C_{out}\simeq218\ \mathrm{fF}$ 时约为 $-1.40\times10^{10}\ \mathrm{s^{-1}}$（2.24 GHz）。
