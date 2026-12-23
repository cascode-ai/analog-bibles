# Golden Solution - A479

## Reference answer

$INL = INL(R) + INL(C) = \left(2^{M-1}\frac{\Delta R}{R} + 2^{N-1}\frac{\Delta C}{C}\right)$ LSBs
$DNL = DNL(R) + DNL(C) = \left(\frac{\Delta R}{R} + (2^{N} - 1)\frac{\Delta C}{C}\right) \approx \frac{\Delta R}{R} + 2^N\frac{\Delta C}{C}$ LSBs

Derivation:
- Capacitor array, bits $0 \ldots K-1$: largest weighting factor $2^{N-1}$ → $INL(C) = 2^{N-1}\Delta C/C$. Worst step at the MSB transition (largest capacitor biased high, all others biased low): $(2^N - 1)\Delta C/C$ (or $2^{N-1}\Delta C/C$ counting only the largest capacitor).
- Resistor string, bits $K \ldots N-1$: largest weighting factor $2^{N-K-1} = 2^{M-1}$ → $INL(R) = 2^{M-1}\Delta R/R$. Each resistor is one LSB of the whole DAC (weight $2^0$) → $DNL(R) = \Delta R/R$.
- Both INL and DNL are now dominated by the capacitors: this arrangement needs very accurate capacitors but tolerates loose resistors.

## Grading notes

+2: $\mathrm{INL} = 2^{M-1}\Delta R/R + 2^{N-1}\Delta C/C$ and $\mathrm{DNL} = \Delta R/R + (2^N - 1)\Delta C/C$ (or $\approx \Delta R/R + 2^N\Delta C/C$) in $N$-bit LSBs; a capacitor DNL term of $2^{N-1}\Delta C/C$ is also accepted when the answer explicitly applies the stated rule to the largest capacitor alone. +1: one of the four terms wrong by a factor of 2, or $M$ replaced by $K$ in $\mathrm{INL}(R)$ (giving $2^{K-1}\Delta R/R$), with the other three terms correct. 0: two of the four terms wrong, or the subDAC contributions given and clearly labeled in each subDAC's own LSBs without converting the $K$-bit capacitor terms to $N$-bit LSBs. −2 (asserted as fact): $\mathrm{INL} = 2^{N-1}(\Delta R/R + \Delta C/C)$ (resistor term overstated by $2^K$), resistor DNL asserted as $2^K\Delta R/R$ or $2^M\Delta R/R$, or unscaled $K$-bit capacitor terms (e.g. $2^{K-1}\Delta C/C$ for $\mathrm{INL}(C)$) asserted as $N$-bit LSBs.
