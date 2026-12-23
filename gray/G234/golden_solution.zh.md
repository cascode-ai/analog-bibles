$t_r \approx 2.2\,T_0 \approx 229\ \mathrm{ns}$（零值时间常数 $T_0 = 104.1\ \mathrm{ns}$，$f_{-3\mathrm{dB}} \approx 1.53\ \mathrm{MHz}$；精确两极点响应给出 $t_r \approx 227\ \mathrm{ns}$）。

- **小信号参数与增益：** $I_C = 1\ \mathrm{mA}$ 时，$g_m = I_C/V_T = 38.46\ \mathrm{mA/V}$，$r_\pi = \beta/g_m = 2.6\ \mathrm{k\Omega}$，$C_\pi = g_m/(2\pi f_T) - C_\mu = 11.84\ \mathrm{pF}$。取 $R_S = 5\ \mathrm{k\Omega}$、$R_L = 3\ \mathrm{k\Omega}$，得 $A_0 = -g_m R_L \frac{r_\pi}{R_S + r_\pi} = -39.5$。
- **主时间常数：** 由 $R_{\pi0} = R_S \parallel r_\pi = 1.71\ \mathrm{k\Omega}$、$R_{\mu0} = R_{\pi0} + R_L + g_m R_L R_{\pi0} = 202\ \mathrm{k\Omega}$，得 $T_0 = R_{\pi0} C_\pi + R_{\mu0} C_\mu + R_L C_{cs} = 20.3 + 80.8 + 3.0 = 104.1\ \mathrm{ns}$。
- **输出波形（1 mV 阶跃输入）：** $v_o(t) \approx -39.5\ \mathrm{mV}\,(1 - e^{-t/104.1\ \mathrm{ns}})$ 在 $50\ \mathrm{ns}$、$100\ \mathrm{ns}$、$200\ \mathrm{ns}$ 和 $300\ \mathrm{ns}$ 时分别给出 $-15.1\ \mathrm{mV}$、$-24.4\ \mathrm{mV}$、$-33.7\ \mathrm{mV}$ 和 $-37.3\ \mathrm{mV}$（$94\%$）。在 0–300 ns 时间窗口内，输出仍在明显地趋近终值 $-39.5\ \mathrm{mV}$（约在 $240\ \mathrm{ns}$ 时越过 $90\%$）。

![0 到 300 ns 内的输出电压：按指数规律向 −39.5 mV 下降，300 ns 时尚未建立完毕](/q/G234/solution-waveform.zh.svg)

## 评分说明

包含两部分：上升时间和输出波形。+2：$t_r$ ≈ 210–250 ns（零值时间常数法约 229 ns 或精确两极点解约 227 ns），且波形为时间常数 $\tau$ ≈ 100–105 ns 的反相指数响应，终值 −39.5 mV（±5% 内），300 ns 时尚未完全稳定（≈ −37 mV）。+1：两部分主体均正确但有轻微失误，例如 $t_r$ 与反相指数时间尺度正确但漏写或略偏离 300 ns 处数值或终值，或波形正确但因非概念性算术/舍入失误导致 $t_r$ 略超出 210–250 ns（±25% 内）。0：两部分中仅有一部分正确——$t_r$ 正确但波形错误（例如 30 ns 内即稳定、画成同相输出，或漏掉 $r_\pi/(R_S+r_\pi)$ 分压导致终值错误），或波形正确（$\tau \approx 104\ \mathrm{ns}$、反相、终值 $\approx -39.5\ \mathrm{mV}$）但 $t_r$ 错误（例如漏乘 $2.2$ 因子而直接取 $t_r = T_0 \approx 104\ \mathrm{ns}$，或漏求 $t_r$）。−2（作为事实断言）：因概念或建模错误导致 $t_r$ 与波形均错误（例如漏掉 $C_\mu$ 的密勒倍增使 $T_0$ 与 $t_r$ 严重偏小、同相输出或终值严重错误且 $t_r$ 错误，或在波形错误/缺失的同时断言 $t_r = T_0$ 而不乘 $2.2$ 因子）。
