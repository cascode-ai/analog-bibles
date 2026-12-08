# 详细步骤 - R132

### 模型与工作区

采用表 2.1 的 Level 1 平方律。NMOS 电流乘以 $1+\lambda V_{DS}$，PMOS 电流乘以 $1+\lambda V_{SD}$，饱和区和线性区均保留该因子。用同一电流式求偏导得到小信号参数。两管源极各与其衬底同电位。

氧化层电容为 $C_{ox}=3.9\epsilon_0/t_{ox}$，其中 $t_{ox}=9$ nm。代入表中 350 和 100 $\mathrm{cm^2/(V\,s)}$ 的迁移率，得 $\mu_nC_{ox}\approx134.29$ 和 $\mu_pC_{ox}\approx38.37$，单位均为 $\mathrm{\mu A/V^2}$。因此 $\beta_1=\mu_nC_{ox}(W/L)_1\approx5.3715\ \mathrm{mA/V^2}$。调制系数为 $\lambda_n=0.1\ \mathrm{V^{-1}}$ 和 $\lambda_p=0.2\ \mathrm{V^{-1}}$。

令 $x=V_{out}$、$s=V_{SD2}=3\ \mathrm V-x$、$u=V_{in}-0.7\ \mathrm V$，且 $U=V_{SG2}-|V_{THP}|=2.2\ \mathrm V$。图示线性区负载的设计中，$M_1$ 在饱和区，$M_2$ 在线性区，故要求 $x\ge u>0$、$0<s<U$。两管的偏置电流均为 $I=0.5$ mA。

### 联立直流电流和小信号增益

令 $\beta_2=\mu_p C_{ox}(W/L)_2$。两管漏极相连，所以电流幅值相等。

$$
I=\frac{\beta_1u^2}{2}(1+\lambda_n x)
  =\beta_2 q(s)(1+\lambda_p s),\qquad q(s)=Us-\frac{s^2}{2}.
$$

输出电压上升会增大 $V_{DS1}$、减小 $V_{SD2}$，因此两管的漏极电导相加，构成输出节点的总电导。PMOS 的栅极及源极均为交流地。固定各管的栅极偏置，对电流求偏导得到漏极电导。

$$
g_{m1}=\beta_1u(1+\lambda_n x)=\frac{2I}{u},\qquad
g_{ds1}=\frac{\lambda_n I}{1+\lambda_n x},
$$

$$
g_{ds2}=\beta_2[(U-s)(1+\lambda_p s)+\lambda_p q(s)],\qquad
A_v=-\frac{g_{m1}}{g_{ds1}+g_{ds2}}.
$$

### 求宽长比并核验偏置

先由两个直流电流式把 $u$ 和 $\beta_2$ 表示成 $s$ 的函数。再将增益条件 $g_{m1}=5(g_{ds1}+g_{ds2})$ 除以 $5I$，得到只含 $s$ 的方程。

$$
u=\sqrt{\frac{2I}{\beta_1[1+\lambda_n(3\ \mathrm V-s)]}},\qquad
\beta_2=\frac{I}{q(s)(1+\lambda_p s)},
$$

$$
\frac{2}{5u}
=\frac{\lambda_n}{1+\lambda_n(3\ \mathrm V-s)}
 +\frac{U-s}{q(s)}+\frac{\lambda_p}{1+\lambda_p s}.
$$

在线性区范围 $0<s<2.2$ V 内求得 $s=0.94674$ V、$x=2.05326$ V 和 $u=0.39301$ V。由于 $x>u$，$M_1$ 处于饱和区。由于 $s<2.2$ V，$M_2$ 处于线性区。由 PMOS 电流得到

$$
\beta_2=\frac{0.5\ \mathrm{mA}}{(2.2s-s^2/2)(1+0.2s)}\approx0.25718\ \mathrm{mA/V^2},\qquad
\left(\frac W L\right)_2=\frac{\beta_2}{0.03837\ \mathrm{mA/V^2}}\approx6.70,
$$

式中电压以伏特代入。在此工作点，$g_{m1}\approx2.5445$ mS、$g_{ds1}\approx0.04148$ mS、$g_{ds2}\approx0.46742$ mS，因此 $A_v\approx-5.00$。小信号负载由线性区电流的斜率决定，在此漏源电压下与深线性区导通电阻有明显差别。
