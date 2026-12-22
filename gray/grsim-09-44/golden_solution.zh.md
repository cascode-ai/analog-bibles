计算得到的回归比：$\mathscr{R}(s) = a_v(s)\dfrac{Z_d}{Z_d + R_F} = \dfrac{500}{(1 + s/100)(1 + s/10^6)(1 + s/(5 \times 10^6))}$，其中 $Z_d = 100\ \mathrm{k\Omega} \parallel 1/(sC_{\text{in}})$，$R_F = 100\ \mathrm{k\Omega}$。
注入法所得的量（由电路求出）：$\mathscr{R}'_i = (1 + a_v)Z_d/R_F$，$\mathscr{R}'_v = a_v + R_F/Z_d$。
(a) 数值（幅值∠相位）：
- 1 kHz：$\mathscr{R}'_i = 15.95\angle{-86.0^\circ}$，$\mathscr{R}'_v = 15.95\angle{-85.9^\circ}$，$\mathscr{R} = 7.96\angle{-89.5^\circ}$。
- 100 kHz：$\mathscr{R}'_i = 0.907\angle{-21.1^\circ}$，$\mathscr{R}'_v = 0.938\angle{+8.4^\circ}$，$\mathscr{R} = 0.0669\angle{-129.3^\circ}$。
- 10 MHz：$\mathscr{R}'_i = 0.0398\angle{-87.7^\circ}$，$\mathscr{R}'_v = 25.2\angle{+87.7^\circ}$，$\mathscr{R} = 1.005 \times 10^{-6}\angle{-264.5^\circ}$（$= +95.5^\circ$）。
- 1 GHz：$\mathscr{R}'_i = 3.98 \times 10^{-4}\angle{-90.0^\circ}$，$\mathscr{R}'_v = 2513\angle{+90.0^\circ}$，$\mathscr{R} = 1.008 \times 10^{-12}\angle{-269.9^\circ}$（$= +90.1^\circ$）。
(b) $|\mathscr{R}|$：在 100 rad/s（15.9 Hz）以下为 54 dB，到 $10^6$ rad/s（159 kHz）之间以 −20 dB/十倍频下降，到 $5 \times 10^6$ rad/s（796 kHz）之间以 −40 dB/十倍频下降，再往上以 −60 dB/十倍频下降。单位增益频率为 $4.99 \times 10^4$ rad/s（7.95 kHz），相位 −93.3° → 相位裕度 PM ≈ 86.7°。相位在 $\sqrt{5} \times 10^6$ rad/s（356 kHz）处为 −180°，此处 $|\mathscr{R}| = 0.00833$ → 增益裕度 GM ≈ 41.6 dB。仿真值在数值精度内与直接计算值相等（该网络是理想的），从而验证了双注入法。

![回归比幅值（dB）随对数频率的变化：低频 54 dB，在 7.95 kHz 处穿过 0 dB，在 −180° 频率处为 −41.6 dB，之后以 −60 dB/十倍频下降](/q/grsim-09-44/solution-magnitude.zh.svg)

![回归比相位随对数频率的变化：7.95 kHz 单位增益频率处为 −93.3°，356 kHz 处为 −180°，趋于 −270°](/q/grsim-09-44/solution-phase.zh.svg)

## 评分说明

由于模型是理想的，正确的仿真必须在数值精度内重现计算所得的 $\mathscr{R}$：1 kHz 处为 $7.96\angle{-89.5^\circ}$，100 kHz 处为 $0.0669\angle{-129.3^\circ}$，10 MHz 处约为 $1.005 \times 10^{-6}$、1 GHz 处约为 $1.008 \times 10^{-12}$（展开相位分别为 $-264.5^\circ$ 与 $-269.9^\circ \approx -270^\circ$），单位增益频率约 7.95 kHz，相位裕度约 86.7°，增益裕度约 41.6 dB。$\mathscr{R}'_i$ 与 $\mathscr{R}'_v$ 单独在四个测试频率处均不同于 $\mathscr{R}$（例如在 1 kHz 处两者均约为 15.95，而在高频处分别退化为无源阻抗比 $Z_d/R_F$ 与 $R_F/Z_d$，均不跟随 $\mathscr{R}$）；将其中任一量直接当作回归比，或仅组合幅值而不做复数组合，均属错误。
