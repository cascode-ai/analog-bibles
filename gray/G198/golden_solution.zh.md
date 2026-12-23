# 参考答案 - G198

$v_o/v_i \approx -13.2$；$T_0 \approx 41.3$ ns（$\approx 41$ ns），$f_{-3\text{dB}} \approx 3.85$ MHz（$\approx 3.9$ MHz）。

- $g_m = I_C/V_T = 38.5$ mA/V，$r_\pi = \beta/g_m = 5.2\ \mathrm{k\Omega}$，$C_\pi = g_m/\omega_T - C_\mu = 10.2 - 0.2 = 10.0$ pF（$I_C = 1$ mA 时由 $f_T$ 求得的 $C_\pi$ 已包含 $C_{je}$）。
- $R_i = r_\pi + (\beta + 1)R_E = 65.5\ \mathrm{k\Omega}$；$G_m = \beta/R_i = 3.05$ mA/V（$\approx g_m/(1 + g_m R_E) = 3.07$ mA/V）。
- 低频增益：$v_o/v_i = -\beta R_L/(R_S + R_i) = -200 \times 5\ \mathrm{k\Omega}/75.5\ \mathrm{k\Omega} = -13.2$。
- $R_{\pi0} = r_\pi \parallel \dfrac{R_S + R_E}{1 + g_m R_E} = 5.2\ \mathrm{k\Omega} \parallel 821\ \Omega = 709\ \Omega$ → $C_\pi R_{\pi0} = 7.1$ ns。
- $R_{\mu0} = R_1 + R_L + G_m R_L R_1$，其中 $R_1 = R_S \parallel R_i = 8.68\ \mathrm{k\Omega}$、$G_m R_L R_1 = \beta R_L R_S/(R_S + R_i) = 132.5\ \mathrm{k\Omega}$ → $R_{\mu0} = (8.68 + 5 + 132.5)\ \mathrm{k\Omega} = 146\ \mathrm{k\Omega}$ → $C_\mu R_{\mu0} = 29.2$ ns。
- $R_{cs0} = R_L = 5\ \mathrm{k\Omega}$ → $C_{cs} R_{cs0} = 5.0$ ns。
- $T_0 = 41.3$ ns → $f_{-3\text{dB}} \approx 1/(2\pi T_0) = 3.85$ MHz（精确节点分析：3.97 MHz）。与无负反馈共射级（$-65.8$、$0.92$ MHz）相比，发射极负反馈使增益降低约 5 倍，带宽提高约 4 倍。

## 评分说明

- +2：低频增益 $\approx -13.2$（$\pm 5\%$），且由正确的零值电阻（$R_{\pi0} \approx 0.71\ \mathrm{k\Omega}$、$R_{\mu0} \approx 146\ \mathrm{k\Omega}$、$R_{cs0} = 5\ \mathrm{k\Omega}$）求得 $f_{-3\text{dB}} \approx 3.6\text{–}4.1$ MHz。采用常规的 $\alpha \approx 1$ 近似 $G_m \approx g_m/(1 + g_m R_E)$（得 $R_{\mu0} \approx 147\ \mathrm{k\Omega}$、$T_0 \approx 41.4$ ns、$f_{-3\text{dB}} \approx 3.84$ MHz）同样可得 +2。
- +1：零值时间常数法整体正确但有一处次要疏漏，例如遗漏 $C_{cs}$（$T_0 \approx 36.3$ ns，$f_{-3\text{dB}} \approx 4.38$ MHz）、在已由 $f_T$ 求得的 $C_\pi$ 上重复计入 $C_{je}$（$C_\pi = 12.0$ pF，$f_{-3\text{dB}} \approx 3.72$ MHz）、计算 $R_{\pi0}$ 时漏掉并联的 $r_\pi$（$R_{\pi0} \approx 821\ \Omega$，$f_{-3\text{dB}} \approx 3.75$ MHz），或在带宽正确的前提下给出忽略 $R_S$ 和 $r_\pi$ 的粗略增益 $-R_L/R_E \approx -16.7$ 且明确标注其为近似值。
- 0：增益正确但因某个零值电阻求错导致带宽错误，或带宽正确而增益错误（包括未加说明地将 $-R_L/R_E \approx -16.7$ 当作精确增益）。
- −2（作为事实断言）：声称发射极负反馈会降低带宽、直接把无负反馈级的时间常数（$T_0 \approx 172$ ns，$f_{-3\text{dB}} \approx 0.92$ MHz）当作答案、在 $R_{\mu0}$ 中遗漏密勒项，或给出同相（正）电压增益。
