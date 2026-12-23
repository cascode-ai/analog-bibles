# Detailed solution - A507

Each pipeline stage resolves one bit from the sign of its input and passes the doubled residue, with $V_{REF}$ subtracted for a positive input or added for a nonpositive one, to the next stage. Apply the stage rule six times starting from $V_0 = V_{in}^* = 0.8V_{REF}$ ($4\text{ V}$ for $V_{REF} = 5\text{ V}$), then check the output word by analog reconstruction.

### Step 1 — Stage rule

For stage $i = 1, \dots, 6$ with initial input $V_0 = V_{in}^* = 0.8V_{REF}$ (each $z^{-1}$ block in the diagram introduces a one-cycle pipeline delay without changing the sample amplitude),

$$
b_{i-1}=\begin{cases}+1\ (\text{bit }1), & V_{i-1}>0\\ -1\ (\text{bit }0), & V_{i-1}\le0\end{cases},\qquad
V_i=2V_{i-1}-b_{i-1}V_{REF}.
$$

A positive input is doubled and $V_{REF}$ is subtracted; a nonpositive input is doubled and $V_{REF}$ is added. Therefore, any residue within $[-V_{REF}, +V_{REF}]$ stays within $[-V_{REF}, +V_{REF}]$.

### Step 2 — Six stages

Representative stage 4, in normalized units of $V_{REF}$: from stage 3 ($V_2/V_{REF} = 0.2$, $b_2 = +1$), the stage-4 input is $V_3/V_{REF} = 2(0.2) - 1 = -0.6 \le 0$ ($-3\text{ V}$), so the stage-4 bit is 0 ($b_3 = -1$) and the next stage's input is

$$
\frac{V_4}{V_{REF}} = 2(-0.6) + 1 = -0.2 \quad (-1\text{ V}).
$$

| Stage $i$ | Normalized input $V_{i-1}/V_{REF}$ | Input $V_{i-1}$ (V) | Bit ($b_{i-1}$) |
|---|---|---|---|
| 1 | $0.8$ | $4$ | $1\ (+1)$ |
| 2 | $1.6-1=0.6$ | $3$ | $1\ (+1)$ |
| 3 | $1.2-1=0.2$ | $1$ | $1\ (+1)$ |
| 4 | $0.4-1=-0.6$ | $-3$ | $0\ (-1)$ |
| 5 | $-1.2+1=-0.2$ | $-1$ | $0\ (-1)$ |
| 6 | $-0.4+1=0.6$ | $3$ | $1\ (+1)$ |

The 6-bit output word, MSB first, is

$$
111001 .
$$

### Step 3 — Check by reconstruction

Rewriting the stage rule as $V_{i-1} = \frac{1}{2}(b_{i-1}V_{REF} + V_i)$ and iterating from $i = 1$ to $6$ gives

$$
V_0 = V_{REF}\sum_{i=1}^{6} b_{i-1}2^{-i} + \frac{V_6}{2^6} = V_{analog} + \frac{V_6}{64}.
$$

Substituting $b_0, \dots, b_5 = (+1, +1, +1, -1, -1, +1)$,

$$
\frac{V_{analog}}{V_{REF}} = \tfrac{1}{2}+\tfrac{1}{4}+\tfrac{1}{8}-\tfrac{1}{16}-\tfrac{1}{32}+\tfrac{1}{64} = \frac{51}{64} = 0.796875,
$$

so $V_{analog} = 0.796875 \times 5\text{ V} = 3.984375\text{ V} \approx 3.984\text{ V}$ against the $4\text{ V}$ input. The next residue would be $V_6/V_{REF} = 2(0.6) - 1 = 0.2$ ($1\text{ V}$), recovering the input exactly:

$$
\frac{V_0}{V_{REF}} = \frac{51}{64} + \frac{0.2}{64} = 0.796875 + 0.003125 = 0.8.
$$

Thus the quantization difference $|V_0 - V_{analog}| = 0.003125V_{REF} = 0.015625\text{ V}$ ($0.1\text{ LSB}$) is well within half a 6-bit step, $\frac{1}{2}\text{ LSB} = V_{REF}/2^6 = 0.015625V_{REF} = 0.078125\text{ V}$, where one full step of this bipolar code over $[-V_{REF}, +V_{REF}]$ is $1\text{ LSB} = 2V_{REF}/2^6 = V_{REF}/32 = 0.03125V_{REF} = 0.15625\text{ V}$. The word is not the unipolar straight binary code of $0.8$ ($110011$): the $\pm 1$ bit weights implement bipolar offset binary over $[-V_{REF}, +V_{REF}]$ (matching the 6-bit binary expansion of $(0.8 + 1)/2 = 0.9$, since $\lfloor 0.9 \times 64 \rfloor = 57 = 111001_2$).
