$T \approx 1.99\ \mu\mathrm{s}$（未舍入值 $1.986\ \mu\mathrm{s}$）。

- 反馈系数 $\beta = C/(C+C) = 1/2$；由于 $A_{vd}(0)$ 远大于静态精度所需的值（$\omega_a \ll \beta\,GB$），闭环 $-3\ \mathrm{dB}$ 角频率为 $\omega_H \approx \beta\,GB = 0.5 \times 2\pi \times 10^6\ \mathrm{rad/s} = \pi \times 10^6\ \mathrm{rad/s} \approx 3.142 \times 10^6\ \mathrm{rad/s}$，从而 $t \ge 0$ 时 $v_{out}(t) = V_{REF}\left(1 - e^{-\omega_H t}\right)$。
- 建立到 $0.5\ \mathrm{LSB} = V_{REF}/2^9$ 以内：$e^{-\omega_H T} \le 2^{-9} \Rightarrow T_{\min} = \dfrac{9\ln 2}{\omega_H} = \dfrac{9\ln 2}{\pi \times 10^6\ \mathrm{s^{-1}}} \approx 1.986\ \mu\mathrm{s} \approx 1.99\ \mu\mathrm{s}$。

## 评分说明

+2：给出 1.9–2.05 µs，且正确取 $\beta = 1/2$、建立判据为 $2^{-9}$（$GB = 2\pi \times 10^6\ \mathrm{rad/s}$）。+1：方法正确，但明确采用了略有差异的建立判据（例如按 $2^{-8}$ 得到 1.77 µs）。0：思路正确但存在算术或单位换算失误，包括在 $\beta = 1/2$ 与 $2^{-9}$ 判据均正确的前提下，将 $GB = 1\ \mathrm{MHz}$ 直接当作 $10^6\ \mathrm{rad/s}$（漏乘 Hz 转 rad/s 的 $2\pi$，得到约 12.5 µs）；若同时给出 12.5 µs 和 1.99 µs 并以单位理解为条件、未明确选定 1.99 µs（即使更倾向 12.5 µs），同样记 0 分。−2（作为事实断言）：误取 $\beta = 1$（得到约 0.99 µs），或直接把一个时间常数当作转换时间。
