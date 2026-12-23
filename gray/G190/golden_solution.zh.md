# 参考答案 - G190

$\dfrac{v_o}{v_i}(s) = 0.977\,\dfrac{1 + s/(2.56\times10^7)}{1 + s/(2.36\times10^7)}$（$s$ 的单位为 rad/s）：低频增益 0.977（−0.20 dB），极点位于 3.75 MHz，零点位于 4.08 MHz；高频增益为 $R_E/(R_E + R_S + r_b) = 0.899$（−0.93 dB）。

- $g_m = |I_C|/V_T = 0.3\ \mathrm{mA}/26\ \mathrm{mV} = 11.5\ \mathrm{mA/V}$，$r_\pi = \beta/g_m = 4.33\ \mathrm{k\Omega}$，$C_\pi = g_m/\omega_T = 459\ \mathrm{pF}$（因为 $C_\mu = 0$）。$R_S' = R_S + r_b = 450\ \Omega$。
- 低频增益 $\dfrac{g_mR_E + R_E/r_\pi}{1 + g_mR_E + (R_S' + R_E)/r_\pi} = \dfrac{46.15 + 0.92}{1 + 46.15 + 1.03} = 0.977$。
- 零点：$z_1 = -(g_m + 1/r_\pi)/C_\pi = -2.56\times10^7\ \mathrm{rad/s}$（4.08 MHz）。
- 极点：$p_1 = -1/(R_1C_\pi)$，其中 $R_1 = r_\pi\parallel[(R_S' + R_E)/(1 + g_mR_E)] = 4.33\ \mathrm{k\Omega}\parallel 94.4\ \Omega = 92.4\ \Omega$ → $p_1 = -2.36\times10^7\ \mathrm{rad/s}$（3.75 MHz）。
- 草图：在 ≈ 1 MHz 以下平坦，为 −0.20 dB（1 MHz 处 −0.25 dB），在 ≈ 2 到 10 MHz 之间逐步下降（3 MHz 处 −0.47 dB，10 MHz 处 −0.83 dB），到 20 MHz 处为 −0.90 dB，趋近 −0.93 dB。总变化仅 ≈ 0.7 dB；相位在 4 MHz 附近仅下凹到 ≈ −2.4°。由于极点与零点几乎重合，在此范围内不存在真正的 −3-dB 频率。

![10 kHz 至 20 MHz 的增益幅值（dB）：在 −0.20 dB 处平坦，在 3.75 MHz 极点与 4.08 MHz 零点之间下降约 0.7 dB，趋于 −0.93 dB](/q/G190/solution-curves.zh.svg)

## 评分说明

+2：低频增益约 0.977（−0.2 dB），极点约 3.7–3.8 MHz、零点约 4.1 MHz（或 $\approx f_T$），且草图呈现约 0.7 dB 的小台阶下降、高频趋近约 −0.9 dB（$R_E/(R_E+R_S+r_b)$）；各数值误差在 ±5% 以内。+1：传递函数形式与数值基本正确但有一处疏漏，或极点、零点正确但未指出高频渐近值。0：低频增益正确，但频率特性仅作定性描述或极点算错。−2（作为事实断言）：给出 −20 dB/dec 的单极点滚降并在 MHz 频段标出 −3-dB 频率（忽略零点），给出远大于 1 或反相的增益，或 $C_\pi$ 计算相差数量级（例如直接把以 Hz 为单位的 $f_T$ 当作 rad/s）。
