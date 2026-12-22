# 详细步骤 - G258

以 $Q_1$ 的受控源 $g_{m1}v_{be1}$ 为参考元件。在输入电流源置零（开路）时求其回归比 $\mathcal R$，再求渐近增益 $A_\infty$ 和直接馈通 $d$，最后应用布莱克曼公式求端口阻抗。与 MOS 版本不同，$r_{\pi1}$ 使 $Q_1$ 基极到地始终有通路，因此即使输入开路 $R_F$ 中也有电流，而且每个基极都成为前一级集电极的负载。

### 第 1 步 — 小信号参数

在 $I_C = 1\ \mathrm{mA}$、$V_T = 26\ \mathrm{mV}$、$\beta = 200$、$V_A = 50\ \mathrm{V}$、$r_b = 0$ 条件下，$Q_1$–$Q_3$ 的低频混合 $\pi$ 小信号参数为：

$$
g_m = \frac{I_C}{V_T} = \frac{1\ \mathrm{mA}}{26\ \mathrm{mV}} = 38.46\ \mathrm{mS},\qquad
r_\pi = \frac{\beta}{g_m} = 5.2\ \mathrm{k\Omega},\qquad
r_o = \frac{V_A}{I_C} = 50\ \mathrm{k\Omega}.
$$

记 $R = R_C \parallel r_o = 5\ \mathrm{k\Omega}\parallel 50\ \mathrm{k\Omega} = 4545.5\ \Omega \approx 4545\ \Omega$。$Q_1$ 和 $Q_2$ 的集电极以下一级 $r_\pi$ 为负载：

$$
R\parallel r_\pi = 4545.5\ \Omega\parallel 5.2\ \mathrm{k\Omega} = 2425.4\ \Omega \approx 2425\ \Omega,\qquad
g_m(R\parallel r_\pi) = 93.28 .
$$

### 第 2 步 — 回归比

令 $i_i = 0$（开路），断开受控源 $g_{m1}v_{be1}$，用从 $Q_1$ 集电极流向地（与 $g_{m1}v_{be1}$ 同向）的独立测试电流 $i_t$ 代替。沿三级共射放大器逐级追踪信号：

$$
v_{c1} = -i_t(R\parallel r_\pi),\qquad
v_{c2} = -g_{m2}(R\parallel r_\pi)\,v_{c1} = +i_t\,g_{m2}(R\parallel r_\pi)^2.
$$

$Q_3$ 驱动 $R$ 与反馈对地支路 $R_F + r_{\pi1}$ 的并联，$r_{\pi1}$ 将 $v_o$ 分压送回 $Q_1$ 基极：

$$
R_3 = R\parallel(R_F+r_{\pi1}) = 4545.5\ \Omega\parallel 15.2\ \mathrm{k\Omega} = 3499.1\ \Omega \approx 3499\ \Omega,\qquad
\frac{v_{be1}}{v_o} = \frac{r_{\pi1}}{r_{\pi1}+R_F} = \frac{5.2}{15.2} = 0.3421 .
$$

于是 $v_o = -g_{m3}R_3\,v_{c2}$（其中 $g_m R_3 = 134.58$），三次反相使返回电流 $i_r = g_{m1}v_{be1}$ 与 $i_t$ 反向（负反馈）。由 $g_{m1}=g_{m2}=g_{m3}=g_m$ 并保留未舍入中间值计算：

$$
\mathcal R = -\frac{i_r}{i_t}
= \bigl[g_m(R\parallel r_\pi)\bigr]^2\,(g_m R_3)\,\frac{r_{\pi1}}{r_{\pi1}+R_F}
= (93.28)^2(134.58)(0.3421)
= 4.006\times10^{5} \approx 4.01\times10^{5}.
$$

### 第 3 步 — 跨阻

当 $g_{m1}\to\infty$ 时，要使 $v_o$ 有限，必须有 $v_{c1}$ 及 $g_{m1}v_{be1}$ 有限，从而迫使 $v_{be1}\to 0$。此时 $r_{\pi1}$ 中没有电流，$i_i$ 全部经 $R_F$ 流向输出端：

$$
A_\infty = -R_F = -10\ \mathrm{k\Omega}.
$$

当 $g_{m1}=0$ 时，$v_{c1}=v_{c2}=0$，$Q_2$ 与 $Q_3$ 受控电流为零。输入电流 $i_i$ 看到 $Z_{in}(0) = r_{\pi1}\parallel(R_F+R) = 5.2\ \mathrm{k\Omega}\parallel 14.545\ \mathrm{k\Omega} = 3830.6\ \Omega \approx 3831\ \Omega$，$R_F$ 与 $R$ 将该基极电压分压到输出端：

$$
d = Z_{in}(0)\,\frac{R}{R_F+R}
= 3830.6\ \Omega\times\frac{4545.5\ \Omega}{14{,}545.5\ \Omega}
= 1197.1\ \Omega \approx 1.20\ \mathrm{k\Omega}.
$$

综合 $A_\infty$、$\mathcal R$ 与 $d$（取未舍入 $\mathcal R = 4.0064\times10^5$）：

$$
\frac{v_o}{i_i} = A_\infty\frac{\mathcal R}{1+\mathcal R} + \frac{d}{1+\mathcal R}
= (-10\ \mathrm{k\Omega})\frac{\mathcal R}{1+\mathcal R} + \frac{1197.1\ \Omega}{1+\mathcal R}
= -9999.975\ \Omega + 0.003\ \Omega
= -9999.97\ \Omega \approx -10.0\ \mathrm{k\Omega}.
$$

环路传输（这里即回归比）为 $\mathcal R \approx 4.01\times10^{5}$（$\approx 4.0\times10^{5}$）。

### 第 4 步 — 输入阻抗与输出阻抗

由布莱克曼公式 $Z = Z(g_{m1}=0)\,\dfrac{1+\mathcal R(\text{short})}{1+\mathcal R(\text{open})}$。端口短路时，输入短路直接迫使 $v_{be1}=0$，输出短路迫使 $v_o=0 \implies v_{be1}=0$，故两端口均有 $\mathcal R(\text{short})=0$；端口开路时则回到 $i_i=0$ 的原电路，故 $\mathcal R(\text{open})=\mathcal R=4.0064\times10^5$：

$$
Z_{in} = \frac{r_{\pi1}\parallel(R_F+R)}{1+\mathcal R}
= \frac{3830.6\ \Omega}{1+4.0064\times10^{5}} = 9.56\ \mathrm{m\Omega},\qquad
Z_{out} = \frac{R\parallel(R_F+r_{\pi1})}{1+\mathcal R}
= \frac{3499.1\ \Omega}{1+4.0064\times10^{5}} = 8.73\ \mathrm{m\Omega}.
$$

以上结果与二端口电压并联反馈法在 $0.3\ \mathrm{ppm}$ 以内一致（因为经由 $R_F$ 的前向馈通可忽略），尽管 $\mathcal R = 4.01\times10^5$ 与二端口环路增益（$T = 3.58\times10^5$）不同，原因是两种方法对电路的划分不同。

### 第 5 步 — 带 1 kΩ 源电阻时

将 $R_S = 1\ \mathrm{k\Omega}$ 与 $i_i$ 并联后，令 $i_i = 0$ 时 $R_S$ 仍与 $r_{\pi1}$ 并联：$Q_1$ 基极节点对地呈现 $R_{b1} = r_{\pi1}\parallel R_S = 5.2\ \mathrm{k\Omega}\parallel 1\ \mathrm{k\Omega} = 838.7\ \Omega$。重新计算 $Q_3$ 负载与反馈分压比：

$$
R_3' = R\parallel(R_F+R_{b1}) = 4545.5\ \Omega\parallel 10{,}838.7\ \Omega = 3202.4\ \Omega \approx 3202\ \Omega,\qquad
\frac{v_{be1}}{v_o} = \frac{R_{b1}}{R_F+R_{b1}} = \frac{838.7}{10{,}838.7} = 0.07738,
$$

代入 $g_m R_3' = 123.17$（保留未舍入中间值计算得 $8.294\times10^4$）：

$$
\mathcal R' = \bigl[g_m(R\parallel r_\pi)\bigr]^2\,(g_m R_3')\,\frac{v_{be1}}{v_o}
= (93.28)^2(123.17)(0.07738)
\approx 8.29\times10^{4}.
$$

当 $g_{m1}=0$ 时输出端看到 $Z_{out}'(0) = R_3' = 3202.4\ \Omega$，输出短路仍使回归消失（$\mathcal R'(\text{short}) = 0$）：

$$
Z_{out}' = \frac{R_3'}{1+\mathcal R'} = \frac{3202.4\ \Omega}{1+8.294\times10^{4}} = 38.6\ \mathrm{m\Omega} \approx 39\ \mathrm{m\Omega}.
$$

1 kΩ 源电阻在 $Q_1$ 基极处对反馈分压网络分流，使回归比减小为原来的 $1/4.83$（接近 5 倍），输出电阻相应由 $8.73\ \mathrm{m\Omega}$ 升高到 $38.6\ \mathrm{m\Omega}$（约 $39\ \mathrm{m\Omega}$）。
