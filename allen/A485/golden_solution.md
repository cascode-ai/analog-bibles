# Golden Solution - A485

## Reference answer

Two bits; the error occurs at the third bit.

Derivation (worst case: all bits 1):
- After $C_2$ is discharged ($v_0 = 0$), step $k$ ($k = 1, \dots, n$, starting from the LSB $b_1$) sets $C_1$ to $V_k = 0$ if $b_k = 0$, or $V_k = 0.9V_{REF}$ (ideally $V_{REF}$) if $b_k = 1$. Closing $S_1$ with $C_1 = C_2$ gives $v_k = (V_k + v_{k-1})/2$, so after $n$ bits $v_n = \sum_{k=1}^{n} V_k 2^{-(n-k+1)} = 0.9\,v_{n,\mathrm{ideal}}$, where $v_{n,\mathrm{ideal}} = V_{REF}\sum_{k=1}^{n} b_k 2^{-(n-k+1)}$.
- The output error is $\Delta v_n = v_n - v_{n,\mathrm{ideal}} = -0.1\,v_{n,\mathrm{ideal}}$ (a $-10\%$ gain error), whose magnitude $|\Delta v_n| = 0.1\,V_{REF}\sum_{k=1}^{n} b_k 2^{-(n-k+1)}$ is maximized when all bits are 1: for $V_{REF} = 1$ V, $v_{n,\mathrm{ideal}} = (1 - 2^{-n})$ V, $v_n = 0.9(1 - 2^{-n})$ V, and $|\Delta v_n| = 0.1(1 - 2^{-n})$ V.
- Comparing $|\Delta v_n|$ with $\frac12$ LSB $= V_{REF}/2^{n+1}$:
  - $n = 1$: $v_{1,\mathrm{ideal}} = 0.500$ V, $v_1 = 0.450$ V, $|\Delta v_1| = 0.050$ V $\le \frac12$ LSB $= 0.250$ V (within).
  - $n = 2$: $v_{2,\mathrm{ideal}} = 0.750$ V, $v_2 = 0.675$ V, $|\Delta v_2| = 0.075$ V $\le \frac12$ LSB $= 0.125$ V (within).
  - $n = 3$: $v_{3,\mathrm{ideal}} = 0.875$ V, $v_3 = 0.7875$ V, $|\Delta v_3| = 0.0875$ V $> \frac12$ LSB $= 0.0625$ V (error; equivalently, $0.1(1 - 2^{-n}) \le 2^{-(n+1)} \iff 2^n \le 6 \iff n \le \log_2 6 \approx 2.585$).

## Grading notes

+2: 2 bits (error at the third bit) with the all-ones worst case justified and the $\pm\frac12$ LSB comparison shown (either bit-by-bit for $n = 1, 2, 3$ or by solving $0.1(1 - 2^{-n}) \le 2^{-(n+1)}$). +1: correct conclusion (2 bits) with a minor slip in one intermediate number, or with the all-ones worst case assumed without justification. 0: correct recursion and all-ones worst case, but a different error criterion is explicitly used and stated (e.g., $\pm 1$ LSB, giving 3 bits), or the error is correctly found to occur at $n = 3$ under $\pm\frac12$ LSB yet "3 bits" is stated solely from misreading "before an error occurs"; or "2 bits" stated with no supporting derivation. −2 (asserted as fact): 1 bit, 3 bits from an incorrect recursion or error calculation under the stated $\pm\frac12$ LSB criterion, 4 or more bits under the stated criterion, or an invalid loss model (such as subtracting a fixed $0.1V_{REF}$ on 0 bits or applying a 10% voltage drop to $C_2$ on every step).
