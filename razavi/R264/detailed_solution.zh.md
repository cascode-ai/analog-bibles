# 详细解答 - R264

### 节点 X 上的电容放电

图 5.59(c) 中，$C_1$ 接在 X 与地之间，$M_2$ 的栅漏接 X，X 同时驱动 $M_1$ 的栅极，两管源极均接地。取 $\lambda\approx0$、$\beta=\mu_n C_{\rm ox}(W/L)$、$V_T=0.7\,\mathrm V$。忽略亚阈值电流时，若 $V_X(0)=V_0\le V_T$，电容保持在 $V_0$，无负载电流的 Y 保持在 $V_{DD}$。

若 $V_0>V_T$，只有 $M_2$ 从 X 取电流。二极管连接使它在导通时饱和。令 $u=V_X-V_T$，则 $C_1\,du/dt=-\beta u^2/2$。从 $u(0)=V_0-V_T$ 出发，分离变量积分：

$$
\frac{1}{u(t)}-\frac{1}{V_0-V_T}=\frac{\beta t}{2C_1}.
$$

因此

$$
V_X(t)=V_T+\frac{V_0-V_T}{1+t/\tau},\qquad
\tau=\frac{2C_1}{\beta(V_0-V_T)}.
$$

初始斜率为 $-\beta(V_0-V_T)^2/(2C_1)$。随着 $u$ 减小，电流按平方律减小，故 $V_X-V_T$ 按 $1/t$ 趋于零。

### 节点 Y 的负载线

输出支路满足 $(V_{DD}-V_Y)/R_1=I_{D1}$。$M_1$ 在饱和时复制 $M_2$ 的电流，饱和试算值 $Y_{\rm sat}=V_{DD}-R_1\beta u^2/2$ 要满足 $Y_{\rm sat}\ge u$。若 $Y_{\rm sat}<u$，则解线性区二次方程

$$
V_{DD}-V_Y=a(uV_Y-V_Y^2/2),\qquad a=R_1\beta.
$$

整理为标准二次方程：

$$
\frac{a}{2}V_Y^2-(1+au)V_Y+V_{DD}=0.
$$

取满足 $0<V_Y<u$ 的较小物理解，并对分子有理化以避免两近似数相减：

$$
V_Y=\frac{(1+au)-\sqrt{(1+au)^2-2aV_{DD}}}{a}=\frac{2V_{DD}}{1+au+\sqrt{(1+au)^2-2aV_{DD}}},\qquad a=R_1\beta.
$$

在同一 $u$ 下，线性区电流 $I_{D1}$ 小于 $\beta u^2/2$，故实际的 $V_Y=V_{DD}-R_1I_{D1}$ 高于饱和公式的外推值。随着 $u$ 减小，在同一试算 $V_Y$ 下 $I_{D1}$ 减小，负载线交点向上移动。若初始在线性区，到达 $V_Y=u$ 时转入饱和，边界为 $V_{DD}=u+R_1\beta u^2/2$。对 $V_{DD}-V_Y=a(uV_Y-V_Y^2/2)$ 关于 $u$ 隐函数求导得

$$
\frac{dV_Y}{du}=-\frac{aV_Y}{1+a(u-V_Y)},
$$

在转区边界 $V_Y=u$ 处等于 $-au$，与饱和区导数 $dY_{\rm sat}/du=-au$ 完全一致。由于 $u(t)$ 光滑，边界两侧一阶时间斜率 $dV_Y/dt=(dV_Y/du)(du/dt)$ 严格相等（$C^1$ 光滑的 S 形过渡，凹凸性由上凹转为下凹）。饱和末段的压降 $V_{DD}-V_Y$ 按 $1/t^2$ 衰减。

### 示例与波形

由题面表 2.1 取 $\mu_n=350\,\mathrm{cm^2/(V\cdot s)}=0.035\,\mathrm{m^2/(V\cdot s)}$、$t_{\rm ox}=9\times10^{-9}\,\mathrm m$，配合 $\varepsilon_{\rm ox}=3.9\varepsilon_0\approx3.45\times10^{-11}\,\mathrm{F/m}$ 得

$$
\mu_n C_{\rm ox}=\mu_n\frac{\varepsilon_{\rm ox}}{t_{\rm ox}}\approx 134\,\mu\mathrm{A/V^2}.
$$

取示例宽长比 $W/L=20$，对应 $\beta=\mu_n C_{\rm ox}(W/L)\approx 2.68\,\mathrm{mA/V^2}$。再取 $C_1=10\,\mathrm{pF}$、$V_0=1.50\,\mathrm V$、$V_{DD}=3\,\mathrm V$，得 $u(0)=0.80\,\mathrm V$、$\tau=9.328\,\mathrm{ns}$。

- 若 $R_1=2\,\mathrm{k\Omega}$，则 $V_Y(0)=1.2848\,\mathrm V>0.80\,\mathrm V$，饱和状态持续。在 $t=\tau$ 时，$u=0.40\,\mathrm V$、$V_X=1.100\,\mathrm V$、$V_Y=2.5712\,\mathrm V$。
- 图中实线取 $R_1=10\,\mathrm{k\Omega}$。饱和公式在 $t=0$ 的外推值为 $-5.576\,\mathrm V$，线性区的根给出 $V_Y(0)=0.14651\,\mathrm V$。由 $3\,\mathrm V=u+(13.4\,\mathrm{V^{-1}})u^2$ 得 $u=0.43732\,\mathrm V$，对应 $t=\tau(0.80\,\mathrm V/u-1)=7.74\,\mathrm{ns}$，此时 $(V_X,V_Y)=(1.13732,0.43732)\,\mathrm V$。在 $16\,\mathrm{ns}$，饱和负载线给出 $V_Y=1.83673\,\mathrm V$。
- 虚线以 $V_0=0.50\,\mathrm V$ 示意截止，分别是 $0.50\,\mathrm V$ 和 $3.00\,\mathrm V$ 的水平线。

![V_X 与 V_Y 随时间变化的曲线，含截止情形](/q/R264/solution-waveforms.zh.svg)
