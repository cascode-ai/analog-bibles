# Detailed solution - A021

In the empirical avalanche-breakdown model of a reverse-biased pn junction ($0\le v_R<BV$), the reverse current with avalanche multiplication $i_{RA}$ is related to the baseline reverse current $i_R$ (without multiplication) by $i_{RA}=M\,i_R$, where $M=1/[1-(v_R/BV)^n]$ is the avalanche multiplication factor, $BV$ is the breakdown voltage, and $n$ is an empirical exponent. Evaluate $i_{RA}/i_R=M(v_R)$ across the range up to $BV$, note where it departs from 1 and where it diverges, and plot it.

### Step 1 — Normalized current

Dividing $i_{RA}=M\,i_R$ by $i_R$ and substituting $BV=12$ V and $n=6$:

$$
\frac{i_{RA}}{i_R}=M=\frac{1}{1-\left(v_R/BV\right)^n}=\frac{1}{1-\left(v_R/12\ \mathrm V\right)^6}.
$$

At $v_R=0$, $M=1$. As $v_R\to BV$ the denominator goes to zero, so $M\to\infty$: $v_R=12$ V is a vertical asymptote. The large exponent $n=6$ keeps $(v_R/BV)^6$ tiny until $v_R$ approaches $BV$, so $M$ stays near 1 over most of the range and then rises sharply.

### Step 2 — Representative values

For example, at $v_R=10$ V,

$$
\left(\frac{10}{12}\right)^6=0.3349,\qquad M=\frac{1}{1-0.3349}=1.50 .
$$

The same formula gives:

| $v_R$ (V) | 0–2 | 4 | 6 | 8 | 9 | 10 | 10.5 | 11 | 11.5 | 11.8 | 11.9 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $M$ | 1.000 | 1.001 | 1.016 | 1.096 | 1.22 | 1.50 | 1.81 | 2.46 | 4.44 | 10.4 | 20.4 | $\infty$ |

The voltage at which the current doubles follows from $(v_R/12)^6=1/2$: $v_R=12\cdot2^{-1/6}\ \mathrm V=10.7$ V.

### Step 3 — Plot

![Normalized reverse current versus reverse voltage, flat at 1 and rising steeply toward the breakdown asymptote at 12 V](/q/A021/solution-curves.svg)

The curve is flat near 1 up to about 6 V, bends upward around 9–10 V (the knee: $M=1.22$ at 9 V, $M=2$ at 10.7 V), and rises steeply with positive upward concavity toward the vertical asymptote at 12 V. The vertical axis is truncated at $M=12$. For $v_R\ge BV$ the empirical formula no longer applies: the junction is in breakdown, and the current is limited only by the external circuit.
