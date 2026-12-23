# Golden Solution - A428

## Reference answer

$\mathrm{INL} = +0.5\ \mathrm{LSB}$ and $-1.0\ \mathrm{LSB}$; $\mathrm{DNL} = +0.5\ \mathrm{LSB}$ and $-1.5\ \mathrm{LSB}$; the DAC is not monotonic.

- Bit weights ($16R_0/R_{i+1}$, in $\mathrm{LSB} = V_{REF}/16$): $b_0$ is $8$, $b_1$ is $3$ (ideal $4$), $b_2$ is $2.5$ (ideal $2$), $b_3$ is $1$. Thus $v_{out} = -(8b_0 + 3b_1 + 2.5b_2 + b_3)V_{REF}/16$.
- $|v_{out}|$ in LSB for codes `0000` … `1111`: $0, 1, 2.5, 3.5, 3, 4, 5.5, 6.5, 8, 9, 10.5, 11.5, 11, 12, 13.5, 14.5$ (ideal $0 \dots 15$).
- INL ($|v_{out}|/\mathrm{LSB} - k$, where $k = 0 \dots 15$ is the decimal code): $0$ where $b_1 = b_2 = 0$; $+0.5\ \mathrm{LSB}$ where $b_1 = 0, b_2 = 1$; $-1.0\ \mathrm{LSB}$ where $b_1 = 1, b_2 = 0$; $-0.5\ \mathrm{LSB}$ where $b_1 = b_2 = 1$.
- DNL ($\text{step} - 1$): $+0.5\ \mathrm{LSB}$ at `0001→0010`, `0101→0110`, `0111→1000`, `1001→1010`, `1101→1110`; $-1.5\ \mathrm{LSB}$ at `0011→0100` and `1011→1100`, where $|v_{out}|$ falls by $0.5\ \mathrm{LSB}$, so the DAC is nonmonotonic.

![Actual 4-bit DAC staircase with bit weights 8, 3, 2.5, and 1 LSB against the ideal 4-bit staircase, showing the two falling steps at 0011→0100 and 1011→1100](/q/A428/solution-curves.svg)

## Grading notes

+2: correct transfer curve / 16 output levels against the ideal 4-bit staircase (bit weights 8, 3, 2.5, 1 LSB), INL $+0.5/-1.0\ \mathrm{LSB}$, DNL $+0.5/-1.5\ \mathrm{LSB}$, and "not monotonic". Because the DAC is inverting, INL computed from the signed output voltage, $(v_{out} - v_{ideal})/\mathrm{LSB}$, has all signs reversed ($-0.5/+1.0\ \mathrm{LSB}$); this is equivalent and earns full credit, as does $\max|\mathrm{INL}| = 1\ \mathrm{LSB}$ with a correct code-by-code profile. An endpoint-fit convention is also acceptable when stated: endpoint-fit INL is $\pm 13/15 \approx \pm 0.87\ \mathrm{LSB}$ (in ideal LSB) or $\pm 26/29 \approx \pm 0.90\ \mathrm{LSB}$ (in actual endpoint LSB $= (14.5/15)\,\mathrm{LSB}_{\mathrm{ideal}}$), with corresponding actual-LSB DNL $+16/29 \approx +0.55\ \mathrm{LSB}$ and $-44/29 \approx -1.52\ \mathrm{LSB}$. +1: one of the four INL/DNL extreme values wrong by a slip, the rest (weights, curve/levels, and monotonicity) right. 0: correct bit weights but INL/DNL mostly wrong, or values right but monotonicity wrong. −2 (asserted as fact): wrong bit weights (e.g., $R_0/R_2$ read as $16/3$), the DAC called monotonic with wrong values, or INL and DNL confused.
