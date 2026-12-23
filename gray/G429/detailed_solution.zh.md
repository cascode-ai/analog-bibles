# 详细步骤 - G429

由差分对称性，在 $\phi_1$ 为高电平的相位，差模（DM）半边电路可化简为由 $C_L$ 与电容反馈网络共同负载的单极点跨导级。由于差模回归比仅有一个极点且直流值远大于 1，其单位增益频率为 $\omega_r \approx g_{m1}f/C_{L\mathrm{eff}}$，其中 $f$ 为电容反馈系数，$C_{L\mathrm{eff}}$ 为断开环路时输出节点上的总电容。先求出所需的 $C_{L\mathrm{eff}}$，再减去反馈网络贡献的负载电容即可得到 $C_L$。

### 第 1 步 — 差模半边电路、反馈系数与回归比

求差模回归比时，将独立信号源置零（$v_{s1} = v_{s2} = 0$）。当 $\phi_1$ 为高电平（$\phi_2$ 为低电平）时，在差模半边电路中 $C_1$ 的信号源侧接地，因此 $C_1$ 与运放输入电容 $C_{ia}$ 并联到差模地；同时 $C_2$ 将运放输出端接回对应的输入端，构成负反馈（上方 $-$ 输入端接上方 $+$ 输出端 $V_{o1}$，下方 $+$ 输入端接下方 $-$ 输出端 $V_{o2}$）。

在差模半边电路的受控电流源 $g_{m1}v_{in}$ 处断开环路，并从输出节点向差模地注入测试电流 $i_t$。由于运放输入节点仅连接电容（经 $C_2$ 接输出端、经 $C_1 + C_{ia}$ 接差模地），输入节点的 KCL 给出与频率无关的纯电容分压器：

$$
f = \frac{v_{in}}{v_{out}} = \frac{C_2}{C_2 + C_1 + C_{ia}} = \frac{4\ \mathrm{pF}}{4\ \mathrm{pF} + 4\ \mathrm{pF} + 2.58\ \mathrm{pF}} = \frac{4}{10.58} \approx 0.3781.
$$

在输出节点，$i_t$ 驱动 $R_{odh} = a_{dm0}/g_{m1} = 1280/(30\ \mathrm{mA/V}) \approx 42.67\ \mathrm{k\Omega}$ 与总输出电容 $C_{L\mathrm{eff}}$ 的并联（回归比中不引入有限零点），因此差模回归比严格为单极点形式：

$$
\mathcal{R}_{dm}(j\omega) = \frac{g_{m1}R_{odh}f}{1 + j\omega R_{odh}C_{L\mathrm{eff}}} = \frac{a_{dm0}f}{1 + j\omega R_{odh}C_{L\mathrm{eff}}}.
$$

其直流值为 $\mathcal{R}_{dm0} = a_{dm0}f = 1280 \times (4/10.58) \approx 483.9 \gg 1$。令 $|\mathcal{R}_{dm}(j\omega_r)| = 1$ 可得

$$
\omega_r = \frac{\sqrt{\mathcal{R}_{dm0}^2 - 1}}{R_{odh}C_{L\mathrm{eff}}} = \frac{g_{m1}f}{C_{L\mathrm{eff}}}\sqrt{1 - \frac{1}{\mathcal{R}_{dm0}^2}} \approx \frac{g_{m1}f}{C_{L\mathrm{eff}}}.
$$

由于 $1/(2\mathcal{R}_{dm0}^2) \approx 2.1 \times 10^{-6}$，高增益近似几乎精确。

### 第 2 步 — 所需的输出节点电容

保留未舍入的反馈系数 $f = 4/10.58$，代入 $\omega_r = 1.0 \times 10^{9}\ \mathrm{rad/s}$：

$$
C_{L\mathrm{eff}} = \frac{g_{m1}f}{\omega_r} = \frac{(30\ \mathrm{mA/V})(4/10.58)}{1.0 \times 10^{9}\ \mathrm{rad/s}} \approx 11.342\ \mathrm{pF}.
$$

（按精确式 $\sqrt{\mathcal{R}_{dm0}^2 - 1}/(\omega_r R_{odh})$ 计算同样得到 $11.342\ \mathrm{pF}$。）

### 第 3 步 — 减去反馈网络的负载

断开环路时，输出节点看到 $C_L$ 与 $C_2$、$(C_1 + C_{ia})$ 串联支路的并联：

$$
C_{\mathrm{fb}} = \frac{C_2(C_1 + C_{ia})}{C_2 + C_1 + C_{ia}} = \frac{(4\ \mathrm{pF})(6.58\ \mathrm{pF})}{10.58\ \mathrm{pF}} \approx 2.488\ \mathrm{pF},
$$

即 $C_{L\mathrm{eff}} = C_L + C_{\mathrm{fb}}$，因此

$$
C_L = C_{L\mathrm{eff}} - C_{\mathrm{fb}} = 11.342\ \mathrm{pF} - 2.488\ \mathrm{pF} = 8.854\ \mathrm{pF} \approx 8.85\ \mathrm{pF}.
$$

### 第 4 步 — 一致性核对

当 $C_L = 8.854\ \mathrm{pF}$ 时，总输出电容为 $C_{L\mathrm{eff}} = 11.342\ \mathrm{pF}$，回归比的主极点位于 $\omega_{p1} = 1/(R_{odh}C_{L\mathrm{eff}}) \approx 2.07\ \mathrm{Mrad/s} \ll \omega_r = 1.0\ \mathrm{Grad/s}$（$\omega_r/\omega_{p1} \approx 483.9$），验证了回归比在到达 $1.0\ \mathrm{Grad/s}$ 单位增益频率之前早已进入 $-20\ \mathrm{dB/decade}$ 滚降区。
