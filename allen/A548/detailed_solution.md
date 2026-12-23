# Detailed solution - A548

Substitute the quantization step of a 3-bit quantizer and the second-order noise-shaping factor into the given in-band rms noise formula, impose the requirement that $n_o$ not exceed the rms quantization noise of an ideal 16-bit ADC, and solve for the oversampling ratio $OSR = f_s/(2f_B)$.

### Step 1 — Specialize the noise formula

Writing $2f_B/f_s = 1/OSR$, the in-band rms noise of an $L$th-order oversampling modulator is

$$
n_o = \frac{\Delta}{\sqrt{12}}\,\frac{\pi^L}{\sqrt{2L+1}}\,OSR^{-(L+0.5)}.
$$

A $B = 3$-bit quantizer has $2^3 - 1 = 7$ steps across full scale $V_{REF}$, so

$$
\Delta = \frac{V_{REF}}{2^B - 1} = \frac{V_{REF}}{2^3 - 1} = \frac{V_{REF}}{7}.
$$

For a second-order loop ($L = 2$), the noise-shaping prefactor and exponent are

$$
\frac{\pi^L}{\sqrt{2L+1}} = \frac{\pi^2}{\sqrt{5}} \approx 4.414,
\qquad
L + 0.5 = 2.5,
$$

which gives

$$
n_o = \frac{V_{REF}}{7\sqrt{12}}\,\frac{\pi^2}{\sqrt{5}}\,OSR^{-2.5}.
$$

### Step 2 — Apply the 16-bit noise criterion

Requiring $n_o$ not to exceed the ideal 16-bit rms quantization noise $V_{REF}/(2^{16}\sqrt{12})$ yields

$$
\frac{V_{REF}}{7\sqrt{12}}\,\frac{\pi^2}{\sqrt{5}}\,OSR^{-2.5} \le \frac{V_{REF}}{2^{16}\sqrt{12}}.
$$

The common positive factor $V_{REF}/\sqrt{12}$ cancels on both sides, so the required $OSR$ is independent of $V_{REF}$:

$$
\frac{\pi^2}{7\sqrt{5}}\,OSR^{-2.5} \le 2^{-16}
\;\Longrightarrow\;
OSR^{2.5} \ge \frac{2^{16}\,\pi^2}{7\sqrt{5}} \approx 4.132 \times 10^4.
$$

### Step 3 — Minimum oversampling ratio and sanity check

Keeping unrounded intermediate values and raising both sides to the $1/2.5 = 0.4$ power gives

$$
OSR_{\min} = \left(\frac{2^{16}\,\pi^2}{7\sqrt{5}}\right)^{0.4} \approx 70.22 \approx 70.2.
$$

Thus the minimum oversampling ratio is $OSR_{\min} \approx 70.2$ (or $\approx 70$; the smallest integer that satisfies the inequality is $71$, since at $OSR = 70$ the in-band noise exceeds the 16-bit limit by about $0.8\%$).

- **Substitution check:** At $OSR = 70.22$, $n_o = \bigl(\pi^2/(7\sqrt{5})\bigr)(70.22)^{-2.5}\,V_{REF}/\sqrt{12} \approx 1.00 \times 2^{-16}\,V_{REF}/\sqrt{12}$.
- **Power-of-two choice:** Practical decimation filters favour a power of two. Since $OSR = 64$ leaves $n_o$ about $26\%$ above the 16-bit limit, the next convenient choice is $OSR = 128$, which reduces $n_o$ to about $0.22$ of the 16-bit limit.
- **Comparison with a 1-bit quantizer:** For a second-order loop with $B = 1$ ($\Delta = V_{REF}$), $OSR_{\min} = (2^{16}\pi^2/\sqrt{5})^{0.4} \approx 152.9$. Reducing $\Delta$ by a factor of $7$ with a 3-bit quantizer lowers the required $OSR$ by $7^{0.4} \approx 2.18$.
- **Approximation check:** Because $OSR \approx 70.2 \gg 1$, the small-angle approximation $\sin(\pi f/f_s) \approx \pi f/f_s$ underlying the given formula is very accurate (evaluating the exact $\sin^4(\pi f/f_s)$ integral at $OSR = 70.22$ changes $n_o$ by only about $0.01\%$).
