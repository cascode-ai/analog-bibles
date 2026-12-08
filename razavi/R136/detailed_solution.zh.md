# 详细步骤 - R136

### 直流工作点

固定导通的直流 $V_{in}$，令 $A=V_{in}-0.7\ \mathrm V$、$w=2.2\ \mathrm V-V_b$、$x=V_{out}$。两管的正漏源电压幅值分别为 $x$ 和 $3\ \mathrm V-x$。$\beta_i=\mu_iC_{ox}(W/L)_i$。对任一导通管，令 $u$ 为正过驱动，$d$ 为漏源电压幅值，使用

$$I_0=\begin{cases}\beta(ud-d^2/2),&0\le d<u,\\
\beta u^2/2,&d\ge u,\end{cases}\qquad I_D=I_0(1+\lambda d).$$

$$g_m=(1+\lambda d)\frac{\partial I_0}{\partial u},\qquad
g_{ds}=(1+\lambda d)\frac{\partial I_0}{\partial d}+\lambda I_0.$$

取表 2.1 的 $\lambda_n=0.1\ \mathrm{V^{-1}}$ 和 $\lambda_p=0.2\ \mathrm{V^{-1}}$。两管的源体偏压固定。对每个 $V_b<2.2\ \mathrm V$ 在 $0\le x\le3\ \mathrm V$ 内求解 $I_{D1}(A,x)=I_{D2}(w,3\ \mathrm V-x)$。增大 $V_b$ 会减小给定 $x$ 下的 PMOS 电流，所以平衡点 $x$ 下降。

### 局部增益和工作区

电源和 $V_b$ 为交流地，小信号由 $M_1$ 的栅极输入。输出 KCL 为 $g_{m1}v_{in}+(g_{ds1}+g_{ds2})v_{out}=0$。因此 $A_v=-g_{m1}/(g_{ds1}+g_{ds2})$。两侧的 $I_0$ 和一阶导数在 $d=u$ 相接，故增益连续，斜率可以改变。$M_1$ 的边界是 $x=A$，$M_2$ 的边界是 $x=V_b+0.8\ \mathrm V$。

$M_1$ 饱和、$M_2$ 线性 → 两管均饱和 → $M_1$ 线性、$M_2$ 饱和 → $M_2$ 截止。 在第一区，$M_2$ 的线性区电导随负载减弱而下降。两管都饱和后，各管电导只剩 $\lambda I_0$，增益达到本征增益量级。两边界相近时，峰区很窄。

在 $M_1$ 线性、$M_2$ 饱和的最后导通区间，$x$ 随 $w$ 趋于零，$g_{m1}$ 也趋于零。若要近似计算，只有当 $\beta_1(A-x)(1+\lambda_n x)\gg\lambda_n I_{01}$ 时才能忽略 $M_1$ 的调制电导，靠近 $x=A$ 时必须保留。$V_b\ge2.2\ \mathrm V$ 后，$I_D=x=A_v=0$。

### 曲线与数值复算

表值模型的示例取 $V_{in}=1.7$ V，$\beta_1=2.00$、$\beta_2=2.00$ mA/V²。两处分界的 $V_b$ 分别为 1.20000 V 和 1.31359 V，增益幅值分别约为 8.0000 与 8.5556 V/V。

| 边界 | $V_b$ (V) | $V_{out}$ (V) | $\lvert A_v\rvert$ (V/V) |
|---|---:|---:|---:|
| $M_2$ 进入饱和区 | 1.20000 | 2.00000 | 8.0000 |
| $M_1$ 进入线性区 | 1.31359 | 1.00000 | 8.5556 |

例如在 $V_b=1.200\ \mathrm V$、$x=2.000\ \mathrm V$ 时，$I_D=1.20\ \mathrm{mA}$、$g_{m1}=2.40\ \mathrm{mS}$，两管电导之和为 $0.30\ \mathrm{mS}$，所以 $A_v=-8.00\ \mathrm{V/V}$。到 $V_b=1.330\ \mathrm V$ 时，幅值已连续降至约 $3.98\ \mathrm{V/V}$。

忽略直流调制可粗估峰区靠近两管名义饱和电流相等的位置。若把两个 $\lambda$ 都设为零，双饱和时的输出电导为零，线性小信号增益公式在该偏置退化。

![共源级反相增益幅值随偏置电压变化](/q/R136/solution-gain.zh.svg)
