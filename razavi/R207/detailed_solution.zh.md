# 详细步骤 - R207

### 第 1 步 — 求输入对电流

假设电路对称，取输出极性 $V_{out}=V_L-V_R$，并采用 $\lambda=\gamma=0$ 的平方律模型（大信号草图简化，忽略沟道长度调制与共栅管体效应 $g_{mb3}$）。取互补轨到轨差分扫描 $V_{in2}=V_{DD}-V_{in1}$，使输入共模保持在 $V_{DD}/2$，令 $d=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$。令 $\beta_n$、$\beta_3$、$\beta_5$ 分别表示输入对管、共栅管和二极管负载的 $\mu C_{ox}W/L$。假定尾管维持 $I_{SS}$，输入对双管导通时均处于饱和区。

两输入管的过驱动电压之差为 $d$，平方和为 $2I_{SS}/\beta_n$，所以过驱动电压之和为 $\sqrt{4I_{SS}/\beta_n-d^2}$。将该和乘以 $d$，所得即为 $2J/\beta_n$。

$$
d=2V_{in1}-V_{DD},\qquad d_s=\sqrt{2I_{SS}/\beta_n},\qquad
J=I_{D1}-I_{D2}=
\begin{cases}
(\beta_n/2)d\sqrt{4I_{SS}/\beta_n-d^2},& |d|\le d_s,\\
\operatorname{sgn}(d)I_{SS},& |d|>d_s .
\end{cases}
$$

在转向区外，一只输入管截止。若尾管保持饱和，另一只即使进入线性区，也可以承载全部尾电流。

### 第 2 步 — 求共栅管的电流分配

令 $I_3$、$I_4$ 为向下流过共栅管的电流，$V_L,V_R$ 为二极管负载的漏极电压。从 $X$ 到 $Y$ 的电阻电流为 $(V_X-V_Y)/R_1$。由 KCL 得

$$I_3=I_{D1}+\frac{V_X-V_Y}{R_1},\qquad
I_4=I_{D2}-\frac{V_X-V_Y}{R_1},\qquad I_3+I_4=I_{SS}.$$

共栅管饱和且二极管负载导通时，由平方律和支路电流得

$$
\begin{aligned}
V_X&=V_{b1}-V_{THN}-\sqrt{2I_3/\beta_3},&
V_Y&=V_{b1}-V_{THN}-\sqrt{2I_4/\beta_3},\\
V_L&=V_{DD}-|V_{THP}|-\sqrt{2I_3/\beta_5},&
V_R&=V_{DD}-|V_{THP}|-\sqrt{2I_4/\beta_5}.
\end{aligned}
$$

令 $z=\sqrt{2I_3/\beta_3}-\sqrt{2I_4/\beta_3}=V_Y-V_X$。两共栅管的过驱动电压之和为 $\sqrt{4I_{SS}/\beta_3-z^2}$。将两个 KCL 方程相减，得到

$$
J=\frac{\beta_3}{2}z\sqrt{\frac{4I_{SS}}{\beta_3}-z^2}+\frac{2z}{R_1},
\qquad V_{out}=-\sqrt{\frac{\beta_3}{\beta_5}}\,z.
$$

当 $R_1$ 为有限正值时，在物理范围 $|z|\le\sqrt{2I_{SS}/\beta_3}$ 内，电流方程右边随 $z$ 严格增大，可用二分法求得唯一根。随 $J$ 增大，$I_3$ 增大、$I_4$ 减小，所以 $V_X$ 下降而 $V_Y$ 上升。交换两输入会交换两源极电压，并使 $V_{out}$ 反号。

### 第 3 步 — 确定平衡点、斜率和平台

平衡时 $I_3=I_4=I_{SS}/2$，因此 $V_X=V_Y=V_{b1}-V_{THN}-\sqrt{I_{SS}/\beta_3}$、$V_{out}=0$。对第 2 步方程在 $z=0$ 求导得 $dJ/dz=g_{m3}+2/R_1$。又因该点 $dJ/dd=g_{m1}$，故中心斜率为

$$
\left.\frac{dV_{out}}{dd}\right|_{0}
=-\frac{g_{m1}}{g_{m5}}\frac{g_{m3}R_1/2}{1+g_{m3}R_1/2},
\qquad
g_{m1}=\sqrt{\beta_n I_{SS}},\quad
g_{m3}=\sqrt{\beta_3 I_{SS}},\quad g_{m5}=\sqrt{\beta_5 I_{SS}}.
$$

以图中的 $V_{in1}$ 为横轴时，斜率是该值的两倍。当 $|d|$ 达到 $d_s$，$dJ/dd$ 趋于零，三条曲线均以零斜率接入平台。

在低输入端，$I_{D1}=0$，因此 $I_3=(V_X-V_Y)/R_1$ 仍为正。左侧共栅管经 $R_1$ 为右输入管提供部分电流。按相同的工作区假设，电阻开路时 $|V_{out}|\to\sqrt{2I_{SS}/\beta_5}$。当 $R_1$ 趋于零，两侧源极电压以及两输出电压分别趋于相等。

### 第 4 步 — 验算示例并绘图

取示例参数 $V_{DD}=3\ \mathrm{V}$、$V_{THN}=0.7\ \mathrm{V}$、$V_{THP}=-0.8\ \mathrm{V}$（$\lambda=\gamma=0$），以及 $\beta_n=\beta_3=2\ \mathrm{mA/V^2}$、$\beta_5=1\ \mathrm{mA/V^2}$、$I_{SS}=0.20$ mA、$V_{b1}=2.20$ V、$R_1=5.0$ kΩ。尾管过驱动可取 0.30 V。双管导通时，NMOS 公共源极电压至少为 $1.5\ \mathrm V-V_{THN}-\sqrt{I_{SS}/\beta_n}\approx0.484$ V。共栅管源极电压最低为 1.10 V，高于此区间内输入管的最高饱和边界 $V_{in,k}-V_{THN}\approx1.024$ V。二极管负载电压最低为 $V_{DD}-|V_{THP}|-\sqrt{2(0.16\ \mathrm{mA})/\beta_5}=2.2\ \mathrm V-\sqrt{2(0.16\ \mathrm{mA})/\beta_5}\approx1.634$ V，高于共栅管的饱和下限 $V_{b1}-V_{THN}=1.50$ V。完全转向后，导通侧输入管的栅压继续升高而漏压固定，因此该管可以维持 $I_{SS}$，源极仍高于尾管的饱和下限。

此时 $d_s=0.44721$ V。例如在 $V_{in1}=1.40$ V 时，$d=-0.20$ V，由第 1 步得 $J=-0.120$ mA。代入第 2 步得 $z=-0.11748$ V、$I_3=0.06350$ mA 和 $V_{out}=+0.16614$ V。低输入端完全转向时，$I_3=0.040$ mA、$I_4=0.160$ mA、$V_X-V_Y=0.200$ V，满足 KCL。

| $V_{in1}$ (V) | $V_X$ (V) | $V_Y$ (V) | $V_{out}$ (V) |
|---|---:|---:|---:|
| 0 至 1.27639 | 1.300 | 1.100 | +0.283 |
| 1.40 | 1.248 | 1.131 | +0.166 |
| 1.50 | 1.184 | 1.184 | 0 |
| 1.60 | 1.131 | 1.248 | −0.166 |
| 1.72361 至 3.00 | 1.100 | 1.300 | −0.283 |

![差分输出与两侧共栅管源极电压](/q/R207/solution-transfer.zh.svg)
