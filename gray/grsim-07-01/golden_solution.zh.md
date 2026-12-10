# 参考答案 - grsim-07-01

## 参考答案

采用正向放大区室温混合 $\pi$ 模型（$V_T = 26\ \mathrm{mV}$，$V_A = \infty \Rightarrow r_o \to \infty$，$C_{cs} = 0$）：$g_m = I_C/V_T = 19.23\ \mathrm{mA/V}$，$r_\pi = \beta/g_m = 10.4\ \mathrm{k\Omega}$，$C_\pi = g_m/(2\pi f_T) - C_\mu = 5.82\ \mathrm{pF}$，$R = (R_S + r_b)\parallel r_\pi = 3.51\ \mathrm{k\Omega}$。

(a) 密勒近似 $-3\ \mathrm{dB}$ 频率：低频增益 $A_0 = -g_m R_L \cdot r_\pi/(R_S + r_b + r_\pi) \approx -38.2$（$31.6\ \mathrm{dB}$），密勒电容 $C_M = C_\mu(1 + g_m R_L) = 17.61\ \mathrm{pF}$，总等效输入电容 $C_t = C_\pi + C_M = 23.43\ \mathrm{pF}$，故

$$\omega_{-3\text{dB}} \approx \frac{1}{R C_t} = 1.216 \times 10^7\ \mathrm{rad/s}, \qquad f_{-3\text{dB}} = \frac{\omega_{-3\text{dB}}}{2\pi} \approx 1.93\ \mathrm{MHz}.$$

(b) 次极点幅值与 SPICE 比较：由精确两极点分母 $1 + b_1 s + b_2 s^2$ 及 $|p_2| \gg |p_1|$，

$$|p_2| \approx \frac{b_1}{b_2} = \frac{1}{R_L C_\mu} + \frac{1}{R C_\pi} + \frac{1}{R_L C_\pi} + \frac{g_m}{C_\pi} = 4.52 \times 10^9\ \mathrm{rad/s} \quad \left(\frac{|p_2|}{2\pi} \approx 720\ \mathrm{MHz}\right).$$

线性混合 $\pi$ 模型 SPICE 仿真给出：低频增益 $31.6\ \mathrm{dB}$、$-3\ \mathrm{dB}$ 频率 $1.915\ \mathrm{MHz}$、精确极点 $1.92\ \mathrm{MHz}$ 与 $718\ \mathrm{MHz}$、右半平面零点 $g_m/C_\mu = 6.41 \times 10^{10}\ \mathrm{rad/s}$（$10.2\ \mathrm{GHz}$）。密勒估算误差在 $1\%$ 以内，次极点估算误差在 $0.3\%$ 以内。

## 评分说明

手算部分：得 +2 分需给出 (a) $f_{-3\text{dB}}$ 在 1.85–2.0 MHz 之间且低频增益约为 −38，以及 (b) $|p_2| \approx 4.5 \times 10^9\ \mathrm{rad/s}$（约 720 MHz，容差 ±5%）。正确的 SPICE 仿真应显示：低频平坦增益 31.6 dB、−3 dB 频率接近 1.92 MHz（±5%）、次极点在 0.7 GHz 附近，且因 10.2 GHz 右半平面零点贡献额外相位滞后，相对于低频反相增益的附加相移 $\angle[A_v/A_0]$ 仅在远高于 10.2 GHz 时才趋近 $-270^\circ$（输出总相位 $\angle[v_o/v_i]$ 则由 $+180^\circ$ 趋近 $-90^\circ$，或按 $-180^\circ$ 展开至 $-450^\circ$）；若存在偏差，须以模型差异说明原因（例如采用非线性器件模型导致 $C_\pi$ 或 $C_\mu$ 数值不同）。若将以下错误当作事实断言，扣 −2 分：遗漏密勒倍增效应、将 $p_2$ 等同于 $\omega_T$ 或 $1/(R_L C_\mu)$，或将与手算偏差超过 2 倍的仿真 −3 dB 频率接受为一致。
