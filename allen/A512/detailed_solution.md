# Detailed solution - A512

Run the ideal pipeline recursion for eight stages, first with $V_{REF}=5$ V and then with $V_{REF}=5.2$ V, keeping the 1.5-V input. Changing the reference alters every stage's normalized residue; the normalized error doubles at each stage while the unnormalized residue difference accumulates until a stage input changes sign, and that stage's bit is the first error.

### Step 1 — Stage rule

For stage $i=1,\ldots,8$ with input $V_{i-1}$ (where $V_0 = V_{in} = 1.5\text{ V}$):

$$
b_{i-1}=\begin{cases}+1\ (\text{bit }1), & V_{i-1}>0\\ -1\ (\text{bit }0), & V_{i-1}\le0\end{cases},\qquad
V_i=2V_{i-1}-b_{i-1}V_{REF}.
$$

### Step 2 — Eight stages for both references

Representative stage 3 with $V_{REF}=5.2$ V: its input is $V_2=2(-2.2)+5.2=0.8$ V $>0$, so the bit is 1 and $V_3=1.6-5.2=-3.6$ V.

| Stage | Input, $V_{REF}=5$ V (V) | Bit | Input, $V_{REF}=5.2$ V (V) | Bit |
|---|---|---|---|---|
| 1 | 1.5 | 1 | 1.5 | 1 |
| 2 | $3-5=-2$ | 0 | $3-5.2=-2.2$ | 0 |
| 3 | $-4+5=1$ | 1 | $-4.4+5.2=0.8$ | 1 |
| 4 | $2-5=-3$ | 0 | $1.6-5.2=-3.6$ | 0 |
| 5 | $-6+5=-1$ | 0 | $-7.2+5.2=-2.0$ | 0 |
| 6 | $-2+5=3$ | 1 | $-4+5.2=1.2$ | 1 |
| 7 | $6-5=1$ | 1 | $2.4-5.2=-2.8$ | **0** |
| 8 | $2-5=-3$ | 0 | $-5.6+5.2=-0.4$ | 0 |

### Step 3 — Words, error growth, and sanity check

With $V_{REF}=5$ V the 8-bit word is

$$
10100110 ,
$$

and with $V_{REF}=5.2$ V it is 10100100. The first bit that differs is the **7th bit** from the MSB (stage 7, bit $b_6$): the 7th-stage input drops from $+1$ V to $-2.8$ V.

Define the voltage residue difference entering stage $i+1$ as $\Delta_i = V_i(5.2\text{ V}) - V_i(5\text{ V})$, with $\Delta_0 = 0$. While the preceding bits agree, $\Delta_i = 2\Delta_{i-1} - b_{i-1}(0.2\text{ V})$, so the $+0.2$-V reference shift enters at each stage and prior differences are doubled: $\Delta_1\ldots\Delta_6 = -0.2, -0.2, -0.6, -1.0, -1.8, -3.8\text{ V}$ for stages 2 to 7 (with $\Delta_6 = -19\,\Delta V_{REF} = -3.8\text{ V}$). At stage 7, this $-3.8$-V shift overcomes the $+1$-V margin of the ideal input and flips the comparator decision. Equivalently, in normalized form $u_{i-1} = V_{i-1}/V_{REF}$ with $u_i = 2u_{i-1} - b_{i-1}$, the $+4\%$ reference change shifts $u_0$ by $\Delta u_0 = 1.5/5.2 - 1.5/5 = -3/260 \approx -0.01154$, and this normalized error doubles at every stage to $\Delta u_6 = 2^6\Delta u_0 = -48/65 \approx -0.7385$, shifting $u_6$ from $+0.200$ to $-0.5385$ (i.e., $-2.8\text{ V}$).

**Sanity check (offset binary):** Unrolling the recursion shows that this ideal bipolar pipeline ADC produces the MSB-first binary expansion of $(V_{in}+V_{REF})/(2V_{REF})$. For $V_{REF}=5\text{ V}$, $(1.5+5)/10 = 13/20 = 0.65 = (0.101001100110\ldots)_2 \to 10100110$; for $V_{REF}=5.2\text{ V}$, $(1.5+5.2)/10.4 = 67/104 \approx 0.64423 = (0.101001001110\ldots)_2 \to 10100100$, confirming both 8-bit words and the first error at the 7th bit.
