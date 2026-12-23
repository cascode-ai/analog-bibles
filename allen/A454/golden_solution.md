# Golden Solution - A454

## Reference answer

$N = 7$.

- **Worst-case DNL** occurs at the MSB transition ($0111\ldots1 \to 1000\ldots0$): $|\mathrm{DNL}|_{\max} = (2^N - 1)\,\Delta C/C\ \mathrm{LSB}$. For $N = 7$: $127 \times 0.002 = 0.254\ \mathrm{LSB} \le 0.5\ \mathrm{LSB}$; for $N = 8$: $255 \times 0.002 = 0.51\ \mathrm{LSB} > 0.5\ \mathrm{LSB}$.
- **Worst-case INL**: measured against the ideal transfer line (unadjusted for gain error), all capacitors are referred to $C_X$, so at full scale ($111\ldots1$) with every switched capacitor off by $+0.2\%$ relative to nominal, $|\mathrm{INL}_{\text{ideal}}|_{\max} = (2^N - 1)\,\Delta C/C\ \mathrm{LSB}$, giving the same limit ($N = 7$). If gain error is removed via an endpoint-fit line, a uniform shift of all switched capacitors cancels as a pure gain error and worst-case midscale endpoint INL drops to $\dfrac{2^N(2^{N-1}-1)}{2^N - 1}\,\Delta C/C \approx 2^{N-1}\Delta C/C\ \mathrm{LSB}$ ($0.127\ \mathrm{LSB}$ for $N = 7$; $0.255\ \mathrm{LSB}$ for $N = 8$), but the MSB-transition DNL still reaches $0.51\ \mathrm{LSB} > 0.5\ \mathrm{LSB}$ at $N = 8$, enforcing $N = 7$.
- The single-bit MSB INL estimate $2^{N-1}\Delta C/C \le 0.5$ alone would allow $N = 8$ ($0.256\ \mathrm{LSB}$), because it ignores the combined mismatch of all bits at the MSB transition.

## Grading notes

+2: $N = 7$ from the worst-case DNL (or unadjusted full-scale INL) $(2^N - 1)\cdot 0.002 \le 0.5$ (or the equivalent large-$N$ form $2^N\cdot 0.002 \le 0.5$), including solutions that pair endpoint-fit INL ($\approx 2^{N-1}\cdot 0.002$) with the worst-case DNL limit. +1: $N = 8$ from the single-bit or endpoint-fit INL criterion $2^{N-1}\cdot 0.002 \le 0.5$ with correct arithmetic (DNL overlooked), or $N = 8$ from a stated monotonicity criterion $(2^N - 1)\cdot 0.002 \le 1$. 0: right formula with an arithmetic slip leading to a different $N$, or $N = 7$ stated without derivation. −2 (asserted as fact): $N \ge 9$ or $N \le 6$ from a wrong formula or unsupported claim.
