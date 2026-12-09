# 参考答案 - R170

按教材第 4 章常规小信号模型，忽略 $M_1$、$M_2$ 的沟道长度调制与体效应，仅用 $\lambda$ 计算尾电流源输出电阻 $R_{SS}$。由表 2.1（$U_O=350\ \mathrm{cm^2/V/s}$，$t_{ox}=9\ \mathrm{nm}$）得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$，从而 $\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$。在直流偏置点，两只输入管的 $V_{GS}$ 相同。两管均在饱和区时，1 mV 的阈值差 $\Delta V_{TH}$ 使两管的过驱动电压相差同样的幅值。令 $I_{SS}$ 为尾电流，$g_m$ 为输入管的标称跨导。小信号参数、增益和输出峰峰值为

$$
\begin{aligned}
\beta&=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2},
&g_m&\approx\sqrt{\beta I_{SS}}=3.66\ \mathrm{mS},\\
\Delta g_m&=\beta\Delta V_{TH}=13.4\ \mu\mathrm S,
&R_{SS}&\approx\frac1{\lambda I_{SS}}=10\ \mathrm{k}\Omega .
\end{aligned}
$$

$$
|A_{DM}|\approx g_mR_D=7.32,\qquad
|A_{CM-DM}|\approx\frac{\Delta g_m R_D}{1+2g_mR_{SS}}=3.61\times10^{-4}.
$$

$$
V_{o,\mathrm{signal,pp}}\approx |A_{DM}|(10\ \mathrm{mV})\approx73.2\ \mathrm{mV},
\qquad
V_{o,\mathrm{noise,pp}}=|A_{CM-DM}|(100\ \mathrm{mV})\approx36.1\ \mu\mathrm V.
$$

两者的幅度比为 $\mathrm{SNR}\approx2.03\times10^3$，即 $20\log_{10}\mathrm{SNR}\approx66.1\ \mathrm{dB}$。

## 评分说明

- +2 分。在教材第 4 章常规模型下（对 $M_1$、$M_2$ 忽略 $\lambda$、$\gamma$，仅用 $\lambda$ 求 $R_{SS}$），使用 $\Delta g_m=\beta\Delta V_{TH}$ 或 $g_m\Delta V_{TH}/V_{ov}$（$V_{ov}$ 为标称过驱动电压），并采用转换增益 $\Delta g_mR_D/(1+2g_mR_{SS})$（或以 $g_{m1}+g_{m2}$ 代替 $2g_m$），得到信噪比约 1,900–2,150（65.6–66.6 dB）。若解答自洽地对 $M_1$、$M_2$ 保留体效应（$\mathrm{SNR}\approx 2.4\times 10^3$）或同时保留体效应与 $\lambda$，按所采用模型一致评分。
- +1 分。有一处小失误且信噪比在 ±25% 内。
- 0 分。方法正确，但数值有重大错误，或仅给出 CMRR。
- -2 分。断言阈值失配只相当于输入信号且不影响噪声，采用错误的跨导失配关系如 $\Delta g_m/g_m=\Delta V_{TH}/V_{GS}$ 或 $2\Delta V_{TH}/V_{ov}$，或漏掉 $1+2g_mR_{SS}$。
