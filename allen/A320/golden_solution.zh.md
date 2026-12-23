$\mathrm{GB} \approx 26.8\times10^6\ \mathrm{rad/s}$（$\approx 4.26\ \mathrm{MHz}$）；$C_c \approx 18.7\ \mathrm{pF}$。

- 调零电阻将补偿网络的零点移至 $z_1 = p_2 = -10\times10^6\ \mathrm{rad/s}$（负载电容恒定使 $p_2$ 位置保持不变），零点与 $p_2$ 相互抵消，环路中仅剩主极点 $p_1$（在远高于 $|p_1|$ 处贡献 $-90^\circ$ 相移）以及位于 $p_3 = p_4 = -100\times10^6\ \mathrm{rad/s} = -10^8\ \mathrm{rad/s}$ 的两个高频极点。
- 在单位增益反馈的标准近似 $\omega_u \approx \mathrm{GB}$ 下，要求相位裕度为 $60^\circ$：$180^\circ - 90^\circ - 2\tan^{-1}(\mathrm{GB}/10^8) = 60^\circ \Rightarrow \tan^{-1}(\mathrm{GB}/10^8) = 15^\circ \Rightarrow \mathrm{GB} = 10^8\tan 15^\circ \approx 26.795\times10^6\ \mathrm{rad/s} \approx 26.8\times10^6\ \mathrm{rad/s}$（$f_{\mathrm{GB}} = \mathrm{GB}/(2\pi) \approx 4.26\ \mathrm{MHz}$）。
- 由 $\mathrm{GB} = g_{m1}/C_c$ 及 $g_{m1} = 500\ \mu\mathrm{A/V} = 500\ \mu\mathrm{S}$，得 $C_c = 500\ \mu\mathrm{S}/(26.795\times10^6\ \mathrm{rad/s}) \approx 18.7\ \mathrm{pF}$。

（精确交越频率算法：若在真实的单位增益频率 $\omega_u = 10^8\tan 15^\circ \approx 26.8\ \mathrm{Mrad/s}$（$4.26\ \mathrm{MHz}$）处计算相位，该频率处位于 $-10^8\ \mathrm{rad/s}$ 的两个极点还会使开环幅值衰减 $1 + \tan^2 15^\circ = \sec^2 15^\circ \approx 1.072$ 倍，因而需 $\mathrm{GB} = g_{m1}/C_c = \omega_u\sec^2 15^\circ \approx 28.7\ \mathrm{Mrad/s}$（$\approx 4.57\ \mathrm{MHz}$）、$C_c \approx 17.4\ \mathrm{pF}$；两种口径均可接受。）

## 评分说明

+2：给出 $\mathrm{GB} \approx 26.8\times10^6\ \mathrm{rad/s}$（$\approx 4.26\ \mathrm{MHz}$，舍入为 $4.3\ \mathrm{MHz}$ 亦可接受）和 $C_c \approx 18.7\ \mathrm{pF}$，或给出精确交越频率算法的结果（$\omega_u \approx 26.8\ \mathrm{Mrad/s}$、$\mathrm{GB} = g_{m1}/C_c \approx 28.7\ \mathrm{Mrad/s} \approx 4.57\ \mathrm{MHz}$、$C_c \approx 17.4\ \mathrm{pF}$），体现零极点抵消且单位一致。+1：方法正确，但存在一处未破坏方法本身的单位或词头笔误，例如仅在一处混淆 rad/s 与 Hz（如将 $\mathrm{GB}$ 写为“26.8 MHz”，但正确算得 $C_c \approx 18.7\ \mathrm{pF}$），或已求得正确的国际单位制数值 $C_c \approx 1.87\times10^{-11}\ \mathrm{F}$ 但在最终表述中写错单位词头（如“18.7 fF”）。0：$\mathrm{GB}$ 正确，但因计算中的单位错误或公式错误导致 $C_c$ 缺失或算错（如误把 $26.8\times10^6$ 当作 Hz 再除以 $2\pi$ 得到 $2.97\ \mathrm{pF}$）。−2（作为事实断言）：仍将已抵消的第二个极点 $p_2$ 计入相位、对 $p_2$ 套用 2.2 倍准则（$\mathrm{GB} \approx 4.5\ \mathrm{Mrad/s}$），或把位于 $-10^8\ \mathrm{rad/s}$ 的两个高频极点只计入一次（$\mathrm{GB} \approx 57.7\ \mathrm{Mrad/s}$）。
