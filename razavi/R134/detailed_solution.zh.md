# 详细步骤 - R134

### 求设计点与负载管尺寸

取 $V_{DD}=3\ \mathrm V$、$V_{TN}=0.7\ \mathrm V$、$|V_{TP}|=0.8\ \mathrm V$。两管的源体端分别处于同一电位。表 2.1 给出 $C_{ox}\simeq3.9\varepsilon_0/(9\ \mathrm{nm})$，两种迁移率分别为 $350$ 和 $100\ \mathrm{cm^2/(V\cdot s)}$。因此 $\mu_nC_{ox}\simeq134.29\ \mu\mathrm{A/V^2}$、$\mu_pC_{ox}\simeq38.37\ \mu\mathrm{A/V^2}$，而 $\beta_1=\mu_nC_{ox}(W/L)_1\simeq5.37154\ \mathrm{mA/V^2}$。

对导通器件，令 $u$ 为正的过驱动电压、$d$ 为漏源电压的幅值，$\beta=\mu C_{ox}(W/L)$。取 $I=I_0(1+\lambda d)$，其中线性区 $I_0=\beta(ud-d^2/2)$，饱和区 $I_0=\beta u^2/2$。固定相应的另一端偏置得到局部导数

$$g_{ds}=(1+\lambda d)\frac{\partial I_0}{\partial d}+\lambda I_0,\qquad
g_m=(1+\lambda d)\frac{\partial I_0}{\partial u}.$$

在设计电流 $I_\star=0.5\ \mathrm{mA}$ 下，令 $x=V_{out}$，$M_2$ 的 $d=3\ \mathrm V-x$。设 $M_1$ 饱和、$M_2$ 在线性区，用电流方程消去 $u_1$ 和 $\beta_2$。

$$u_1=\sqrt{\frac{2I_\star}{\beta_1(1+\lambda_n x)}},\qquad
\beta_2=\frac{I_\star}{(2.2\ \mathrm V\cdot d-d^2/2)(1+\lambda_p d)}.$$

负载栅压固定，输出端 KCL 给出 $A_v=-g_{m1}/(g_{ds1}+g_{ds2})$。取幅值 5，代入 $\lambda_n=0.1\ \mathrm{V^{-1}}$、$\lambda_p=0.2\ \mathrm{V^{-1}}$ 求 $x$。设计点为 $x=2.05326\ \mathrm V$、$u_1\approx0.393\ \mathrm V$、$d=0.94674\ \mathrm V$，满足 $x>u_1$ 和 $d<2.2\ \mathrm V$。由此求得 $\beta_2\approx0.257176\ \mathrm{mA/V^2}$，即 $(W/L)_2\approx6.70$。

### 求饱和边缘的输入电压

$M_2$ 的 $V_{SG2}=3\ \mathrm V$、$u_2=2.2\ \mathrm V$。在边缘处 $d=V_{SD2}=u_2$，所以 $V_{out}=V_b+|V_{TP}|=0.800\ \mathrm V$。支路电流变为

$$I_D=\frac{(0.257176\ \mathrm{mA/V^2})(2.2\ \mathrm V)^2}{2}
       [1+(0.2\ \mathrm{V^{-1}})(2.2\ \mathrm V)]
       =0.89621\ \mathrm{mA}.$$

在 $V_{DS1}=0.800\ \mathrm V$ 处使用 $M_1$ 的饱和电流方程，得到

$$u_1=\sqrt{\frac{2(0.89621\ \mathrm{mA})}
                   {(5.37154\ \mathrm{mA/V^2})(1.08)}}=0.55585\ \mathrm V,
\qquad V_{in}=1.25585\ \mathrm V.$$

由于 $0.800\ \mathrm V>u_1$，$M_1$ 满足饱和条件。

### 计算小信号增益

在 PMOS 边界处，线性区导数 $\partial I_{02}/\partial d$ 趋于零，$I_{02}$ 与饱和区取值相等。因此两侧的输出电导都趋于 $\lambda_p I_{02}$。用饱和区导数得到

$$g_{m1}=\beta_1u_1(1+\lambda_nV_{out})=3.225\ \mathrm{mS},\qquad
(g_{ds1},g_{ds2})=(0.08298,\ 0.12447)\ \mathrm{mS}.$$

PMOS 的栅极和源极均为交流地。输出端 KCL 给出 $A_v=-3.225/(0.08298+0.12447)\approx-15.54\ \mathrm{V/V}$。
