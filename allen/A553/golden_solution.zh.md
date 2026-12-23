$f_B \approx 32.7\ \mathrm{kHz}$（过采样率 $M \approx 153$）。

- $|NTF_Q| = (2\sin(\pi f/f_s))^2$；带内噪声 $n_0^2 = \dfrac{\Delta^2}{12}\dfrac{2}{f_s}\int_0^{f_B}16\sin^4\dfrac{\pi f}{f_s}\,df \approx \dfrac{\Delta^2}{12}\dfrac{\pi^4}{5}\left(\dfrac{2f_B}{f_s}\right)^5$。
- 要求 $n_0^2 \le \Delta^2/(12\cdot 2^{32})$：$(2f_B/f_s)^5 \le 5/(\pi^4 2^{32}) = 1.195\times10^{-11}$。
- 因此 $2f_B/f_s \le 6.539\times10^{-3}$（$M \ge 152.9 \approx 153$），$f_B \le 32.7\ \mathrm{kHz}$（$32.7\times10^3\ \mathrm{Hz}$）。

## 评分说明

+2：由二阶带内噪声与题给判据求得 $f_B \approx 32.7\ \mathrm{kHz}$（$\pm 5\%$），等价地 $M \approx 153$。+1：因近似失误导致结果在 $\pm 15\%$ 范围内。0：正确求得 $M \approx 153$ 但将 $f_B$ 误取为 $f_s/M$（$\approx 65.4\ \mathrm{kHz}$），或积分正确但采用了与题设不同的噪声判据（例如有效值噪声 $\le \Delta/2^{16}$ 给出 $\approx 53.7\ \mathrm{kHz}$），或将正确积分与 16 位判据套用于沿用的三阶噪声传递函数 $(1 - z^{-1})^3$（给出 $M \approx 48.0$、$f_B \approx 104\ \mathrm{kHz}$），且给出推导过程。−2（作为事实断言）：将题给 NTF 误读为 $(1 - z^{-1})^{-2}$（低频噪声被放大）并据此推算带宽，或对该二阶调制器套用一阶噪声公式（给出 $f_B \approx 2.07\ \mathrm{kHz}$）。
