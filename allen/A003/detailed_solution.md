# Detailed solution - A003

### Step 1 — Set the full-scale convention and bit weights

The plotted amplitudes are measured in graph units. Use an unsigned 4-bit digitizer with zero at amplitude 0 and full scale $\mathrm{FS}=16$ amplitude units. This puts the 16 representable levels at 0 through 15, one graph unit apart. The step is

$$
\Delta=\frac{\mathrm{FS}}{2^N}
=\frac{16\text{ amplitude units}}{2^4}
=1\text{ amplitude unit}.
$$

The fractional bit weights from Eq. (1.1-1) give

$$
D=b_32^{-1}+b_22^{-2}+b_12^{-3}+b_02^{-4}
=\frac{k}{16},\qquad
k=8b_3+4b_2+2b_1+b_0.
$$

Thus the amplitude represented by a word is $D\,\mathrm{FS}=k\Delta$. The quantization convention determines which word represents an input between two levels.

### Step 2 — Estimate the analog samples

Let $x(t)$ be the input and $T$ the sampling period. Fig. P1.1-2 marks the samples at integer $t/T$. A peak near 14.5 and a trough near 1.5 give a midline of $(14.5+1.5)/2=8$ and a sinusoidal amplitude of $(14.5-1.5)/2=6.5$, in graph units. The rising midline crossings are near $0$ and $11T$. Use the first as the phase reference and their separation as the period. This gives

$$
x(nT)\approx 8+6.5\sin\!\left(\frac{2\pi n}{11}\right),
\qquad n=0,\ldots,11.
$$

For example, at the first sample after $t=0$,

$$
x(T)\approx 8+6.5\sin(2\pi/11)\approx 11.51.
$$

The result is in amplitude units. Use the unrounded fit to choose the table’s codes. The graph permits approximate readings, especially where a sample is close to a quantizer threshold.

### Step 3 — Quantize and encode

Choose the nearest level, breaking an exact tie toward the higher code. Before limiting the code to $0$ through $15$, compute $\lfloor x(nT)/\Delta+1/2\rfloor$. The fitted samples fall between levels 1 and 15, so the limit does not alter any code. At $n=1$, $x(T)/\Delta\approx11.51$ gives $k_1=12=8+4$. Set $b_3=b_2=1$ and $b_1=b_0=0$ to obtain 1100 and $D=12/16=0.75$.

| $n=t/T$ | Sample (amplitude units) | Level $k_n$ | Word $b_3b_2b_1b_0$ | $D$ |
| ---: | ---: | ---: | :---: | ---: |
| 0 | 8.00 | 8 | 1000 | 0.5 |
| 1 | 11.51 | 12 | 1100 | 0.75 |
| 2 | 13.91 | 14 | 1110 | 0.875 |
| 3 | 14.43 | 14 | 1110 | 0.875 |
| 4 | 12.91 | 13 | 1101 | 0.8125 |
| 5 | 9.83 | 10 | 1010 | 0.625 |
| 6 | 6.17 | 6 | 0110 | 0.375 |
| 7 | 3.09 | 3 | 0011 | 0.1875 |
| 8 | 1.57 | 2 | 0010 | 0.125 |
| 9 | 2.09 | 2 | 0010 | 0.125 |
| 10 | 4.49 | 4 | 0100 | 0.25 |
| 11 | 8.00 | 8 | 1000 | 0.5 |

The fitted samples at $n=1,3,8,10$ are close to half-integer thresholds. Direct graph readings can give the adjacent words 1011, 1111, 0001 and 0101, respectively. For the fitted samples, nearest-level rounding gives $|k_n\Delta-x(nT)|\le\Delta/2=0.5$ amplitude units.

### Step 4 — Display the digital levels

Display the code as a level $k_n$ on each interval $nT\le t<(n+1)T$. The value stays flat within each interval and jumps at the next sample only if the code changes. The figure ends at $11T$ with a marker for that sample.

![Nearest-level 4-bit staircase with one word at each integer sample time](/q/A003/solution-waveforms.svg)

With truncation, the in-range rule is $k_n=\lfloor x(nT)/\Delta\rfloor$, giving levels $8,11,13,14,12,9,6,3,1,2,4,8$ in sample order. The same binary weights encode these levels. Near an integer threshold, the neighbouring code can follow from a direct reading of the graph. For an in-range sample the truncation error $k_n\Delta-x(nT)$ lies in $(-\Delta,0]$. For example, the fit gives exactly 8 at both endpoints, so both truncate to 1000. A reading just below 8 gives 0111.
