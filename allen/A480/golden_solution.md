# Golden Solution - A480

## Reference answer

Charge-scaling MSBs with voltage-scaling LSBs, $N = 9$; e.g. $M = 7$ (charge) and $K = 2$ (voltage), which gives $\mathrm{INL} = 0.276\ \mathrm{LSB} \approx 0.28\ \mathrm{LSB}$ and $\mathrm{DNL} = 0.521\ \mathrm{LSB} \approx 0.52\ \mathrm{LSB}$. Any hybrid split with $1 \le K \le 7$ and $M = 9 - K$ (i.e. $2 \le M \le 8$) also meets both specs; the voltage-MSB/charge-LSB combination reaches at most $N = 7$.

Derivation:
- Charge MSB / voltage LSB: $\mathrm{DNL} = 0.01 + (2^N - 1)(0.001) \le 1 \implies 2^N \le 991 \implies N \le 9$ ($N = 9$: $0.521$ LSB; $N = 10$: $1.033$ LSB, fails). At $N = 9$, $\mathrm{INL} = 2^{K-1}(0.01) + 2^{8}(0.001) = 0.256 + 0.01\cdot 2^{K-1} \le 1 \implies 2^{K-1} \le 74.4 \implies K \le 7$ ($K = 7$: $0.896$ LSB; $K = 8$: $1.536$ LSB, fails). Requiring $M \ge 1$ and $K \ge 1$ gives $1 \le K \le 7$ and $2 \le M \le 8$. With $M = 7$, $K = 2$: $\mathrm{INL} = 0.02 + 0.256 = 0.276$ LSB, $\mathrm{DNL} = 0.521$ LSB (4 resistors, capacitor spread $2^6 = 64$).
- Voltage MSB / charge LSB: $\mathrm{INL} = 2^{N-1}(0.01) + 2^{K-1}(0.001) > 2^{N-1}(0.01) \implies 2^{N-1} < 100 \implies N \le 7$ ($N = 8$: resistor term alone is $1.28$ LSB, total $\mathrm{INL} \ge 1.281$ LSB; $N = 7$: $\mathrm{INL} = 0.64 + 2^{K-1}(0.001) \le 0.672$ LSB for $K \le 6$); $\mathrm{DNL} = 2^K(0.011) - 0.001 \le 1 \implies 2^K \le 91 \implies K \le 6$ ($K = 6$: $0.703$ LSB). So at most 7 bits, with any split $1 \le M \le 6$ and $K = 7 - M$.
- The charge-MSB / voltage-LSB DAC is therefore the better choice: 9 bits.

## Grading notes

+2: charge MSB / voltage LSB, $N = 9$, with a valid split ($1 \le K \le 7$, $M = 9 - K$, i.e. $2 \le M \le 8$, e.g. $M = 7$, $K = 2$) and a check showing that the voltage-MSB / charge-LSB option is limited to at most 7 bits ($N \le 7$). +1: correct type and $N = 9$, with the split not justified or the comparison with the other type missing. 0: correct type, but $N$ off by one through a slip (e.g. $N = 8$ from a loose bound) with otherwise correct reasoning. −2 (asserted as fact): voltage MSB / charge LSB chosen as best, $N \ge 10$, or a split violating the INL bound (e.g. $M = 1$, $K = 8$) presented as valid.
