# Golden Solution - A547

## Reference answer

$OSR_{\min} \approx 35.1$ (minimum integer: $36$; next power of two: $64$, since $32$ is not enough).

- $B = 2$: $\Delta = V_{REF}/(2^2 - 1) = V_{REF}/3$; $L = 3$: $\pi^3/\sqrt{7} \approx 11.719$.
- 16-bit noise condition: $n_o = \dfrac{V_{REF}/3}{\sqrt{12}}\,\dfrac{\pi^3}{\sqrt{7}}\,OSR^{-3.5} \le \dfrac{V_{REF}}{2^{16}\sqrt{12}} \;\Longrightarrow\; OSR^{3.5} \ge \dfrac{2^{16}\pi^3}{3\sqrt{7}} \approx 2.560 \times 10^5$.
- Solving for $OSR$ (using unrounded intermediate values): $OSR \ge \left(\dfrac{2^{16}\pi^3}{3\sqrt{7}}\right)^{1/3.5} \approx 35.09 \approx 35.1$.

## Grading notes

+2: $OSR_{\min} \approx 35.1$ (within $\pm 3\%$, i.e., $34.0$–$36.1$, covering $35$, $35.1$, and minimum integer $36$; also noting $64$ as the next power of two is fine) using $\Delta = V_{REF}/3$ and the stated 16-bit rms noise criterion. +1: correct method with a small numerical slip (within $\pm 10\%$), or $\Delta = V_{REF}/4$ used (giving $OSR_{\min} \approx 32.3$) with that choice stated. 0: correct method with a different, stated noise criterion (e.g., $n_o \le V_{REF}/2^{16}$ giving $OSR_{\min} \approx 24.6 \approx 25$). −2 (asserted as fact): quantizer bits ignored ($\Delta = V_{REF}$, giving the 1-bit result $OSR_{\min} \approx 48.0$), or another wrong value from a formula, exponent, or $OSR$-definition error.
