# 详细步骤 - G012

输出短路时，混合 π 模型简化为输入端的 $r_\pi\parallel(C_\pi+C_\mu)$ 驱动受控源 $g_mv_1$，因此电流增益是频率的单极点函数。在每个偏置点计算 $C_\pi$、$C_\mu$ 和 $g_m$，求出 $f_T$ 和 $f_\beta=f_T/\beta_0$，再在双对数坐标上画出单极点曲线。

### 第 1 步 — 短路电流增益

用正向放大区的本征混合 π 电路求短路电流增益。忽略 $r_b$、$r_c$、$r_{ex}$ 对外端与内部节点之间电压的影响，并取 $r_\mu\gg r_\pi$。在此近似下，交流短路使 $v_{ce}=0$，旁路 $r_o$ 和 $C_{cs}$，并使 $C_\mu$ 在输入侧与 $C_\pi$ 并联。设 $v_1$ 为内部基极对发射极的小信号电压，输出电流近似为 $g_mv_1$。忽略的 $C_\mu$ 前馈电流与 $g_mv_1$ 的幅值比为 $\omega C_\mu/g_m$，两种偏置在作图频段内均不超过 0.33%，在各自估算的 $f_T$ 处均不超过 2.5%。输入电流为 $i_b=v_1[1/r_\pi+j\omega(C_\pi+C_\mu)]$，其中 $r_\pi=\beta_0/g_m$、$\omega=2\pi f$。解得

$$
v_1=\frac{i_b\,r_\pi}{1+j\omega r_\pi(C_\pi+C_\mu)},\qquad
\beta(j\omega)=\frac{i_c}{i_b}=\frac{\beta_0}{1+j\omega/\omega_\beta},\qquad
\omega_\beta=\frac1{r_\pi(C_\pi+C_\mu)}.
$$

远高于 $\omega_\beta$ 时 $|\beta|\approx\beta_0\omega_\beta/\omega$，它在下式处降到 1：

$$
\omega_T\approx\beta_0\omega_\beta=\frac{g_m}{C_\pi+C_\mu},\qquad f_T\approx\frac{g_m}{2\pi(C_\pi+C_\mu)},\qquad f_\beta\approx\frac{f_T}{\beta_0}.
$$

### 第 2 步 — 各偏置点的元件值

室温取 $V_T=26$ mV，并用 $g_m=I_C/V_T$。正偏时取 $C_{je}\approx2C_{je0}$，$C_\pi=\tau_Fg_m+C_{je}$，即基区充电电容加上 40 fF 的发射结耗尽层电容；$C_\mu=C_{\mu0}/(1+V_{CB}/\psi_0)^{1/2}$。情况 1：

$$
\begin{aligned}
g_m&=\frac{0.2\ \mathrm{mA}}{26\ \mathrm{mV}}=7.69\ \mathrm{mA/V},\qquad
C_\pi=(15\ \mathrm{ps})(7.69\ \mathrm{mA/V})+40\ \mathrm{fF}=0.155\ \mathrm{pF},\\
C_\mu&=\frac{10\ \mathrm{fF}}{\sqrt{1+3\ \mathrm V/0.55\ \mathrm V}}=3.9\ \mathrm{fF},\qquad
f_T=\frac{7.69\ \mathrm{mA/V}}{2\pi(0.159\ \mathrm{pF})}=7.68\ \mathrm{GHz}.
\end{aligned}
$$

| 情况 | $g_m$ (mA/V) | $C_\pi$ (pF) | $C_\mu$ (fF) | $f_T$ (GHz) | $f_\beta$ (MHz) |
|---|---|---|---|---|---|
| (1) 0.2 mA，3 V | 7.69 | 0.155 | 3.9 | 7.68 | 76.8 |
| (2) 1 mA，1 V | 38.5 | 0.617 | 6.0 | 9.83 | 98.3 |

等价地，$1/(2\pi f_T)=\tau_F+(C_{je}+C_\mu)/g_m$：情况 1 为 $15+5.7=20.7$ ps，情况 2 为 $15+1.2=16.2$ ps。电流较大时耗尽层电容项变小，$\tau_F$ 占主导，因此 $f_T$ 更高。

### 第 3 步 — 频率响应

$|\beta(jf)|=\beta_0/\sqrt{1+(f/f_\beta)^2}$。代表性数值：

| $f$ (MHz) | 0.1–1 | 10 | $f_\beta$ | 100 | 1000 |
|---|---|---|---|---|---|
| 情况 1 | 100 | 99.2 | 70.7 | 60.9 | 7.66 |
| 情况 2 | 100 | 99.5 | 70.7 | 70.1 | 9.78 |

![电流增益幅值的双对数曲线：低频近似为 100，在 77 MHz 和 98 MHz 处下降 3 dB，高频斜率趋于 −20 dB/十倍频，1000 MHz 处约为 7.7 和 9.8](/q/G012/solution-curves.zh.svg)

两条曲线在约 10 MHz 以下均近似保持 $\beta_0=100$，在 $f_\beta$ 处经过 70.7，随后在双对数坐标上平滑地趋于斜率 −1（−20 dB/十倍频）。对数斜率为 $-(f/f_\beta)^2/[1+(f/f_\beta)^2]$，在极点处为 −1/2。在 1000 MHz 以内都未降到 1；延长斜率 −1 的渐近线，得到约为 7.7 和 9.8 GHz 的单位电流增益频率。
