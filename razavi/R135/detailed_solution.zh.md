# 详细步骤 - R135

### 直流工作点

固定导通的直流 $V_{in}$，令 $A=V_{in}-0.7\ \mathrm V$、$w=2.2\ \mathrm V-V_b$、$x=V_{out}$。两管的正漏源电压幅值分别为 $x$ 和 $3\ \mathrm V-x$。$\beta_i=\mu_iC_{ox}(W/L)_i$。对任一导通管，令 $u$ 为正过驱动，$d$ 为漏源电压幅值，使用

$$I_0=\begin{cases}\beta(ud-d^2/2),&0\le d<u,\\
\beta u^2/2,&d\ge u,\end{cases}\qquad I_D=I_0(1+\lambda d).$$

$$g_m=(1+\lambda d)\frac{\partial I_0}{\partial u},\qquad
g_{ds}=(1+\lambda d)\frac{\partial I_0}{\partial d}+\lambda I_0.$$

取表 2.1 的 $\lambda_n=0.1\ \mathrm{V^{-1}}$ 和 $\lambda_p=0.2\ \mathrm{V^{-1}}$。两管的源体偏压固定。对每个 $V_b<2.2\ \mathrm V$ 在 $0\le x\le3\ \mathrm V$ 内求解 $I_{D1}(A,x)=I_{D2}(w,3\ \mathrm V-x)$。增大 $V_b$ 会减小给定 $x$ 下的 PMOS 电流，所以平衡点 $x$ 下降。

### 局部增益和工作区

电源和 $V_b$ 为交流地，小信号由 $M_1$ 的栅极输入。输出 KCL 为 $g_{m1}v_{in}+(g_{ds1}+g_{ds2})v_{out}=0$。因此 $A_v=-g_{m1}/(g_{ds1}+g_{ds2})$。两侧的 $I_0$ 和一阶导数在 $d=u$ 相接，故增益连续，斜率可以改变。$M_1$ 的边界是 $x=A$，$M_2$ 的边界是 $x=V_b+0.8\ \mathrm V$。

$M_1$ 饱和、$M_2$ 线性 → 两管均线性 → $M_1$ 线性、$M_2$ 饱和 → $M_2$ 截止。 在第一区，$M_2$ 的线性区电导随负载减弱而下降，增益幅值上升。进入双线性区后，$M_1$ 的线性电导项从零开始增大，且 $g_{m1}=\beta_1 x(1+\lambda_nx)$ 减小。$M_2$ 的电导也在变化，因此峰位应由所选参数和电流方程决定。

在 $M_1$ 线性、$M_2$ 饱和的最后导通区间，$x$ 随 $w$ 趋于零，$g_{m1}$ 也趋于零。若要近似计算，只有当 $\beta_1(A-x)(1+\lambda_n x)\gg\lambda_n I_{01}$ 时才能忽略 $M_1$ 的调制电导，靠近 $x=A$ 时必须保留。$V_b\ge2.2\ \mathrm V$ 后，$I_D=x=A_v=0$。

### 曲线与数值复算

表值模型的示例取 $V_{in}=2.2$ V，$\beta_1=2.00$、$\beta_2=1.52$ mA/V²。两处分界的 $V_b$ 分别为 0.57702 V 和 0.60361 V，增益幅值分别约为 3.9835 与 3.8510 V/V。

| 边界 | $V_b$ (V) | $V_{out}$ (V) | $\lvert A_v\rvert$ (V/V) |
|---|---:|---:|---:|
| $M_1$ 进入线性区 | 0.57702 | 1.50000 | 3.9835 |
| $M_2$ 进入饱和区 | 0.60361 | 1.40361 | 3.8510 |

例如第一处分界 $x=A=1.50\ \mathrm V$，得到 $g_{m1}=3.450\ \mathrm{mS}$，$g_{ds1}+g_{ds2}\approx0.8661\ \mathrm{mS}$，故 $A_v\approx-3.9835\ \mathrm{V/V}$。

若明确采用 $\lambda=0$ 作定性近似，可接受其有限峰形。在相同示例偏置下，该近似的边界约为 0.463 和 0.495 V，幅值约为 8.33 和 6.33 V/V。

![共源级反相增益幅值随偏置电压变化](/q/R135/solution-gain.zh.svg)
