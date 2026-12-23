$g_m = I_C/V_T = 19.23$ mA/V（$\approx 19.2$ mA/V），$r_\pi = \beta/g_m = 10.4\ \mathrm{k\Omega}$，$C_\pi = g_m/(2\pi f_T) - C_\mu = 5.821$ pF（$\approx 5.82$ pF）。

(a) 零值时间常数：$R_{\pi0} = (R_S + r_b)\parallel r_\pi = 3.511\ \mathrm{k\Omega} \to R_{\pi0}C_\pi = 20.44$ ns；$R_{\mu0} = R_{\pi0} + R_L + g_m R_L R_{\pi0} = 209.1\ \mathrm{k\Omega} \to R_{\mu0}C_\mu = 62.72$ ns；$T_0 = 83.16$ ns $\to |p_1| \approx 1/T_0 = 1.203\times10^7$ rad/s（1.914 MHz，$\approx 1.91$ MHz）。
短路时间常数：$C_\pi$ 短路时 $C_\mu$ 看到 $R_{\mu s} = R_L = 3\ \mathrm{k\Omega} \to R_L C_\mu = 0.900$ ns；$C_\mu$ 短路时 $C_\pi$ 看到 $R_{\pi s} = (R_S + r_b)\parallel r_\pi\parallel R_L\parallel (1/g_m) = 50.38\ \Omega \to R_{\pi s}C_\pi = 0.2933$ ns；$|p_2| \approx 1/(0.900\ \mathrm{ns}) + 1/(0.2933\ \mathrm{ns}) = 4.521\times10^9$ rad/s（719.5 MHz，$\approx 720$ MHz）。

(b) 线性混合 π 模型仿真：$p_1 = -1.206\times10^7$ rad/s（1.919 MHz；半功率 $-3$ dB 频率 1.919 MHz），$p_2 = -4.509\times10^9$ rad/s（717.6 MHz），另有一个右半平面零点 $z_1 = +g_m/C_\mu = +6.410\times10^{10}$ rad/s（$g_m/(2\pi C_\mu) = 10.20$ GHz）。两个手算估算值与精确仿真极点的误差均在约 0.3% 以内（按三位有效数字舍入后比较亦在约 0.5% 以内）。

## 评分说明

+2：(a) 手算估算与 (b) SPICE 仿真验证均正确——手算部分计入 $r_b$ 给出 $|p_1| \approx 1.20\times10^7$ rad/s（1.91 MHz，$\pm 5\%$），且在 $R_{\pi s}$ 中计入 $1/g_m$（$\approx 50\ \Omega$）给出 $|p_2| \approx 4.52\times10^9$ rad/s（720 MHz，$\pm 5\%$）；SPICE 仿真复现 $p_1 \approx -1.21\times10^7$ rad/s（1.92 MHz）与 $p_2 \approx -4.51\times10^9$ rad/s（718 MHz）（若采用默认 $27^\circ\mathrm{C}$、$V_T \approx 25.9$ mV 的非线性 BJT 模型仿真，$p_1$ 偏移约 $-0.3\%$ 至 1.91 MHz，同样可接受）。+1：手算部分全部在容差内正确，但缺少 SPICE 比较或仿真不完整；或两部分均完成但存在单处轻微失误（如遗漏 $r_b = 300\ \Omega$ 导致 $|p_1| \approx 1.99$ MHz，或轻微算术/舍入失误）。0：零值时间常数与短路时间常数思路正确，但仅算对两个极点估算值中的一个（或未犯下列 −2 档概念错误但某一部分存在较大计算偏差）。−2（作为事实断言）：计算 $C_\pi$ 的短路电阻时遗漏 $1/g_m$——例如取为 $R_{\pi0}$ 或 $R_{\pi0}\parallel R_L$（得到 $|p_2| \approx 1.2\times10^9$ rad/s，约 190 MHz）——或估算主极点时未考虑 $C_\mu$ 的密勒倍增。
