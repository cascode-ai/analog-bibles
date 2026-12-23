# Detailed solution - A546

Substitute the quantization step of a 1-bit quantizer and the third-order noise-shaping factor into the given in-band rms noise formula, impose the requirement that $n_o$ not exceed the rms quantization noise of an ideal 16-bit ADC, and solve for the oversampling ratio $OSR = f_s/(2f_B)$.

### Step 1 — Parameters

For a $B = 1$-bit quantizer, the given step size is

$$
\Delta = \frac{V_{REF}}{2^B - 1} = \frac{V_{REF}}{2^1 - 1} = V_{REF}.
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
n_o = \frac{V_{REF}}{\sqrt{12}}\,\frac{\pi^3}{\sqrt{7}}\,OSR^{-3.5} \le \frac{V_{REF}}{2^{16}\sqrt{12}}.
$$

The common factor $V_{REF}/\sqrt{12} > 0$ cancels on both sides, so the minimum $OSR$ is independent of $V_{REF}$:

$$
OSR^{3.5} \ge \frac{2^{16}\,\pi^3}{\sqrt{7}} \approx 7.680 \times 10^5.
$$

### Step 3 — Minimum oversampling ratio and sanity check

Keeping unrounded intermediate values and raising both sides to the $1/3.5 = 2/7$ power gives

$$
OSR \ge \left(\frac{2^{16}\,\pi^3}{\sqrt{7}}\right)^{2/7} \approx 48.03 \approx 48.0.
$$

Thus the minimum oversampling ratio is $OSR_{\min} \approx 48.0$ (the smallest integer satisfying the inequality strictly is $49$, since at $OSR = 48$ the in-band noise exceeds the 16-bit limit by about $0.24\%$).

- **Power-of-two choice:** Practical decimation filters are simplest for power-of-two ratios, so a hardware implementation would typically choose $OSR = 64$, which reduces $n_o$ to about $0.37$ of the 16-bit limit.
- **Approximation check:** Because $OSR \approx 48.0 \gg 1$, the small-angle approximation $\sin(\pi f/f_s) \approx \pi f/f_s$ underlying the given formula is highly accurate (evaluating the exact $\sin^6(\pi f/f_s)$ integral at $OSR = 48.03$ changes $n_o$ by only about $0.04\%$).
