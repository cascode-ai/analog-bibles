# Detailed solution - A514

Apply the ideal stage rule eight times from $V_0 = V_{in}^* = 0.1V_{REF}$: each stage takes its bit from the sign of its input and passes on twice the input with $V_{REF}$ subtracted (bit 1) or added (bit 0). Then check the word by reconstructing its analog value.

### Step 1 — Stage rule

For stage $i = 1, \dots, 8$ with $V_0 = V_{in}^* = 0.1V_{REF}$,

$$
b_{i-1}=\begin{cases}+1\ (\text{bit }1), & V_{i-1}>0\\ -1\ (\text{bit }0), & V_{i-1}\le0\end{cases},\qquad
V_i=2V_{i-1}-b_{i-1}V_{REF}.
$$

### Step 2 — Eight stages

Representative stage 5, in units of $V_{REF}$: its input is $V_4/V_{REF}=2(-0.2)+1=0.6>0$, so the bit is 1 and the next input is $V_5/V_{REF}=2(0.6)-1=0.2$.

| Stage $i$ | Input $V_{i-1}/V_{REF}$ | Bit ($b_{i-1}$) |
|---|---|---|
| 1 | $0.1$ | $1\ (+1)$ |
| 2 | $0.2-1=-0.8$ | $0\ (-1)$ |
| 3 | $-1.6+1=-0.6$ | $0\ (-1)$ |
| 4 | $-1.2+1=-0.2$ | $0\ (-1)$ |
| 5 | $-0.4+1=0.6$ | $1\ (+1)$ |
| 6 | $1.2-1=0.2$ | $1\ (+1)$ |
| 7 | $0.4-1=-0.6$ | $0\ (-1)$ |
| 8 | $-1.2+1=-0.2$ | $0\ (-1)$ |

The digital output, MSB first, is

$$
10001100 .
$$

### Step 3 — Check by reconstruction

Rewriting the stage rule as $V_{i-1} = \frac{1}{2}(b_{i-1}V_{REF} + V_i)$ and iterating from $i = 1$ to $8$ gives

$$
V_0 = V_{REF}\sum_{i=1}^{8} b_{i-1}2^{-i} + \frac{V_8}{2^8} = V_{analog} + \frac{V_8}{256}.
$$

Substituting $b_0,\dots,b_7 = (+1,-1,-1,-1,+1,+1,-1,-1)$,

$$
\frac{V_{analog}}{V_{REF}}=\tfrac{1}{2}-\tfrac{1}{4}-\tfrac{1}{8}-\tfrac{1}{16}+\tfrac{1}{32}+\tfrac{1}{64}-\tfrac{1}{128}-\tfrac{1}{256}=\frac{25}{256}=0.09765625 \approx 0.09766 .
$$

The next residue would be $V_8/V_{REF}=2(-0.2)+1=0.6$, and the input is recovered exactly as

$$
\frac{V_0}{V_{REF}}=\frac{25}{256}+\frac{0.6}{256}=0.09765625+0.00234375=0.1,
$$

confirming that the remaining quantization error is the final residue scaled by $2^{-8}$. This word differs from the unipolar straight binary code of 0.1 (00011001) because the $\pm 1$ bit weights implement bipolar offset binary over $[-V_{REF}, +V_{REF}]$ (matching the binary expansion of $(0.1+1)/2 = 0.55$).
