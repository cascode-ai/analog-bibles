# 详细解答 - R252

### 节点方程与扫描器件

令两只相同 NMOS 的跨导系数均为 $\beta=\mu_n C_{ox}(W/L)$，假设 $I_{REF}$ 为理想恒流源、电源取教材默认 $V_{DD}=3\ \mathrm{V}$、两管衬底均接地，并先忽略沟道长度调制（$\lambda=0$）作一阶草图。只有 $M_1$ 的源极接 $V_1$。二极管连接的 $M_2$ 源极和衬底接地。对节点列电流方程得到二极管电流 $f$ 和 Y 点电流：
$$
f(V_X)=\tfrac12\beta\max(V_X-V_{TH0},0)^2
=I_{REF}+(V_Y-V_X)/R_2,\qquad
I_{D1}=(V_{DD}-V_Y)/R_1-(V_Y-V_X)/R_2.
$$
第一式给出 $V_Y=V_X+R_2[f(V_X)-I_{REF}]$，它随 $V_X$ 严格增大。在 $V_Y\ge V_1$ 时，$M_1$ 的过驱动和漏源电压分别为 $u_1=V_X-h(V_1)$ 与 $d_1=V_Y-V_1$，其中
$$
V_{TH}(v)=V_{TH0}+\gamma\big(\sqrt{2|\phi_F|+v}-\sqrt{2|\phi_F|}\big),\qquad
h(v)=v+V_{TH}(v).
$$
饱和区（$d_1\ge u_1>0$）取 $I_{D1}=\beta u_1^2/2$，线性区（$0\le d_1<u_1$）取 $\beta(u_1d_1-d_1^2/2)$，$u_1\le0$ 时电流为零。

### 求上升分支

给定节点电压时，增大 $V_1$ 会减小 $u_1$ 和 $d_1$，使导通的 $M_1$ 电流减小。沿 X 点关系增大 $V_X$，$V_Y$ 和 $f(V_X)$ 都会增大。此时 Y 点方程给出的可用电流变小，而固定 $V_1$ 下的器件电流变大。因此新的平衡在较高的 $V_X$，也对应较高的 $V_Y$。二极管充分导通时，$dV_Y/dV_X=1+R_2f'(V_X)>1$，说明 X 点为何变化较小。

### 求截止和平台

令 $I_{D1}=0$。串联支路电流为 $(V_{DD}-V_{Xf})/(R_1+R_2)$，平台解满足
$$f(V_{Xf})=I_{REF}+\frac{V_{DD}-V_{Xf}}{R_1+R_2},\qquad
V_{Yf}=V_{Xf}+\frac{R_2}{R_1+R_2}(V_{DD}-V_{Xf}).$$
当扫描达到 $h(V_1)=V_{Xf}$ 时，导通分支结束。在截止点 $I_{D1}$ 及其一阶导数均为零，因此两节点电压以零斜率连续接入平台。若截止点超过 $3\ \mathrm{V}$，整个扫描均在导通分支。

若之后 $V_1$ 超过 $V_{Yf}$，需按较低的沟道端判定导通。在常规偏置 $V_{Xf}\le V_{DD}$ 下，分压关系给出 $V_{Xf}\le V_{Yf}\le V_{DD}$；当 $V_1>V_{Yf}$ 时，Y 成为较低的沟道端且栅源电压 $V_X-V_{Yf}\le0$，故 $M_1$ 继续截止。截止前采用正向公式也自洽：若 $V_Y=V_1<V_{Yf}$，由电阻与二极管的平衡可知 Y 点可供给正电流，而漏源电压为零的器件电流为零。若计入表 2.1 中的沟道长度调制（$\lambda=0.1\ \mathrm{V}^{-1}$），仅使截止点与平台电压产生轻微定量偏移，不改变曲线定性形态。

### 作图示例与工作区核验

取 $\beta=2.68\ \mathrm{mA/V^2}$、$I_{REF}=100\ \mu\mathrm A$、$R_1=R_2=10\ \mathrm{k\Omega}$。平台上的二极管方程化为
$$
\tfrac12\beta u^2=0.10\ \mathrm{mA}+\frac{2.30\ \mathrm{V}-u}{20\ \mathrm{k\Omega}},\qquad u=V_{Xf}-0.70\ \mathrm{V}.
$$
取正根 $u=0.38234\ \mathrm{V}$，得 $(V_{Xf},V_{Yf})=(1.08234,2.04117)\ \mathrm{V}$。在截止条件 $h(V_1)=V_{Xf}$ 中代入 $V_{TH0}=0.70\ \mathrm{V}$、$\gamma=0.45\ \mathrm{V}^{1/2}$ 和 $2|\phi_F|=0.90\ \mathrm{V}$。令 $w=\sqrt{0.90\ \mathrm{V}+V_1}$，则
$$
w^2+\gamma w=B,\qquad
B=V_{Xf}-0.70\ \mathrm{V}+0.90\ \mathrm{V}+\gamma\sqrt{0.90\ \mathrm{V}}
\approx 1.70924\ \mathrm{V}.
$$
取正根 $w=(\sqrt{\gamma^2+4B}-\gamma)/2\approx 1.10160\ \mathrm{V}^{1/2}$，得到 $V_{1f}=w^2-0.90\ \mathrm{V}\approx 0.31352\ \mathrm{V}$。

在 $V_1=0$ 时，两管的源体电压均为零。先按两管饱和求解，将 $I_{D1}=I_{D2}=\beta u_0^2/2$（$u_0=V_X-V_{TH0}$）代入节点方程并消去 $V_Y$，得到
$$
(2R_1+R_2)(\beta/2)u_0^2+u_0+V_{TH0}-V_{DD}-(R_1+R_2)I_{REF}=0
\quad\Longrightarrow\quad
(40.2\ \mathrm{V}^{-1})u_0^2+u_0-4.30\ \mathrm{V}=0.
$$
正根为 $u_0=0.31485\ \mathrm{V}$，故 $V_X(0)=1.01485\ \mathrm{V}$。再由 $V_Y=V_X+R_2(\beta u_0^2/2-I_{REF})$ 得 $V_Y(0)=1.34324\ \mathrm{V}>u_0$，所以饱和假设成立。

当 $V_1=0.20\ \mathrm{V}$，由节点方程得 $(V_X,V_Y)=(1.07214,1.92787)\ \mathrm{V}$，所以 $u_1=0.12708\ \mathrm{V}$、$d_1=1.72787\ \mathrm{V}$。整个导通区中，$u_1\le V_{Xf}-V_{TH0}=0.38234\ \mathrm{V}$，而 $V_Y$ 在导通段上升，因此 $d_1\ge V_Y(0)-V_{1f}$，用上述显示精度计算得 $1.34324\ \mathrm{V}-0.31352\ \mathrm{V}=1.02972\ \mathrm{V}$。因此示例上升段的 $M_1$ 始终饱和。

![示例节点电压曲线及平台起点放大图](/q/R252/solution-voltages.zh.svg)
