每个节点围绕 $V_{DD}$ 作正弦摆动，幅度 ≈ $(2/\pi)I_{SS}R_P \approx 80$ mV（峰峰值 ≈ 160 mV）；差分输出 $V_X - V_Y$ 的幅度 ≈ $(4/\pi)I_{SS}R_P \approx 160$ mV（峰峰值 ≈ 320 mV）。

推导：
- 每个谐振回路（tank）的等效并联电阻：若将 $L_P = 5\ \mathrm{nH}$ 直接视为并联等效电感，由并联模型定义直接得到 $R_P = Q\omega L_P = 4 \times 2\pi(10^9)(5\ \mathrm{nH}) = 40\pi \approx 125.7\ \Omega \approx 126\ \Omega$（对并联 $L_P$–$R_P$ 模型为精确关系）。若将 $5\ \mathrm{nH}$ 视为物理串联电感 $L_S$、串联损耗电阻 $R_S = \omega L_S/Q \approx 7.854\ \Omega$，则高 $Q$ 近似仍得 $R_P \approx Q\omega L_S \approx 126\ \Omega$；采用精确串并联换算时得 $R_P = (1 + Q^2)R_S \approx 133.5\ \Omega \approx 134\ \Omega$（且并联电感变为 $L_{P,eq} = (1 + Q^{-2})L_S \approx 5.31\ \mathrm{nH}$），对应摆幅增大 $6.25\%$（单端幅度 $85$ mV，差分幅度 $170$ mV）。
- 尾电流完全切换时，每个漏极电流都是 0 到 1 mA 的方波；其基波（fundamental）幅度为 $(2/\pi)(1\ \mathrm{mA}) \approx 0.637$ mA（≈ 0.64 mA），谐振回路（谐振时阻抗为 $R_P$，谐波处阻抗很小——在 $Q = 4$ 时三次谐波电压仅约为基波的 $3\%$）把它转换为每个节点 $(2/\pi)I_{SS}R_P = 4I_{SS}QfL_P = 80$ mV 的电压；X 和 Y 反相，因此差分幅度 ≈ 160 mV。
- 说明：由于 $Q$ 值低使 $R_P$ 很小，摆幅也很小。起振需要 $g_mR_P \ge 1$，即每个器件在 0.5 mA 时 $g_m \ge 1/(125.7\ \Omega) \approx 7.96$ mS（≈ 8 mS），需要很宽的器件，平方律过驱动电压（overdrive voltage）至多为 $2I_D/g_m \approx 0.126$ V（在 $g_mR_P = 1$ 边界处完全切换所需差分电压 $\sqrt{2}\,V_{OV} \approx 0.18$ V）。即使留出工程起振裕度（$g_mR_P \approx 1.5\text{–}2$，对应 $g_m/I_D \approx 24\text{–}32\ \mathrm{V}^{-1}$，器件进入中/弱反型区，切换过渡宽度仍维持在约 $0.12\text{–}0.14$ V），完全电流导向所需差分电压仍与 160 mV 估算值相当，因此切换只是部分完成，实际摆幅会略小一些；变容二极管和晶体管的损耗还会使其进一步减小。

## 评分说明

- +2：$R_P \approx 126\ \Omega$（$120\text{–}135\ \Omega$，同时涵盖 $Q\omega L_P \approx 126\ \Omega$ 与精确串并联换算 $(1+Q^2)R_S \approx 134\ \Omega$），并利用切换后尾电流的基波分量估算摆幅：单端幅度 $\approx 80$ mV 或差分幅度 $\approx 160$ mV（或对应的峰峰值，即单端峰峰值 $\approx 160$ mV / 差分峰峰值 $\approx 320$ mV），且明确注明所指物理量；允许 $\pm 15\%$ 容差。
- +1：$R_P$ 正确，但采用省去傅里叶系数的较粗略估算，同时仍把电流幅度保持在 $0$ 到 $I_{SS}$ 范围内：例如差分幅度（或单端峰峰值）$\approx I_{SS}R_P \approx 126$ mV，或单端幅度 $\approx (I_{SS}/2)R_P \approx 63$ mV，且明确标注含义；或者摆幅估算本身正确，但未说清是单端还是差分、是幅度（峰值）还是峰峰值。
- 0：$R_P$ 正确，但未能给出可用的摆幅估算。这包括把单端幅度写成 $I_{SS}R_P \approx 126$ mV（对应差分幅度 $\approx 250$ mV）——相当于把 $0$ 到 $I_{SS}$ 电流的基波幅度取为 $I_{SS}$（数学上不可能，至多为 $(2/\pi)I_{SS}$）——以及不经由电流乘谐振阻抗的论证、直接把摆幅等同于过驱动电压。
- -2（作为事实断言）：将谐振回路等效电阻误取为串联电阻 $\omega L/Q$（$\approx 7.9\ \Omega$）或 $Q^2\omega L$，给出几 mV 或约 1 V 量级的摆幅，或声称输出为轨到轨（rail-to-rail）摆幅。
