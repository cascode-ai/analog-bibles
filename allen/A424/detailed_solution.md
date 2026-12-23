# Detailed solution - A424

A relative error in one current sink shifts the output by that fraction of the sink's nominal current at every code where the bit is on. Measuring INL against the ideal transfer characteristic (without endpoint gain-error adjustment, following the textbook convention), that shift is the INL when all other bits are ideal, so the tolerance follows by requiring its magnitude to stay below half an LSB. Larger sinks need proportionally tighter tolerances.

### Step 1 — Error caused by one sink

Let the sink of bit $b_i$ ($i = 0, 1, \dots, N-1$) carry $(1+\varepsilon_i)\,I/2^{i+1}$ instead of $I/2^{i+1}$, where $\varepsilon_i$ is its signed fractional error. With all other sinks ideal, the output differs from the ideal value by

$$
\Delta I_{\mathrm{OUT}}=\varepsilon_i\frac{I}{2^{i+1}}\quad\text{whenever }b_i=1,
$$

and by zero when $b_i = 0$. Measuring INL relative to the ideal characteristic, this deviation $\Delta I_{\mathrm{OUT}}$ is the INL at each code.

### Step 2 — Require INL below half an LSB

With $1\ \mathrm{LSB}=I/2^N$, the condition $|\Delta I_{\mathrm{OUT}}|<\tfrac12\,\mathrm{LSB}=I/2^{N+1}$ gives

$$
|\varepsilon_i|\frac{I}{2^{i+1}}<\frac{I}{2^{N+1}}
\quad\Rightarrow\quad
|\varepsilon_i|<2^{i-N}=\frac1{2^{N-i}} .
$$

Expressed as a $\pm$percent tolerance, the sink of bit $b_i$ must stay within

$$
\pm 2^{i-N}\times 100\% = \pm\frac{100}{2^{N-i}}\ \% .
$$

(If the sinks are instead indexed $k = 1, \dots, N$ from the MSB so that $k = i + 1$, the same tolerance reads $\pm 2^{k-N}/2 \times 100\% = \pm 2^{k-N-1}\times 100\%$.)

*(Convention note: if INL is instead defined against the gain-error-corrected endpoint line through codes $0$ and $2^N - 1$ for $N \ge 2$, a single-sink error $\varepsilon_i$ also shifts full scale by $\varepsilon_i I/2^{i+1}$. The maximum deviation from the endpoint line occurs at codes $2^{N-1-i}$ and $(2^N - 1) - 2^{N-1-i}$, with magnitude $|\varepsilon_i|\frac{I}{2^{i+1}}\!\left(1 - \frac{2^{N-1-i}}{2^N - 1}\right)$. Measured in ideal LSB, keeping $|\mathrm{INL}_{\mathrm{ep}}| < 0.5\ \mathrm{LSB}$ yields $|\varepsilon_i| < 2^{i-N}\frac{2^N - 1}{2^N - 1 - 2^{N-1-i}} \approx \frac{2^{i-N}}{1 - 2^{-(i+1)}}$, which is roughly $2\times$ looser for the MSB and essentially unchanged at $\approx \pm 50\ \%$ for the LSB when $N \gg 1$.)*

### Step 3 — Extremes

| Bit | Nominal current | Tolerance | Example, $N = 10$ |
|---|---|---|---|
| $b_0$ (MSB) | $I/2$ | $\pm 100/2^N\ \%$ | $\pm 0.098\ \%$ |
| $b_i$ | $I/2^{i+1}$ | $\pm 100/2^{N-i}\ \%$ | — |
| $b_{N-1}$ (LSB) | $I/2^N$ | $\pm 50\ \%$ | $\pm 50\ \%$ |

Numerical check for $N = 10$: $100/2^{10} = 100/1024 \approx 0.0977\ \% \approx 0.098\ \%$.

Each step toward the MSB halves the allowed tolerance, because that sink's current doubles while the half-LSB budget stays fixed. The MSB sink, carrying half of full scale, must match to better than $1/2^N$, which is what limits the resolution of binary-weighted DACs. When several sinks are in error at once, their errors add at codes where they are all on, so in practice each must be tighter still.
