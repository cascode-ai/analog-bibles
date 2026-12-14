# Golden Solution - A002

## Reference answer

Let $x(t)$ be the input and $y(t)$ the ideal sample-and-hold output. Each sample sets the analog output level until the next sample.

$$
y(t)=x(nT)\quad \text{for } n\le t/T<n+1,\quad n=0,\ldots,10.
$$

From Fig. P1.1-2, $x(nT)\approx 8+6.5\sin(2\pi n/11)$. The table gives the approximate held levels and the output at the right endpoint, $y(11T)=x(11T)\approx 8.0$.

| Interval in $t/T$ | Held value (amplitude units) | Interval in $t/T$ | Held value (amplitude units) |
| ---: | ---: | ---: | ---: |
| $[0,1)$ | 8.0 | $[6,7)$ | 6.2 |
| $[1,2)$ | 11.5 | $[7,8)$ | 3.1 |
| $[2,3)$ | 13.9 | $[8,9)$ | 1.6 |
| $[3,4)$ | 14.4 | $[9,10)$ | 2.1 |
| $[4,5)$ | 12.9 | $[10,11)$ | 4.5 |
| $[5,6)$ | 9.8 | $t/T=11$ | 8.0 |

![Sample-and-hold output over the fitted input sinusoid from t/T = 0 to 11](/q/A002/solution-waveforms.svg)

## Grading notes

- +2 for a staircase that changes only at the integer sample times, holds each sampled value over $[nT,(n+1)T)$ within the plotted range, and gives all 12 sampled values within $\pm0.4$ amplitude units of the table. Values may be read directly from Fig. P1.1-2 or estimated with a sinusoidal fit.
- +1 for a correctly timed staircase with one or two values outside the tolerance, or for rounding the values to whole numbers while describing them as analog held values.
- 0 if the hold concept is correct but most values are missing or misread, or if the steps are placed before the corresponding sample instants, over $((n-1)T,nT]$.
- −2 for asserting that the output tracks the continuous sinusoid between samples, consists only of isolated sample points, or is quantized into digital codes, or for giving values based on a misread period, phase, or amplitude.
