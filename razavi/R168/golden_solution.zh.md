# 参考答案 - R168

采用匹配输入管在饱和区的小信号模型，令 $I_{SS}$ 为尾电流。跨导、尾电阻及两种增益为

$$
g_m=\sqrt{2\mu_n C_{ox}(W/L)(I_{SS}/2)}\approx3.66\ \mathrm{mS},
\qquad
R_{SS}\approx\frac{1}{\lambda I_{SS}}=10\ \mathrm{k}\Omega,
\qquad
\Delta R_D=0.005R_D=10\ \Omega.
$$

$$
|A_{DM}|=g_m(R_D+\Delta R_D/2)\approx7.34,\qquad
|A_{CM-DM}|=\frac{g_m\Delta R_D}{1+2g_mR_{SS}}\approx4.93\times10^{-4}.
$$

对差模信号和共模噪声，分别用各自的增益乘以输入峰峰值：

$$
V_{o,\mathrm{signal,pp}}\approx |A_{DM}|(10\ \mathrm{mV})\approx73.4\ \mathrm{mV},
\qquad
V_{o,\mathrm{noise,pp}}=|A_{CM-DM}|(100\ \mathrm{mV})\approx49.3\ \mu\mathrm V.
$$

两者的幅度比为 $\mathrm{SNR}\approx1.49\times10^3$，即 $20\log_{10}\mathrm{SNR}\approx63.45\ \mathrm{dB}$。

## 评分说明

- +2 分。使用 $R_{SS}=10\ \mathrm{k}\Omega$、约为 7.3 的差模增益（可用 $g_mR_D$ 近似）和转换增益 $g_m\Delta R_D/(1+2g_mR_{SS})$，得到信噪比约 1,400–1,600（约 63–64 dB）。
- +1 分。方法正确，有一处小失误且结果在 ±25% 内，或线性比值与 dB 换算的表述不一致。
- 0 分。差模增益和转换公式都正确，但数值有重大错误，或仅计算了 CMRR。
- -2 分。断言对称差分对的单端共模增益 $R_D/(2R_{SS})$ 就是噪声增益，使用 $\lambda/I_D$ 等错误公式计算 $R_{SS}$，或断言输出信噪比仍等于输入的 0.1。
