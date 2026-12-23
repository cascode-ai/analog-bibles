# 详细步骤 - G325

在 [图 1] 的单级套筒式共源共栅运放中，负载电容 $C_L$ 决定高阻输出端的主极点，因此渐近单位增益频率为 $g_{m1}/C_L$。次极点 $p_2$ 由内部节点决定，与 $C_L$ 无关。要求 45° 相位裕度即令增益穿越频率落在 $|p_2|$ 处，由此可直接确定 $C_L$。

### 第 1 步 — 小信号环路增益与极点

施加小信号差模输入 $v_{id} = v_{\mathrm{in}+} - v_{\mathrm{in}-}$ 时，匹配的输入差分对 $M_1$–$M_2$（$g_{m1} = g_{m2}$）产生 $\pm g_{m1}v_{id}/2$ 的差模电流。流经 NMOS 共源共栅管 $M_{1A}$ 的电流经 1:1 PMOS 共源共栅电流镜 $M_{3A}$–$M_3$–$M_4$–$M_{4A}$ 镜像至输出节点，与 $M_2$–$M_{2A}$ 支路的电流同相叠加，因此短路输出跨导为 $G_m = g_{m1}$。

输出节点具有很大的共源共栅输出电阻 $R_o = R_{o,p} \parallel R_{o,n}$，且电容以 $C_L$ 为主，故低频开环增益与输出端主极点为

$$
a_0 = g_{m1}R_o \gg 1, \qquad p_1 \approx -\frac{1}{R_o C_L}.
$$

在单位增益负反馈（$f = 1$）下，双极点环路增益为

$$
T(s) = f\,a(s) = a(s) = \frac{a_0}{(1 - s/p_1)(1 - s/p_2)} = \frac{a_0}{(1 + s/|p_1|)(1 + s/|p_2|)}.
$$

由于 $a_0 \gg 1$，主极点远低于穿越频率（$|p_1| \ll |p_2|$）。当 $\omega \gg |p_1|$ 时，$|1 + j\omega/|p_1|| \approx \omega/|p_1|$，环路增益化简为

$$
T(j\omega) \approx \frac{a_0 |p_1|}{j\omega(1 + j\omega/|p_2|)} = \frac{g_{m1}/C_L}{j\omega(1 + j\omega/|p_2|)}.
$$

沿 $-20\ \mathrm{dB/dec}$ 的波特渐近线（忽略 $p_2$ 的衰减），$|T(j\omega)|$ 在下式处降到单位增益，即渐近单位增益频率为

$$
\omega_u \approx a_0 |p_1| = \frac{g_{m1}}{C_L}.
$$

次极点 $|p_2| = 200\ \mathrm{Mrad/s}$ 来自内部的共源共栅节点或电流镜节点，与 $C_L$ 无关。

### 第 2 步 — 45° 相位裕度条件（波特渐近线法则）

在 $\omega \gg |p_1|$ 时，主极点贡献约 $-90^\circ$ 相移，故

$$
\angle T(j\omega) = -\tan^{-1}\!\left(\frac{\omega}{|p_1|}\right) - \tan^{-1}\!\left(\frac{\omega}{|p_2|}\right) \approx -90^\circ - \tan^{-1}\!\left(\frac{\omega}{|p_2|}\right).
$$

在单位增益穿越频率 $\omega_{gc}$ 处，相位裕度为

$$
\mathrm{PM} = 180^\circ + \angle T(j\omega_{gc}) \approx 90^\circ - \tan^{-1}\!\left(\frac{\omega_{gc}}{|p_2|}\right).
$$

因此，要使 $\mathrm{PM} = 45^\circ$，需满足 $\tan^{-1}(\omega_{gc}/|p_2|) = 45^\circ$，即 $\omega_{gc} = |p_2|$。按标准波特渐近线近似（取 $\omega_{gc} \approx \omega_u = g_{m1}/C_L$）：

$$
\frac{g_{m1}}{C_L} = |p_2| \quad\Rightarrow\quad C_L = \frac{g_{m1}}{|p_2|} = \frac{0.3 \times 10^{-3}\ \mathrm{A/V}}{200 \times 10^6\ \mathrm{rad/s}} = 1.5 \times 10^{-12}\ \mathrm{F} = 1.5\ \mathrm{pF}.
$$

由于 $|p_2|$ 已直接以 $\mathrm{rad/s}$ 给出，计算中不引入 $2\pi$ 因子。

### 第 3 步 — 精确的双极点穿越频率校验

在 $\omega = |p_2|$ 处，次极点还会使环路增益幅值减小 $|1 + j| = \sqrt{2}$ 倍（$-3\ \mathrm{dB}$）。若要求真实单位增益穿越频率恰好落在 $\omega_{gc} = |p_2|$（在 $a_0 \gg 1$ 下），则有

$$
|T(j|p_2|)| \approx \frac{g_{m1}/C_L}{|p_2|\sqrt{1 + 1^2}} = \frac{g_{m1}}{\sqrt{2}\,C_L |p_2|} = 1 \quad\Rightarrow\quad C_L = \frac{g_{m1}}{\sqrt{2}\,|p_2|} = \frac{1.5\ \mathrm{pF}}{\sqrt{2}} \approx 1.061\ \mathrm{pF} \approx 1.06\ \mathrm{pF}.
$$

反之，若取波特渐近线结果 $C_L = 1.5\ \mathrm{pF}$（即 $\omega_u = |p_2|$），真实穿越频率满足 $(\omega_{gc}/|p_2|)\sqrt{1 + (\omega_{gc}/|p_2|)^2} = 1$，解得 $\omega_{gc} = |p_2|\sqrt{(\sqrt{5} - 1)/2} \approx 0.786\,|p_2| \approx 157\ \mathrm{Mrad/s}$，对应实际相位裕度 $\mathrm{PM} \approx 90^\circ - \tan^{-1}(0.786) \approx 51.8^\circ$（比 45° 略偏保守）。（若直流增益 $a_0$ 为有限值，例如 $a_0 = 1000$，精确 45° 对应的电容仅轻微偏移至 $C_L \approx 1.056\ \mathrm{pF}$。）

综上，按常用的 $\omega_u = |p_2|$ 波特渐近线法则得 $C_L = 1.5\ \mathrm{pF}$（实际相位裕度约 $51.8^\circ$）；按精确双极点模型恰好取 45° 相位裕度时得 $C_L \approx 1.06\ \mathrm{pF}$（$1.061\ \mathrm{pF}$）。
