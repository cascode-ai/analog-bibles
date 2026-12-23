# Detailed solution - A508

Each pipeline stage resolves one bit from the sign of its input and passes the doubled residue, with $V_{REF}$ subtracted for a positive input or added for a negative one, to the next stage. Apply the rule eight times from $V_0 = V_{in}^* = 0.3215V_{REF}$ (1.6075 V for $V_{REF} = 5\text{ V}$) and check the word by reconstruction.

### Step 1 — Stage rule

For stage $i = 1, \dots, 8$ with initial input $V_0 = V_{in}^* = 0.3215V_{REF}$ (the $z^{-1}$ blocks introduce one-cycle pipeline delays without changing the sample amplitude),

$$
b_{i-1}=\begin{cases}+1\ (\text{bit }1), & V_{i-1}>0\\ -1\ (\text{bit }0), & V_{i-1}\le0\end{cases},\qquad
V_i=2V_{i-1}-b_{i-1}V_{REF}.
$$

### Step 2 — Eight stages

Representative stage 6, in normalized units of $V_{REF}$: its input is $V_5/V_{REF}=2(0.144)-1=-0.712\le0$ (−3.560 V), so the bit is 0 ($b_5=-1$) and the next stage's input is $V_6/V_{REF}=2(-0.712)+1=-0.424$ (−2.120 V).

| Stage $i$ | Normalized input $V_{i-1}/V_{REF}$ | Input $V_{i-1}$ (V) | Bit ($b_{i-1}$) |
|---|---|---|---|
| 1 | $0.3215$ | $1.6075$ | $1\ (+1)$ |
| 2 | $0.643-1=-0.357$ | $-1.785$ | $0\ (-1)$ |
| 3 | $-0.714+1=0.286$ | $1.430$ | $1\ (+1)$ |
| 4 | $0.572-1=-0.428$ | $-2.140$ | $0\ (-1)$ |
| 5 | $-0.856+1=0.144$ | $0.720$ | $1\ (+1)$ |
| 6 | $0.288-1=-0.712$ | $-3.560$ | $0\ (-1)$ |
| 7 | $-1.424+1=-0.424$ | $-2.120$ | $0\ (-1)$ |
| 8 | $-0.848+1=0.152$ | $0.760$ | $1\ (+1)$ |

The 8-bit output word, MSB first, is

$$
10101001 .
$$

### Step 3 — Check by reconstruction

Rewriting the stage rule as $V_{i-1} = \frac{1}{2}(b_{i-1}V_{REF} + V_i)$ and iterating from $i = 1$ to $8$ gives

$$
V_0 = V_{REF}\sum_{i=1}^{8} b_{i-1}2^{-i} + \frac{V_8}{2^8} = V_{analog} + \frac{V_8}{256}.
$$

Substituting $b_0,\dots,b_7 = (+1,-1,+1,-1,+1,-1,-1,+1)$,

$$
\frac{V_{analog}}{V_{REF}}=\tfrac{1}{2}-\tfrac{1}{4}+\tfrac{1}{8}-\tfrac{1}{16}+\tfrac{1}{32}-\tfrac{1}{64}-\tfrac{1}{128}+\tfrac{1}{256}=\frac{83}{256}=0.32421875 \approx 0.32422,
$$

i.e., $V_{analog} = 1.6211\text{ V} \approx 1.621\text{ V}$ against the 1.6075 V input. The next residue would be $V_8/V_{REF} = 2(0.152) - 1 = -0.696$ (−3.480 V), recovering the input exactly:

$$
\frac{V_0}{V_{REF}}=\frac{83}{256}+\frac{-0.696}{256}=0.32421875-0.00271875=0.3215.
$$

Thus the quantization difference $|V_{analog} - V_0| = 0.00272V_{REF}$ (0.0136 V) is well within half an 8-bit step, $\frac{1}{2}\text{ LSB} = V_{REF}/2^8 = 0.00391V_{REF}$ (0.0195 V), where one full step of this bipolar code over $[-V_{REF}, +V_{REF}]$ is $1\text{ LSB} = 2V_{REF}/2^8 = 0.00781V_{REF}$ (0.0391 V). The unipolar straight binary code of 0.3215 (01010010) differs because the $\pm 1$ bit weights implement bipolar offset binary over $[-V_{REF}, +V_{REF}]$ (matching the 8-bit binary expansion of $(0.3215+1)/2 = 0.66075$, i.e., $\lfloor 0.66075 \times 256 \rfloor = 169 = 10101001_2$).
