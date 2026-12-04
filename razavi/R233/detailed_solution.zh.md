# 详细步骤 - R233

**思路：** 先由 $M_1$ 和二极管连接的 $M_2$ 求基准电流及 PMOS 过驱动电压，再用 $M_3$ 和 $R_L$ 的交点求输出。基准电流达到恒定值后，输出何时变平还取决于 $M_3$ 的饱和余量。

### 1. 截止区与基准支路

令 $a=V_{in}-V_{THN}>0$、$v=V_{DS1}$、$u=V_{SG2}-|V_{THP}|$ 和 $I=I_{D1}=|I_{D2}|$。取 $\beta_1=\mu_n C_{ox}(W/L)_1$、$\beta_{2,3}=\mu_p C_{ox}(W/L)_{2,3}$。源极与体端同电位，所以按题给阈值计算。

当 $0\le V_{DD}\le |V_{THP}|$ 时，导通的 $M_1$ 使其漏极处于地电位且无电流。两只 PMOS 的 $V_{SG}=V_{DD}$，均未超过阈值，$R_L$ 将输出置于零电位。

刚超过 $0.8\ \mathrm V$ 时，$M_1$ 的 $v$ 小于 $a$，而二极管连接的 $M_2$ 导通即处于饱和。由平方律和支路电压关系得到

$$
I=\beta_1(av-v^2/2)=\frac{\beta_2}{2}u^2,\qquad
V_{DD}=|V_{THP}|+v+u .
$$

令 $v$ 从 0 到 $a$ 即可参数化这个上升段。两个电导 $g_{m2}=\beta_2u$ 和 $g_{ds1}=\beta_1(a-v)$ 给出 $dI/dV_{DD}=(1/g_{m2}+1/g_{ds1})^{-1}$。在导通起点 $u=0$ 时斜率为零，在 $v=a$ 时斜率又趋于零。刚导通时 $v$ 是 $u$ 的二阶小量，故 $I\approx\beta_2(V_{DD}-|V_{THP}|)^2/2$。

在 $v=a$ 时 $M_1$ 刚进入饱和，之后基准支路电流保持恒定。这个边界由

$$
I_{\rm sat}=\frac{\beta_1a^2}{2},\quad
u_s=\sqrt{\frac{2I_{\rm sat}}{\beta_2}},\quad
V_{DD,1}=|V_{THP}|+a+u_s .
$$

给出。$V_{DD}\ge V_{DD,1}$ 时有 $u=u_s$、$v=V_{DD}-|V_{THP}|-u_s$。

### 2. 输出支路及平台

$M_3$ 的过驱动电压也是 $u$。按 $w=V_{SD3}$ 对应的工作区写输出节点电流方程

$$
\frac{V_{out}}{R_L}
=\begin{cases}
\beta_3u^2/2,& w\ge u,\\
\beta_3(uw-w^2/2),& 0\le w<u,
\end{cases}\qquad w=V_{DD}-V_{out}.
$$

先试取饱和支路 $V_{out}=R_L(\beta_3/\beta_2)I$，将它代回 $V_{DD}-V_{out}\ge u$ 核对。若条件不成立，使用三极区方程。将其整理为关于 $w$ 的二次方程，取满足 $0\le w<u$ 的较小根，并有

$$
B=1+R_L\beta_3 u,\qquad
w=\frac{2V_{DD}}{B+\sqrt{B^2-2R_L\beta_3 V_{DD}}},\qquad
V_{out}=V_{DD}-w .
$$

两个工作区的电流公式在 $w=u$ 重合。切换条件可以写为 $R_L(\beta_3/\beta_2)I=|V_{THP}|+v$，用它求该题参数下的每个交界。$M_3$ 在三极区时，$M_1$ 即使饱和也只固定了 $u$，输出仍会随供电升高。只有 $M_1$ 与 $M_3$ 均饱和后才有平台

$$
V_{\max}=R_L\frac{\beta_3}{\beta_2}I_{\rm sat},\qquad
V_{DD,\rm flat}=\max\{V_{DD,1},\,V_{\max}+u_s\}.
$$

若该电压超过 3 V，扫描范围内没有平台。

### 3. 核算示例并画图

示例取 $V_{in}=1.0\ \mathrm V$、$\mu_nC_{ox}=134\ \mu\mathrm{A/V^2}$、$\mu_pC_{ox}=38.4\ \mu\mathrm{A/V^2}$、$(W/L)_1=10$ 以及 $(W/L)_2=(W/L)_3=20$。此时 $a=0.300\ \mathrm V$、$\beta_1=1.340\ \mathrm{mA/V^2}$、$\beta_2=\beta_3=0.768\ \mathrm{mA/V^2}$。代入第 1 节的饱和式，得 $I_{\rm sat}=60.30\ \mu\mathrm A$、$u_s=0.39627\ \mathrm V$、$V_{DD,1}=1.49627\ \mathrm V$。

- $R_L=10\ \mathrm{k}\Omega$ 时，试取的镜像输出最高为 $0.6030\ \mathrm V<|V_{THP}|$，故只要导通，$M_3$ 就满足饱和条件。平台从 $1.49627\ \mathrm V$ 开始。
- $R_L=30\ \mathrm{k}\Omega$ 时，由第 2 节的切换条件得首个交界 $v\approx0.08567\ \mathrm V$，对应 $V_{DD}\approx1.16295\ \mathrm V$。$M_3$ 随后在三极区，直到 $V_{DD}=1.8090\ \mathrm V+0.39627\ \mathrm V=2.20527\ \mathrm V$，之后平台为 $1.8090\ \mathrm V$。
- 例如在 $V_{DD}=1.800\ \mathrm V$，大负载下 $u=u_s$，$B=1+(30\ \mathrm{k}\Omega)(0.768\ \mathrm{mA/V^2})(0.39627\ \mathrm V)\approx10.130$，求得 $w\approx0.24716\ \mathrm V<u$，故 $V_{out}\approx1.55284\ \mathrm V$。

下表中的输出电压均以 V 为单位。
 
| $V_{DD}$ (V) | $R_L=10\ \mathrm{k}\Omega$ | $R_L=30\ \mathrm{k}\Omega$ |
|---|---:|---:|
| 0.8000 | 0 | 0 |
| 1.0000 | 0.1119 | 0.3358 |
| 1.1629 | 0.2952 | 0.8857 |
| 1.4963 | 0.6030 | 1.3084 |
| 1.8000 | 0.6030 | 1.5528 |
| 2.2053 | 0.6030 | 1.8090 |

![两种负载下的电源到输出电压转移曲线](/q/R233/solution-transfer.zh.svg)

**常见错误：** 直接用镜像比例计算三极区的 $M_3$ 电流。先核对 $V_{SD3}\ge u$，再决定采用哪个分支。
