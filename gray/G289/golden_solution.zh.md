# 参考答案 - G289

$f = 0.05625 \approx 0.0563$ 时恰好引起不稳定；$f \approx 0.0134$ 时相位裕度为 $60^\circ$。

$a(j\omega) = 200/[(1+jx)(1+jx/2)(1+jx/4)]$ 的伯德图（Bode plot），其中 $x = \omega/(2\pi \times 1\ \mathrm{MHz})$ 为以 MHz 为单位的频率：
- 增益：低频时平坦，为 $46.0\ \mathrm{dB}$（$20\log_{10}200$）；渐近线在 $1\ \mathrm{MHz}$ 处转为 $-20\ \mathrm{dB/dec}$，在 $2\ \mathrm{MHz}$ 处转为 $-40\ \mathrm{dB/dec}$，在 $4\ \mathrm{MHz}$ 处转为 $-60\ \mathrm{dB/dec}$。精确数值：$0.1\ \mathrm{MHz}$：$46.0\ \mathrm{dB}$；$1\ \mathrm{MHz}$：$41.8\ \mathrm{dB}$；$1.63\ \mathrm{MHz}$：$37.5\ \mathrm{dB}$；$2\ \mathrm{MHz}$：$35.1\ \mathrm{dB}$；$3.74\ \mathrm{MHz}$：$25.0\ \mathrm{dB}$；$4\ \mathrm{MHz}$：$23.7\ \mathrm{dB}$；$10\ \mathrm{MHz}$：$3.2\ \mathrm{dB}$；$20\ \mathrm{MHz}$：$-14.2\ \mathrm{dB}$。
- 相位：低频时为 $0^\circ$；$0.1\ \mathrm{MHz}$：$-10.0^\circ$；$1\ \mathrm{MHz}$：$-85.6^\circ$；$1.63\ \mathrm{MHz}$：$-120^\circ$；$2\ \mathrm{MHz}$：$-135^\circ$；$3.74\ \mathrm{MHz}$：$-180^\circ$；$4\ \mathrm{MHz}$：$-184.4^\circ$；$10\ \mathrm{MHz}$：$-231.2^\circ$；$20\ \mathrm{MHz}$：$-250.1^\circ$；$\omega \to \infty$ 时趋于 $-270^\circ$。

![开环增益（dB）随对数频率变化的曲线，渐近线在 1、2、4 MHz 处转折](/q/G289/solution-gain.zh.svg)

![开环相位随对数频率变化的曲线，在 1.63 MHz 处经过 −120°，在 3.74 MHz 处经过 −180°](/q/G289/solution-phase.zh.svg)

不稳定：相位在 $x_{180} = \sqrt{14}\ \mathrm{MHz} \approx 3.74\ \mathrm{MHz}$（$\omega_{180} = 2\pi\sqrt{14}\ \mathrm{Mrad/s}$）处达到 $-180^\circ$，此处 $|a(jx_{180})| = 200/11.25 = 160/9 \approx 17.8$（$25.0\ \mathrm{dB}$）。当 $f = 1/|a(jx_{180})| = 11.25/200 = 0.05625 \approx 0.0563$ 时，环路增益 $|af|$ 在该处达到单位增益。

$60^\circ$ 相位裕度：相位在 $x_{120} \approx 1.634\ \mathrm{MHz}$（$1.63\ \mathrm{MHz}$）处达到 $-120^\circ$，此处 $|a(jx_{120})| \approx 74.85$（$37.5\ \mathrm{dB}$）。令该处 $|af| = 1$，得 $f = 1/74.85 \approx 0.0134$。

## 评分说明

- +2：伯德图直流增益（$46.0\ \mathrm{dB}$）、转折点（$1, 2, 4\ \mathrm{MHz}$）及斜率（$-20, -40, -60\ \mathrm{dB/dec}$）正确，相位在约 $3.74\ \mathrm{MHz}$ 处达到 $-180^\circ$；$f_{\text{instab}} \approx 0.0563$（容差 $\pm 5\%$，即 $0.053\text{–}0.059$）且 $f_{60^\circ} \approx 0.0134$（容差 $\pm 7\%$，即 $0.0124\text{–}0.0143$）。
- +1：两个 $f$ 值均正确，但作图较简略或部分缺失；或因读图误差导致其中一个值略有偏差（在 $\pm 15\%$ 以内）。
- 0：伯德图正确但仅求对两个 $f$ 值中的一个，或方法正确但两个数值均出现计算疏漏。
- −2（将错误结论当作确定结果断言时）：使用错误判据求 $f$（例如直接取开环增益 $a$ 自身单位增益交点处的相位，或在 $60^\circ$ 相位裕度情形下按 $-135^\circ$ 处的 $1/|a|$ 计算 $f$），或极点/相位算术错误导致结果明显错误。
