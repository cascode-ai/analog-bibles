# 详细解答 - R263

### 固定的栅压与充电支路

参考电流流过源极接地、二极管连接的 $M_2$。节点 X 的栅极均不吸取电流，因此参考支路独立于 $C_1$ 并决定 $V_X$。取衬底接地、$\lambda\approx0$、$\beta=\mu_n C_{\rm ox}(W/L)$、$V_{T0}=0.7\,\mathrm V$，由二极管连接管的电流式得

$$
u_0=\sqrt{2I_{\rm REF}/\beta},\qquad V_X=V_{T0}+u_0.
$$

输出支路中，初始未充电的 $C_1$ 从 $M_1$ 的源极 $S$ 接地，$R_1$ 在漏极处给 Y 供电。因此 $S(0)=0$、$C_1\,dS/dt=I_{D1}$，且 $V_Y=V_{DD}-R_1I_{D1}$。

### 选择工作区电流公式

令 $V_T(S)=V_{T0}+\gamma(\sqrt{\Phi+S}-\sqrt{\Phi})$，其中 $\Phi=0.9\,\mathrm V$、$\gamma=0.45\,\mathrm{V}^{1/2}$。当 $u=V_X-S-V_T(S)>0$ 时，饱和要求

$$
V_Y-S\ge u \quad\Longleftrightarrow\quad V_Y\ge V_X-V_T(S).
$$

饱和试算值是 $V_Y=V_{DD}-R_1\beta u^2/2$。在 $S=0$ 时，检查 $V_{DD}-R_1I_{\rm REF}\ge u_0$。若成立，之后 $S$ 上升使 $u$ 减小、试算值升高，而 $V_X-V_T(S)$ 不升，因此一直满足饱和判据。

若初始不满足判据，则在线性区用相同的负载线。令 $w=V_Y-S$、$a=R_1\beta$，取物理解

$$
\begin{aligned}
\frac{V_{DD}-V_Y}{R_1}&=\beta(uw-w^2/2),\\
w&=\frac{2(V_{DD}-S)}{1+au+\sqrt{(1+au)^2-2a(V_{DD}-S)}}\qquad(0\le w<u).
\end{aligned}
$$

$S$ 升高时，在固定 $V_Y$ 下 $u$ 和 $w$ 均减小，因此该试算漏极电压下的电流下降，负载线交点向更高的 $V_Y$ 移动。两区公式在 $V_Y=V_X-V_T(S)$ 处相接。例如 $V_{DD}>u_0$ 提供了足够的电压余量，使末段处于饱和且趋向 $S+V_T(S)=V_X$。

### 饱和区的时间变化

充电方程为 $C_1\,dS/dt=\beta u^2/2$。由 $du/dS=-(1+dV_T/dS)$ 得

$$
\frac{du}{dt}
=-\left(1+\frac{\gamma}{2\sqrt{\Phi+S}}\right)\frac{\beta u^2}{2C_1}.
$$

忽略体效应时，对初始饱和的情形积分得 $1/u(t)=1/u_0+\beta t/(2C_1)$。因此 $u=u_0/(1+t/\tau)$、$I_{D1}=I_{\rm REF}/(1+t/\tau)^2$，其中 $\tau=2C_1/(\beta u_0)$。计入体效应会加快衰减并降低源极终值。接近终值时，体效应的导数保持有限，所以 $u$ 仍按 $1/t$ 衰减，$V_{DD}-V_Y$ 仍按 $1/t^2$ 衰减。

### 数值示例

取 $V_{DD}=3\,\mathrm V$、$\beta=2.68\,\mathrm{mA/V^2}$、$I_{\rm REF}=100\,\mu\mathrm A$、$R_1=10\,\mathrm{k\Omega}$、$C_1=10\,\mathrm{pF}$。于是 $u_0=0.27318\,\mathrm V$、$V_X=0.97318\,\mathrm V$，且输出初值 $3\,\mathrm V-(10\,\mathrm{k\Omega})(100\,\mu\mathrm A)=2\,\mathrm V$ 高于饱和边界。不计体效应时的时间尺度为 $27.3\,\mathrm{ns}$。对含体效应的方程积分，在 $27\,\mathrm{ns}$ 得 $S=0.12179\,\mathrm V$。代回阈值关系得 $u\approx0.1234\,\mathrm V$、$I_{D1}\approx20.41\,\mu\mathrm A$、$V_Y\approx2.796\,\mathrm V$。由 $S+V_T(S)=0.97318\,\mathrm V$ 得源极终值 $0.22318\,\mathrm V$。

![Vₓ 与 Vᵧ 随时间变化的曲线](/q/R263/solution-waveforms.zh.svg)
