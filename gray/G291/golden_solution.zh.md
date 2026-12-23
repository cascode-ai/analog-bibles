相位裕度 $\mathrm{PM} \approx 50.5^\circ$（约 $51^\circ$；单位环路增益出现在 $f_c \approx 156\ \mathrm{kHz}$ 处）。

- 低频环路增益（loop gain）：$T_0 = a_0/A_0 - 1 = 40{,}000/400 - 1 = 99$，由此得反馈系数 $f = T_0/a_0 = 99/40{,}000 = 0.002475 \approx 0.0025$。（若近似取 $f \approx 1/A_0 = 0.0025$，则 $T_0 = 100$，$f_c \approx 157\ \mathrm{kHz}$，$\mathrm{PM} \approx 50.3^\circ$。）
- 单位环路增益频率：令 $|T(jf_\mathrm{s})| = 99/\left|(1+j\tfrac{f_\mathrm{s}}{2\ \mathrm{kHz}})(1+j\tfrac{f_\mathrm{s}}{200\ \mathrm{kHz}})(1+j\tfrac{f_\mathrm{s}}{4\ \mathrm{MHz}})\right| = 1$（其中 $f_\mathrm{s}$ 为信号频率），解得 $f_c \approx 156.0\ \mathrm{kHz}$（精确值 $155.99\ \mathrm{kHz}$；$2\ \mathrm{kHz}$ 极点贡献因子 $78.0$，$200\ \mathrm{kHz}$ 极点贡献 $1.27$，$4\ \mathrm{MHz}$ 极点贡献 $1.001$）。
- $f_c$ 处的相位：$\angle T(jf_c) = -\arctan(78.00) - \arctan(0.7800) - \arctan(0.03900) = -89.27^\circ - 37.95^\circ - 2.23^\circ = -129.45^\circ \approx -129.5^\circ$，因此 $\mathrm{PM} = 180^\circ + \angle T(jf_c) \approx 50.5^\circ$。
- 若仅用 $-20\ \mathrm{dB/dec}$ 渐近线求穿越频率（$f_c \approx T_0 \times 2\ \mathrm{kHz} = 198\ \mathrm{kHz} \approx 200\ \mathrm{kHz}$）作粗略估算，按精确反正切相位得 $\mathrm{PM} \approx 43^\circ$（若相位也采用折线波特图近似，则得约 $45^\circ$）。

## 评分说明

+2：PM 在 47–53° 范围内（精确值约 50.5°）且单位环路增益穿越频率估算正确（$f_c \approx 150$–162 kHz）；采用近似 $T_0 \approx a_0/A_0 = 100$（PM ≈ 50.3°）或忽略 4 MHz 极点较小的 2.2° 相移（PM ≈ 52.8°）均可接受。+1：按 −20 dB/dec 渐近线估算穿越频率（$f_c \approx 198$–200 kHz，精确反正切相位得约 43°，折线波特图相位得约 45°）并说明推导过程，得出 42–46° 范围内的 PM；或方法合理但存在轻微算术笔误，使 PM 落在 40–56° 内（但在 +2 范围之外）。0：反馈稳定性分析框架正确（通过环路增益穿越频率求相位裕度），但存在明显计算或列式错误（例如遗漏 2 kHz 或 200 kHz 极点的相位，分别得出约 140° 或 88.5°，或误取 $T_0 = A_0 = 400$ 得出约 23°），导致 PM 落在 40–56° 之外。−2（作为事实断言）：取开环增益 $a$ 本身等于 1 的频率作为穿越频率（$f_c \approx 3.5$ MHz）、不计反馈系数而直接用开环增益计算相位裕度、将 $|\angle T(jf_c)| \approx 130^\circ$ 直接当作相位裕度，或宣称该闭环放大器不稳定。
