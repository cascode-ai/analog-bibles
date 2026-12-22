# 详细解答 - G066

### 1. 确定直流工作点和器件模型

$Q_1$ 与 $Q_2$ 的集电极相连，构成输出节点。$Q_1$ 的发射极接 $Q_2$ 的基极及向地吸收电流的理想偏置源 $I_{\text{BIAS}}$。$Q_1$ 的基极为交流地，$Q_2$ 的发射极接地。假设集电极直流偏置使两个晶体管都处于正向放大区，采用低频混合 $\pi$ 模型，保留 $r_{o1}$ 和 $r_{o2}$，将 $r_b$ 短接，并省去 $r_\mu$ 支路。

$Q_1$ 的直流发射极电流供给偏置电流源和 $Q_2$ 的基极电流 $I_{C2}/\beta_F$。由 $I_C=\beta_F I_B$ 和 $I_E=I_C+I_B$ 得

$$
I_{E1}=I_{\text{BIAS}}+\frac{I_{C2}}{\beta_F},\qquad
I_{C1}=\frac{\beta_F}{\beta_F+1}
\left(I_{\text{BIAS}}+\frac{I_{C2}}{\beta_F}\right).
$$

对集电极电流为 $I_C$ 的晶体管，模型参数为

$$
g_m=\frac{I_C}{V_T},\qquad r_\pi=\frac{\beta_0}{g_m},\qquad r_o=\frac{V_A}{I_C}.
$$

两个器件的参数相同，因此令 $n=I_{C2}/I_{C1}$，便有 $r_{\pi1}=nr_{\pi2}$、$r_{o1}=nr_{o2}$。理想偏置源的电流恒定，因此在小信号电路中开路。它通过 $I_{C1}$ 设定直流工作点。

### 2. 求 $Q_2$ 基极的小信号电压

在公共集电极施加测试电压 $v_x$，定义 $i_x$ 为流入公共集电极的测试电流。设 $v$ 为 $Q_1$ 发射极（即 $Q_2$ 基极）的小信号电压，则 $v_{be1}=-v$、$v_{be2}=v$。

从集电极经 $r_{o1}$ 流入内部节点的电流等于流出节点的三项电流之和。流过 $r_{\pi1}$ 和 $r_{\pi2}$ 的电流分别是 $v/r_{\pi1}$ 和 $v/r_{\pi2}$。$Q_1$ 受控源从集电极指向发射极的电流为 $g_{m1}v_{be1}=-g_{m1}v$，故按流出内部节点的方向记作 $g_{m1}v$。应用基尔霍夫电流定律得

$$
\frac{v_x-v}{r_{o1}}=g_{m1}v+\frac{v}{r_{\pi1}}+\frac{v}{r_{\pi2}}
\quad\Rightarrow\quad
v=\frac{v_x}{1+r_{o1}(g_{m1}+1/r_{\pi1}+1/r_{\pi2})}.
$$

### 3. 求测试电流和输出电阻

测试电流是两个集电极电流之和。由第 2 步的节点方程，代表 $Q_1$ 集电极电流的方括号可化为 $v/r_{\pi1}+v/r_{\pi2}$，因此

$$
\begin{aligned}
i_x&=\left[-g_{m1}v+\frac{v_x-v}{r_{o1}}\right]+g_{m2}v+\frac{v_x}{r_{o2}}\\
&=\frac{v_x}{r_{o2}}+v\left(g_{m2}+\frac1{r_{\pi1}}+\frac1{r_{\pi2}}\right).
\end{aligned}
$$

代入第 2 步得到的 $v$ 并除以 $v_x$，可见电导 $i_x/v_x$ 是 $1/r_{o2}$ 与 $1/R$ 之和，其中 $R$ 是输出经 $r_{o1}$ 耦合到内部节点这一路的等效电阻。因此 $r_o^c=v_x/i_x=r_{o2}\|R$，其中 $\|$ 表示并联，且

$$
\begin{aligned}
R
&=\frac{1+r_{o1}(g_{m1}+1/r_{\pi1}+1/r_{\pi2})}
{g_{m2}+1/r_{\pi1}+1/r_{\pi2}}\\
&=r_{o1}\,\frac{n+\beta_0+1+r_{\pi1}/r_{o1}}{(\beta_0+1)n+1}
=r_{o2}\,\frac{n(n+\beta_0+1+\beta_0 V_T/V_A)}{(\beta_0+1)n+1}.
\end{aligned}
$$

将分子和分母同乘 $r_{\pi1}$，并利用 $g_{m1}r_{\pi1}=\beta_0$、$g_{m2}r_{\pi1}=n\beta_0$ 和 $r_{\pi1}/r_{o1}=\beta_0 V_T/V_A$，即可得到第二行。偏置电流通过 $n$ 影响结果。由于 $\beta_0 V_T/V_A=200(26\ \mathrm{mV})/(130\ \mathrm V)=0.0400$，当 $n>0$ 时，这一项小于 $n+\beta_0+1$ 的 $0.020\%$。只略去这一小项即可得到 $R$ 的常用近似，$r_o^c$ 中仍计入两个厄利电阻。

节点方程也给出了流过 $r_{o1}$ 的电流如何分流。单独计入经 $r_{o1}$ 注入的电流后，流入 $Q_1$ 发射极的其余路径的电导为 $g_{m1}+1/r_{\pi1}=(\beta_0+1)/r_{\pi1}$，流入 $Q_2$ 基极的路径的电导为 $1/r_{\pi2}$。后一条路径的基极电流产生集电极分量 $g_{m2}v=\beta_0 v/r_{\pi2}$，因此 $r_{o1}$ 会影响两个集电极的电流。

### 4. 计算 $I_{\text{BIAS}}=1\ \mathrm{mA}$ 时的结果

两个指定偏置点均有 $I_{C2}=1\ \mathrm{mA}$，故 $I_{B2}=I_{C2}/\beta_F=5.00\ \mathrm{\mu A}$、$r_{\pi2}=\beta_0 V_T/I_{C2}=5.20\ \mathrm{k\Omega}$、$r_{o2}=V_A/I_{C2}=130\ \mathrm V/(1\ \mathrm{mA})=130\ \mathrm{k\Omega}$。

由第 1 步的直流关系，

$$
I_{C1}=\frac{200}{201}(1.00\ \mathrm{mA}+5.00\ \mathrm{\mu A})=1.00\ \mathrm{mA}.
$$

两个器件的集电极电流相等，因此 $n=1$，且 $r_{o1}=r_{o2}$。代入第 3 步的表达式得

$$
R=(130\ \mathrm{k\Omega})\frac{202.04}{202}\approx130\ \mathrm{k\Omega},\qquad
r_o^c=r_{o2}\|R\approx65.0\ \mathrm{k\Omega}.
$$

### 5. 计算 $I_{\text{BIAS}}=0$ 时的结果

$Q_1$ 的发射极仍需供给 $Q_2$ 的基极电流，因此 $Q_1$ 仍导通。用第 1 步的直流关系可得

$$
I_{C1}=\frac{200}{201}(5.00\ \mathrm{\mu A})
=\frac{1\ \mathrm{mA}}{201}\approx4.98\ \mathrm{\mu A}.
$$

因此 $n=201$、$r_{\pi1}=201r_{\pi2}\approx1.045\ \mathrm{M\Omega}$、$r_{o1}=201r_{o2}=26.13\ \mathrm{M\Omega}$。此时 $r_{\pi1}=(\beta_0+1)r_{\pi2}$，第 3 步给出的两条分流路径的电导相等。经 $r_{o1}$ 流入的电流有一半进入 $Q_2$ 的基极，该电流乘以 $\beta_0$ 就是 $Q_2$ 的受控集电极电流。将 $n=201$ 代入第 3 步得

$$
R=(130\ \mathrm{k\Omega})\frac{201(402.04)}{201^2+1}\approx260\ \mathrm{k\Omega},\qquad
r_o^c=r_{o2}\|R\approx86.7\ \mathrm{k\Omega}\approx\tfrac23r_{o2}.
$$

### 6. 说明偏置电流对结果的影响

固定 $I_{C2}$ 时，增大 $I_{\text{BIAS}}$ 会使 $I_{C1}$ 增大、$n$ 减小。在比值

$$
\frac{R}{r_{o2}}=\frac{n+\beta_0+1+\beta_0V_T/V_A}{\beta_0+1+1/n}
$$

中，$n$ 减小时分子减小、分母增大。因此，在正向放大区模型适用的范围内，$R$ 和 $r_o^c$ 都随 $I_{\text{BIAS}}$ 增大而减小。例如，当 $I_{C2}=1\ \mathrm{mA}$ 时，第 3 步的公式在 $I_{\text{BIAS}}=10\ \mathrm{\mu A}$ 和 $100\ \mathrm{\mu A}$ 时分别给出 $74.3\ \mathrm{k\Omega}$ 和 $66.5\ \mathrm{k\Omega}$。
