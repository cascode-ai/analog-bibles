# Golden Solution - R308

## Reference answer

With $V_{in}=V_{G1}-V_{G2}$ and $s=j\omega$, the ideal small-signal circuit gives

$$\frac{V_{out}}{V_{in}}=\frac{g_{m1}}{2sC_1}.$$

The gain magnitude diverges as $\omega\to0$ and goes to zero as $\omega\to\infty$. At exact DC the ideal circuit has no finite forced output for nonzero differential input.

The ideal tail and matched NMOS pair give $i_1=-i_2=g_{m1}V_{in}/2$, with drain-to-source currents taken as positive. The matched PMOS pair supplies $-g_{m3}V_A$ to each drain node, with A the mirror gate and drain node of $M_3$. Adding the KCL equations at A and the output cancels the capacitor currents and gives $-2g_{m3}V_A=0$. KCL at A then gives $sC_1 V_{out}=i_1$. In the high-frequency short-circuit limit, the two NMOS signal currents cancel at the merged node.

## Grading notes

- +2 for a diverging low-frequency gain magnitude and a zero high-frequency gain, with the ideal mirror-load reasoning at low frequency and cancellation at the node shorted by $C_1$ at high frequency. The integrator form is a plus.
- +1 for both correct limits with only qualitative reasoning.
- 0 if one limit is correct, for example a diverging low-frequency gain but a claimed high-frequency gain of $g_{m1}/(2g_{m3})$.
- −2 for asserting a finite low-frequency gain under $\lambda=0$ such as $g_{m1}/g_{m3}$, asserting $g_{m1}/g_{m3}$ or $1/2$ at high frequency, or reading $M_3$ as a current source with fixed gate bias.
