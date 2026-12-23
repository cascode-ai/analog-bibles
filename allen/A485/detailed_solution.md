# Detailed solution - A485

Each conversion step averages the precharged voltage on $C_1$ with the running voltage $v_{C2}$ on $C_2$. Because opening $S_2$ reduces $v_{C1}$ by $10\%$ on every 1 bit (while 0 bits are discharged to $0$ V through $S_3$), the circuit exhibits a pure $-10\%$ gain error. Express the output for an arbitrary $n$-bit word to prove that all ones is the worst case, then compare the worst-case error magnitude with $\tfrac12$ LSB of an $n$-bit converter.

### Step 1 — Charge-redistribution recursion

Let $v_k$ denote the output voltage $v_{C2}$ across $C_2$ after converting $k$ bits, starting from $v_0 = 0$ (after $S_4$ discharges $C_2$). In step $k$ ($k = 1, \dots, n$, converting bit $b_k \in \{0, 1\}$ with $b_1$ the LSB and $b_n$ the MSB):

- If $b_k = 0$: $S_3$ closes and opens, discharging $C_1$ to $V_k = 0$ ($S_2$ stays open, so no $10\%$ loss occurs).
- If $b_k = 1$: $S_2$ closes to charge $C_1$ to $V_{REF}$ and then opens, leaving $V_k = 0.9V_{REF}$ on $C_1$ (ideally $V_{REF}$).

Next, $S_1$ closes to connect $C_1$ and $C_2$ in parallel. By charge conservation with $C_1 = C_2$:

$$
C_1 V_k + C_2 v_{k-1} = (C_1 + C_2)v_k \quad\Longrightarrow\quad v_k = \frac{V_k + v_{k-1}}{2}.
$$

Unrolling this recursion from $v_0 = 0$ after $n$ steps yields the binary-weighted output:

$$
v_n = \sum_{k=1}^{n} \frac{V_k}{2^{n-k+1}} = \frac{V_n}{2} + \frac{V_{n-1}}{4} + \cdots + \frac{V_1}{2^n}.
$$

### Step 2 — General error and worst-case code

Since $V_k = 0.9\,b_k V_{REF}$ holds for both $b_k = 1$ and $b_k = 0$, the actual output is a uniform $0.9\times$ scaling of the ideal output:

$$
v_{n,\mathrm{ideal}} = V_{REF}\sum_{k=1}^{n} b_k 2^{-(n-k+1)}, \qquad v_n = 0.9\,v_{n,\mathrm{ideal}}.
$$

Hence the output error is a pure $-10\%$ gain error:

$$
\Delta v_n = v_n - v_{n,\mathrm{ideal}} = -0.1\,v_{n,\mathrm{ideal}} = -0.1\,V_{REF}\sum_{k=1}^{n} b_k 2^{-(n-k+1)}.
$$

Every 1 bit adds a strictly positive binary-weighted term $0.1\,V_{REF}2^{-(n-k+1)}$ to the error magnitude $|\Delta v_n|$, while every 0 bit contributes zero. Therefore, $|\Delta v_n|$ is strictly maximized when every bit is 1 ($b_1 = \cdots = b_n = 1$). Summing the geometric series $\sum_{k=1}^{n} 2^{-(n-k+1)} = 1 - 2^{-n}$ with $V_{REF} = 1\ \mathrm V$ gives

$$
v_{n,\mathrm{ideal}} = (1 - 2^{-n})\ \mathrm V, \qquad v_n = 0.9(1 - 2^{-n})\ \mathrm V, \qquad |\Delta v_n| = 0.1(1 - 2^{-n})\ \mathrm V.
$$

### Step 3 — Compare with ½ LSB

For an $n$-bit converter, $1\ \mathrm{LSB} = V_{REF}/2^n$, so the tolerance is $\tfrac12\,\mathrm{LSB} = V_{REF}/2^{n+1}$. Requiring $|\Delta v_n| \le \tfrac12\,\mathrm{LSB}$ yields

$$
0.1\,V_{REF}(1 - 2^{-n}) \le \frac{V_{REF}}{2^{n+1}} \quad\Longleftrightarrow\quad 2^n - 1 \le 5 \quad\Longleftrightarrow\quad 2^n \le 6 \quad\Longleftrightarrow\quad n \le \log_2 6 \approx 2.585.
$$

(Notice that $V_{REF}$ cancels out, so the maximum error-free bit count is independent of $V_{REF} > 0$, while $V_{REF} = 1\ \mathrm V$ fixes the absolute voltages below.) Evaluating bit by bit for $V_{REF} = 1\ \mathrm V$:

| $n$ | $v_{n,\mathrm{ideal}}$ (V) | $v_n$ (V) | $|\Delta v_n|$ (V) | ½ LSB (V) | Within? |
|---|---|---|---|---|---|
| 1 | 0.500 | 0.450 | 0.050 | 0.250 | yes |
| 2 | 0.750 | 0.675 | 0.075 | 0.125 | yes |
| 3 | 0.875 | 0.7875 | 0.0875 | 0.0625 | no |

The DAC converts **2 bits** correctly; under worst-case conditions (all ones), an error exceeding $\pm\frac12$ LSB occurs when the third bit is converted.
