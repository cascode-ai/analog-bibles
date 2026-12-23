# 详细步骤 - G291

相位裕度为 $\mathrm{PM} = 180^\circ + \angle T(jf_c)$，在环路增益幅值为 $1$（即 $|T(jf_c)| = 1$）的单位增益穿越频率 $f_c$ 处求得。先由要求的低频闭环增益求出低频环路增益，再由三极点幅频特性确定 $f_c$，最后把三个极点在 $f_c$ 处的相移相加。

### 第 1 步 — 低频环路增益

对于低频前向增益为 $a_0$、反馈系数 $f$ 与频率无关的负反馈放大器，低频闭环增益为 $A_0 = a_0/(1 + T_0)$，其中 $T_0 = a_0 f$ 为低频环路增益。代入 $a_0 = 40{,}000$、$A_0 = 400$：
$$
T_0 = \frac{a_0}{A_0} - 1 = \frac{40{,}000}{400} - 1 = 99,
\qquad
f = \frac{T_0}{a_0} = \frac{99}{40{,}000} = 0.002475 \approx 0.0025 .
$$
（若采用高环路增益近似 $f \approx 1/A_0 = 0.0025$，则得 $T_0 = 100$，仅偏大 $1\%$。）由于 $f$ 为实常数且与频率无关，$T(jf_\mathrm{s}) = f\,a(jf_\mathrm{s})$ 与 $a$ 具有相同的三个负实极点（$f_{p1} = 2\ \mathrm{kHz}$、$f_{p2} = 200\ \mathrm{kHz}$、$f_{p3} = 4\ \mathrm{MHz}$）：
$$
T(jf_\mathrm{s}) = \frac{99}{\left(1 + j\dfrac{f_\mathrm{s}}{2\ \mathrm{kHz}}\right)\left(1 + j\dfrac{f_\mathrm{s}}{200\ \mathrm{kHz}}\right)\left(1 + j\dfrac{f_\mathrm{s}}{4\ \mathrm{MHz}}\right)},
$$
其中 $f_\mathrm{s}$ 表示信号频率（以区别于反馈系数 $f$）。

### 第 2 步 — 单位环路增益频率

穿越频率 $f_c$ 满足 $|T(jf_c)| = 1$：
$$
\sqrt{1 + \left(\frac{f_c}{2\ \mathrm{kHz}}\right)^2}\sqrt{1 + \left(\frac{f_c}{200\ \mathrm{kHz}}\right)^2}\sqrt{1 + \left(\frac{f_c}{4\ \mathrm{MHz}}\right)^2} = 99 .
$$
第一个极点远低于穿越频率，仅考虑它的 $-20\ \mathrm{dB/dec}$ 渐近线时，$|T| = 1$ 将出现在 $T_0 f_{p1} = 99 \times 2\ \mathrm{kHz} = 198\ \mathrm{kHz} \approx 200\ \mathrm{kHz}$ 处。该频率正好位于第二个极点 $f_{p2} = 200\ \mathrm{kHz}$ 处，第二极点在此还会引入 $3\ \mathrm{dB}$ 衰减，因而实际穿越频率会更低。

由于 $f_c \gg f_{p1} = 2\ \mathrm{kHz}$ 且 $f_c \ll f_{p3} = 4\ \mathrm{MHz}$，可用主两极点幅值近似 $(f_c/f_{p1})\sqrt{1 + (f_c/f_{p2})^2} \approx T_0$ 解析求解。两边平方并令 $u = (f_c/f_{p2})^2$，得一元二次方程：
$$
u^2 + u - \left(\frac{T_0 f_{p1}}{f_{p2}}\right)^2 = 0,
\qquad
\left(\frac{T_0 f_{p1}}{f_{p2}}\right)^2 = \left(\frac{99 \times 2}{200}\right)^2 = 0.9801 .
$$
取正根 $u = \bigl(-1 + \sqrt{1 + 4(0.9801)}\bigr)/2 = \bigl(-1 + \sqrt{4.9204}\bigr)/2 \approx 0.6091$，得 $f_c \approx f_{p2}\sqrt{u} \approx 156.1\ \mathrm{kHz}$。在完整三极点幅值方程中计入 $f_{p1}$ 与 $f_{p3}$ 的微小余项后，精确解为 $f_c = 155.99\ \mathrm{kHz} \approx 156.0\ \mathrm{kHz}$。在 $f_c = 156.0\ \mathrm{kHz}$ 处校核三个极点幅值因子：
$$
\sqrt{1 + \left(\frac{156.0}{2}\right)^2} = 78.01,\qquad
\sqrt{1 + \left(\frac{156.0}{200}\right)^2} = 1.268,\qquad
\sqrt{1 + \left(\frac{156.0}{4000}\right)^2} = 1.0008,
$$
且 $99/(78.01 \times 1.268 \times 1.0008) = 1.000$，确认 $|T(jf_c)| = 1$。

### 第 3 步 — 相位裕度与合理性校核

每个左半平面极点对 $T$ 的相位贡献为 $-\tan^{-1}(f_c/f_p)$：
$$
\angle T(jf_c) = -\tan^{-1}(78.00) - \tan^{-1}(0.7800) - \tan^{-1}(0.03900) = -89.27^\circ - 37.95^\circ - 2.23^\circ = -129.45^\circ \approx -129.5^\circ .
$$
因此，
$$
\mathrm{PM} = 180^\circ + \angle T(jf_c) = 180^\circ - 129.45^\circ = 50.55^\circ \approx 50.5^\circ \quad (\text{约 } 51^\circ).
$$
稳定性校核：$-180^\circ$ 相位穿越频率远高于 $f_c$，位于 $f_{180} = \sqrt{f_{p1}f_{p2} + f_{p2}f_{p3} + f_{p3}f_{p1}} \approx 899\ \mathrm{kHz}$，此处 $|T(jf_{180})| \approx 0.0467$（增益裕度约 $26.6\ \mathrm{dB}$），故闭环放大器具有较充裕的稳定裕度。

常见近似结果对比：
- 若取 $T_0 \approx a_0/A_0 = 100$，穿越频率略移至 $f_c \approx 157.1\ \mathrm{kHz}$，得 $\mathrm{PM} \approx 50.3^\circ$。
- 若仅用 $-20\ \mathrm{dB/dec}$ 渐近线估算穿越频率（$f_c \approx 198\ \mathrm{kHz}$，或按 $T_0 \approx 100$ 取 $200\ \mathrm{kHz}$），会高估 $f_c$，按精确反正切相位得 $\mathrm{PM} \approx 43^\circ$（折线波特图相位得约 $45^\circ$）；计入第二个极点的衰减后，得到更准确的结果约 $50.5^\circ$。
