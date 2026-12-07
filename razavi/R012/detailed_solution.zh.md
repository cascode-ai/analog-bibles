# 详细步骤 - R012

**思路：** 由分压器求栅源电压，计入衬底接地引起的阈值变化，并且只在沟道导通时使用饱和区平方律。

### 1. 分压、体效应与工作区

在 $0\le V_X\le V_{DD}=3\ \mathrm{V}$ 内，下端为 NMOS 源极。定义分压比 $k=R_2/(R_1+R_2)$。忽略栅极电流，得

$$V_{GS}=k(V_{DD}-V_X),\qquad V_{DS}=V_{DD}-V_X,\qquad V_{SB}=V_X.$$

源极电位高于接地衬底，故

$$V_{TH}(V_X)=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_X}-\sqrt{2|\phi_F|}\right),$$

其中 $V_{TH0}=0.7\ \mathrm{V}$，$\gamma=0.45\ \mathrm{V^{1/2}}$，$2|\phi_F|=0.9\ \mathrm{V}$。阈值从 $V_X=0$ 时的 0.700 V 增至 $V_X=1\ \mathrm{V}$ 时的 0.893 V。由于 $0<k<1$，导通时有 $V_{DS}\ge V_{GS}>V_{GS}-V_{TH}$，不存在导通的线性区段。$I_X$ 是晶体管漏极电流，不包括分压器电流。

### 电流、跨导与曲率

采用题给 Level 1 模型，定义 $\beta=\mu C_{ox}W/L$，$\lambda=0.1\,\mathrm{V}^{-1}$。$V_T=V_{TH}(V_X)$ 为阈值大小，$u$ 为正过驱动，仅在 $u>0$ 使用导通公式：

$$u=k(V_{DD}-V_X)-V_T,\quad d=V_{DD}-V_X,\quad F=1+\lambda d,\quad
I_X=\frac{\beta}{2}u^2F,\quad g_m=\beta uF.$$

$$\eta=\frac{dV_T}{dV_X}=\frac{\gamma}{2\sqrt{0.9\,\mathrm V+V_X}}>0,\quad
\eta'=-\frac{\gamma}{4(0.9\,\mathrm V+V_X)^{3/2}}<0,$$
$$\frac{dI_X}{dV_X}=-(k+\eta)g_m-\frac{\beta\lambda u^2}{2}<0,\quad
\frac{dg_m}{dV_X}=-\beta[(k+\eta)F+\lambda u]<0,$$
$$\frac{d^2g_m}{dV_X^2}=\beta[2\lambda(k+\eta)-F\eta']>0.$$

$g_m$ 是固定漏源和体偏压时对栅源电压的偏导，取正值，与负的扫描斜率不同。两条曲线均下降且二阶导数为正。电流以零斜率接入零值段，跨导连续但在截止处斜率折变。题给 λ 下，电流不严格为输入的二次函数，跨导也不是直线。

### 3. 截止点与全程截止分支

若 $kV_{DD}\le V_{TH0}$，晶体管全程截止；否则，递减函数 $k(V_{DD}-V_X)-V_{TH}(V_X)$ 在扫描范围内恰有一个零点，满足

$$k(V_{DD}-V_{X,\mathrm{off}})=V_{TH}(V_{X,\mathrm{off}}).$$

令 $t=\sqrt{2|\phi_F|+V_{X,\mathrm{off}}}$，代回截止方程并取正根。

$$kt^2+\gamma t=k(V_{DD}+2|\phi_F|)-V_{TH0}+\gamma\sqrt{2|\phi_F|}\equiv C.$$

$$t=\frac{\sqrt{\gamma^2+4kC}-\gamma}{2k},\qquad V_{X,\mathrm{off}}=t^2-2|\phi_F|.$$

当 $V_X\ge V_{X,\mathrm{off}}$ 时，应取 $I_X=g_m=0$，不能将平方表达式延伸到其适用范围以外。忽略体效应时，截止点为 $V_{DD}-V_{TH0}/k$；源极电压为正时阈值高于 $V_{TH0}$，所以体效应使截止提前。

### 示例与曲线

图取 $R_1=R_2$、$\beta=1\,\mathrm{mA/V^2}$。在 $V_X=0$，$u=0.8\,\mathrm V$、$F=1.3$，故 $I_X=(1/2)(0.8)^2(1.3)=0.416\,\mathrm{mA}$、$g_m=1.040\,\mathrm{mS}$。含体效应截止为 1.16158 V；固定阈值虚线仅用于比较体效应，使用同一 λ，截止为 1.600 V。

![答案曲线](/q/R012/solution-curves.zh.svg)

尺寸仅作示例；同一分压比下两者随 β 缩放。忽略亚阈值漏电。
