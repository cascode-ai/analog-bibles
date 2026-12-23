# Golden Solution - A546

## Reference answer

$OSR_{\min} \approx 48.0$ (minimum integer: $49$; practical next power of two: $64$).

- $B = 1$: $\Delta = V_{REF}/(2^1 - 1) = V_{REF}$; $L = 3$: $\pi^3/\sqrt{7} \approx 11.719$.
- 16-bit noise condition: $n_o = \dfrac{V_{REF}}{\sqrt{12}}\,\dfrac{\pi^3}{\sqrt{7}}\,OSR^{-3.5} \le \dfrac{V_{REF}}{2^{16}\sqrt{12}} \;\Longrightarrow\; OSR^{3.5} \ge \dfrac{2^{16}\pi^3}{\sqrt{7}} \approx 7.680 \times 10^5$.
- Solving for $OSR$ (using unrounded intermediate values): $OSR \ge \left(\dfrac{2^{16}\pi^3}{\sqrt{7}}\right)^{1/3.5} \approx 48.03 \approx 48.0$.

## Grading notes

+2: $OSR_{\min} \approx 48.0$ (within $\pm 3\%$, i.e., $46.6$–$49.4$, covering $48$, $48.0$, and minimum integer $49$; also noting $64$ as the practical power-of-two choice is fine) from the given formula with $\Delta = V_{REF}$ and the stated 16-bit rms noise criterion. +1: correct method with a small numerical slip (within $\pm 10\%$). 0: correct formula use with a different, stated noise criterion (e.g., $n_o \le V_{REF}/2^{16}$, giving $OSR_{\min} \approx 33.7 \approx 34$), with the reasoning shown. −2 (asserted as fact): wrong exponent (e.g., using $L$ instead of $L + 0.5$ in a way that changes the result substantially), $\Delta$ taken as $V_{REF}/2$ without justification, or $OSR = f_s/f_B$ confusion leading to a factor-of-2 error.
