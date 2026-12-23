# Golden Solution - R561

## Reference answer

$\overline{V_{n,out}^2} \approx 3.20\times10^{-15}\ \mathrm{V^2/Hz}$, i.e. $\sqrt{\overline{V_{n,out}^2}} \approx 56.6\ \mathrm{nV/\sqrt{Hz}}$.
- Small-signal values: $g_{m3} = g_{m4} = \sqrt{2(38.4\ \mu\mathrm{A/V^2})(100)(50\ \mu\mathrm{A})} = 0.620\ \mathrm{mS}$, $g_{m5} = 4.45g_{m4} = 2.76\ \mathrm{mS}$. With $V_T = kT/q = 25.85\ \mathrm{mV}$ at $300\ \mathrm{K}$ and $|I_{D5}| = 4.45\times50\ \mu\mathrm{A} = 222.5\ \mu\mathrm{A}$: $Q_1$, $Q_2$ have $r = V_T/50\ \mu\mathrm{A} = 517\ \Omega$; $Q_3$ has $r_3 = V_T/222.5\ \mu\mathrm{A} = 116\ \Omega$ (using $222\ \mu\mathrm{A}$ gives the same $116\ \Omega$).
- Negative feedback ($R_1 + r > r$, loop gain $T = A_1 g_{m4} R_1 > 0$) through the ideal op amp forces $v_X = v_Y$. Let $g \equiv -g_{m4}v_g$ be the common gate-driven current of $M_3$/$M_4$, $i_3$, $i_4$ their noise currents and $v_{R1}$ the noise of $R_1$: $(g + i_3)r = (g + i_4)(R_1 + r) + v_{R1}$, so $g = [i_3r - i_4(R_1 + r) - v_{R1}]/R_1$.
- $M_5$ carries $Kg + i_5$ ($K = 4.45$): $v_{out} = (R_2 + r_3)(Kg + i_5) + v_{R2}$.
- $\overline{v_{out}^2} = (R_2 + r_3)^2\left[K^2(r/R_1)^2\overline{i_3^2} + K^2((R_1 + r)/R_1)^2\overline{i_4^2} + K^2\,4kT/R_1 + \overline{i_5^2}\right] + 4kTR_2$, with $\overline{i_{3,4}^2} = 4kT\gamma g_{m4} = 6.84\times10^{-24}\ \mathrm{A^2/Hz}$ and $\overline{i_5^2} = 4kT\gamma g_{m5} = 3.05\times10^{-23}\ \mathrm{A^2/Hz}$.
- Contributions (from unrounded intermediates): $R_1$ $38.3$, $M_4$ $37.4$, $M_3$ $12.7$, $M_5$ $11.7$, $R_2$ $5.8\ \mathrm{nV/\sqrt{Hz}}$; root-sum-square $\approx 56.6\ \mathrm{nV/\sqrt{Hz}}$. (If the bipolar resistances were ignored the result would be $\approx 44.8\ \mathrm{nV/\sqrt{Hz}} \approx 45\ \mathrm{nV/\sqrt{Hz}}$.)

## Grading notes

+2: result in $50\text{–}62\ \mathrm{nV/\sqrt{Hz}}$ (equivalently $2.5\text{–}3.8\times10^{-15}\ \mathrm{V^2/Hz}$), with the noise of $M_3$, $M_4$ and $R_1$ reaching the output through the loop and multiplied by the mirror ratio $K \approx 4.45$, and $M_5$ and $R_2$ adding directly. +1: correct loop structure with one contribution mis-weighted (other than dropping the mirror ratio $K$ on the loop-coupled terms), or the bipolar resistances dropped contrary to the question ($\approx 45\ \mathrm{nV/\sqrt{Hz}}$). 0: correct setup but an arithmetic error moving the result outside the range. −2 (asserted as fact): loop-coupled noise ($M_3$, $M_4$ and $R_1$) not multiplied by the mirror ratio, the loop ignored (PMOS gates treated as ac ground so that only $M_5$ and $R_2$ contribute, $\approx 13\ \mathrm{nV/\sqrt{Hz}}$), or a result off by more than a factor of 2 from a wrong transfer.
