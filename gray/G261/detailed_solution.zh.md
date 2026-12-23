# 详细步骤 - G261

用二端口电压串联方法分析差模半边电路，把 $T=af$ 明确写成 50 Ω 电阻 $R_E$ 的函数。$R_E$ 出现在两处：反馈系数和输入级的发射极负反馈，两者的影响大部分相互抵消。

### 第 1 步 — 差模半边电路

差模输入时，两个 50 Ω 电阻的中点以及 $Q_3$、$Q_4$ 相连的发射极都是交流地。每一半为：发射极经 $R_E$ 接地、集电极电阻 $R_{C1}=500\ \Omega$ 的 $Q_1$；集电极电阻 $R_{C3}=200\ \Omega$ 的共射级 $Q_3$；以及从 $Q_3$ 集电极（输出）接回 $Q_1$ 发射极的 $R_F=500\ \Omega$。在题给偏置下，$g_{m1}=6.8\ \mathrm{mA}/26\ \mathrm{mV}=0.262$ S，$r_{\pi1}=382\ \Omega$，$g_{m3}=0.131$ S，$r_{\pi3}=765\ \Omega$。

### 第 2 步 — 反馈系数与负载效应

分压器 $R_F$–$R_E$ 在 $Q_3$ 集电极并联采样输出电压，并将反馈电压串联送回 $Q_1$ 的基射回路。追踪信号极性可确认构成负反馈：$v_{b1}\uparrow \Rightarrow v_{c1}=v_{b3}\downarrow \Rightarrow v_{c3}\uparrow \Rightarrow v_{e1}\uparrow$，从而抑制 $v_{be1}$ 的增大。反馈系数与二端口 $h$ 参数负载阻抗为：

$$
f=\frac{R_E}{R_E+R_F},\qquad h_{11f}=R_E\parallel R_F,\qquad \frac1{h_{22f}}=R_E+R_F .
$$

### 第 3 步 — 基本放大器增益

$Q_1$ 发射极接 $h_{11f}$ 时，每伏输入产生的集电极电流为 $\beta/[r_b+r_{\pi1}+(\beta+1)(R_E\parallel R_F)]$。链路的其余部分（$Q_1$ 集电极驱动 $Q_3$，$Q_3$ 驱动 $R_{C3}\parallel(R_E+R_F)$）除输出负载外与 $R_E$ 无关：

$$
T=af=\frac{\beta}{r_b+r_{\pi1}+(\beta+1)(R_E\parallel R_F)}\;\bigl[R_{C1}\parallel(r_b+r_{\pi3})\bigr]\frac{r_{\pi3}}{r_b+r_{\pi3}}\,g_{m3}\bigl[R_{C3}\parallel(R_E+R_F)\bigr]\;\frac{R_E}{R_E+R_F}.
$$

### 第 4 步 — $T$ 几乎不变的原因

在标称值下，$(\beta+1)(R_E\parallel R_F)=(101)(45.5\ \Omega)=4.6\ \mathrm{k\Omega}$ 远大于 $r_b+r_{\pi1}=432\ \Omega$（比值约 $10.6 \gg 1$，等价地 $g_{m1}(R_E\parallel R_F)\approx12\gg1$），因此带负反馈的输入级跨导约为 $\alpha/(R_E\parallel R_F) \approx 1/(R_E\parallel R_F)$（其中 $\alpha=\beta/(\beta+1)\approx0.990$）。将精确的输入级跨导与 $f$ 相乘得

$$
\frac{\beta}{r_b+r_{\pi1}+(\beta+1)(R_E\parallel R_F)}\cdot\frac{R_E}{R_E+R_F}
=\frac{\beta}{\bigl(1+R_F/R_E\bigr)(r_b+r_{\pi1})+(\beta+1)R_F}
\approx\frac{\alpha}{R_F}\approx\frac1{R_F},
$$

故一阶近似下

$$
T\approx K\,\frac{R_{C3}\parallel(R_E+R_F)}{R_F},
\qquad
K=\frac{\beta}{\beta+1}\bigl[R_{C1}\parallel(r_b+r_{\pi3})\bigr]\frac{r_{\pi3}}{r_b+r_{\pi3}}\,g_{m3}
=\frac{\beta}{\beta+1}\,\frac{\beta R_{C1}}{R_{C1}+r_b+r_{\pi3}},
$$

其中 $K$ 与 $R_E$ 无关。增大 $R_E$ 使 $f$ 几乎成比例增大，但额外的负反馈使 $a$ 减小几乎相同的倍数。剩下的只有分母中较小的 $(1+R_F/R_E)(r_b+r_{\pi1})$ 项（随 $R_E$ 增大而减小，使 $T$ 随 $R_E$ 略有上升）以及输出负载 $R_{C3}\parallel(R_E+R_F)$ 的微弱增大。

### 第 5 步 — 数值趋势与适用范围

在题给偏置下计算完整表达式：

| $R_E$ (Ω) | 20 | 40 | 50 | 60 | 100 | 200 |
|---|---|---|---|---|---|---|
| $f$ | 0.038 | 0.074 | 0.091 | 0.107 | 0.167 | 0.286 |
| $T$ | 8.9 | 9.85 | 10.1 | 10.3 | 10.7 | 11.4 |

$R_E$ 增大 20% 时 $f$ 增大 18%，而 $T$ 只增大约 2%。只有当 $R_E$ 与 $(r_b+r_{\pi1})/(\beta+1)=4.3\ \Omega$ 相当时抵消才失效，此时 $T\propto R_E\to0$。

在电源固定时，还有两个实际效应叠加其上。50 Ω 电阻也决定直流偏置：在直流共模半边电路中，$Q_1$ 发射极经 $R_E + 2(78\ \Omega) = R_E + 156\ \Omega$ 接至 $-3\ \mathrm{V}$，因此 $R_E$ 增大使 $I_{C1}$ 减小；这会抬高 $V_{C1}=V_{B3}=3\ \mathrm{V}-R_{C1}(I_{C1}+I_{B3})$，从而经 280 Ω 尾电阻使 $I_{C3}$ 增大。由于 $Q_1$ 具有强发射极负反馈而 $Q_3$ 没有发射极负反馈，$r_{\pi3}=\beta V_T/I_{C3}$ 减小带来的第二级增益 $\beta R_{C1}/(R_{C1}+r_b+r_{\pi3})$ 增幅远大于 $r_{\pi1}$ 增大对 $G_{m1}$ 的微弱削弱，因此重新偏置会使 $T$ 进一步增大（$R_E$ 增大 $+20\%$ 时约 $+7\text{–}8\%$），方向相同。此外器件的电压余量很小：共模输入为零时 $V_{E1}\approx -0.7\ \mathrm{V}$，$V_{C1}\approx3\ \mathrm V-(0.5\ \mathrm{k\Omega})(6.8\ \mathrm{mA})\approx-0.4\ \mathrm{V}$，即 $V_{CE1}\approx 0.3\ \mathrm{V}$，只比饱和区高零点几伏。$R_E$ 稍有减小（低于约 $40\text{–}45\ \Omega$）就会使 $I_{C1}$ 增大并把 $Q_1$、$Q_2$ 推入饱和，$R_E$ 大幅增大（至约 $200\text{–}300\ \Omega$）则使 $Q_3$、$Q_4$ 饱和；两种情况下 $T$ 都会急剧下降。在放大区内，$T$ 几乎与 $R_E$ 无关，只随 $R_E$ 增大而略有增大。
