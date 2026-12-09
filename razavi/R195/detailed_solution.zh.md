# 详细步骤 - R195

### 第 1 步 — 识别再生负载

设 $X$、$Y$ 为左右输出电压，$P$ 为输入对公共源极电压，$u=V_{in1}$。采用互补轨到轨差分扫描 $V_{in2}=V_{DD}-u$，并取输出极性 $V_{out}=X-Y$（若取反向极性则曲线镜像反号）。$M_3$ 的栅极接 $Y$，$M_4$ 的栅极接 $X$。

在对称导通偏置点，固定输入并令 $v_Y=-v_X$。由对称性，公共源极为交流虚地。$X$ 上升时 $M_3$ 的栅压下降，使其注入 $X$ 的电流增加 $g_{m3}v_X$。输出电导 $g_{ds1}$、$g_{ds3}$ 的作用方向相反。设节点电容为 $C$，则

<!-- diagram: diagram-01.cir -->

$$C\frac{dv_X}{dt}=\bigl(g_{m3}-g_{ds1}-g_{ds3}\bigr)v_X.$$

饱和区有 $g_{dsk}=1/r_{Ok}$。若 $g_{m3}>g_{ds1}+g_{ds3}$，平衡点的差模不稳定。强反馈电路因而可能存在左高和右高两个分支。题给参数不足以普遍确定稳定性条件是否满足，也不足以确定翻转阈值。

### 第 2 步 — 建立一个平方律示例

取 $V_{DD}=3\ \mathrm V$（故 $V_{in2}=3\ \mathrm V-u$），$\beta_n=2$、$\beta_p=0.2$、$\beta_5=40/9$，单位均为 $\mathrm{mA/V^2}$，并取 $V_b=1.0$ V。此直流示例忽略沟道长度调制与体效应（$\lambda=\gamma=0$）。尾管过驱动电压固定为 $0.3$ V，标称饱和电流为 $\beta_5(0.3\ \mathrm V)^2/2=0.20$ mA。取 $T_n=0.7$ V、$T_p=0.8$ V。

设过驱动电压为 $a$、正向漏源电压幅值为 $z$，则电流幅值为

$$
F(a,z;\beta)=
\begin{cases}
0, & a\le0,\\
\beta(az-z^2/2), & 0\le z<a,\\
\beta a^2/2, & z\ge a>0.
\end{cases}
$$

三个节点的电流平衡式为

$$
\begin{aligned}
I_1&=F(u-P-T_n,X-P;\beta_n)
    =F(3\ \mathrm V-Y-T_p,3\ \mathrm V-X;\beta_p),\\
I_2&=F(3\ \mathrm V-u-P-T_n,Y-P;\beta_n)
    =F(3\ \mathrm V-X-T_p,3\ \mathrm V-Y;\beta_p),\\
I_1+I_2&=F(0.3\ \mathrm V,P;\beta_5).
\end{aligned}
$$

在左高分支的 $u=0$ 处，$M_1$、$M_4$ 截止。电流降至零时，$M_3$ 将 $X$ 拉至 3 V，$M_2$ 与 $M_5$ 使 $Y=P=0$。因此分支从 $+3$ V 开始。交换两侧得到另一端。

### 第 3 步 — 沿左高分支求解

当 $u\le0.7$ V 时，左高分支维持在零电流端点。$u$ 升高使 $M_1$ 抽取电流，在 $X\ge2.2$ V 时 $M_4$ 仍截止。这期间 $M_2$ 导通但漏源电压为零，因此

$$
Y=P,\quad I_2=0,\quad I_1=F(0.3\ \mathrm V,P;\beta_5)
=F(u-P-T_n,X-P;\beta_n).
$$

按输入 NMOS 饱和求解 $P$。令 $a_3=3\ \mathrm V-P-T_p$，导通的 PMOS 在线性区，$3\ \mathrm V-X=a_3-\sqrt{a_3^2-2I_1/\beta_p}$。当 $u=1.0$ V 时，得 $P\approx0.05086$ V、$I_1\approx0.06207$ mA、$X\approx2.85039$ V，故 $V_{out}\approx+2.79952$ V。尾管在 $u=0.3\ \mathrm V+T_n+\sqrt{2I_{SS}/\beta_n}\approx1.44721$ V 时进入饱和。$u=1.5$ V 时，输出仍为 $+1.98836$ V。

当 $X=2.2$ V 时，$M_4$ 开始导通。将此条件和 $I_1=0.20$ mA 代入 $M_3$ 的线性区方程，得 $P=Y=0.550$ V、$u\approx1.69721$ V。这是器件工作区的边界。

### 第 4 步 — 求翻转点并作镜像

超过该边界后，以 $Y$ 为参数继续求同一平衡分支。此时 $M_1,M_4,M_5$ 饱和，$M_2,M_3$ 在线性区。令 $s=3\ \mathrm V-X$、$q=Y-P$。由第 2 步的输出节点电流方程，$M_3$ 的线性区电流等于 $I_1$，$M_4$ 的饱和区电流等于 $I_2$。将两者相加，利用饱和尾管的电流 $I_{SS}$ 得

$$
\begin{aligned}
I_{SS}=I_1+I_2
&=\beta_p\left[(3\ \mathrm V-Y-T_p)s-\frac{s^2}{2}\right]
  +\frac{\beta_p}{2}(s-T_p)^2\\
&=\beta_p\left[(3\ \mathrm V-Y-2T_p)s+\frac{T_p^2}{2}\right].
\end{aligned}
$$

展开后两个 $s^2/2$ 项抵消，解得

$$s=\frac{I_{SS}/\beta_p-T_p^2/2}{3\ \mathrm V-Y-2T_p},\qquad X=3\ \mathrm V-s.$$

给定 $Y$ 后，$M_4$ 的电流确定 $I_2$。由 $I_1=I_{SS}-I_2$ 和 $M_1$ 的饱和区平方律求其过驱动电压 $a_1$。

$$I_2=\frac{\beta_p}{2}(s-T_p)^2,\qquad
a_1=\sqrt{\frac{2(I_{SS}-I_2)}{\beta_n}},\qquad P=Y-q,\qquad u=P+T_n+a_1.$$

将 $P=Y-q$、$u=P+T_n+a_1$ 代入 $M_2$ 的过驱动电压 $a_2$，并取 $V_{DS2}=q$ 代入其线性区电流方程。

$$
\begin{aligned}
a_2&=3\ \mathrm V-u-P-T_n
=3\ \mathrm V-2T_n-2Y-a_1+2q,\\
I_2&=\beta_n(a_2q-q^2/2)
=\beta_n\left[(3\ \mathrm V-2T_n-2Y-a_1)q+\frac{3}{2}q^2\right].
\end{aligned}
$$

二次项来自 $2q\cdot q-q^2/2=3q^2/2$。

对 $q$ 取正根。输入上扫时，稳定的左高分支终止于 $u(Y)$ 的最大值，由 $du/dY=0$ 求得 $Y=0.57818$ V、$P=0.57188$ V、$X=2.17257$ V。此处 $q=0.00630$ V 小于 $M_2$ 的过驱动 0.00912 V，且 $s=0.82743$ V 小于 $M_3$ 的过驱动 1.62182 V。尾管仍饱和。输出跳至右高分支，该分支由左高分支按 $(u,V_{out})\mapsto(3\ \mathrm V-u,-V_{out})$ 变换得到。

为求上扫跳变后的输出，将镜像输入 $u_m=3\ \mathrm V-1.71900\ \mathrm V\approx1.28100$ V 代入第 3 步的左高分支。此时 $M_5$ 在线性区，$M_1$ 饱和，两管电流相等。

$$\frac{\beta_n}{2}(u_m-P-T_n)^2=\beta_5\left[(0.30\ \mathrm V)P-\frac{P^2}{2}\right].$$

解得 $P\approx0.174674$ V，低于尾管过驱动电压 0.30 V。再由第 3 步得 $X\approx2.540234$ V、$Y=P$。取相反数即为右高分支的输出。

$$V_{out,\mathrm{after}}=-(X-P)\approx-(2.540234-0.174674)\ \mathrm V=-2.36556\ \mathrm V.$$

| 事件 | 上扫 | 下扫 |
|---|---:|---:|
| 翻转时的输入 | 1.71900 V | 1.28100 V |
| 翻转前的差分输出 | +1.59439 V | −1.59439 V |
| 翻转后的差分输出 | −2.36556 V | +2.36556 V |

竖直箭头表示输入固定时的翻转跳变。在图示迟滞区内，同一输入下可保持两种状态。

![锁存器示例的差分传输曲线与翻转跳变](/q/R195/solution-transfer.zh.svg)
