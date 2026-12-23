# Golden Solution - A548

## Reference answer

$OSR_{\min} \approx 70.2$ (or $\approx 70$; minimum integer: $71$; next power of two: $128$, since $64$ is not enough).

- $B = 3$: $\Delta = V_{REF}/(2^3 - 1) = V_{REF}/7$; $L = 2$: $\pi^2/\sqrt{5} \approx 4.414$.
- 16-bit noise condition: $n_o = \dfrac{V_{REF}/7}{\sqrt{12}}\,\dfrac{\pi^2}{\sqrt{5}}\,OSR^{-2.5} \le \dfrac{V_{REF}}{2^{16}\sqrt{12}} \;\Longrightarrow\; OSR^{2.5} \ge \dfrac{2^{16}\pi^2}{7\sqrt{5}} \approx 4.132 \times 10^4$.
- Solving for $OSR$ (using unrounded intermediate values): $OSR \ge \left(\dfrac{2^{16}\pi^2}{7\sqrt{5}}\right)^{1/2.5} \approx 70.22 \approx 70.2$.

## Grading notes

+2: $OSR_{\min} \approx 70.2$ (within $\pm 3\%$, i.e., $68.1$–$72.3$, covering $70$, $70.2$, and minimum integer $71$; also noting $128$ as the next power of two is fine) using $\Delta = V_{REF}/7$, $L = 2$, and the stated 16-bit rms noise criterion. +1: correct method with a small numerical slip (within $\pm 10\%$), or $\Delta = V_{REF}/8$ used (giving $OSR_{\min} \approx 66.6$) with that choice stated. 0: correct method with a different, stated noise criterion (e.g., $n_o \le V_{REF}/2^{16}$ giving $OSR_{\min} \approx 42.7 \approx 43$). −2 (asserted as fact): third-order loop or exponent used for this second-order case (e.g., $L = 3$ giving $OSR_{\min} \approx 27.5$, or exponent $3.5$ with the $L = 2$ prefactor giving $\approx 20.8$), quantizer bits ignored ($\Delta = V_{REF}$, giving $OSR_{\min} \approx 152.9 \approx 153$), or another wrong value from a formula or $OSR$-definition error.
