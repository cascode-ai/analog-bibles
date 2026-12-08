# 详细步骤 - R133

### 沿用 (a) 的设计

采用表 2.1 的 Level 1 平方律。NMOS 电流乘以 $1+\lambda V_{DS}$，PMOS 电流乘以 $1+\lambda V_{SD}$，饱和区和线性区均保留该因子。用同一电流式求偏导得到小信号参数。两管源极各与其衬底同电位。

氧化层电容为 $C_{ox}=3.9\epsilon_0/t_{ox}$，其中 $t_{ox}=9$ nm。代入表中 350 和 100 $\mathrm{cm^2/(V\,s)}$ 的迁移率，得 $\mu_nC_{ox}\approx134.29$ 和 $\mu_pC_{ox}\approx38.37$，单位均为 $\mathrm{\mu A/V^2}$。因此 $\beta_1=\mu_nC_{ox}(W/L)_1\approx5.3715\ \mathrm{mA/V^2}$。调制系数为 $\lambda_n=0.1\ \mathrm{V^{-1}}$ 和 $\lambda_p=0.2\ \mathrm{V^{-1}}$。

沿用 (a) 按同一表 2.1 Level 1 模型得到的尺寸 $(W/L)_2=6.703$。此处 $\beta_2=\mu_p C_{ox}(W/L)_2\approx0.25718\ \mathrm{mA/V^2}$，$\beta_1\approx5.3715\ \mathrm{mA/V^2}$。PMOS 过驱动为 $V_{DD}-V_b-|V_{THP}|=2.2$ V。

### 确定两个工作区边界

设计偏置处 $V_{out}\approx2.053$ V，$M_1$ 饱和，$M_2$ 在线性区。若保持输出不动，升高 $V_{in}$ 会使 NMOS 电流增大。两管输出电导之和为正，因此输出下降使电流重新平衡。令 $x=V_{out}$、$u=V_{in}-0.7\ \mathrm V$。NMOS 的边界为 $x=u$。PMOS 在 $3\ \mathrm V-x=2.2\ \mathrm V$ 时进入饱和，即 $x=0.8$ V。

先检验 PMOS 边界。该处 PMOS 电流为 $(\beta_2/2)(2.2\ \mathrm V)^2[1+\lambda_p(2.2\ \mathrm V)]\approx0.89621$ mA。暂按 NMOS 饱和电流式计算，得

$$
u=\sqrt{\frac{2(0.89621\ \mathrm{mA})}{(5.3715\ \mathrm{mA/V^2})(1+0.1\times0.8)}}\approx0.55585\ \mathrm V.
$$

由于 $u<0.8$ V，$V_{in}=1.25585$ V 时 NMOS 确实仍在饱和区。从设计点到 PMOS 边界，输出随 $u$ 增大而下降，所以 NMOS 在这段范围内始终处于饱和区。

### 求 NMOS 的线性区边缘

下一个边界处取 $x=u$，并使用 PMOS 饱和电流式。NMOS 的饱和区与线性区电流式在 $V_{DS1}=u$ 处相等。令两管电流幅值相等，得到

$$
\frac12\beta_1x^2(1+\lambda_n x)
=\frac12\beta_2(2.2\ \mathrm V)^2[1+\lambda_p(3\ \mathrm V-x)],\qquad
V_{in}=0.7\ \mathrm V+x.
$$

在 $0<x<0.8$ V 内取正根，得 $x=0.57072$ V、$V_{in}=1.27072$ V、$I_D=0.92475$ mA。因 $V_{SD2}=2.42928$ V 大于 2.2 V，PMOS 仍在饱和区。两个边界所对应的输入电压相差约 14.9 mV。

### 求边缘处的增益

在直流工作点对同一电流式求偏导。在线性区电流式中，平方律因子对 $V_{DS1}$ 的导数在 $V_{DS1}=u$ 处为零，所以从线性区或饱和区求出的导数相同。PMOS 栅极和源极都为交流地，输出端 KCL 为 $g_{m1}v_{in}+(g_{ds1}+g_{ds2})v_{out}=0$。

$$
g_{m1}=\beta_1x(1+\lambda_n x),\quad
g_{ds1}=\frac12\lambda_n\beta_1x^2,\quad
g_{ds2}=\frac12\lambda_p\beta_2(2.2\ \mathrm V)^2,\qquad
A_v=-\frac{g_{m1}}{g_{ds1}+g_{ds2}}.
$$

代入得 $g_{m1}=3.24062$ mS、$g_{ds1}=0.08748$ mS、$g_{ds2}=0.12447$ mS。所以在 $V_{in}\approx1.271$ V 时，$A_v\approx-3.24062/(0.08748+0.12447)=-15.29\ \mathrm{V/V}$。
