# 详细步骤 - R244

### 截止区

两只管的栅极均接 X，源极均接地，因此 $V_{GS1}=V_{GS2}=V_X$。若 $V_{DD}\le V_{TH}$，两管截止时电阻网络使两节点电压均为 $V_{DD}$，所得 $V_X\le V_{TH}$ 符合截止条件。若 $V_{DD}>V_{TH}$，假设截止会得到 $V_X=V_{DD}>V_{TH}$，因此两管导通。

### 导通区与节点电压

令相同 NMOS 器件（源极与衬底均接地，故 $V_{SB}=0$、$V_{TH}=0.7\ \mathrm{V}$）的跨导参数为 $\beta=\mu_n C_{ox}(W/L)$，并先采用忽略沟道长度调制（$\lambda=0$）的一阶平方律模型。对 X、Y 点分别列基尔霍夫电流定律（KCL），取 $R_2$ 的电流方向为从 X 到 Y。将分流项移至同侧后，两式相减得到
$$
\frac{V_{DD}-V_X}{R_1}=I_{D2}+\frac{V_X-V_Y}{R_2},\qquad
\frac{V_{DD}-V_Y}{R_1}+\frac{V_X-V_Y}{R_2}=I_{D1}.
$$
$$(V_Y-V_X)\left(\frac{1}{R_1}+\frac{2}{R_2}\right)=I_{D2}-I_{D1}.$$
$V_X>V_{TH}$ 时，二极管连接的 $M_2$ 饱和。令 $w=V_X-V_{TH}$。若 $M_1$ 处于线性区，则 $V_Y<w<V_X$，其电流比饱和值小 $\beta(w-V_Y)^2/2$。差值方程左侧为负、右侧为正。因此 $M_1$ 饱和，$I_{D1}=I_{D2}$，差值方程推出 $V_Y=V_X$。所得工作点满足 $V_Y\ge w$，且 $I_{R2}=0$。

分流电流为零时，令 $D=V_{DD}-V_{TH}$，由 X 点的电流方程得
$$\frac{V_{DD}-V_X}{R_1}=\frac{\beta}{2}(V_X-V_{TH})^2,\qquad
D=w+\frac{\beta R_1}{2}w^2,\qquad
w=\frac{\sqrt{1+2\beta R_1 D}-1}{\beta R_1}.$$
当 $D>0$ 时正根唯一，因为 $D=w+(\beta R_1/2)w^2$ 在 $w\ge0$ 时严格递增。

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

图中取示例参数 $\beta R_1=10\ \mathrm{V^{-1}}$（$\lambda=0$），并按教材默认电源绘制至 $V_{DD}=3\ \mathrm{V}$。将 $V_{DD}=3\ \mathrm{V}$ 代入上式，得 $V_X=V_Y\approx1.286\ \mathrm{V}$。该结果与正的 $R_2$ 取值无关。即使计入表 2.1 的 $\lambda=0.1\ \mathrm{V^{-1}}$，只要 $V_Y\ne V_X$，差值方程 $(V_Y-V_X)(1/R_1+2/R_2)=I_{D2}-I_{D1}$ 左右两侧仍必异号，故 $V_X=V_Y$ 与 $I_{R2}=0$ 依然严格成立，仅导通段略微下移。

![两节点电压随电源电压的关系，两条曲线完全重合](/q/R244/solution-node-voltages.zh.svg)
