# Golden Solution - R304

## Reference answer

$$
\lim_{\omega\to0}\frac{V_{out}}{V_{in}}=-\frac{C_1}{C_2},\qquad
\lim_{\omega\to\infty}\frac{V_{out}}{V_{in}}=+1.
$$

Let A be the common gate of the inverter. Its total transconductance is $g_m=g_{m1}+g_{m2}$. The gate and output current balances are

$$
sC_1(V_{in}-V_A)=sC_2(V_A-V_{out})=g_mV_A .
$$

At low frequency $V_A/V_{in}\to0$, leaving the inverting capacitor ratio. At high frequency the voltage drops across both capacitors tend to zero, giving unity gain.

## Grading notes

+2: low-frequency gain $-C_1/C_2$ and high-frequency gain $+1$, with correct reasoning. Node A tends to a virtual ground at low frequency. The capacitor voltage drops vanish at high frequency with no additional output load. A full transfer function is a plus. +1: one value right and the other with a sign error (e.g., −1 at high frequency) from a slip. 0: one of the two right. -2 (asserted as fact): low-frequency gain $-(g_{m1}+g_{m2})r_O$ or infinite (feedback capacitor ignored), high-frequency gain 0 or $C_1/(C_1+C_2)$, or $M_2$ read as a load device not driven by A.

