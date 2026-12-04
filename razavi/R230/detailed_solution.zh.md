# 详细解答 - R230

### 固定的栅极偏置与支路方程

令 $\beta_i=(\mu C_{ox})_i(W/L)_i$，取各器件类型对应的系数，设 $I_{REF}>0$。即使电源电压低于 $M_1$ 的栅压，理想参考源仍强制 $I_{D1}=I_{REF}$。由于 $M_1$ 为二极管连接，其平方律给出 $V_{GS1}=V_{THN}+u$，其中 $u=\sqrt{2I_{REF}/\beta_1}$，也是 $M_2$ 的过驱动。

将 $M_2$ 与二极管连接的 $M_3$ 的公共漏极记为 A，对应下方等效图的标注。由于 $M_2$ 的源极接地，$x=V_A=V_{DS2}$。令 $I=I_{D2}=I_{D3}$，则 $V_{SG3}=V_{DD}-x$。$M_4$ 的栅压与 $M_3$ 相同，漏极接地使其满足 $V_{SD4}=V_{DD}\ge V_{DD}-x-|V_{THP}|$，因而导通时处于饱和区。所以 $I_{out}=(\beta_4/\beta_3)I$。

### 截止、上升与饱和

$V_{DD}\le |V_{THP}|$ 时，由 $x\ge0$ 可知 $V_{SG3}$ 不会超过 PMOS 阈值。两只 PMOS 截止，$M_2$ 的偏置沟道无电流，故 $x=0$。电源略高于该阈值时，二极管连接的 $M_3$ 导通并饱和。当 $0<x<u$ 时，$M_2$ 在线性区。联立 NMOS 线性区和 PMOS 饱和区电流关系，得上升段的参数方程：
$$I(x)=\beta_2(ux-x^2/2),\qquad
V_{DD}=|V_{THP}|+x+\sqrt{2I(x)/\beta_3},\qquad I_{out}=\frac{\beta_4}{\beta_3}I(x).$$

<!-- diagram: diagram-01.cir -->

刚超过导通阈值时，$x\ll u$，故 $M_2$ 线性区方程中的 $x^2/2$ 相对 $ux$ 可忽略。于是 $I\simeq\beta_2ux$，$M_2$ 可等效为图中 A 点到地的电阻 $R_{\mathrm{on}2}=1/(\beta_2u)$，从而有 $x\simeq I R_{\mathrm{on}2}$。

电源电压比阈值多出的 $V_{DD}-|V_{THP}|$ 等于 $x$ 和 PMOS 过驱动 $\sqrt{2I/\beta_3}$ 之和。两项之比 $x/\sqrt{2I/\beta_3}\simeq R_{\mathrm{on}2}\sqrt{\beta_3 I/2}$ 在 $I\to0^+$ 时趋于零。保留主导项，得起点附近的 $I\simeq \tfrac12\beta_3(V_{DD}-|V_{THP}|)^2$。

在曲段内部对 $V_{DD}=x+V_{SG3}$ 求导，得到
$$
\frac{dI}{dV_{DD}}=\frac{1}{1/g_{ds2}+1/g_{m3}},\qquad
g_{ds2}=\beta_2(u-x),\qquad g_{m3}=\sqrt{2\beta_3 I}.
$$
起点处 $g_{m3}\to0$，到达 $x=u$ 时 $g_{ds2}\to0$。因此曲线在离开零值和接入平台时均连续且斜率为零。

取 $x=u$ 得到饱和电流和转折电压：
$$u=\sqrt{2I_{REF}/\beta_1},\qquad I_S=\tfrac12\beta_2u^2,\qquad
V_{DD,1}=|V_{THP}|+u+\sqrt{2I_S/\beta_3}.$$
超过 $V_{DD,1}$ 后，增大 $V_{DD}$ 只会提高 $x$，而 $I=I_S$ 不变。输出平台为 $(\beta_4/\beta_3)(\beta_2/\beta_1)I_{REF}$。若 $V_{DD,1}>3\ \mathrm{V}$，扫描将在上升段结束。

### 作图示例

示例取 $\beta_1=\beta_2=2.68\ \mathrm{mA/V^2}$、$\beta_3=\beta_4=1.92\ \mathrm{mA/V^2}$ 及 $I_{REF}=0.10\ \mathrm{mA}$。两个镜像比均为一，故 $I_S=0.10\ \mathrm{mA}$，且
$$
u=\sqrt{\frac{2(0.10\ \mathrm{mA})}{2.68\ \mathrm{mA/V^2}}}=0.273179\ \mathrm{V},\qquad
V_{DD,1}=0.8\ \mathrm{V}+u+\sqrt{\frac{2(0.10\ \mathrm{mA})}{1.92\ \mathrm{mA/V^2}}}=1.395928\ \mathrm{V}.
$$
在 $V_{DD}=1.10\ \mathrm{V}$，解参数方程得 $x=0.076279\ \mathrm{V}<u$、$I_{out}=48.05\ \mu\mathrm{A}$。平台为 $100\ \mu\mathrm{A}$。图中两精确边界之间采用完整的参数曲线。

![按分段公式绘制的 0 至 3 V 输出电流曲线](/q/R230/solution-iout.zh.svg)
