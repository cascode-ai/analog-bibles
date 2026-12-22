# Golden Solution - A490

## Reference answer

**Derivation of the closed form and iterative realization:**
- Assuming all bits are identical ($b_0 = b_1 = \cdots = b_{N-1} = b_i$), factor out $b_i z^{-1} V_{REF}$ to obtain a finite geometric series with ratio $r = 0.5z^{-1}$:
  $$V_{out}(z) = b_i z^{-1} V_{REF}\sum_{k=0}^{N-1}(0.5z^{-1})^k = b_i z^{-1} V_{REF}\,\frac{1 - (0.5z^{-1})^N}{1 - 0.5z^{-1}}.$$
  (Equivalently, multiplying $V_{out}(z)$ by $0.5z^{-1}$ and subtracting gives $(1 - 0.5z^{-1})V_{out}(z) = b_i z^{-1}[1 - (0.5z^{-1})^N]V_{REF}$.)
- On $|z| = 1$, $|(0.5z^{-1})^N| = 2^{-N} \ll 1$ for large $N$; the omitted infinite tail starts at delay $z^{-(N+1)}$ (after the $N$-period conversion ends) and has DC sum $2^{-(N-1)}V_{REF} = \frac{1}{2}\text{ LSB}$ (since for bipolar $b_i = \pm 1$, $1\text{ LSB} = 2\cdot 2^{-(N-1)}V_{REF} = 2^{-(N-2)}V_{REF} = 4V_{REF}/2^N$). Dropping $(0.5z^{-1})^N$ yields
  $$V_{out}(z) = \frac{b_i z^{-1} V_{REF}}{1 - 0.5z^{-1}}.$$
- Treating the switched reference voltage $v_{in}(n) = b(n)V_{REF}$ as the input $V_{in}(z)$, the transfer function $H(z) = V_{out}(z)/V_{in}(z) = \dfrac{z^{-1}}{1 - 0.5z^{-1}}$ rearranges to $V_{out}(z) = z^{-1}[V_{in}(z) + 0.5\,V_{out}(z)]$, i.e., the difference equation
  $$v_{out}(n) = b(n-1)\,V_{REF} + 0.5\,v_{out}(n-1).$$
  This maps directly to [Fig. 2]: switches $A$ (bit 1) and $B$ (bit 0) apply $\pm V_{REF}$, the summer adds half of the previous output returned through the gain-$\tfrac{1}{2}$ feedback amplifier, and the sample-and-hold provides the one-period delay $z^{-1}$. Although identical bits were assumed to motivate the feedback form, the loop itself is exact for arbitrary bits: starting from $v_{out}(0) = 0$ and applying $b_{N-1}, \ldots, b_0$ serially (LSB first) produces after $N$ periods $v_{out}(N) = \sum_{i=0}^{N-1} 2^{-i} b_i V_{REF}$, identical to [Fig. 1] with zero truncation error.

**Initial zeroing in [Fig. 2]:**
Without initial zeroing, a residual voltage $v_0$ from the prior conversion is halved $N$ times and adds error $v_0 / 2^N$ (approaching $\frac{1}{2}\text{ LSB}$ for $|v_0| < 2V_{REF}$). It can be eliminated in [Fig. 2] as shown below:
- **Feedback-path SPDT switch $S_0$ (preferred, $N$ cycles total):** place an SPDT switch $S_0$ between the gain-$\tfrac{1}{2}$ feedback amplifier and the summer's bottom $+1$ input (or at the amplifier input). During the first (LSB, $b_{N-1}$) period, connect $S_0$ to `0 V` so the S/H directly acquires $b_{N-1}V_{REF} + 0$, overwriting any residual output with no extra clock period and no floating summer input; during the remaining $N-1$ periods ($b_{N-2}$ to $b_0$), switch $S_0$ back to the feedback path.
- **Internal S/H reset switch $S_{RST}$ (pre-LSB reset phase):** place a reset switch $S_{RST}$ across the hold capacitor $C_H$ inside the sample-and-hold (closed briefly with the sample switch open prior to the LSB period) so $v_{out}(0) = 0\text{ V}$ without shorting a buffered S/H output to ground. (Alternatively, add one dedicated reset period before the LSB with both summer inputs grounded — or, in a current/switched-capacitor summer, with $A$, $B$, and a series feedback switch open so zero current/charge is summed — allowing the S/H to sample $0\text{ V}$.)

![Modified block diagram of Fig. 2 showing initial-zeroing switches](/q/A490/solution-01.svg)

## Grading notes

+2: valid geometric-series (or shift-and-subtract) derivation reaching $V_{out}(z) = \dfrac{b_i z^{-1}V_{REF}}{1 - 0.5z^{-1}}$ with the dropped $(0.5z^{-1})^N$ term explained (large-$N$ / $2^{-N}$ attenuation or $N$-cycle time-domain truncation) and the difference equation / feedback loop linked to [Fig. 2], plus a workable initial-zeroing modification clearly shown in the block diagram of [Fig. 2] (e.g., an SPDT switch grounding the feedback path during the LSB period, a reset switch across the S/H hold capacitor before the LSB period, or a dedicated 0 V reset period with both summer inputs forced to 0 V / zero current). +1: correct derivation with a vague zeroing description, floating voltage-summer inputs not addressed, or no block-diagram placement shown; OR a clear, workable block-diagram zeroing modification with the algebraic derivation only asserted or missing the $(0.5z^{-1})^N$ step. 0: only one of the two required parts addressed. −2 (asserted as fact): an incorrect closed form (e.g. $1/(1 - 2z^{-1})$, wrong sign $1/(1 + 0.5z^{-1})$, or missing $z^{-1}$), a claim that no initial zeroing is needed, or a broken zeroing scheme that shorts $V_{REF}$ or resets the S/H on every clock period.
