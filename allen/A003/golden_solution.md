# Golden Solution - A003

## Reference answer

Take an unsigned 4-bit digitizer on the graph scale $0$–$15$ with full scale $\mathrm{FS}=16$ amplitude units ($\Delta=\mathrm{FS}/2^4=1$ amplitude unit/LSB), Eq. (1.1-1) mapping $D=k/16$, nearest-level rounding, and fitted samples $x(nT)\approx 8+6.5\sin(2\pi n/11)$ ($n=0,\ldots,11$) from Fig. P1.1-2:

$$
\begin{aligned}
\Delta &= \frac{\mathrm{FS}}{2^4} = 1,\qquad k = 8b_3+4b_2+2b_1+b_0,\qquad D = \frac{k}{16},\\
k_n &= \min\!\left(15,\max\!\left(0,\left\lfloor\frac{x(nT)}{\Delta}+\frac12\right\rfloor\right)\right).
\end{aligned}
$$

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

![Nearest-level 4-bit staircase with one word at each integer sample time](/q/A003/solution-waveforms.svg)

At $n=1,3,8,10$, samples lie near half-integer thresholds, so direct graph readings may yield the adjacent words 1011, 1111, 0001, and 0101; each code is held over $nT\le t<(n+1)T$ up to the final marker at $11T$. Under truncation ($k_n=\lfloor x(nT)/\Delta\rfloor$), the levels are $8,11,13,14,12,9,6,3,1,2,4,8$ (same binary encoding, with adjacent codes equally valid near integer thresholds).

## Grading notes

- +2 for 12 four-bit words in sample order, MSB first and consistent with $D$, using the table or the stated truncation rule. Accept a one-LSB difference at points within about 0.25 amplitude units of a threshold. This applies to $n=1,3,8,10$ for rounding and $n=0,2,4,5,6,7,9,11$ for truncation. The sketch or the $D$ values may be brief.
- +1 for one or two other codes off by one LSB, one or two bit conversion slips with the right level and $D$, or correct codes with the $D$ values or sketch missing.
- 0 for the right method with several incorrect codes from misreading the curve or with more than two binary conversion slips, or for another explicitly stated full-scale mapping applied consistently.
- −2 for asserting codes inconsistent with the samples, such as using the wrong number of bits, exceeding 1111, or systematically reversing the bit order. The same score applies to giving unquantized analog values as the digital output or basing the values on a misread period, phase or amplitude.
