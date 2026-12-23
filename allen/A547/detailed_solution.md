# Detailed solution - A547

Substitute the quantization step of a 2-bit quantizer and the third-order noise-shaping factor into the given in-band rms noise formula, impose the requirement that $n_o$ not exceed the rms quantization noise of an ideal 16-bit ADC, and solve for the oversampling ratio $OSR = f_s/(2f_B)$. Using a 2-bit quantizer instead of a 1-bit quantizer reduces $\Delta$ by a factor of $3$, lowering the required oversampling ratio.

### Step 1 — Parameters

For a $B = 2$-bit quantizer, the given step size is

$$
\Delta = \frac{V_{REF}}{2^B - 1} = \frac{V_{REF}}{2^2 - 1} = \frac{V_{REF}}{3}.
$$

For a third-order loop ($L = 3$), the noise-shaping prefactor and exponent are

$$
\frac{\pi^L}{\sqrt{2L+1}} = \frac{\pi^3}{\sqrt{7}} \approx 11.719,
\qquad
L + 0.5 = 3.5,
$$

and with $OSR = f_s/(2f_B)$,

$$
\left(\frac{2f_B}{f_s}\right)^{L+0.5} = OSR^{-3.5}.
$$

### Step 2 — 16-bit noise condition

Requiring $n_o$ not to exceed the ideal 16-bit rms quantization noise $V_{REF}/(2^{16}\sqrt{12})$ gives

$$
n_o = \frac{V_{REF}/3}{\sqrt{12}}\,\frac{\pi^3}{\sqrt{7}}\,OSR^{-3.5} \le \frac{V_{REF}}{2^{16}\sqrt{12}}.
$$

The common factor $V_{REF}/\sqrt{12} > 0$ cancels on both sides, so the minimum $OSR$ is independent of $V_{REF}$:

$$
OSR^{3.5} \ge \frac{2^{16}\,\pi^3}{3\sqrt{7}} \approx 2.560 \times 10^5.
$$

### Step 3 — Minimum oversampling ratio and sanity check

Keeping unrounded intermediate values and raising both sides to the $1/3.5 = 2/7$ power gives

$$
OSR \ge \left(\frac{2^{16}\,\pi^3}{3\sqrt{7}}\right)^{2/7} \approx 35.09 \approx 35.1.
$$

Thus the minimum oversampling ratio is $OSR_{\min} \approx 35.1$ (minimum integer $36$; a power-of-two decimation design would use $64$, since at $OSR = 32$ the in-band noise exceeds the 16-bit limit by about $38\%$).

- **Comparison with 1-bit quantizer:** For $B = 1$, $\Delta = V_{REF}$ and $OSR_{\min} = (2^{16}\pi^3/\sqrt{7})^{2/7} \approx 48.0$. Dividing $\Delta$ by $3$ lowers the required $OSR$ by $3^{1/3.5} \approx 1.37$.
- **Approximation check:** Because $OSR \approx 35.1 \gg 1$, the small-angle approximation $\sin(\pi f/f_s) \approx \pi f/f_s$ underlying the given formula holds closely (evaluating the exact $\sin^6(\pi f/f_s)$ integral at $OSR = 35.09$ changes $n_o$ by less than $0.1\%$).
