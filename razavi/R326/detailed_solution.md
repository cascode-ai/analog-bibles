# Detailed solution - R326

**Approach:** Because the $N$ identical stages do not load or interact with one another, the overall transfer function equals the $N$-th power of a single stage's transfer function. Evaluate $|H(j\omega)|$, equate it to $1/\sqrt{2}$ of the dc gain magnitude $|H(0)|$, and solve algebraically for $\omega_{-3\mathrm{dB}}$.

### Step 1 — Overall transfer function and magnitude response

Each stage has transfer function $H_1(s) = A_0/(1 + s/\omega_p)$ ($\omega_p > 0$). For $N$ cascaded non-interacting stages,

$$H(s) = \underbrace{H_1(s)\,H_1(s)\cdots H_1(s)}_{N\ \text{stages}} = \frac{A_0^N}{\left(1 + s/\omega_p\right)^N},$$

with dc gain magnitude $|H(0)| = |A_0|^N$ and an $N$-th-order pole at $s = -\omega_p$. Setting $s = j\omega$ ($\omega \ge 0$),

$$|H_1(j\omega)| = \frac{|A_0|}{\left|1 + j\omega/\omega_p\right|} = \frac{|A_0|}{\sqrt{1 + (\omega/\omega_p)^2}} , \qquad |H(j\omega)| = |H_1(j\omega)|^N = \frac{|A_0|^N}{\left[1 + (\omega/\omega_p)^2\right]^{N/2}} .$$

### Step 2 — Applying the −3-dB condition

At the $-3\ \mathrm{dB}$ bandwidth $\omega_{-3\mathrm{dB}}$, the voltage-gain magnitude drops to $1/\sqrt{2}$ of its dc value ($20\log_{10}(1/\sqrt{2}) \approx -3.01\ \mathrm{dB}$):

$$|H(j\omega_{-3\mathrm{dB}})| = \frac{|A_0|^N}{\sqrt{2}}
\quad\Longrightarrow\quad
\frac{|A_0|^N}{\left[1 + (\omega_{-3\mathrm{dB}}/\omega_p)^2\right]^{N/2}} = \frac{|A_0|^N}{\sqrt{2}}.$$

Cancelling $|A_0|^N \neq 0$ and taking reciprocals:

$$\left[1 + \left(\frac{\omega_{-3\mathrm{dB}}}{\omega_p}\right)^2\right]^{N/2} = \sqrt{2} = 2^{1/2}.$$

Raising both positive sides to the power $2/N$:

$$1 + \left(\frac{\omega_{-3\mathrm{dB}}}{\omega_p}\right)^2 = \left(2^{1/2}\right)^{2/N} = 2^{1/N} = \sqrt[N]{2},$$

$$\left(\frac{\omega_{-3\mathrm{dB}}}{\omega_p}\right)^2 = \sqrt[N]{2} - 1 .$$

Since $\sqrt[N]{2} > 1$ for any finite positive integer $N$ and $\omega_{-3\mathrm{dB}} > 0$, taking the positive square root yields

$$\omega_{-3\mathrm{dB}} = \sqrt{\sqrt[N]{2} - 1}\;\omega_p ,$$

completing the proof.

### Step 3 — Limiting checks and bandwidth shrinkage

| $N$ | $\sqrt[N]{2}$ | $\omega_{-3\mathrm{dB}}/\omega_p$ |
|---|---|---|
| 1 | 2.000 | 1.000 |
| 2 | 1.414 | 0.644 |
| 3 | 1.260 | 0.510 |
| 4 | 1.189 | 0.435 |
| 5 | 1.149 | 0.386 |
| 10 | 1.072 | 0.268 |

- Single-stage check ($N = 1$): $\omega_{-3\mathrm{dB}} = \sqrt{2 - 1}\,\omega_p = \omega_p$.
- Large-$N$ asymptote ($N \gg 1$): expanding $\sqrt[N]{2} = e^{(\ln 2)/N} \approx 1 + (\ln 2)/N$ gives

$$\omega_{-3\mathrm{dB}} \approx \omega_p\sqrt{\frac{\ln 2}{N}} \approx \frac{0.833\,\omega_p}{\sqrt{N}},$$

which already gives $0.263\,\omega_p$ at $N = 10$ (versus exact $0.268\,\omega_p$). Each stage loses $(3/N)\ \mathrm{dB}$ at $\omega_{-3\mathrm{dB}}$, and because $1 + (\omega/\omega_p)^2$ varies quadratically near dc, the bandwidth shrinks as $1/\sqrt{N}$ rather than $1/N$.

### Step 4 — Physical remarks on cascading

- Non-interacting assumption: $H(s) = H_1^N(s)$ requires either zero interstage loading or that each stage's fixed loading from the next stage is already absorbed into its pole $\omega_p$.
- Why cascading still widens bandwidth at high total gain: if each stage has a fixed gain–bandwidth product $|A_0|\omega_p = \omega_{\mathrm{GBW}}$ and desired total gain is $|A_0|^N = 1000$, then $N = 1$ gives $\omega_{-3\mathrm{dB}} = 0.001\,\omega_{\mathrm{GBW}}$, whereas $N = 3$ ($|A_0| = 10$, $\omega_p = 0.1\,\omega_{\mathrm{GBW}}$) gives $\omega_{-3\mathrm{dB}} = 0.510 \times 0.1\,\omega_{\mathrm{GBW}} = 0.051\,\omega_{\mathrm{GBW}}$—over $50$ times wider bandwidth despite the $\sqrt{\sqrt[3]{2} - 1}$ factor.

### Result

$$\omega_{-3\mathrm{dB}} = \sqrt{\sqrt[N]{2} - 1}\;\omega_p .$$

**Common mistake:** Asserting that the bandwidth equals $\omega_p/N$ or $\omega_p/\sqrt{N}$ exactly; $0.833\,\omega_p/\sqrt{N}$ is only the large-$N$ asymptotic approximation.

**Common mistake:** Setting $|H(j\omega_{-3\mathrm{dB}})| = |H(0)|/2$ ($-6\ \mathrm{dB}$) instead of $|H(0)|/\sqrt{2}$ ($-3\ \mathrm{dB}$), which erroneously gives $\sqrt{\sqrt[N]{4} - 1}\,\omega_p$.

**Common mistake:** Solving from phase ($-45^\circ$ total phase shift gives $\omega_p\tan(45^\circ/N)$) instead of magnitude.
