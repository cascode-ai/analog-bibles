# Golden Solution - R150

## Reference answer

The differential glitch amplitude is about 25 mV for a fast 3 V clock edge. With $C_{c3}=10$ fF, $C_{c2}=(1-10\%)C_{c3}=9$ fF, and $C_g=100$ fF, the two capacitive-divider jumps have the same sign and their common part cancels.

$$
\begin{aligned}
\Delta(V_X-V_Y)&=\Delta V_{CK}
\left(\frac{C_{c2}}{C_{c2}+C_g}-\frac{C_{c3}}{C_{c3}+C_g}\right)\\
&=(3\ \mathrm{V})\left(\frac{9}{109}-\frac{10}{110}\right)\approx-25\ \mathrm{mV}.
\end{aligned}
$$

This is the rising-edge result. A falling edge gives approximately $+25$ mV.

## Grading notes

- +2: 24–28 mV with an explanation of common-part cancellation. Accept 25.0 mV from the two dividers or about 27 mV from $3\ \mathrm{V}\times1\ \mathrm{fF}/110\ \mathrm{fF}$.
- +1: 30 mV from using 100 fF as the denominator, or the correct method with a slip.
- 0: Identifies the cancellation without a valid number.
- -2 (asserted as fact): Zero glitch despite the mismatch, adding the two jumps (about 0.52 V), or giving the single-ended 0.27 V as the differential glitch.
