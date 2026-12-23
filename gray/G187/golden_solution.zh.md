令 $R = (R_S + r_b)\|r_\pi$，一般结果为：$Z_o(s) = \dfrac{1 + sR(C_\pi + C_\mu)}{sC_\mu(1 + g_mR + sRC_\pi)}$；等效电路（Foster II 型）：$C_\infty = C_\mu C_\pi/(C_\pi + C_\mu) = 0.285$ pF 与一条 $R_x$–$C_x$ 串联支路并联，$C_x = C_\mu[1 + g_mR - C_\pi/(C_\pi + C_\mu)]$，$R_x = R(C_\pi + C_\mu)/C_x$。（等价地，Foster I 型为 $C_{\mathrm{lf}} = C_\mu(1 + g_mR)$ 与 $R_p \| C_p$ 串联。）器件参数：$g_m = 19.2$ mA/V，$r_\pi = 10.4\ \mathrm{k\Omega}$，$C_\pi = 5.82$ pF。

(1) $R_S = 0$：$R = r_b\|r_\pi = 292\ \Omega$，$g_mR = 5.61$。低频电容 $C_{\mathrm{lf}} = C_\mu(1 + g_mR) = 1.98$ pF；零点位于 $5.60\times10^8$ rad/s（89.2 MHz）；极点位于 $3.89\times10^9$ rad/s（620 MHz）。等效电路：$C_\infty = 0.285$ pF，$C_x = 1.70$ pF，$R_x = 1.05\ \mathrm{k\Omega}$（或 Foster I 型：$C_{\mathrm{lf}} = 1.98$ pF 与 $R_p = 771\ \Omega \| C_p = 0.333$ pF 串联）。零极点之间的波特中频渐近值为 $R_{\mathrm{mid}} = 1/(\omega_z C_{\mathrm{lf}}) = R_x C_x/(C_x + C_\infty) = 900\ \Omega$。曲线：1 kHz 处 $|Z_o| \approx 80.3$ MΩ，以 −20 dB/十倍频下降（1 MHz 处 80.3 kΩ，10 MHz 处 8.08 kΩ）；在 89 MHz 附近才开始弯折，100 MHz 处为 1.19 kΩ（在 100 MHz 以内尚未降至 900 Ω 的中频渐近值）。

(2) $R_S = \infty$：$R = r_\pi = 10.4\ \mathrm{k\Omega}$，$g_mR = \beta = 200$。低频电容 $C_{\mathrm{lf}} = C_\mu(1 + \beta) = 60.3$ pF；零点位于 $1/[r_\pi(C_\pi + C_\mu)] = 1.57\times10^7$ rad/s（2.50 MHz）；极点位于 $(1+\beta)/(r_\pi C_\pi) = 3.32\times10^9$ rad/s（528 MHz）。等效电路：$C_\infty = 0.285$ pF，$C_x = 60.0$ pF，$R_x = 1.06\ \mathrm{k\Omega}$（或 Foster I 型：$C_{\mathrm{lf}} = 60.3$ pF 与 $R_p = 1.05\ \mathrm{k\Omega} \| C_p = 0.287$ pF 串联）。波特中频平台为 $R_{\mathrm{mid}} = 1/(\omega_z C_{\mathrm{lf}}) = 1.06\ \mathrm{k\Omega}$（$1.056\ \mathrm{k\Omega}$）。曲线：1 kHz 处 $|Z_o| \approx 2.64$ MΩ，以 −20 dB/十倍频下降（100 kHz 处 26.4 kΩ，1 MHz 处 2.84 kΩ），在 2.5 MHz 附近变平并进入约 1.06 kΩ 的平台（10 MHz 处 1.09 kΩ，100 MHz 处 1.04 kΩ）。

两种情况下，Foster II 型支路电阻 $R_x$ 几乎与 $R_S$ 无关，均接近 $(C_\pi + C_\mu)/(g_mC_\mu) = 1.06\ \mathrm{k\Omega}$（分别为 $1.05\ \mathrm{k\Omega}$ 和 $1.06\ \mathrm{k\Omega}$）。但零极点之间的波特中频渐近值 $R_{\mathrm{mid}} = R_x C_x/(C_x + C_\infty) = \dfrac{g_mR}{1+g_mR}\dfrac{C_\pi+C_\mu}{g_mC_\mu}$ 在 $R_S = 0$ 时比 $R_S = \infty$ 时低 15%（$900\ \Omega$ 对 $1.06\ \mathrm{k\Omega}$），因为 $R_S = 0$ 时 $g_mR = 5.61$ 不满足远大于 1，且 $C_\infty$ 占 $C_{\mathrm{lf}}$ 的 14.4%。$R_S$ 决定低频（密勒）电容 $C_\mu(1 + g_mR)$，从而决定零点（转折）频率。（由于 $r_o = \infty$，低频下没有电阻性的上限。）

## 评分说明

两种情况各占一半权重。每种情况达到 +2 档要求：正确写出 $Z_o(s)$ 的形式、给出有效的等效电路（$C_\infty = 0.285$ pF 与 $R_x$–$C_x$ 串联支路并联的 Foster II 型，或 $C_{\mathrm{lf}}$ 与 $R_p \| C_p$ 串联的 Foster I 型，或其他等价无源实现），并准确绘制 1 kHz–100 MHz 双对数坐标幅值曲线，关键数值误差在 ±10% 以内：
- 情况 (1)（$R_S = 0$）：低频电容 $C_{\mathrm{lf}} \approx 1.98$ pF（1 kHz 处 $\approx 80$ MΩ）、转折（零点）频率 $f_z \approx 89$ MHz、$|Z_o(100\ \mathrm{MHz})| \approx 1.19$ kΩ；按所采用的形式，均接受 $R_x \approx 1.05$ kΩ（Foster II 型）、$R_{\mathrm{mid}} \approx 900\ \Omega$（波特中频渐近值）或 $R_p \approx 771\ \Omega$（Foster I 型）。
- 情况 (2)（$R_S = \infty$）：低频电容 $C_{\mathrm{lf}} \approx 60.3$ pF（1 kHz 处 $\approx 2.64$ MΩ）、转折（零点）频率 $f_z \approx 2.5$ MHz、中频平台 $\approx 1.06$ kΩ（10–100 MHz 区间内为 $1.04$–$1.09$ kΩ）。

分档标准：
- **+2**：两种情况均正确（关键频率、电容、电阻与曲线幅值均在 ±10% 容差内）。
- **+1**：一种情况正确，另一种情况有轻微疏漏（或旁注中存在次要错误表述）。
- **0**：一种情况正确，另一种情况错误或缺失。
- **−1**：两种情况均存在主要错误或缺失关键内容（例如两种情况的等效电路或转折频率均错误），但识别了基本的电容性小信号模型。
- **−2**（当作结论断言）：将输出阻抗取为电阻 $r_o$ 或无穷大、漏掉密勒倍增效应，或将 $R_S = 0$ 与 $R_S = \infty$ 的低频电容互换。

辅助测试电路草图中的绘制笔误（例如受控源 $g_m$ 连错节点）属次要问题，只要书面节点方程连接正确且所求单端口等效电路与数值无误，不扣减 +2。
