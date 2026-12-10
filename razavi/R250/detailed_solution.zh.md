# 详细解答 - R250

### 用二极管节点表示两输出

令两只相同 NMOS 的跨导系数均为 $\beta=\mu_n C_{ox}(W/L)$，由表 2.1 取 $V_{TH}=0.7\ \mathrm{V}$，并先忽略沟道长度调制（$\lambda=0$）作一阶草图。$R_1$ 接到扫描电源 $V_1$，另一电源为理想参考电流源供电。两管源极和衬底接地，二极管连接的 $M_2$ 电流为
$$f(V_X)=\tfrac12\beta \max(V_X-V_{TH},0)^2.$$
对 X、Y 分别列节点电流方程：
$$
I_{REF}=f(V_X)+\frac{V_X-V_Y}{R_2},\qquad
\frac{V_1-V_Y}{R_1}+\frac{V_X-V_Y}{R_2}=I_{D1}(V_X,V_Y).
$$
由 X 点方程得 $(V_X-V_Y)/R_2=I_{REF}-f(V_X)$，代入 Y 点方程后得 $(V_1-V_Y)/R_1=I_{D1}(V_X,V_Y)+f(V_X)-I_{REF}$。整理两个方程得到
$$V_Y=V_X+R_2[f(V_X)-I_{REF}],\qquad
V_1=V_Y+R_1\{I_{D1}(V_X,V_Y)+f(V_X)-I_{REF}\}.$$
将第一式代入第二式即可从给定 $V_1$ 求 $V_X$。按 $M_1$ 的工作区选取电流式：
$$
I_{D1}=
\begin{cases}
0,&u\le0,\\
\beta(uV_Y-V_Y^2/2),&0\le V_Y<u,\ u>0,\\
\tfrac12\beta u^2,&V_Y\ge u>0,
\end{cases}
\qquad u=V_X-V_{TH}.
$$
在 $V_Y\ge0$ 的物理分支上，$V_Y(V_X)$ 单调上升，$I_{D1}$ 对其两个自变量均单调不减。因此给定 $V_1$ 对应唯一的 $V_X$，两个节点电压随 $V_1$ 上升。

### 判定工作区并寻找交点

若 $V_X\le V_{TH}$，两管截止。令器件电流为零，得 $V_X=V_1+I_{REF}(R_1+R_2)$、$V_Y=V_1+I_{REF}R_1$。该分支在 $V_1=V_{TH}-I_{REF}(R_1+R_2)$ 时到达阈值，只有此点为正才出现在扫描中。

在导通区，$V_X-V_Y=R_2(I_{REF}-f(V_X))$。$M_1$ 在线性区要求此差值超过 $V_{TH}$，故 $I_{REF}R_2>V_{TH}$ 是必要条件，是否实际出现由支路方程判定。若 $M_1$ 饱和，则 $I_{D1}=f(V_X)$、$g_m=df/dV_X=\beta(V_X-V_{TH})$。保持 $I_{REF}$ 不变，对整理后的两个节点方程取微分：
$$dV_Y=(1+g_mR_2)\,dV_X,\qquad dV_1=dV_Y+2g_mR_1\,dV_X.$$
系数 2 来自 $I_{D1}$ 与 $R_2$ 从 Y 流向 X 的电流 $f(V_X)-I_{REF}$ 的变化量相同。联立两个微分关系得
$$\frac{dV_Y}{dV_1}=
\frac{1}{1+2g_mR_1/(1+g_mR_2)},\qquad
\frac{dV_X}{dV_1}=\frac{dV_Y/dV_1}{1+g_mR_2}.$$
这些关系说明 $V_X$ 上升较慢，且 $g_mR_2$ 较大时，$V_Y$ 的斜率近似为 $R_2/(R_2+2R_1)$。

在交点，$R_2$ 中没有电流，故 $f(V_X)=I_{REF}$，$M_1$ 在 $V_Y=V_X$ 时饱和。因此 $V_X=V_{TH}+\sqrt{2I_{REF}/\beta}$、$V_1=V_X+R_1 I_{REF}$。即使交点在扫描范围外，也可用单调的二极管电流和第一条节点方程判定交点两侧的电压大小关系。若计入表 2.1 中的沟道长度调制（$\lambda=0.1\ \mathrm{V}^{-1}$），在 $V_X=V_Y$ 处两管 $V_{DS}$ 仍相等，故 $R_2$ 电流为零的交点依然严格存在且两侧的大小顺序不变，仅交点与曲线坐标略有偏移。

### 作图示例

取 $\beta=2.68\ \mathrm{mA/V^2}$、$I_{REF}=100\ \mu\mathrm A$、$R_1=R_2=10\ \mathrm{k\Omega}$。分别检查截止与进入线性区的条件。截止边界为 $0.70\ \mathrm{V}-(20\ \mathrm{k\Omega})(0.100\ \mathrm{mA})=-1.30\ \mathrm{V}$。在 $V_1=0$ 时先按两管饱和求解，将 $V_X=V_{TH}+u$ 与 $I_{D1}=f(V_X)=\beta u^2/2$ 代入整理后的节点方程，得到
$$
(2R_1+R_2)(\beta/2)u^2+u+V_{TH}-(R_1+R_2)I_{REF}=0
\quad\Longrightarrow\quad
(40.2\ \mathrm{V}^{-1})u^2+u-1.30\ \mathrm{V}=0.
$$
正根为 $u=0.16782\ \mathrm{V}$，故 $V_X=0.86782\ \mathrm{V}$。代入 $V_Y=V_X+R_2(\beta u^2/2-I_{REF})$ 得 $V_Y=0.24521\ \mathrm{V}>u$，所以饱和假设成立。随 $V_1$ 上升，$V_X-V_Y$ 减小，故 $M_1$ 一直饱和。交点在 $V_1=0.7\ \mathrm{V}+\sqrt{2(0.100\ \mathrm{mA})/(2.68\ \mathrm{mA/V^2})}+1.00\ \mathrm{V}=1.97318\ \mathrm{V}$，两输出均为 $0.97318\ \mathrm{V}$。当 $V_1=2.00\ \mathrm{V}$，两输出依次为 $0.97434\ \mathrm{V}$ 和 $0.98290\ \mathrm{V}$。

![由节点方程生成的示例电压曲线](/q/R250/solution-voltages.zh.svg)
