# 详细步骤 - R248

### 1. 低电源区间

记 $t_n=0.7$ V、$t_p=0.8$ V，$\beta_n,\beta_p$ 为两类器件的平方律参数，$I_{Di}$ 为 $M_i$ 的非负电流幅值。$0\le V_{DD}\le t_n$ 时 $R_1$ 无电流，X 跟随电源。Y 点两侧的器件在 $0$ 至 $V_{DD}$ 间均截止，该节点电压在这个范围内没有恢复电流来确定。图中用阴影表示这段自由范围。

当 $t_n<V_{DD}\le t_p$ 时，在电源轨以内的 PMOS 对截止。$M_1$ 栅压已超过阈值，Y 点电流必须为零。其线性区电流在 $V_Y=0$ 时为零。二极管连接的 $M_2$ 吸取电阻电流。对 $(V_{DD}-V_X)/R_1=\beta_n(V_X-t_n)^2/2$ 取非负过驱动根，得

$$
V_X=t_n+\frac{\sqrt{1+2\beta_nR_1(V_{DD}-t_n)}-1}{\beta_nR_1}.
$$

### 2. 判断哪些器件能保持饱和

电源高于 $t_p$ 后，$M_1$ 和 $M_3$ 均导通。

两组电流镜导通后，$V_X$ 上升会使 $M_1$ 将 $V_Y$ 拉低。$V_Y$ 降低使 $M_4$ 的源栅电压增大，向 X 注入更多电流，形成正反馈。$R_1$ 向 X 提供启动电流。

若所有器件都饱和，两组电流镜和 Y 点电流守恒将给出 $I_{D2}=I_{D1}=I_{D3}=I_{D4}$。X 点电流守恒随后要求 $V_X=V_{DD}$，使 $V_{SD4}=0$，与 $I_{D4}>0$ 矛盾。若只假设 $M_1$ 饱和，$R_1$ 的正电流要求 $I_{D4}<I_{D3}$，则 $M_4$ 必处于线性区，其条件为 $V_X-V_Y>t_p$。而 $M_1$ 饱和要求 $V_X-V_Y\le t_n$。因此 $M_1$ 必处于线性区。二极管连接的 $M_2$、$M_3$ 仍饱和。

### 3. 求导通段并绘图

Y 点的 KCL 给出饱和的 $M_3$ 与线性区 $M_1$ 的电流关系：
$$
I_{D3}=\frac{\beta_p}{2}(V_{DD}-V_Y-t_p)^2
=I_{D1}=\beta_n\left[(V_X-t_n)V_Y-\frac{V_Y^2}{2}\right].
$$
对 $M_4$ 使用 $V_{SG4}=V_{DD}-V_Y$、$V_{SD4}=V_{DD}-V_X$。其电流按工作区为
$$
I_{D4}=
\begin{cases}
\beta_p\left[(V_{DD}-V_Y-t_p)(V_{DD}-V_X)-(V_{DD}-V_X)^2/2\right],
 & V_X-V_Y>t_p,\\[2pt]
I_{D3}, & V_X-V_Y\le t_p .
\end{cases}
$$
$M_2$ 饱和，$I_{D2}=\beta_n(V_X-t_n)^2/2$。用饱和的二极管电流减去对应镜像管的电流，并配方。PMOS 一侧在线性区的平方项为 $(V_{SG4}-t_p-V_{SD4})^2=(V_X-V_Y-t_p)^2$，该区间两式相减得到 $\beta_p[(V_{SG4}-t_p)^2/2-(V_{SG4}-t_p)V_{SD4}+V_{SD4}^2/2]$，饱和时电流差为零。记 $[z]_+=\max(z,0)$，则
$$
\begin{aligned}
I_{D2}-I_{D1}
&=\frac{\beta_n}{2}\left[(V_X-t_n)^2-2(V_X-t_n)V_Y+V_Y^2\right]
=\frac{\beta_n}{2}(V_X-t_n-V_Y)^2,\\
I_{D3}-I_{D4}
&=\frac{\beta_p}{2}[V_X-V_Y-t_p]_+^2 .
\end{aligned}
$$
用 $I_{D3}=I_{D1}$ 将两个电流差代入 X 点的 KCL，得到
$$
\frac{V_{DD}-V_X}{R_1}=I_{D2}-I_{D4}
=(I_{D2}-I_{D1})+(I_{D3}-I_{D4})
=\frac{\beta_n}{2}(V_X-t_n-V_Y)^2
+\frac{\beta_p}{2}[V_X-V_Y-t_p]_+^2 .
$$

令 $\delta=V_X-t_n-V_Y$，即 $M_1$ 的过驱动减去漏源电压。对给定的 $V_{DD}>t_p$，由 Y 点方程得
$$
\frac{\beta_p}{2}(V_{DD}-t_p-V_Y)^2
=\frac{\beta_n}{2}V_Y^2+\beta_n\delta V_Y .
$$
对每个 $\delta\ge0$，在 $0<V_Y<V_{DD}-t_p$ 内，左端随 $V_Y$ 减小而增大，右端随 $V_Y$ 减小而减小，故有唯一解。对这个平衡式求导，得 $-1<dV_Y/d\delta<0$，所以 $V_X=t_n+V_Y+\delta$ 随 $\delta$ 增大。X 点方程的电阻电流随之减小，两个平方项的和增大。在 $\delta=0$ 时右端为零且 $V_X<V_{DD}$，在 $V_X=V_{DD}$ 时右端为正，故可用二分法求唯一的 $\delta>0$。

取 $R_1=10\ \mathrm{k}\Omega$、$\beta_n=2.68\ \mathrm{mA/V^2}$、$\beta_p=0.768\ \mathrm{mA/V^2}$，PMOS 对在 0.8 V 开始导通，此时 $(V_X,V_Y)\approx(0.757,0)$ V。$M_4$ 在约 0.957 V 进入线性区，满足 $V_X-V_Y=t_p$。当电源为 3 V 时，两节点达到 $(1.607,0.603)$ V，右支路的 NMOS 仍处于线性区。若 $R_1$ 足够大，$M_4$ 可在本次扫程的导通段一直保持饱和。

### 4. 大电阻极限

对固定的 $V_{DD}>t_p$，X 点方程给出 $\beta_n\delta^2/2\le(V_{DD}-V_X)/R_1$，故 $R_1$ 增大时 $\delta$ 趋于零。由于 $t_p>t_n$，足够大的 $R_1$ 使 $V_X-V_Y=t_n+\delta<t_p$，此时 $M_4$ 饱和。令 $\delta\to0$，从 Y 点方程取正平方根，得到 $\sqrt{\beta_p}(V_{DD}-t_p-V_Y)=\sqrt{\beta_n}V_Y$，所以
$$
V_Y\ \approx\ V_X-t_n\ \approx\
\frac{V_{DD}-t_p}{1+\sqrt{\beta_n/\beta_p}}.
$$
两条曲线在此极限下的斜率均为 $1/(1+\sqrt{\beta_n/\beta_p})$。相对于 PMOS 增大 NMOS 的 $\beta_n$ 会降低该斜率。

![两节点电压的电源扫描](/q/R248/solution-voltage-sweep.zh.svg)
