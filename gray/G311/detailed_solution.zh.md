# 详细步骤 - G311

比较输入正弦波的最大斜率与运放的压摆率。若输入最大斜率超过压摆率，单位增益跟随器输出只在正弦波足够慢的地方（即每个峰值刚过后）跟随正弦，其余时间以 $\pm SR$ 直线变化。分离点和重新跟随点可由斜率相等条件及斜坡与正弦的交点求得，并用双极差分对的非线性微分方程进一步校核。

### 第 1 步 — 极性、压摆率与输入斜率

在 [图 1] 中，$Q_1$、$Q_2$ 为由 $I_{EE}=20\ \mu\mathrm{A}$ 偏置的 PNP 差分对，采用 NPN 电流镜 $Q_3$–$Q_4$ 作为有源负载；第二级由 NPN 射极跟随器 $Q_5$（经 $50\ \mathrm{k\Omega}$ 电阻偏置在约 $V_{BE6}/50\ \mathrm{k\Omega}\approx 12\ \mu\mathrm{A}$）驱动以 $300\ \mu\mathrm{A}$ 恒流源为负载的共射极晶体管 $Q_6$。当 $Q_1$ 基极电位升高时，$I_{C1}=I_{C4}$ 减小、$I_{C2}$ 增大，净电流注入 $Q_5$ 基极使 $V_o$ 下降。因此，接成同相单位增益负反馈环路时，输出 $V_o$ 接至反相输入端（$Q_1$ 基极），输入信号 $V_i$ 接至同相输入端（$Q_2$ 基极）。

忽略基极电流时，较大的正向误差（$V_i-V_o\gg 2V_T$）使全部 $I_{EE}$ 流入 $Q_1$ 并经 $Q_3$–$Q_4$ 镜像至 $Q_4$，从而由 $Q_4$ 从 $10\ \mathrm{pF}$ 密勒电容 $C$ 抽取 $20\ \mu\mathrm{A}$（$300\ \mu\mathrm{A}$ 负载电流源向 $C$ 提供 $20\ \mu\mathrm{A}$、其余 $280\ \mu\mathrm{A}$ 流过 $Q_6$）；较大的负向误差则使全部 $I_{EE}$ 经 $Q_2$ 注入 $C$（$Q_6$ 吸收 $320\ \mu\mathrm{A}$）。正负两个方向下 $Q_5$、$Q_6$ 均保持在正向放大区，使 $V_{B5}\approx -15\ \mathrm{V}+V_{BE5}+V_{BE6}$ 基本恒定，因此正负压摆率对称：
$$
SR=\frac{I_{EE}}{C}=\frac{20\ \mu\mathrm{A}}{10\ \mathrm{pF}}=2\ \mathrm{V/\mu s}.
$$
输入 $V_i(t)=\hat V\sin\omega t$，其中 $\hat V=10\ \mathrm{V}$、$f=45\ \mathrm{kHz}$（周期 $T=1/f=22.22\ \mu\mathrm{s}\approx 22.2\ \mu\mathrm{s}$），其最大斜率为
$$
\omega\hat V=2\pi\times 45\ \mathrm{kHz}\times 10\ \mathrm{V}=2.827\ \mathrm{V/\mu s}\approx 2.83\ \mathrm{V/\mu s}>SR.
$$
因此输出在过零点附近无法跟随输入。对 $\hat V=10\ \mathrm{V}$ 的幅值，全功率带宽只有 $f_p=SR/(2\pi\hat V)=31.8\ \mathrm{kHz}<45\ \mathrm{kHz}$。

### 第 2 步 — 输出离开正弦的位置

误差很小时，输入对每管静态电流为 $I_{C1}=I_{C2}=I_{EE}/2=10\ \mu\mathrm{A}$，跨导 $g_{m1}=I_{C1}/V_T=10\ \mu\mathrm{A}/26\ \mathrm{mV}=0.385\ \mathrm{mA/V}$，闭环单位增益极点位于 $\omega_u=g_{m1}/C=3.85\times 10^7\ \mathrm{rad/s}$（$f_u=6.12\ \mathrm{MHz}\gg 45\ \mathrm{kHz}$）。只要 $|dV_i/dt|<SR$，环路即呈线性且响应极快，$V_o$ 紧密跟随 $V_i$。当正弦斜率幅值 $\omega\hat V|\cos\omega t|$ 增大到 $SR$ 时跟随失败。从峰值起算相位 $\theta$（$V_i=\pm\hat V\cos\theta$），斜率幅值为 $\omega\hat V\sin\theta$，因此跟随结束于
$$
\sin\theta=\frac{SR}{\omega\hat V}=\frac{2}{2.827}=0.7074,\qquad \theta=45.0^\circ,
$$
此时 $V_i=\pm\hat V\cos 45.0^\circ=\pm 7.07\ \mathrm{V}$（精确值 $7.069\ \mathrm{V}$）。换算成时间，即每个峰值之后 $\theta/\omega=2.78\ \mu\mathrm{s}$（$\approx T/8$）。

### 第 3 步 — 压摆斜坡与重新跟随点

从 $t_0=T/4+\theta/\omega=8.335\ \mu\mathrm{s}$（$\approx 8.33\ \mu\mathrm{s}$）时的 $+7.069\ \mathrm{V}$ 起，输出以 $-2\ \mathrm{V/\mu s}$ 线性下降：
$$
V_o(t)=7.069\ \mathrm{V}-\left(2\ \mathrm{V/\mu s}\right)(t-t_0).
$$
当 $V_o(t)=10\sin(\omega t)$ 时再次与输入正弦相交。数值求解得 $t_1=16.86\ \mu\mathrm{s}$（$16.861\ \mu\mathrm{s}$）、$V_o=-9.98\ \mathrm{V}$（$-9.985\ \mathrm{V}$），比 $3T/4=16.67\ \mu\mathrm{s}$ 处的负峰晚 $0.19\ \mu\mathrm{s}$（$3.2^\circ$）。因此斜坡持续 $t_1-t_0=8.53\ \mu\mathrm{s}$（$8.527\ \mu\mathrm{s}$），电压变化 $7.069-(-9.985)=17.05\ \mathrm{V}$。由于输出在负峰刚过后重新追上正弦，随后它跟随负峰之后正在上升的正弦段（从负峰后 $3.2^\circ$ 到 $45.0^\circ$，即上升至 $-7.07\ \mathrm{V}$），再以 $+2\ \mathrm{V/\mu s}$ 线性上升。每个 $T/2=11.11\ \mu\mathrm{s}$ 的半周期包括：

| 阶段 | 时长 |
|---|---|
| 以 $\mp 2\ \mathrm{V/\mu s}$ 线性压摆 | $8.53\ \mu\mathrm{s}$ |
| 在峰值刚过后跟随正弦 | $2.58\ \mu\mathrm{s}$ |

### 第 4 步 — 输出波形、过零滞后与非线性校核

输出接近顶部和底部圆滑的三角波：

- 周期为 $T=22.2\ \mu\mathrm{s}$；
- 直线斜坡斜率为 $\pm 2\ \mathrm{V/\mu s}$；
- 峰值幅度仍基本为 $10\ \mathrm{V}$（分段线性模型为 $9.98\ \mathrm{V}$），因为斜坡在每个输入峰值刚过 $0.19\ \mu\mathrm{s}$ 后即重新追上正弦。

在分段线性模型下，下降斜坡在离开正弦后经 $7.069\ \mathrm{V}/(2\ \mathrm{V/\mu s})=3.53\ \mu\mathrm{s}$（于 $t=11.87\ \mu\mathrm{s}$）过零，故输出过零比输入（$T/2=11.11\ \mu\mathrm{s}$）滞后 $0.76\ \mu\mathrm{s}$。计入双极差分对完整的传输特性 $I_{C1}-I_{C2}=I_{EE}\tanh[(V_i-V_o)/(2V_T)]$ 后，大信号单极点微分方程为
$$
\frac{dV_o}{dt}=SR\tanh\!\left(\frac{V_i-V_o}{2V_T}\right).
$$
对其数值积分至稳态可得到转角更平滑的同一波形：峰值幅度为 $\pm 9.97\ \mathrm{V}$（出现在每个输入峰值后 $0.29\ \mu\mathrm{s}$、$V_o=V_i$ 处），过零滞后为 $0.81\ \mu\mathrm{s}$（与晶体管级 SPICE 仿真一致）。

![一个周期内的 Vi（10 V、45 kHz 正弦，虚线）与 Vo（实线，双极差分对 tanh 模型）：Vo 在每个峰值后 45°、±7.07 V 处离开正弦，以 ∓2 V/μs 线性变化，在相反峰值刚过后于 ∓9.97 V 处（分段线性模型为 ∓9.98 V）重新跟随正弦，过零点滞后约 0.81 μs](/q/G311/solution-waveforms.zh.svg)

最后校核电源裕度：在 $\pm 10\ \mathrm{V}$ 信号摆幅及压摆期间最大约 $3.15\ \mathrm{V}$ 的瞬时差模误差下，PNP 公共发射极节点电位约处于 $[-9.4,+10.6]\ \mathrm{V}$，$V_{B5}\approx -13.7\ \mathrm{V}$，输出 $V_o\in[-10,+10]\ \mathrm{V}$，各晶体管在 $\pm 15\ \mathrm{V}$ 电源内均稳定处于正向放大区。可见失真完全来自压摆受限，而非电源削波。
