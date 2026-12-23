$T_0 \approx 2.9\ \mu$s → $f_{-3\text{dB}} \approx 55$ kHz（低频增益 −69.5）。

- $\tau_F = 256$ ps；$C_{\pi1} = 256\ \mathrm{ps}\times1.92\ \mathrm{mA/V} + 2\ \mathrm{pF} = 2.49$ pF；$C_{\pi2} = 11.84$ pF；$r_{\pi1} = 52\ \mathrm{k\Omega}$；$R_{E1} \equiv r_{\pi2}\parallel R_B = 2.22\ \mathrm{k\Omega}$；$R_i = r_{\pi1} + (\beta+1)R_{E1} = 275.8\ \mathrm{k\Omega}$；$i_o/i_{b1} = \beta\bigl[1 + (\beta+1)R_B/(R_B+r_{\pi2})\bigr] = 8708$。
- $C_{\pi1}$：$r_{\pi1}\parallel\dfrac{R_S + R_{E1}}{1 + g_{m1}R_{E1}} = 14.1\ \mathrm{k\Omega}$ → 35.2 ns。
- $C_{\mu1}$（$Q_1$ 基极到输出）：$R_A = R_S\parallel R_i = 100\ \mathrm{k\Omega}\parallel 275.8\ \mathrm{k\Omega} = 73.4\ \mathrm{k\Omega}$，$G_m = 8708/R_i = 31.6$ mA/V → $R_{\mu1} = R_A + R_L + G_m R_L R_A = 7.03$ MΩ → 2.81 µs（2811 ns）。
- $C_{\pi2}$：$r_{\pi2}\parallel R_B\parallel\dfrac{R_S + r_{\pi1}}{\beta+1} = 896\ \Omega$ → 10.6 ns；$C_{\mu2}$：$105.5\ \mathrm{k\Omega}$（≈ 106 kΩ）→ 42.2 ns；$C_{cs1}$、$C_{cs2}$：$R_L = 3\ \mathrm{k\Omega}$ → 各 3 ns。
- $T_0 = 2905$ ns → $f_{-3\text{dB}} = 54.8$ kHz（精确节点分析：54.8 kHz）。泄放电阻提高了低频增益（−69.5 对 −49.1），加剧了 $C_{\mu1}$ 上的密勒效应（Miller effect），因此带宽比不接泄放电阻时（≈ 73 kHz）更低。

## 评分说明

+2：小信号电路中正确计入 $R_B$（$R_{E1} = r_{\pi2}\parallel R_B$），在 $I_{C1} = 50\ \mu$A 下求出 $r_{\pi1} = 52\ \mathrm{k\Omega}$ 与 $C_{\pi1} \approx 2.49$ pF，识别 $C_{\mu1}$ 占主导（$R_{\mu1} \approx 7.0$ MΩ），并得到 $f_{-3\text{dB}}$ ≈ 50–60 kHz（参考值 54.8 kHz）。（若忽略 $Q_1$ 自身集电极电流 $i_{c1}$，得到 55.4 kHz，其余零值时间常数推导无误者亦可给 +2。）+1：零值时间常数建模正确且在小信号电路中计入 $R_B$，但一个或多个非主导时间常数出错或遗漏（例如取 $C_{\pi1} = C_{je} = 2$ pF，或 $R_{\pi2}$/$R_{\mu2}$/$C_{cs1}$ 略有偏差），或存在轻微算术/舍入失误，但最终 $f_{-3\text{dB}}$ 在 ±15% 以内（约 47–63 kHz）。0：零值时间常数方法正确且计入 $R_B$，但主导电阻 $R_{\mu1}$ 或最终 $f_{-3\text{dB}}$ 偏差超过 15%（例如在 $R_{\mu1}$ 中误用总电压增益 $|A_{v0}| = 69.5$ 替代节点增益 $G_m R_L = 94.7$，得到 $R_{\mu1} \approx 5.18$ MΩ、$f_{-3\text{dB}} \approx 73.5$ kHz，或在计算/累加 $T_0$ 时出现单位或求和错误）。−2（作为确定事实断言）：未对 $C_{\mu1}$ 计入密勒倍增（得到接近或高于 1 MHz 的带宽），小信号电路中忽略泄放电阻 $R_B$（漏掉 $R_B\parallel r_{\pi2}$，在 $I_{C1} = 50\ \mu$A 下得到 ≈ 51.7 kHz，若连偏置也未计入 $R_B$ 则得到 ≈ 73 kHz），或声称泄放电阻会大幅提高该达林顿级的带宽。
