# 详细步骤 - R243

### 截止区

两只管的栅极均接 X，源极均接地，因此 $V_{GS1}=V_{GS2}=V_X$。若 $V_{DD}\le V_{TH}$，两管截止时电阻网络使两节点电压均为 $V_{DD}$，所得 $V_X\le V_{TH}$ 符合截止条件。若 $V_{DD}>V_{TH}$，假设截止会得到 $V_X=V_{DD}>V_{TH}$，因此两管导通。

### 导通区与节点电压

令相同 NMOS 器件（源极与衬底均接地，故 $V_{SB}=0$、$V_{TH}=0.7\ \mathrm{V}$）的跨导参数为 $\beta=\mu_n C_{ox}(W/L)$，并先采用忽略沟道长度调制（$\lambda=0$）的一阶平方律模型。$V_X>V_{TH}$ 时，二极管连接的 $M_2$ 满足 $V_{DS2}=V_X\ge V_X-V_{TH}$，处于饱和区。令 $w=V_X-V_{TH}$、$D=V_{DD}-V_{TH}$。对 X 点列基尔霍夫电流定律（KCL），并代入饱和区平方律，得
$$\frac{V_{DD}-V_X}{R_1}=\frac{\beta}{2}(V_X-V_{TH})^2,\qquad
D=w+\frac{\beta R_1}{2}w^2,\qquad
w=\frac{\sqrt{1+2\beta R_1 D}-1}{\beta R_1}.$$
由于 $V_{DD}>V_{TH}$，取正根。假定 Y 支路的 $M_1$ 饱和，相同的 $V_{GS}=V_X$ 使其电流与左支路相同，故 $V_Y=V_{DD}-R_1I_{D2}=V_X$，满足 $V_Y\ge w$。固定 $V_X$ 后，电阻电流随 $V_Y$ 增大而降低，器件电流不减，因此交点唯一。

### 分段曲线

$$
V_X=V_Y=
\begin{cases}
V_{DD},&0\le V_{DD}\le V_{TH},\\[2pt]
V_{TH}+\dfrac{\sqrt{1+2\beta R_1(V_{DD}-V_{TH})}-1}{\beta R_1},&V_{DD}>V_{TH},
\end{cases}
\qquad V_{TH}=0.7\ \mathrm{V}.
$$

对导通区的分段式求导得到

$$\frac{dV_X}{dV_{DD}}=\frac{dV_Y}{dV_{DD}}=\frac{1}{1+\beta R_1 w}=\frac{1}{\sqrt{1+2\beta R_1(V_{DD}-V_{TH})}}.$$

在阈值处，左右两段的值均为 0.7 V，左右斜率均为 1。超过阈值后，斜率随电源电压升高而降低，曲线继续上升。

图中取示例参数 $\beta R_1=10\ \mathrm{V^{-1}}$（$\lambda=0$），并按教材默认电源绘制至 $V_{DD}=3\ \mathrm{V}$。将 $V_{DD}=3\ \mathrm{V}$ 代入上式，得 $V_X=V_Y\approx1.286\ \mathrm{V}$。若计入表 2.1 的 $\lambda=0.1\ \mathrm{V^{-1}}$，两支路饱和电流均乘以 $1+\lambda V_{DS}$，对称性仍严格保证 $V_X=V_Y$，仅导通段曲线略微下移，定性形态不变。

![两节点电压随电源电压的关系，两条曲线完全重合](/q/R243/solution-node-voltages.zh.svg)
