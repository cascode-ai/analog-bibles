# Detailed solution - A425

When every sink may be in error, the errors add at codes where several bits are on, and in the worst case all of them add with the same sign at full scale. Following the textbook's ideal-characteristic INL definition (deviation from the ideal transfer curve without endpoint gain-error adjustment, consistent with the single-sink analysis and the prompt's statement that errors can add), the INL condition becomes a single budget of half an LSB that the sum of all sink error magnitudes must respect. Any split of that budget among the sinks is valid; two natural choices are worked out below.

### Step 1 — Worst-case error

Let the sink of bit $b_i$ carry $(1+\varepsilon_i)\,I/2^{i+1}$, where $\varepsilon_i$ is its signed fractional error. For a code with bits $b_i \in \{0,1\}$, the output deviation from the ideal current $I\sum_{i=0}^{N-1} b_i/2^{i+1}$ is

$$
\Delta I_{OUT}=\sum_{i=0}^{N-1}b_i\,\varepsilon_i\frac{I}{2^{i+1}} .
$$

By the triangle inequality, for any code and any sign pattern of the errors,

$$
|\Delta I_{OUT}| \le \sum_{i=0}^{N-1} b_i\,|\varepsilon_i|\frac{I}{2^{i+1}} \le \sum_{i=0}^{N-1}|\varepsilon_i|\frac{I}{2^{i+1}} ,
$$

with equality attained at full scale ($b_0=b_1=\cdots=b_{N-1}=1$) when all $\varepsilon_i$ share the same sign. Requiring this worst-case sum to stay within $\tfrac12\,\mathrm{LSB}=I/2^{N+1}$ gives

$$
\sum_{i=0}^{N-1}|\varepsilon_i|\frac{I}{2^{i+1}}\le\frac{I}{2^{N+1}}
\quad\Longleftrightarrow\quad
\sum_{i=0}^{N-1}\frac{|\varepsilon_i|}{2^{i+1}}\le\frac{1}{2^{N+1}} .
$$

Satisfying this condition guarantees $|\mathrm{INL}|\le0.5\ \mathrm{LSB}$ at every code and for every sign combination of sink errors, since every non-full-scale code includes only a subset of the terms.

(Note on convention: if INL were instead defined relative to an endpoint-fit straight line that removes gain error, a uniform error across all sinks would cancel as pure gain error, and the worst-case endpoint INL would occur at midscale when the MSB error has the opposite sign to all lower bits, relaxing the uniform tolerance by roughly $2\times$ to $|\varepsilon| \le \frac{1}{2^N-1}$ in actual endpoint LSBs, or $\frac{2^N-1}{2^{N+1}(2^{N-1}-1)}$ in ideal LSBs, both $\approx \pm 100/2^N\ \%$ for $N\ge 2$.)

### Step 2 — Equal share of the budget per sink

Give each of the $N$ sinks an error magnitude of at most $\tfrac1N\cdot\tfrac12\ \mathrm{LSB}$:

$$
|\varepsilon_i|\frac{I}{2^{i+1}}\le\frac1N\cdot\frac{I}{2^{N+1}}
\quad\Rightarrow\quad
|\varepsilon_i|\le\frac{2^{i-N}}N = \frac{1}{N\cdot 2^{N-i}} ,
$$

i.e. a worst-case tolerance of

$$
\pm\frac{2^{i-N}}{N}\times 100\% = \pm\frac{100}{N\cdot 2^{N-i}}\ \% ,
$$

which is the single-sink tolerance divided by $N$. The MSB sink ($i=0$) then needs $\pm 100/(N\cdot 2^N)\ \%$ and the LSB sink ($i=N-1$) needs $\pm 50/N\ \%$.

### Step 3 — One common tolerance for all sinks

Alternatively, assign every sink the same fractional tolerance bound $|\varepsilon_i|\le\varepsilon$ ($\varepsilon \ge 0$):

$$
\varepsilon\,I\sum_{i=0}^{N-1}\frac1{2^{i+1}}=\varepsilon\,I\bigl(1-2^{-N}\bigr)\le\frac{I}{2^{N+1}}
\quad\Rightarrow\quad
\varepsilon\le\frac1{2^{N+1}-2}=\frac{1}{2(2^N-1)}\approx 2^{-(N+1)} .
$$

Expressed in $\pm$percent, every sink requires

$$
\pm\frac{100}{2^{N+1}-2}\ \% = \pm\frac{50}{2^N-1}\ \% \approx \pm\frac{50}{2^N}\ \% = \pm 100\cdot 2^{-(N+1)}\ \% .
$$

Since $1 - 2^{-N} < 1$, the simplified bound $\pm 50/2^N\ \%$ is strictly conservative and still guarantees $|\mathrm{INL}| < 0.5\ \mathrm{LSB}$ for all $N \ge 1$. For large $N$, this uniform tolerance is about half the MSB's single-sink tolerance ($\pm 100/2^N\ \%$), applied to every sink. (By contrast, simply halving each sink's own single-sink tolerance to $\pm 50\cdot 2^{i-N}\ \%$ lets every sink contribute $0.25\ \mathrm{LSB}$, giving a worst-case total of $(N/4)\ \mathrm{LSB}$, which exceeds $0.5\ \mathrm{LSB}$ for $N > 2$.)

### Step 4 — Example, N = 10

| Allocation | MSB sink ($b_0$) | LSB sink ($b_9$) |
|---|---|---|
| Only one sink in error, all others exact | ±0.098 % | ±50 % |
| Equal share of the budget | ±0.0098 % | ±5 % |
| Common tolerance | ±0.049 % | ±0.049 % |

Check for $N=10$: $100/2^{10} = 0.0977\%$, $100/(10\cdot 2^{10}) = 0.00977\%$, $50/10 = 5\%$, and $100/(2^{11}-2) = 100/2046 = 0.0489\%$.

Both allocations keep $|\mathrm{INL}|\le0.5\ \mathrm{LSB}$. The common tolerance is simpler to specify and is set by the MSB; the equal-share allocation tightens the MSB further by a factor of $N$ but lets the small sinks be much less accurate. In either case the large sinks dominate the error budget.
