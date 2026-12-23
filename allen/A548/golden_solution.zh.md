$OSR_{\min} \approx 70.2$（或 $\approx 70$；最小整数：$71$；下一个 2 的幂：$128$，因为 $64$ 不够）。

- $B = 3$：$\Delta = V_{REF}/(2^3 - 1) = V_{REF}/7$；$L = 2$：$\pi^2/\sqrt{5} \approx 4.414$。
- 16 位噪声条件：$n_o = \dfrac{V_{REF}/7}{\sqrt{12}}\,\dfrac{\pi^2}{\sqrt{5}}\,OSR^{-2.5} \le \dfrac{V_{REF}}{2^{16}\sqrt{12}} \;\Longrightarrow\; OSR^{2.5} \ge \dfrac{2^{16}\pi^2}{7\sqrt{5}} \approx 4.132 \times 10^4$。
- 求解 $OSR$（采用未舍入中间值）：$OSR \ge \left(\dfrac{2^{16}\pi^2}{7\sqrt{5}}\right)^{1/2.5} \approx 70.22 \approx 70.2$。

## 评分说明

+2：采用 $\Delta = V_{REF}/7$、$L = 2$ 及题给 16 位均方根噪声判据，得到 $OSR_{\min} \approx 70.2$（容差 $\pm 3\%$，即 $68.1$–$72.3$，涵盖 $70$、$70.2$ 及最小整数 $71$；补充说明下一个 2 的幂为 $128$ 亦可）。+1：方法正确但有小幅数值计算失误（误差在 $\pm 10\%$ 内），或采用 $\Delta = V_{REF}/8$（得 $OSR_{\min} \approx 66.6$）并明确说明该约定。0：方法正确但采用了不同于题给条件的噪声判据并加以说明（例如取 $n_o \le V_{REF}/2^{16}$，得 $OSR_{\min} \approx 42.7 \approx 43$）。−2（作为事实断言）：在此二阶情形中误用三阶环路或三阶指数（如取 $L = 3$ 得 $OSR_{\min} \approx 27.5$，或保留 $L = 2$ 系数而误用指数 $3.5$ 得 $\approx 20.8$）、忽略量化器位数（取 $\Delta = V_{REF}$，得 $OSR_{\min} \approx 152.9 \approx 153$），或因公式、$OSR$ 定义错误得出其他错误数值。
