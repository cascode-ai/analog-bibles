# Golden Solution - A424

## Reference answer

Measuring INL relative to the ideal transfer characteristic (without endpoint gain-error adjustment), the current sink of bit $b_i$ needs a tolerance of $\pm 2^{i-N}\times 100\% = \pm\dfrac{100}{2^{N-i}}\%$.

- A fractional error $\varepsilon_i$ in the sink $I/2^{i+1}$ shifts the output by $\Delta I_{\mathrm{OUT}} = \varepsilon_i I/2^{i+1}$ whenever $b_i = 1$; keeping $|\Delta I_{\mathrm{OUT}}| < 0.5\ \mathrm{LSB} = I/2^{N+1}$ requires $|\varepsilon_i| < 2^{i+1}/2^{N+1} = 2^{i-N}$.
- MSB ($b_0$, $I/2$): $\pm 100/2^N\ \%$ (e.g., $\pm 0.098\ \%$ for $N = 10$, from $100/1024 \approx 0.0977\ \%$); LSB ($b_{N-1}$, $I/2^N$): $\pm 50\ \%$. Each bit toward the MSB needs twice the accuracy of the next lower one.
- (Numbering the sinks $k = 1 \dots N$ from the MSB instead, the same result reads $\pm 2^{k-N}/2 \times 100\% = \pm 2^{k-N-1}\times 100\%$.)

## Grading notes

+2: $\pm 2^{i-N}\times 100\%$ for the sink of $b_i$ (or an equivalent with a clearly stated different index), MSB tightest at $\pm 100/2^N\ \%$, LSB $\pm 50\ \%$. Also award full credit if the solver explicitly defines INL relative to the gain-error-corrected endpoint line ($N \ge 2$) and derives $|\varepsilon_i| < 2^{i-N}\dfrac{2^N - 1}{2^N - 1 - 2^{N-1-i}}$ (in ideal LSB, $\approx \pm\dfrac{100}{2^{N-i}(1 - 2^{-(i+1)})}\%$, about $2\times$ looser for the MSB and $\approx \pm 50\ \%$ for the LSB when $N \gg 1$, or the corresponding actual-endpoint-LSB bound). +1: correct values with the index mapping left ambiguous, or correct fractional tolerances not converted to $\pm$percent. 0: correct method under the ideal-characteristic INL definition but off by a factor of 2 throughout (e.g., using $1\ \mathrm{LSB}$ instead of $0.5\ \mathrm{LSB}$). −2 (asserted as fact): tolerances that loosen toward the MSB, the same tolerance for all sinks given as the answer, or an error of a factor $2^N$.
