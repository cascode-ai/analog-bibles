# 参考答案 - G300

$C \approx 6.44\ \mathrm{pF}$（$\approx 6.4\ \mathrm{pF}$），按渐近线设计开环增益在 $\approx 5.77\ \mathrm{MHz}$（$\approx 5.8\ \mathrm{MHz}$）处为 $0\ \mathrm{dB}$（实际 $0\ \mathrm{dB}$ 穿越频率为 $5.14\ \mathrm{MHz}$，$\mathrm{PM} \approx 62.8^\circ$）。精确的双极点计算给出 $C \approx 5.58\ \mathrm{pF}$（$\approx 5.6\ \mathrm{pF}$），$0\ \mathrm{dB}$ 频率为 $5.77\ \mathrm{MHz}$，$\mathrm{PM} = 60^\circ$。

- 补偿后：主极点（dominant pole）$|p_1| \approx 1/(g_m R_1 R_2 C)$（密勒近似，由于 $g_m R_2 = 551 \gg 1$，误差 $<0.3\%$），分裂出去的 $500\ \mathrm{kHz}$ 极点可忽略，$10\ \mathrm{MHz}$ 极点保持不变。
- $60^\circ$ 相位裕度（单位增益反馈，$T = a$）：在 $\omega_u \gg |p_1|$ 处，$10\ \mathrm{MHz}$ 极点最多贡献 $30^\circ$ 相移，故 $f_u = 10\ \mathrm{MHz} \times \tan 30^\circ = 5.77\ \mathrm{MHz}$（$\omega_u = 3.628 \times 10^7\ \mathrm{rad/s}$）。
- $a_0 = 10^{108/20} = 2.512 \times 10^5$；$g_m R_1 R_2 = (6.39\ \mathrm{mA/V})(1.95\ \mathrm{M\Omega})(86.3\ \mathrm{k\Omega}) = 1.075 \times 10^9\ \Omega$。
- 按 $-20\ \mathrm{dB/dec}$ 渐近线设计（$a_0 |p_1| = \omega_u$）：$C = \dfrac{a_0}{g_m R_1 R_2\,\omega_u} = \dfrac{2.512 \times 10^5}{(1.075 \times 10^9\ \Omega)(3.628 \times 10^7\ \mathrm{rad/s})} = 6.44\ \mathrm{pF} \approx 6.4\ \mathrm{pF}$（$|p_1|/2\pi = 23.0\ \mathrm{Hz}$）。
- 精确双极点验证：在 $5.77\ \mathrm{MHz}$ 处，$10\ \mathrm{MHz}$ 极点使 $|a|$ 衰减 $\sqrt{1+\tan^2 30^\circ} = 2/\sqrt{3} \approx 1.155$ 倍（$1.25\ \mathrm{dB}$），因此取 $C = 6.44\ \mathrm{pF}$ 时实际 $0\ \mathrm{dB}$ 频率为 $5.14\ \mathrm{MHz}$（按舍入值 $6.4\ \mathrm{pF}$ 计算为 $5.16\ \mathrm{MHz}$），$\mathrm{PM} = 62.8^\circ \approx 63^\circ$。要求 $|a| = 1$ 恰好落在 $5.77\ \mathrm{MHz}$ 处，得 $C = 6.439\ \mathrm{pF} / 1.1547 = 5.58\ \mathrm{pF} \approx 5.6\ \mathrm{pF}$（$|p_1|/2\pi = 26.5\ \mathrm{Hz}$）。（若同时保留高频右半平面零点 $f_z = g_m/(2\pi C) \approx 158\text{--}182\ \mathrm{MHz}$，精确 $60^\circ$ 相位裕度对应 $C \approx 6.13\ \mathrm{pF}$、$f_{0\,\mathrm{dB}} \approx 5.35\ \mathrm{MHz}$。）

## 评分说明

+2：$C \approx 6.4\ \mathrm{pF}$（渐近线法）或 $\approx 5.6\ \mathrm{pF}$（精确双极点法），接受 $5.4\text{--}6.6\ \mathrm{pF}$（亦涵盖计入右半平面零点时的 $\approx 6.1\ \mathrm{pF}$），$0\ \mathrm{dB}$ 频率在 $\approx 5.1\text{--}5.8\ \mathrm{MHz}$ 范围内且与所用方法自洽，并正确采用密勒主极点 $|p_1| \approx 1/(g_m R_1 R_2 C)$。+1：$C$ 正确但遗漏 $0\ \mathrm{dB}$ 频率，或存在轻微算术疏漏（$C$ 误差不超过 $10\%$）。0：方法正确，但 $C$ 因计算疏漏偏差超过 $10\%$。−2（将错误结论当作确定结果）：未计密勒倍增而按 $|p_1| = 1/(R_1 C)$（即 $f_{p1} = 1/(2\pi R_1 C)$）求得 $\mathrm{nF}$ 量级的电容（$\approx 3\text{--}4\ \mathrm{nF}$）、在相位预算中仍保留已分裂的 $500\ \mathrm{kHz}$ 极点，或误用 $45^\circ$ 相位裕度代替 $60^\circ$。
