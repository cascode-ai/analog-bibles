$|p_D| \approx 600\ \mathrm{Hz}$（精确 $45^\circ$ 相位裕度时 $\approx 598\ \mathrm{Hz}$）；带宽名义上 $\approx 300\ \mathrm{kHz}$（单位环路增益穿越频率 $\approx 235\ \mathrm{kHz}$；闭环 $-3\ \mathrm{dB}$ 频率 $\approx 400\ \mathrm{kHz}$）。

- 闭环增益为 $20\ \mathrm{dB}$（$A_0 = 10$）：$f = (a_0/A_0 - 1)/a_0 = 499/5000 = 0.0998$，低频环路增益（loop gain）$T_0 = a_0 f = 499$（$\approx 500$）。
- 渐近设计准则：环路增益必须以 $-20\ \mathrm{dB/dec}$ 从 $499$ 下降，在 $|p_1| = 300\ \mathrm{kHz}$ 处降到单位值，得 $|p_D| = 300\ \mathrm{kHz}/499 = 601.2\ \mathrm{Hz} \approx 600\ \mathrm{Hz}$。
- 精确校验：取 $|p_D| = 601.2\ \mathrm{Hz}$ 时，穿越频率 $f_c \approx 235\ \mathrm{kHz}$，$\mathrm{PM} \approx 44.9^\circ \approx 45^\circ$；按精确四极点环路增益求解 $\mathrm{PM} = 45.0^\circ$ 得 $|p_D| = 598.4\ \mathrm{Hz} \approx 598\ \mathrm{Hz}$、$f_c \approx 234\ \mathrm{kHz}$（若将主极点相位近似取为 $-90^\circ$，则得 $\approx 595\ \mathrm{Hz}$）。
- 带宽：由与单位增益情形相同的 $300\ \mathrm{kHz}$ 极点决定（名义值为 $300\ \mathrm{kHz}$，单位环路增益频率 $\approx 235\ \mathrm{kHz}$，闭环 $-3\ \mathrm{dB}$ 频率 $\approx 400\ \mathrm{kHz}$ 且约有 $2.4\ \mathrm{dB}$ 峰化），即为单位增益补偿的放大器（$|p_D| = 60\ \mathrm{Hz}$）在增益为 10 时所能给出的 $\approx 30\ \mathrm{kHz}$ 名义带宽的十倍。

## 评分说明

+2：$|p_D| \approx 600\ \mathrm{Hz}$（接受 580–610 Hz；采用 $T_0 = 500$ 亦可），且带宽给出名义值 $\approx 300\ \mathrm{kHz}$（或单位环路增益频率 230–240 kHz，或闭环 $-3\ \mathrm{dB}$ 频率 $\approx 400\ \mathrm{kHz}$）并说明所指含义。+1：主极点正确，但带宽缺失或表述含糊。0：方法正确，但存在算术失误。−2（将错误结论当作确定结果）：沿用单位增益补偿值给出 $|p_D| = 60\ \mathrm{Hz}$、按穿越频率为 $2\ \mathrm{MHz}$ 配置主极点，或断言闭环带宽为 $\approx 30\ \mathrm{kHz}$。
