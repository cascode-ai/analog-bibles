# 详细解答 - R230

### 固定的栅极偏置与支路方程

令 $\beta_i=(\mu C_{ox})_i(W/L)_i$，取各器件类型对应的系数，并设 $I_{REF}>0$。采用标准 CMOS 衬底接法：NMOS 源极与衬底接地（$V_{SB1}=V_{SB2}=0$，$V_{THN}=0.7\ \mathrm{V}$），PMOS 源极与衬底接 $V_{DD}$（$V_{BS3}=V_{BS4}=0$，$|V_{THP}|=0.8\ \mathrm{V}$）。下文先以忽略沟道长度调制（$\lambda=0$）的一阶平方律给出闭式基线，再计入表 2.1 的 $\lambda_n=0.1\ \mathrm{V}^{-1}$、$\lambda_p=0.2\ \mathrm{V}^{-1}$ 进行定量对比。

即使电源电压低于 $M_1$ 的栅压，理想参考源仍强制 $I_{D1}=I_{REF}$。由于 $M_1$ 为二极管连接，在 $\lambda=0$ 平方律下 $V_{GS1}=V_{THN}+u$，其中 $u=\sqrt{2I_{REF}/\beta_1}$，也是 $M_2$ 的过驱动电压。

将 $M_2$ 与二极管连接的 $M_3$ 的公共漏极记为 A，对应下方等效图的标注。由于 $M_2$ 的源极接地，$x=V_A=V_{DS2}$。令 $I=I_{D2}=|I_{D3}|$，则 $V_{SG3}=V_{DD}-x$。图 5.7 中 $M_4$ 漏极接未指定的外部负载；为分析电流镜输出电流，假设外部负载在 $M_4$ 导通时保证其满足饱和条件 $V_{out}\le V_{DD}-|V_{ov3}|$（例如取 $V_{out}=0$，此时 $V_{SD4}=V_{DD}\ge V_{DD}-x-|V_{THP}|$），于是在 $\lambda=0$ 下有 $I_{out}=(\beta_4/\beta_3)I$。若外部负载将 $V_{out}$ 抬高到 $V_{DD}-|V_{ov3}|$ 以上，$M_4$ 将进入线性区，输出电流相应下降。

### 截止、上升与饱和（$\lambda=0$ 基线）

$V_{DD}\le |V_{THP}|=0.8\ \mathrm{V}$ 时，由 $x\ge0$ 可知 $V_{SG3}$ 不会超过 PMOS 阈值。两只 PMOS 截止，$M_2$ 的偏置沟道无电流，故 $x=0$。电源略高于 $0.8\ \mathrm{V}$ 时，二极管连接的 $M_3$ 导通并饱和。当 $0<x<u$ 时，$M_2$ 在线性区。联立 NMOS 线性区和 PMOS 饱和区电流关系，得上升段的参数方程：
$$I(x)=\beta_2(ux-x^2/2),\qquad
V_{DD}=|V_{THP}|+x+\sqrt{2I(x)/\beta_3},\qquad I_{out}=\frac{\beta_4}{\beta_3}I(x).$$

<!-- diagram: diagram-01.cir -->

刚超过导通阈值时，$x\ll u$，故 $M_2$ 线性区方程中的 $x^2/2$ 相对 $ux$ 可忽略。于是 $I\simeq\beta_2ux$，$M_2$ 可等效为图中 A 点到地的电阻 $R_{\mathrm{on}2}=1/(\beta_2u)$，从而有 $x\simeq I R_{\mathrm{on}2}$。

电源电压比阈值多出的 $V_{DD}-|V_{THP}|$ 等于 $x$ 和 PMOS 过驱动 $\sqrt{2I/\beta_3}$ 之和。两项之比 $x/\sqrt{2I/\beta_3}\simeq R_{\mathrm{on}2}\sqrt{\beta_3 I/2}$ 在 $I\to0^+$ 时趋于零。保留主导项，得起点附近的 $I\simeq \tfrac12\beta_3(V_{DD}-|V_{THP}|)^2$。

在曲段内部对 $V_{DD}=x+V_{SG3}$ 求导，得到
$$
\frac{dI}{dV_{DD}}=\frac{1}{1/g_{ds2}+1/g_{m3}},\qquad
g_{ds2}=\beta_2(u-x),\qquad g_{m3}=\sqrt{2\beta_3 I}.
$$
起点处 $g_{m3}\to0$，到达 $x=u$ 时 $g_{ds2}\to0$。因此曲线在离开零值和接入平台时均连续且斜率为零。

取 $x=u$ 得到饱和电流和转折电压：
$$u=\sqrt{2I_{REF}/\beta_1},\qquad I_S=\tfrac12\beta_2u^2,\qquad
V_{DD,1}=|V_{THP}|+u+\sqrt{2I_S/\beta_3}.$$
超过 $V_{DD,1}$ 后，在 $\lambda=0$ 下增大 $V_{DD}$ 只会提高 $x$，而 $I=I_S$ 不变。输出平台为 $(\beta_4/\beta_3)(\beta_2/\beta_1)I_{REF}$。若 $V_{DD,1}>3\ \mathrm{V}$，$0\text{–}3\ \mathrm{V}$ 扫描将在上升段结束。

### 沟道长度调制的影响（表 2.1 $\lambda\ne0$）

在表 2.1 的 Level 1 SPICE 模型（$\lambda_n=0.1\ \mathrm{V}^{-1}$、$\lambda_p=0.2\ \mathrm{V}^{-1}$）中，各管电流包含 $(1+\lambda V_{DS})$（PMOS 为 $(1+\lambda_p V_{SD})$）因子：
$$
I_{D1}=\frac{\beta_1}{2}u^2(1+\lambda_n V_{GS1})=I_{REF},\qquad
I_{D2,\mathrm{sat}}=\frac{\beta_2}{2}u^2(1+\lambda_n x),\qquad
I_{out}=\frac{\beta_4}{\beta_3}I\frac{1+\lambda_p(V_{DD}-V_{out})}{1+\lambda_p(V_{DD}-x)}.
$$
截止边界 $V_{DD}=0.8\ \mathrm{V}$ 不变。但在 $V_{DD}>V_{DD,1}$ 后，$x=V_{DS2}=V_{DD}-V_{SG3}$ 与 $V_{SD4}=V_{DD}-V_{out}$ 均近似随 $V_{DD}$ 线性增大，而 $V_{SD3}=V_{SG3}$ 变化很小。于是 NMOS 镜像因子 $(1+\lambda_n x)/(1+\lambda_n V_{GS1})$ 和 PMOS 镜像因子 $[1+\lambda_p(V_{DD}-V_{out})]/[1+\lambda_p V_{SG3}]$ 同时随 $V_{DD}$ 增大，导致饱和区 $I_{out}$ 不再平坦，而是呈现显著的正斜率上升。

### 作图示例

由于题干未指定器件尺寸与 $I_{REF}$，取示例参数 $\beta_1=\beta_2=2.68\ \mathrm{mA/V^2}$、$\beta_3=\beta_4=1.92\ \mathrm{mA/V^2}$、$I_{REF}=0.10\ \mathrm{mA}$（两个镜像比均为 1）并取 $V_{out}=0$。

在 $\lambda=0$ 基线下，$I_S=0.10\ \mathrm{mA}$，且
$$
u=\sqrt{\frac{2(0.10\ \mathrm{mA})}{2.68\ \mathrm{mA/V^2}}}=0.273179\ \mathrm{V},\qquad
V_{DD,1}=0.8\ \mathrm{V}+u+\sqrt{\frac{2(0.10\ \mathrm{mA})}{1.92\ \mathrm{mA/V^2}}}=1.395928\ \mathrm{V}.
$$
在 $V_{DD}=1.10\ \mathrm{V}$ 时，$x=0.076279\ \mathrm{V}<u$、$I_{out}=48.05\ \mu\mathrm{A}$；超过 $1.396\ \mathrm{V}$ 后平台保持在 $100\ \mu\mathrm{A}$。

计入表 2.1 的 $\lambda_n=0.1\ \mathrm{V}^{-1}$ 与 $\lambda_p=0.2\ \mathrm{V}^{-1}$（$V_{out}=0$）后，解 $M_1$ 的二极管方程得 $V_{GS1}=0.9609\ \mathrm{V}$（$u=0.2609\ \mathrm{V}$），$M_2$ 在 $V_{DD,1}=1.344\ \mathrm{V}$ 进入饱和，此后 $I_{out}$ 持续上升：

| $V_{DD}$ (V) | $I_{out}$，$\lambda=0$ ($\mu\mathrm{A}$) | $I_{out}$，表 2.1 $\lambda$ ($\mu\mathrm{A}$) |
|---|---:|---:|
| 0.80 | 0.00 | 0.00 |
| 1.10 | 48.05 | 52.50 |
| 1.50 | 100.00 | 101.49 |
| 2.00 | 100.00 | 114.36 |
| 2.50 | 100.00 | 127.94 |
| 3.00 | 100.00 | 142.23 |

在 $1.5\ \mathrm{V}$ 至 $3.0\ \mathrm{V}$ 区间内，沟道长度调制使 $I_{out}$ 上升约 $40\%$。两条曲线均绘于下图。

![按分段公式绘制的 0 至 3 V 输出电流曲线](/q/R230/solution-iout.zh.svg)
