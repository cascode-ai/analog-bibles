# 详细解答 - R259

### 建立电流和阈值关系

假设下方与上方器件配对相同（$M_1=M_2$、$M_3=M_4$），$I_{REF}$ 为固定正理想电流源，各管衬底接地，且 $V_{DD}=3\ \mathrm{V}$。采用表 2.1 的 NMOS 参数 $V_{TH0}=0.7\ \mathrm{V}$、$\gamma=0.45\ \mathrm{V}^{1/2}$、$2|\phi_F|=0.9\ \mathrm{V}$。主推导采用忽略沟道长度调制（$\lambda=0$）的一阶平方律模型；表 2.1 中 $\lambda=0.1\ \mathrm{V}^{-1}$ 在高偏置区的影响在下文单独评估。

令 $\beta_{12}=\mu_n C_{ox}(W/L)_{1,2}$、$\beta_{34}=\mu_n C_{ox}(W/L)_{3,4}$ 分别为下方与上方器件对的跨导因子，并定义
$$u_L=\sqrt{2I_{REF}/\beta_{12}},\qquad
u_U=\sqrt{2I_{REF}/\beta_{34}},\qquad X_0=V_{TH0}+u_L.$$
上方器件的源电压为 $s$ 时，体效应阈值为 $V_{TH}(s)$：
$$V_{TH}(s)=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+s}-\sqrt{2|\phi_F|}\right),\qquad H(s)=s+V_{TH}(s).$$
对过驱动 $u$、漏源电压 $d\ge0$，采用
$$
F(\beta,u,d)=
\begin{cases}
0,&u\le0,\\
\beta(ud-d^2/2),&0\le d<u,\ u>0,\\
\beta u^2/2,&d\ge u>0.
\end{cases}
$$
参考与输出支路的电流连续性给出
$$
\begin{aligned}
I_{REF}&=F(\beta_{12},V_X-V_{TH0},V_A)
       =F(\beta_{34},V_b-H(V_A),V_X-V_A),\\
I_{out}&=F(\beta_{12},V_X-V_{TH0},V_B)
       =F(\beta_{34},V_b-H(V_B),V_{DD}-V_B).
\end{aligned}
$$

### 判定常见的三个分支

取 $u_U<V_{TH0}$，且扫描期间 $M_3$ 保持饱和。$M_4$ 也饱和时，两支路的电流平衡相同，故 $V_A=V_B=a$、$H(a)=V_b-u_U$、$I_{out}=I_{REF}$。各边界为
$$V_{b,\min}=V_{TH0}+u_U,\qquad V_{b,L}=H(u_L)+u_U,\qquad V_{b,H}=X_0+V_{TH}(X_0-u_U).$$

当 $V_b\le V_{b,\min}$，即使上管源电压为零，其过驱动也不足以让上下管在有限电压下同时通过所需正电流。在等号处，上管要求 $a=0$，而下管在有限栅压下电流为零。当 $V_{b,\min}<V_b<V_{b,L}$ 时，$0<a<u_L$，下方两管在线性区，$V_X=V_{TH0}+I_{REF}/(\beta_{12}a)+a/2$。随偏置升高，$V_X$ 从理想发散值下降。由电源供电的参考源在到达发散极限之前就会失去余度。

$a=u_L$ 时下管进入饱和，对应 $V_{b,L}$。此后 $V_X=X_0$，$a$ 继续以 $1/[1+V'_{TH}(a)]$ 的斜率上升。当 $X_0-a=u_U$，参考上管到达线性区边界。代入 $a=X_0-u_U$ 得 $V_{b,H}$，由于 $u_U<V_{TH0}$，此值高于 $V_{b,L}$。

超过 $V_{b,H}$ 后，对 $M_4$ 使用线性区方程 $I_{REF}=F(\beta_{34},V_b-H(V_A),X_0-V_A)$。$V_b$ 上升使 $X_0-V_A$ 减小，$V_A$ 从下方趋近 $X_0$。此区间 $V_A\ge X_0-u_U>u_L$，故参考下管仍饱和。只要 $M_3$ 保持饱和，即 $V_{DD}\ge V_b-V_{TH}(V_B)$，输出支路仍有 $I_{REF}$ 且 $H(V_B)=V_b-u_U$。此时 $V_B\ge V_A$，输出下管也饱和。曲线在边界处连续接合，平方律的饱和区与线性区电流关系在边界处一阶导数相同。

在这个高偏置区，$V_B$ 会明显高于 $V_A$。在 $\lambda=0$ 模型下，$I_{out}$ 保持等于 $I_{REF}$；若保留表 2.1 的 $\lambda=0.1\ \mathrm{V}^{-1}$，由于两只下管均饱和且栅压同为 $V_X$，有 $I_{out}/I_{REF}=(1+\lambda V_B)/(1+\lambda V_A)>1$。因此 $V_b$ 超过 $V_{b,H}$ 后，$I_{out}$ 会随 $V_b$ 略微高出 $I_{REF}$，而 $V_X$、$V_A$、$V_B$ 的三分段定性形态不变。

若 $u_U>V_{TH0}$，全饱和区可能消失。当 $V_X<V_{DD}$ 且参考支路的两管均在线性区时，支路方程可能给出 $V_B>V_A$、$I_{out}>I_{REF}$，直到参考下管进入饱和。若偏置高到需对 $M_3$ 使用线性区模型，同样可用一般电流方程求解。

### 复算一个示例

由于题目未给定器件尺寸与 $I_{REF}$，选取示意参数 $\beta_{12}=\beta_{34}=5.36\ \mathrm{mA/V^2}$、$I_{REF}=0.100\ \mathrm{mA}$（一阶取 $\lambda=0$）作图复算。代入过驱动式得 $u_L=u_U=0.19317\ \mathrm{V}$、$X_0=0.89317\ \mathrm{V}$，三个偏置边界依次为 $0.89317$、$1.12992$、$1.73547\ \mathrm{V}$。在 $V_b=0.950\ \mathrm{V}$，解得 $a=0.04605\ \mathrm{V}<u_L$、$V_X=1.12818\ \mathrm{V}$。在 $2.00\ \mathrm{V}$，参考线性区方程给出 $V_A=0.82566\ \mathrm{V}$，输出饱和方程给出 $V_B=0.92571\ \mathrm{V}$。参考上管的压降 $X_0-V_A=0.06751\ \mathrm V$ 小于 $V_b-H(V_A)$，验证线性区。

在扫描顶端 $V_b=3.00\ \mathrm{V}$，$\lambda=0$ 模型给出 $V_A=0.87814\ \mathrm{V}$、$V_B=1.79500\ \mathrm{V}$，且 $V_{DD}=3\ \mathrm{V}>V_b-V_{TH}(V_B)\approx1.988\ \mathrm{V}$，故 $M_3$ 仍饱和。若计入表 2.1 的 $\lambda=0.1\ \mathrm{V}^{-1}$，自洽解仅轻微偏移（$V_X\approx0.885\ \mathrm{V}$、$V_A\approx0.870\ \mathrm{V}$、$V_B\approx1.798\ \mathrm{V}$），输出电流升至约 $0.1085\ \mathrm{mA}$（高出 $I_{REF}$ 约 $8.5\%$，与 $(1+\lambda V_B)/(1+\lambda V_A)\approx1.084$ 一致）。

示例按 $\lambda=0$ 一阶模型绘制 $0\le V_b\le3\ \mathrm V$，标出了理想解要求 $V_X>3\ \mathrm V$ 的区间（低于约 $0.90322\ \mathrm V$）。超出纵轴的电压曲线在可见上边缘左侧继续发散。输出电流曲线仅从存在有限解的位置开始绘制。

![标出低偏置理想极限及器件转换边界的示例](/q/R259/solution-sweep.zh.svg)
