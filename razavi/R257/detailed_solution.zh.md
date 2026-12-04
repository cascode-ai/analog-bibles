# 详细解答 - R257

### 判定哪个镜像输出管离开饱和区

各电流取正幅值。节点电流定律给出 $I_{D2}=I_{REF}+|I_{D4}|$、$I_{D1}=|I_{D3}|$。在电源轨范围内，正 $I_{REF}$ 使 $M_2$ 导通，因此 $V_X>0.7\ \mathrm V$。若 $V_Y=0$，$M_1$ 电流为零，但 $M_3$ 导通，不能满足 Y 点平衡。因此 $V_Y>0$、$M_1$ 导通，且 $I_{D1}>0$ 要求 $M_3$、$M_4$ 的过驱动也为正。

令 $d=V_X-V_Y$。$M_4$ 的源极接 $V_{DD}$、栅极接 Y、漏极接 X，故其电压及线性区判据为
$$
V_{SG4}=V_{DD}-V_Y,\qquad V_{SD4}=V_{DD}-V_X,
$$
$$
V_{SD4}<V_{SG4}-|V_{THp}|
\quad\Longleftrightarrow\quad
V_{DD}-V_X<V_{DD}-V_Y-|V_{THp}|
\quad\Longleftrightarrow\quad
d>0.8\ \mathrm V.
$$
$M_2$、$M_3$ 为二极管连接，导通时饱和。若两只镜像输出管也均饱和，则 $I_{D1}=I_{D2}$、$|I_{D4}|=|I_{D3}|$，由 KCL 得 $I_{REF}=0$。$M_1$ 饱和要求 $V_Y\ge V_X-0.7\ \mathrm V$，即 $d\le0.7\ \mathrm V$，此时 $M_4$ 也会饱和。因此正 $I_{REF}$ 下 $M_1$ 必在线性区，$M_4$ 的饱和边界为 $d=0.8\ \mathrm V$。

### 求两个节点电压

设 $\beta_n,\beta_p$ 分别是 NMOS 和 PMOS 的 $\mu C_{ox}(W/L)$。PMOS 的二极管过驱动是 $V_{DD}-V_Y-|V_{THp}|=2.2\ \mathrm V-V_Y$。四管的平方律电流为
$$
\begin{aligned}
I_{D2}&=\frac{\beta_n}{2}(V_X-0.7\,\mathrm V)^2,\\
I_{D1}&=\beta_n\left[(V_X-0.7\,\mathrm V)V_Y-\frac{V_Y^2}{2}\right],\\
|I_{D3}|&=\frac{\beta_p}{2}(2.2\,\mathrm V-V_Y)^2,\\
|I_{D4}|&=
\begin{cases}
\frac{\beta_p}{2}(V_{SG4}-|V_{THp}|)^2,& d\le0.8\,\mathrm V,\\
\beta_p\left[(V_{SG4}-|V_{THp}|)V_{SD4}-V_{SD4}^2/2\right],&d>0.8\,\mathrm V.
\end{cases}
\end{aligned}
$$
由 X 点 KCL，并用 Y 点的 $I_{D1}=|I_{D3}|$ 衔接，得到
$$
I_{REF}=I_{D2}-|I_{D4}|=(I_{D2}-I_{D1})+(|I_{D3}|-|I_{D4}|).
$$
固定过驱动时，饱和电流减去线性区电流等于 $\beta(V_{ov}-V_{DS})^2/2$，PMOS 使用 $V_{SD}$。因此 NMOS 对的差值为 $\beta_n(d-0.7\,\mathrm V)^2/2$。PMOS 对的差值在饱和时为零，在线性区为 $\beta_p(d-0.8\,\mathrm V)^2/2$。另外，将 $V_X=d+V_Y$ 代入 $M_1$ 的电流，得到
$$
\begin{aligned}
I_{D1}
&=\beta_n\left[(d+V_Y-0.7\,\mathrm V)V_Y-\frac{V_Y^2}{2}\right]\\
&=\beta_n\left[(d-0.7\,\mathrm V)V_Y+V_Y^2-\frac{V_Y^2}{2}\right]
=\beta_n\left[(d-0.7\,\mathrm V)V_Y+\frac{V_Y^2}{2}\right].
\end{aligned}
$$
把两个电流差代入 X 点平衡，并将化简后的 $I_{D1}$ 与 $|I_{D3}|$ 相等，得到两节点的联立方程。

$$
\begin{aligned}
I_{REF}&=\tfrac12\beta_n(d-0.7\,\mathrm V)^2+\tfrac12\beta_p\max(d-0.8\,\mathrm V,0)^2,\\
\beta_n[(d-0.7\,\mathrm V)V_Y+V_Y^2/2]&=\tfrac12\beta_p(2.2\,\mathrm V-V_Y)^2,\qquad V_X=d+V_Y.
\end{aligned}
$$
第一个方程在 $d>0.7\ \mathrm V$ 时随 $d$ 单调增大。对第二式求导得
$$
\frac{dV_Y}{dd}=-\frac{\beta_n V_Y}{\beta_n(d-0.7\,\mathrm V+V_Y)+\beta_p(2.2\,\mathrm V-V_Y)}.
$$
其值介于 $-1$ 和零之间，故 $V_Y$ 下降、$V_X=d+V_Y$ 上升。$d=0.8\ \mathrm V$ 时新增平方项的值和导数均为零，两电压曲线平滑连接。

### 检查原点和绘图区间

在第二式取 $d\to0.7\ \mathrm V$，得
$$
V_Y(0^+)=\frac{2.2\,\mathrm V}{1+\sqrt{\beta_n/\beta_p}},\qquad
V_X(0^+)=V_Y(0^+)+0.7\,\mathrm V .
$$
当 $I_{REF}$ 恰为零，两组镜像均饱和时允许从零到此边界值之间的任一共同电流，也可在 $V_X\le0.7\ \mathrm V$、$V_Y\ge2.2\ \mathrm V$ 时各管截止。因此图中的零电流端点表示右极限。

示例取 $\beta_n=2.68\ \mathrm{mA/V^2}$、$\beta_p=0.768\ \mathrm{mA/V^2}$。两个右极限为 $1.4671$ 和 $0.7671\ \mathrm V$。PMOS 边界为 $(2.68\ \mathrm{mA/V^2})(0.1\ \mathrm V)^2/2=0.01340\ \mathrm{mA}$，此时 $V_X=1.5060\ \mathrm V$、$V_Y=0.7060\ \mathrm V$。

当 $I_{REF}=0.100\ \mathrm{mA}$ 时，已经超过 $M_4$ 的饱和边界，故取 $z=d-0.8\ \mathrm V>0$。将 $d-0.7\ \mathrm V=z+0.1\ \mathrm V$ 代入第一式，展开得
$$
\frac{\beta_n+\beta_p}{2}z^2+\beta_n(0.1\,\mathrm V)z
+\frac{\beta_n}{2}(0.1\,\mathrm V)^2-I_{REF}=0.
$$
$$
(1.724\ \mathrm{mA/V^2})z^2+(0.268\ \mathrm{mA/V})z-0.08660\ \mathrm{mA}=0.
$$
用二次方程公式取正根 $z\simeq0.15949\ \mathrm V$，故 $d\simeq0.95949\ \mathrm V$。代入 Y 点方程并整理得
$$
\frac{\beta_n-\beta_p}{2}V_Y^2+
[\beta_n(d-0.7\,\mathrm V)+\beta_p(2.2\,\mathrm V)]V_Y
-\frac{\beta_p}{2}(2.2\,\mathrm V)^2=0.
$$
$$
(0.9560\ \mathrm{mA/V^2})V_Y^2+(2.38504\ \mathrm{mA/V})V_Y-1.85856\ \mathrm{mA}=0 .
$$
取正根 $V_Y\simeq0.62345\ \mathrm V$，因此 $V_X=d+V_Y\simeq1.5829\ \mathrm V$。此解满足 $0<V_Y<2.2\ \mathrm V$、$V_X<V_{DD}$，且 $d>0.8\ \mathrm V$，两只输出管均在线性区。

在 $V_X=V_{DD}$ 时，$M_4$ 的源漏电压为零，$I_{REF}=\beta_n(V_{DD}-0.7\ \mathrm V)^2/2=7.0886\ \mathrm{mA}$，图绘至此。超过电源轨后，所用正向工作区模型无法描述参考支路及其结电流。

![按公式绘制的节点电压及 PMOS 转换放大图](/q/R257/solution-voltages.zh.svg)
