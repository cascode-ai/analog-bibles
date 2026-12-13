# 详细解答 - R265

### 初始条件与节点电流

图 5.59(d) 中，X 连接 $R_1$、$M_2$ 的栅漏以及 $M_1$ 的栅极，Y 接 $M_1$ 的漏极。两管源极接地。采用平方律模型，取 $V_{DD}>V_T$、$V_T=0.7\,\mathrm V$、$\beta=\mu_n C_{\rm ox}(W/L)$，且 $\lambda\approx0$。

电容初始电压为 $v_C(0)=V_0>0$，其中 $v_C=V_Y-V_X$。$M_1$ 的漏极电流流出 Y，故在 Y 和 X 列 KCL：

$$
C_1\frac{d(V_Y-V_X)}{dt}=-I_{D1},\qquad
\frac{V_{DD}-V_X}{R_1}=I_{D1}+I_{D2}.
$$

两节点在 $0^+$ 的电平由这组方程和电容初始压差确定。$0^-$ 的节点电平取决于预充电方式，题设无法确定任一节点是否发生阶跃。

### 饱和区与斜坡终点

在 $0^+$，$V_Y=V_X+V_0>V_X-V_T$，因此 $M_1$ 饱和。两管过驱动电压和电流相同。令 $V_{X1}$ 为两管都取电流时的起始值，$V_{X0}$ 为只有 $M_2$ 取电流时的稳态值。负载线为

$$
\frac{V_{DD}-V_{X1}}{R_1}=\beta(V_{X1}-V_T)^2,\qquad
\frac{V_{DD}-V_{X0}}{R_1}=\frac{\beta}{2}(V_{X0}-V_T)^2.
$$

取高于 $V_T$ 的导通根，满足 $V_{X1}<V_{X0}$。用恒定的 $I_1=\beta(V_{X1}-V_T)^2/2$ 积分电容方程，并用 $V_Y=V_{X1}-V_T$ 确定转区时刻 $t_1$：

$$
V_X=V_{X1},\qquad V_Y=V_{X1}+V_0-\frac{I_1}{C_1}t,\qquad
t_1=\frac{C_1(V_0+V_T)}{I_1}.
$$

### 线性区、连续性与末段

在 $0<V_Y<u=V_X-V_T$ 时，取 $I_{D1}=\beta(uV_Y-V_Y^2/2)$、$I_{D2}=\beta u^2/2$。给定 $V_Y$，由 $(V_{DD}-V_X)/R_1=I_{D1}+I_{D2}$ 求 $V_X$ 的导通根。该式对 $V_Y$ 求导后代回电容方程，得到

$$
\frac{dV_X}{dV_Y}=-\frac{\beta(u-V_Y)}{1/R_1+\beta(u+V_Y)},\qquad
\frac{dV_Y}{dt}=-\frac{I_{D1}}{C_1(1-dV_X/dV_Y)}.
$$

边界上 $V_Y=u$，此时 $dV_X/dV_Y=0$ 且 $I_{D1}=I_1$。两侧斜率同为 $dV_X/dt=0$ 和 $dV_Y/dt=-I_1/C_1$。在线性区，$dV_X/dV_Y<0$、$dV_Y/dt<0$，因此在 $M_1$ 仍有电流时 $V_X$ 已开始回升。最终 $V_Y\to0$、$V_X\to V_{X0}$，且 $v_C\to-V_{X0}$。

临近终点时，令 $g_{m0}=\beta(V_{X0}-V_T)$，则 $I_{D1}\approx g_{m0}V_Y$ 且 $dV_X/dV_Y\to-g_{m0}/(1/R_1+g_{m0})$。代回微分方程，可得指数拖尾的时间常数

$$
\tau_f=C_1\left(\frac{1}{g_{m0}}+\frac{1}{1/R_1+g_{m0}}\right).
$$

当 $g_{m0}R_1\gg1$ 时，才可进一步近似为 $\tau_f\approx2C_1/g_{m0}$。

### 示例

取 $V_{DD}=3\,\mathrm V$、$R_1=10\,\mathrm{k\Omega}$、$C_1=10\,\mathrm{pF}$、$V_0=1.00\,\mathrm V$、$\beta=2.68\,\mathrm{mA/V^2}$。令 $u_1=V_{X1}-V_T$，第一条负载线化为 $2.3\,\mathrm V=u_1+(26.8\,\mathrm{V^{-1}})u_1^2$。导通根为 $0.27489\,\mathrm V$，故 $V_{X1}=0.97489\,\mathrm V$、$I_1=101.26\,\mu\mathrm A$。因此 $V_Y(0^+)=1.97489\,\mathrm V$，斜率为 $-10.13\,\mathrm{V/\mu s}$。斜坡在 $t_1=167.89\,\mathrm{ns}$ 结束，此时 $V_Y=0.27489\,\mathrm V$。

求解只有 $M_2$ 取电流时的负载线，得 $V_{X0}=1.07866\,\mathrm V$、$\tau_f=18.82\,\mathrm{ns}$。将线性区方程积分至 $200\,\mathrm{ns}$，得 $(V_X,V_Y)=(1.02888,0.06577)\,\mathrm V$。

![从 0⁺ 开始的 Vₓ 与 Vᵧ 时间曲线](/q/R265/solution-waveforms.zh.svg)
