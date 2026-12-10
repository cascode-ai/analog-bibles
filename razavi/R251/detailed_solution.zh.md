# 详细解答 - R251

### 列写两个节点的电流方程

令两只相同 NMOS 的跨导系数均为 $\beta=\mu_n C_{ox}(W/L)$，假设 $I_{REF}$ 为理想恒流源，采用教材默认电源 $V_{DD}=3\ \mathrm{V}$，并先忽略沟道长度调制（$\lambda=0$）作一阶草图。只有 $M_2$ 的源极进行扫描。由于其衬底接地，阈值随 $V_1$ 而变。定义开始导通所需的栅极电压：
$$h(v)=v+V_{TH}(v),\qquad V_{TH}(v)=V_{TH0}+\gamma(\sqrt{2|\phi_F|+v}-\sqrt{2|\phi_F|}).$$
$M_2$ 为二极管连接，导通时饱和。由节点电流定律得到
$$I_{REF}=\frac{\beta}{2}\max(V_X-h(V_1),0)^2+\frac{V_X-V_Y}{R_2},\qquad
\frac{V_{DD}-V_Y}{R_1}+\frac{V_X-V_Y}{R_2}=I_{D1}.$$
第二式中，$M_1$ 的源极和衬底均接地。当 $u_1=V_X-V_{TH0}>0$ 时，若 $V_Y\ge u_1$，取 $I_{D1}=\beta u_1^2/2$；若 $0\le V_Y<u_1$，取 $I_{D1}=\beta(u_1V_Y-V_Y^2/2)$。$u_1\le0$ 时，取 $I_{D1}=0$。

### 判定斜率和截止

Y 点方程给出与 $V_1$ 无关的函数 $V_Y=Y(V_X)$。令 $g_{m1}=\partial I_{D1}/\partial V_X$、$g_{ds1}=\partial I_{D1}/\partial V_Y$，求导得
$$Y'(X)=\frac{1/R_2-g_{m1}}{1/R_1+1/R_2+g_{ds1}}.$$
饱和时 $g_{m1}=\beta u_1$、$g_{ds1}=0$；线性区 $g_{m1}=\beta V_Y$、$g_{ds1}=\beta(u_1-V_Y)$。分母为正，且 $Y'(X)<1$。二极管导通时，对 X 点方程求导得 $dV_X/dV_1=g_{m2}h'(V_1)/[g_{m2}+(1-Y'(X))/R_2]>0$，其中 $g_{m2}=\beta[V_X-h(V_1)]$。所以 $V_Y$ 的增减由 $1/R_2-g_{m1}$ 的符号决定，而二极管电流随 $V_X-V_Y$ 增大而下降。

令 $I_{D2}=0$ 求平台解：
$$V_{Xf}=V_{Yf}+R_2 I_{REF},\qquad
I_{D1}(V_{Xf},V_{Yf})=(V_{DD}-V_{Yf})/R_1+I_{REF}.$$
当 $V_1\le V_{Xf}$ 且 $h(V_1)\ge V_{Xf}$ 时，$M_2$ 截止。若 $V_1$ 继续升至 $V_{Xf}$ 以上，X 成为 $M_2$ 较低的沟道端。由于栅极也接 X，$V_{GS2}=0<V_{TH}(V_{Xf})$，所以平台解仍然成立。若 $V_{Xf}>h(3\ \mathrm{V})\approx4.162\ \mathrm{V}$（在无顺从压限的理想 $I_{REF}$ 下），截止点超出扫描范围。在范围内达到截止时，$g_{m2}\to0$，故两个节点电压的斜率都趋于零。$M_2$ 截止后，若 $M_1$ 导通且 $R_2I_{REF}>V_{TH0}$，将 $V_{Xf}-V_{Yf}$ 代入其工作区判据可知 $M_1$ 在线性区。若计入表 2.1 中的沟道长度调制（$\lambda=0.1\ \mathrm{V}^{-1}$），仅轻微平移边界与平台电平，不改变 $g_{m1}R_2$ 趋势判据及源漏互换后 $M_2$ 持续截止的平台结论。

### 作图示例与工作区验证

取 $\beta=2.68\ \mathrm{mA/V^2}$、$I_{REF}=100\ \mu\mathrm A$、$R_1=R_2=10\ \mathrm{k\Omega}$。在 $V_1=0$ 时，两管的源体电压均为零。先按两管饱和求解，将 $I_{D1}=I_{D2}=\beta u_0^2/2$（$u_0=V_X-V_{TH0}$）代入节点方程并消去 $V_Y$，得到
$$
(2R_1+R_2)(\beta/2)u_0^2+u_0+V_{TH0}-V_{DD}-(R_1+R_2)I_{REF}=0
\quad\Longrightarrow\quad
(40.2\ \mathrm{V}^{-1})u_0^2+u_0-4.30\ \mathrm{V}=0.
$$
正根为 $u_0=0.31485\ \mathrm{V}$，故 $V_X(0)=1.01485\ \mathrm{V}$。再由 $V_Y=V_X+R_2(\beta u_0^2/2-I_{REF})$ 得 $V_Y(0)=1.34324\ \mathrm{V}>u_0$，所以饱和假设成立。

当 $V_1=0.25\ \mathrm{V}$，由节点方程得 $V_X=1.17645\ \mathrm{V}$、$V_Y=0.56730\ \mathrm{V}$，满足 $V_Y>u_1=0.47645\ \mathrm{V}$。$M_1$ 在 $V_1=0.27829\ \mathrm{V}$ 时达到 $V_Y=u_1$ 并进入线性区。两段电流公式及其一阶导数在边界相同。示例中 $M_2$ 导通期间均有 $g_{m1}R_2>1$，所以 $V_Y$ 下降。

平台段有 $V_{Xf}=V_{Yf}+1.00\ \mathrm{V}$，以及 $(3\ \mathrm{V}-V_{Yf})/(10\ \mathrm{k\Omega})+0.10\ \mathrm{mA}=\beta[(V_{Yf}+0.30\ \mathrm{V})V_{Yf}-V_{Yf}^2/2]$。取物理解得 $(V_{Xf},V_{Yf})=(1.30478,0.30478)\ \mathrm{V}$。在截止条件 $h(V_1)=V_{Xf}$ 中代入 $V_{TH0}=0.70\ \mathrm{V}$、$\gamma=0.45\ \mathrm{V}^{1/2}$ 和 $2|\phi_F|=0.90\ \mathrm{V}$。令 $w=\sqrt{0.90\ \mathrm{V}+V_1}$，则
$$
w^2+\gamma w=B,\qquad
B=V_{Xf}-0.70\ \mathrm{V}+0.90\ \mathrm{V}+\gamma\sqrt{0.90\ \mathrm{V}}
\approx 1.93169\ \mathrm{V}.
$$
取正根 $w=(\sqrt{\gamma^2+4B}-\gamma)/2\approx 1.18295\ \mathrm{V}^{1/2}$，得到 $V_1=w^2-0.90\ \mathrm{V}\approx 0.49936\ \mathrm{V}$。两曲线在此以零斜率连续接入平台。

![示例节点曲线及两个工作区边界的放大图](/q/R251/solution-voltages.zh.svg)
