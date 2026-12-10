# 详细步骤 - R246

### 1. 基准支路

令相同 NMOS 器件的跨导参数为 $\beta=\mu_n C_{ox}(W/L)$，并先采用忽略沟道长度调制（$\lambda=0$）的一阶平方律模型。两管衬底均接地（表 2.1 给出 $2|\phi_F|=2\Phi_F=0.9\ \mathrm V$、$\gamma=0.45\ \mathrm{V^{1/2}}$）；二极管连接的 $M_2$ 的源极经 $R_2$ 接地，$M_1$ 的源极直接接地。当 $0\le V_{DD}\le V_{TH0}$ 时，两管截止，$V_X=V_Y=V_{DD}$。当 $V_{DD}>V_{TH0}=0.7\ \mathrm V$ 时，$M_2$ 饱和，记其漏极电流为 $I_2$。


$$
V_{SB2}=R_2I_2,\qquad
V_{TH2}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB2}}-\sqrt{2|\phi_F|}\right).
$$

$$
V_X=V_{SB2}+V_{TH2}+\sqrt{2I_2/\beta},\qquad V_{DD}=V_X+R_1I_2.
$$

$V_X+R_1I_2$ 随 $I_2$ 严格增大，故给定导通时的电源电压，可唯一确定 $I_2>0$。

### 2. 输出支路及工作区

$M_1$ 的过驱动电压为 $V_{OV1}=V_X-V_{TH0}$。先按饱和计算 $V_Y=V_{DD}-R_1\beta V_{OV1}^2/2$，若结果满足 $V_Y\ge V_{OV1}$，即可采用。
$$
\frac{V_{DD}-V_Y}{R_1}=
\begin{cases}
\frac{\beta}{2}V_{OV1}^2,& V_Y\ge V_{OV1},\\
\beta(V_{OV1}V_Y-V_Y^2/2),&0\le V_Y<V_{OV1},
\end{cases}
\qquad V_{OV1}=V_X-V_{TH0}.
$$
若饱和试解低于 $V_{OV1}$，将线性区方程乘以 $R_1$ 并整理，得到下面的二次式。第二式是较小根的等价形式。
$$
\tfrac12\beta R_1 V_Y^2-(1+\beta R_1V_{OV1})V_Y+V_{DD}=0.
$$
$$
V_Y=\frac{2V_{DD}}{1+\beta R_1V_{OV1}+
\sqrt{(1+\beta R_1V_{OV1})^2-2\beta R_1V_{DD}}}.
$$
在线性区内，电阻电流随 $V_Y$ 减小而增大，晶体管电流随 $V_Y$ 减小而减小。在 $V_Y=0$ 时电阻电流大于晶体管电流，在 $V_Y=V_{OV1}$ 时则小于晶体管电流。因此较小根是 $[0,V_{OV1})$ 内的唯一解。在 $V_Y=V_X$ 时，源极接地的 $M_1$ 饱和且电流大于 $I_2$，故实际平衡点在 $V_X$ 以下。

### 3. 斜率与算例

先对体效应阈值和基准支路方程求导，再由 $V_{DD}=V_X+R_1I_2$ 得到 $V_X$ 的斜率。
$$
\frac{dV_{TH2}}{dV_{SB2}}=
\frac{\gamma}{2\sqrt{2|\phi_F|+V_{SB2}}}
=\frac{0.45\ \mathrm{V}^{1/2}}{2\sqrt{0.9\ \mathrm V+V_{SB2}}},\qquad
\frac{dV_X}{dI_2}=\frac{1}{\sqrt{2\beta I_2}}+
R_2\left(1+\frac{dV_{TH2}}{dV_{SB2}}\right).
$$
$$
\frac{dV_X}{dV_{DD}}=\frac{dV_X/dI_2}{R_1+dV_X/dI_2}>0 .
$$
$M_1$ 饱和时，$\frac{dV_Y}{dV_{DD}}=1-R_1\beta V_{OV1}\,dV_X/dV_{DD}$。若该导数在饱和区从正变负，$V_Y$ 出现峰值。对线性区电流方程求导得
$$
\frac{dV_Y}{dV_{DD}}=\frac{1-R_1\beta V_Y\,dV_X/dV_{DD}}{1+R_1\beta(V_{OV1}-V_Y)} .
$$
在 $V_Y=V_{OV1}$ 的交界处，线性区表达式的分母为 1，分子就是饱和区的导数。因此 $V_Y$ 的两侧斜率连续。

取 $\beta=2.68\ \mathrm{mA/V^2}$、$R_1=5\ \mathrm{k}\Omega$、$R_2=1\ \mathrm{k}\Omega$（$\lambda=0$），在 $V_{DD}=0.997$ V 时 $V_Y$ 达到约 0.805 V 的峰值。工作区在 1.718 V 转换，此时 $V_Y=V_{OV1}=0.437$ V。在教材默认电源 3 V 处，$(V_X,V_Y)\approx(1.528,0.297)$ V。若将理想模型外推至极大 $V_{DD}$，由 $V_X\approx[R_2/(R_1+R_2)]V_{DD}$ 与深线性区平衡 $V_{DD}/R_1\approx\beta V_X V_Y$ 可得正渐近线 $V_Y\to(R_1+R_2)/(\beta R_1R_2)$（首组参数下约 $0.448\ \mathrm V$）。保留电阻并改取 $\beta=0.20\ \mathrm{mA/V^2}$，则 $V_Y$ 到 3 V 仍在上升，$M_1$ 仍饱和，此时 $(V_X,V_Y)\approx(2.181,1.903)$ V。计入表 2.1 的 $\lambda=0.1\ \mathrm{V^{-1}}$ 仅轻微平移峰值与线性区边界，不改变三段定性曲线形态。

![两节点电压的电源扫描](/q/R246/solution-voltage-sweep.zh.svg)
