# Golden Solution - R344

## Reference answer

$$\overline{V_{n,in}^2} = \frac{4kT\left(\gamma g_m + \dfrac{1}{R_D} + \dfrac{1}{R_1}\right)}{\left(g_m + \dfrac{1}{R_1}\right)^2},\qquad \overline{I_{n,in}^2} = \frac{4kT}{R_D}$$

- Voltage (input shorted): $R_1$ connects the output to ac ground, in parallel with $R_D$. The short-circuit output noise current has PSD $\overline{I_{n1}^2} + \overline{I_{nD}^2} + \overline{I_{n,R1}^2} = 4kT(\gamma g_m + 1/R_D + 1/R_1)$. For the signal, driving the source with $v_{in}$ produces a short-circuit output current $(g_m + 1/R_1)v_{in}$ (voltage gain $A_v = (g_m + 1/R_1)(R_D\parallel R_1)$). Dividing the noise PSD by $(g_m + 1/R_1)^2$ (equivalently $\overline{V_{n,out}^2}|_{\mathrm{short}}/A_v^2$) gives $\overline{V_{n,in}^2}$.
- Current (input open): the source node connects only to $M_1$ and $R_1$, so the total current through $M_1$ and $R_1$ together is zero; $M_1$'s and $R_1$'s noise only circulate in that loop. The output noise PSD is $4kTR_D$, and an input current $i_{in}$ flows through $M_1$/$R_1$ into $R_D$ (transimpedance $R_T = R_D$), so $\overline{I_{n,in}^2} = 4kT/R_D$.

## Grading notes

+2: both results (any equivalent form). +1: voltage expression with a minor slip (e.g., $1/R_1$ missing in the numerator or denominator but not both) while the current is right. 0: one quantity fully right and the other wrong. An error confined to one quantity caps the score here, e.g., $M_1$'s or $R_1$'s noise kept in the input-referred current (such as quoting the input-shorted source current, or the short-circuit output noise current PSD $4kT(\gamma g_m + 1/R_D + 1/R_1)$) with the voltage right; or $R_1$ ignored ($A_v = g_mR_D$) or misread as a gate or series-input resistor in the voltage while keeping the right $\overline{I_{n,in}^2} = 4kT/R_D$. -2 (asserted as fact): both quantities wrong, e.g., misreading the circuit as a common-source stage with source degeneration $R_1$ ($\overline{I_{n,in}^2} = 0$), placing $R_1$ from source to ground so that both $\overline{V_{n,in}^2}$ and $\overline{I_{n,in}^2}$ change, or combining a wrong voltage expression with $M_1$/$R_1$ noise kept in the current.
