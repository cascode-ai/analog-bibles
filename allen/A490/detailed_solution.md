# Detailed solution - A490

When all digital bits are set equal, the finite polynomial output of the pipeline algorithmic DAC in [Fig. 1] becomes a geometric series in $0.5z^{-1}$. Summing that series yields a first-order recursive transfer function, which maps directly onto the feedback loop of [Fig. 2]. Examining the resulting difference equation also shows why residual state from a prior conversion corrupts the output and how to zero the loop cleanly in the block diagram.

### Step 1 — Geometric series reduction to the recursive form

Starting from the pipeline DAC output of [Fig. 1],

$$
V_{out}(z) = \left[b_0z^{-1} + 2^{-1}b_1z^{-2} + \cdots + 2^{-(N-2)}b_{N-2}z^{-(N-1)} + 2^{-(N-1)}b_{N-1}z^{-N}\right]V_{REF},
$$

assume all bits are identical ($b_0 = b_1 = \cdots = b_{N-1} = b_i$) and factor out $b_i z^{-1}V_{REF}$:

$$
V_{out}(z) = b_i z^{-1} V_{REF}\left[1 + 0.5z^{-1} + (0.5z^{-1})^2 + \cdots + (0.5z^{-1})^{N-1}\right].
$$

This is a finite geometric series with ratio $r = 0.5z^{-1}$ and $N$ terms. Applying $\sum_{k=0}^{N-1} r^k = \dfrac{1 - r^N}{1 - r}$ (or equivalently multiplying $V_{out}(z)$ by $0.5z^{-1}$ and subtracting the shifted series from $V_{out}(z)$) gives

$$
V_{out}(z) = b_i z^{-1} V_{REF}\,\frac{1 - (0.5z^{-1})^N}{1 - 0.5z^{-1}}
= \frac{b_i z^{-1}V_{REF}}{1 - 0.5z^{-1}} - \frac{b_i V_{REF}\,2^{-N}z^{-(N+1)}}{1 - 0.5z^{-1}}.
$$

Two complementary perspectives justify dropping the $(0.5z^{-1})^N$ term:
1. **Amplitude / resolution bound:** on the unit circle $|z| = 1$, $|(0.5z^{-1})^N| = 2^{-N} \ll 1$ for typical converter resolutions $N$. Expanding the subtracted remainder gives $b_i V_{REF}\sum_{k=N}^{\infty} 2^{-k}z^{-(k+1)}$: its first coefficient has magnitude $2^{-N}V_{REF}$, and its entire DC sum at $z=1$ is $2^{-(N-1)}V_{REF}$. Because the bipolar bits $b_i = \pm 1$ span $\pm(2 - 2^{-(N-1)})V_{REF}$ (full-scale range $4V_{REF}$) with adjacent code step $1\text{ LSB} = 2\cdot 2^{-(N-1)}V_{REF} = 2^{-(N-2)}V_{REF} = 4V_{REF}/2^N$, the first omitted term is $\frac{1}{4}\text{ LSB}$ and the entire omitted DC tail is $\frac{1}{2}\text{ LSB}$.
2. **Exact $N$-cycle time-domain match:** the subtracted remainder begins at delay $z^{-(N+1)}$, i.e., strictly *after* the $N$-period conversion ends. Therefore, the first $N$ impulse-response terms of $\dfrac{b_i z^{-1}V_{REF}}{1 - 0.5z^{-1}}$ are identically equal to the finite $N$-stage pipeline polynomial.

Dropping $(0.5z^{-1})^N$ gives the desired recursive form:

$$
V_{out}(z) = \frac{b_i z^{-1}V_{REF}}{1 - 0.5z^{-1}}.
$$

### Step 2 — Difference equation and mapping to [Fig. 2]

In [Fig. 2], let the switched reference voltage applied to the upper $+1$ input of the summer during clock period $n$ be $v_{in}(n) = b(n)\,V_{REF}$ (equal to $+V_{REF}$ when switch $A$ closes for bit $1$, and $-V_{REF}$ when switch $B$ closes for bit $0$), with $z$-transform $V_{in}(z)$. The transfer function from $V_{in}(z)$ to $V_{out}(z)$ is

$$
H(z) = \frac{V_{out}(z)}{V_{in}(z)} = \frac{z^{-1}}{1 - 0.5z^{-1}}
\;\Longrightarrow\;
V_{out}(z) = z^{-1}\left[V_{in}(z) + 0.5\,V_{out}(z)\right].
$$

Taking the inverse $z$-transform gives the discrete-time difference equation

$$
v_{out}(n) = b(n-1)\,V_{REF} + 0.5\,v_{out}(n-1).
$$

Every element of [Fig. 2] corresponds directly to a term in this equation:
- Switches $A$ and $B$ generate $b(n-1)V_{REF} = \pm V_{REF}$.
- The feedback amplifier of gain $\tfrac{1}{2}$ scales the previous held output to $0.5\,v_{out}(n-1)$.
- The two-input unity-gain summer forms $b(n-1)V_{REF} + 0.5\,v_{out}(n-1)$.
- The sample-and-hold stores this sum for one clock period, providing the delay $z^{-1}$.

Although all bits were set equal in Step 1 solely to compress the pipeline polynomial into a rational transfer function, the resulting feedback loop is **exact** for any arbitrary $N$-bit digital word. Unrolling the recursion from an initial state $v_{out}(0) = v_0$ while feeding the bits serially LSB first ($b(0) = b_{N-1}, b(1) = b_{N-2}, \ldots, b(N-1) = b_0$) yields

$$
\begin{aligned}
v_{out}(1) &= b_{N-1}V_{REF} + 2^{-1}v_0, \\
v_{out}(2) &= \left(b_{N-2} + 2^{-1}b_{N-1}\right)V_{REF} + 2^{-2}v_0, \\
&\;\;\vdots \\
v_{out}(N) &= \left(b_0 + 2^{-1}b_1 + 2^{-2}b_2 + \cdots + 2^{-(N-1)}b_{N-1}\right)V_{REF} + \frac{v_0}{2^N}.
\end{aligned}
$$

When $v_0 = 0$, $v_{out}(N)$ equals the exact pipeline DAC output of [Fig. 1] with zero truncation error.

### Step 3 — Initial zeroing in the block diagram of [Fig. 2]

If the S/H retains a nonzero voltage $v_0$ from the preceding conversion, Step 2 shows that it is halved $N$ times and adds a residual error $v_0 / 2^N$ to the new output. Because a previous conversion output can reach $|v_0| = (2 - 2^{-(N-1)})V_{REF} < 2V_{REF}$, this memory error approaches $2^{-(N-1)}V_{REF} = \frac{1}{2}\text{ LSB}$ (and can be even larger after power-up), degrading linearity and accuracy.

Initial zeroing can be implemented cleanly in [Fig. 2] in either of the two ways shown below:

1. **Feedback-path SPDT switch $S_0$ grounded during the LSB period (preferred — $N$ cycles total, no extra reset cycle):** insert an SPDT switch $S_0$ between the gain-$\tfrac{1}{2}$ feedback amplifier and the lower $+1$ input of the summer (or equivalently at the input of the $\tfrac{1}{2}$ amplifier). During cycle 1 (when the LSB $b_{N-1}$ is applied via $A$ or $B$), set $S_0$ to position `0` (`0 V`). The summer then forms $b_{N-1}V_{REF} + 0$, directly mirroring the `0` input to the first stage of [Fig. 1] and overwriting any prior S/H voltage in the very first conversion cycle without leaving either summer input floating. During cycles $2$ through $N$ ($b_{N-2}$ down to $b_0$), set $S_0$ to position `1` to close the feedback loop.
2. **Internal S/H hold-capacitor reset switch $S_{RST}$ (pre-LSB reset phase):** place a reset switch $S_{RST}$ in parallel with the hold capacitor $C_H$ inside the sample-and-hold (before the output buffer). Closing $S_{RST}$ while the sample switch $S_S$ is open discharges $C_H$ so $v_{out}(0) = 0\text{ V}$ prior to cycle 1, then $S_{RST}$ stays open throughout the $N$ conversion periods. Placing $S_{RST}$ across $C_H$ avoids shorting a buffered S/H op-amp output directly to ground (shorting the S/H output terminal to ground is only safe if the S/H output is an unbuffered passive hold capacitor).
3. **Alternative — dedicated $0\text{ V}$ reset clock period ($N+1$ cycles):** before the LSB period, run one reset cycle in which both inputs of the summer are held at $0\text{ V}$ (for a voltage summer, open $A$ and $B$ while explicitly tying the upper summer input to ground and grounding the feedback input so neither node floats; for a current-summing or switched-capacitor virtual-ground summer where open switches inject zero current or charge, opening $A$, $B$, and a series switch in the feedback path forces zero sum). The S/H samples $0\text{ V}$, and conversion begins with the LSB on the next period.

![Modified block diagram of Fig. 2 showing initial-zeroing switches](/q/A490/solution-01.svg)
