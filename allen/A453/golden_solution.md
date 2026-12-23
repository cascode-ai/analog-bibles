# Golden Solution - A453

## Reference answer

Yes.

The charge amplifier produces an inverting output $v_{OUT} = -(V_{REF}/C_X)\sum_{i=0}^{N-1} b_i C_i$, with nominal binary-weighted capacitors $C_i = 2^{N-1-i}C$ ($C_0 = 2^{N-1}C$ for the MSB, $C_{N-1} = C$ for the LSB) and $C_X = 2^N C$ ($1\,\mathrm{LSB} = V_{REF}/2^N$). Because the output levels are set by binary-weighted capacitors, at major-carry transitions (worst at the MSB transition $0111\ldots1 \to 1000\ldots0$) one large capacitor replaces the sum of all smaller ones, giving an output-magnitude step of $\Delta|v_{OUT}| = (C_0 - \sum_{i=1}^{N-1} C_i)V_{REF}/C_X$. If each capacitor can deviate from its nominal value by up to $\pm\Delta C/C$ (MSB capacitor low by $\Delta C/C$, the others high by $\Delta C/C$), the worst-case DNL is $-(2^N - 1)\Delta C/C\,\mathrm{LSB}$. Whenever this is more negative than $-1\,\mathrm{LSB}$, i.e., $(2^N - 1)\Delta C/C > 1$, the step $\Delta|v_{OUT}|$ is negative and the output magnitude decreases as the code increases: the DAC is nonmonotonic. Unlike a resistor-string or thermometer-coded DAC, monotonicity is not guaranteed by the structure.

## Grading notes

+2: yes, with the mechanism (capacitor mismatch at the MSB/major-carry transition making the step negative when the DNL is below $-1\,\mathrm{LSB}$). +1: yes with a vaguer reason (mismatch can cause it) and no transition or condition. 0: an uncommitted answer that identifies mismatch as the issue. −2 (asserted as fact): no, it is always monotonic.
