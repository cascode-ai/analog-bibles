# Detailed solution - A002

### Step 1 — Model the hold operation

Let $x(t)$ be the input and $y(t)$ the output. With sampling period $T$ and ideal, instantaneous acquisition, each sample sets the output to the current analog input value. The output remains flat until the next sample.

$$
y(t)=x(nT)\quad \text{for } nT\le t<(n+1)T.
$$

This is a zero-order hold. There are 11 complete hold intervals in the plotted range, with $n=0,\ldots,10$. The sample at $n=11$ gives $y(11T)=x(11T)$ at the right endpoint.

### Step 2 — Estimate the input from Fig. P1.1-2

To estimate the step heights consistently, fit a sinusoid to the figure. Its peak of about 14.5 and trough of about 1.5 give a midpoint of $(14.5+1.5)/2=8$ and an amplitude of $(14.5-1.5)/2=6.5$, both in amplitude units. The input reaches the midpoint on its way up near $t/T=0$ and again near $t/T=11$, giving a period of about $11T$. The fit uses the rising midpoint crossing at $t=0$ as its phase reference.

$$
x(t)\approx8+6.5\sin\!\left(\frac{2\pi t}{11T}\right),
\qquad
x(nT)\approx8+6.5\sin\!\left(\frac{2\pi n}{11}\right).
$$

For example, at $n=1$, the sine argument is $2\pi/11$ radians and the input is

$$
x(T)\approx 8+6.5\sin(2\pi/11)\approx8+6.5(0.5406)\approx11.51
$$

in amplitude units. The output is therefore about 11.5 over $1\le t/T<2$.

### Step 3 — Tabulate and sketch the output

Evaluate the same expression at each integer $n$ and round to one decimal place. The table lists the level over each interval $[n,n+1)$ of $t/T$ and the output at the endpoint $t/T=11$.

| Interval in $t/T$ | Held value (amplitude units) | Interval in $t/T$ | Held value (amplitude units) |
| ---: | ---: | ---: | ---: |
| $[0,1)$ | 8.0 | $[6,7)$ | 6.2 |
| $[1,2)$ | 11.5 | $[7,8)$ | 3.1 |
| $[2,3)$ | 13.9 | $[8,9)$ | 1.6 |
| $[3,4)$ | 14.4 | $[9,10)$ | 2.1 |
| $[4,5)$ | 12.9 | $[10,11)$ | 4.5 |
| $[5,6)$ | 9.8 | $t/T=11$ | 8.0 |

![Output staircase with vertical jumps over the fitted input sinusoid](/q/A002/solution-waveforms.svg)

The vertical lines show instantaneous jumps at the sample times. Each filled dot marks the new output level at that instant. The highest step is 14.4 at $n=3$, and the lowest is 1.6 at $n=8$. Between samples the fitted input reaches about 14.5 at $t/T=2.75$ and about 1.5 at $t/T=8.25$.
