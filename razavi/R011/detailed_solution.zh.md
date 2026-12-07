# 详细步骤 - R011

**思路：** 由无负载分压器求出栅极电压，判断 PMOS 工作区，再用饱和区模型求 $I_X$ 与取正值的本征跨导 $g_m$。

### 1. 分压关系与工作区

在 $0\le V_X\le V_{DD}=3\ \mathrm{V}$ 内，上端为 PMOS 源极。源极与衬底等电位，故 $|V_{TH}|=0.8\ \mathrm{V}$，没有体效应引起的阈值变化。定义分压比 $k=R_1/(R_1+R_2)$；对正电阻有 $0<k<1$。令 $I_R$ 为从 $V_{DD}$ 流向 $V_X$ 的分压电流。忽略栅极电流，有

$$I_R=\frac{V_{DD}-V_X}{R_1+R_2},\qquad V_{SG}=I_RR_1=k(V_{DD}-V_X),\qquad V_{SD}=V_{DD}-V_X.$$

由于 $V_{SD}\ge V_{SG}$，只要 $V_{SG}>|V_{TH}|$，就满足饱和条件 $V_{SD}\ge V_{SG}-|V_{TH}|$，不存在导通的线性区段。图中 $I_X$ 是沟道电流，不包括分压器电流 $I_R$。

### 2. 导通区间与截止点

由导通条件 $k(V_{DD}-V_X)>|V_{TH}|$ 得

$$V_{X,\mathrm{off}}=V_{DD}-\frac{|V_{TH}|}{k}.$$

若 $kV_{DD}\le|V_{TH}|$，整个扫描范围均截止；否则在 $0\le V_X<V_{X,\mathrm{off}}$ 内导通。达到截止点及其后，理想模型给出 $I_X=g_m=0$。

### 电流、跨导与曲率

采用题给 Level 1 模型，定义 $\beta_p=\mu C_{ox}W/L$，$\lambda=0.2\,\mathrm{V}^{-1}$。$V_T=|V_{TH}|=0.8\,\mathrm V$ 为阈值大小，$u$ 为正过驱动，仅在 $u>0$ 使用导通公式：

$$u=k(V_{DD}-V_X)-V_T,\quad d=V_{DD}-V_X,\quad F=1+\lambda d,\quad
I_X=\frac{\beta_p}{2}u^2F,\quad g_m=\beta_p uF.$$

$$\frac{dI_X}{dV_X}=-kg_m-\frac{\beta_p\lambda u^2}{2},\quad
\frac{dg_m}{dV_X}=-\beta_p(kF+\lambda u),$$
$$\frac{d^2I_X}{dV_X^2}=\beta_p(k^2F+2\lambda ku)>0,\quad
\frac{d^2g_m}{dV_X^2}=2\beta_pk\lambda>0.$$

$g_m$ 是固定漏源和体偏压时对栅源电压的偏导，取正值，与负的扫描斜率不同。两条曲线均下降且二阶导数为正。电流以零斜率接入零值段，跨导连续但在截止处斜率折变。题给 λ 下，电流不严格为输入的二次函数，跨导也不是直线。

### 示例与曲线

图取 $R_1=R_2$、$\beta_p=1\,\mathrm{mA/V^2}$。在 $V_X=0$，$u=0.7\,\mathrm V$，$F=1.6$，故 $I_X=(1/2)(0.7)^2(1.6)=0.392\,\mathrm{mA}$、$g_m=1(0.7)(1.6)=1.120\,\mathrm{mS}$；截止为 1.400 V。

![答案曲线](/q/R011/solution-curves.zh.svg)

尺寸仅作示例；同一分压比下两者随 β 缩放。忽略亚阈值漏电。
