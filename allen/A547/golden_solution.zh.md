$OSR_{\min} \approx 35.1$（最小整数：$36$；下一个 2 的幂：$64$，因为 $32$ 不够）。

- $B = 2$：$\Delta = V_{REF}/(2^2 - 1) = V_{REF}/3$；$L = 3$：$\pi^3/\sqrt{7} \approx 11.719$。
- 16 位噪声条件：$n_o = \dfrac{V_{REF}/3}{\sqrt{12}}\,\dfrac{\pi^3}{\sqrt{7}}\,OSR^{-3.5} \le \dfrac{V_{REF}}{2^{16}\sqrt{12}} \;\Longrightarrow\; OSR^{3.5} \ge \dfrac{2^{16}\pi^3}{3\sqrt{7}} \approx 2.560 \times 10^5$。
- 求解 $OSR$（采用未舍入中间值）：$OSR \ge \left(\dfrac{2^{16}\pi^3}{3\sqrt{7}}\right)^{1/3.5} \approx 35.09 \approx 35.1$。

## 评分说明

+2：采用 $\Delta = V_{REF}/3$ 及题给 16 位均方根噪声判据，得到 $OSR_{\min} \approx 35.1$（容差 $\pm 3\%$，即 $34.0$–$36.1$，涵盖 $35$、$35.1$ 及最小整数 $36$；补充说明下一个 2 的幂为 $64$ 亦可）。+1：方法正确但有小幅数值计算失误（误差在 $\pm 10\%$ 内），或采用 $\Delta = V_{REF}/4$（得 $OSR_{\min} \approx 32.3$）并明确说明该约定。0：方法正确但采用了不同于题给条件的噪声判据并加以说明（例如取 $n_o \le V_{REF}/2^{16}$，得 $OSR_{\min} \approx 24.6 \approx 25$）。−2（作为事实断言）：忽略量化器位数（取 $\Delta = V_{REF}$，得到 1 位量化器结果 $OSR_{\min} \approx 48.0$），或因公式、指数、$OSR$ 定义错误得出其他错误数值。
