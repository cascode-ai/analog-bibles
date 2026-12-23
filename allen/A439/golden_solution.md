# Golden Solution - A439

## Reference answer

$N = 11$.

- Low-frequency gain: $A_0 = A_{vd}(0) = 10^6/100 = 10^4$.
- Norton resistance looking from the inverting input into the ladder: $R$ in series with node 1's resistance to ground ($2R \parallel 2R = R$), giving $R_S = 2R$; the ideal current sinks act as open circuits regardless of switch state. With feedback resistor $R$, the feedback factor is $\beta = R_S/(R_S + R) = 2R/(2R + R) = 2/3$, the loop gain is $A_0\beta = 20000/3 \approx 6667$, and the relative gain error is $\varepsilon = 1/(1 + A_0\beta) = 3/20003 \approx 1.50\times10^{-4}$.
- Worst case at full scale (all ones, $v_{OUT,\mathrm{ideal}} = RI(1 - 2^{-N})$, $1\ \mathrm{LSB} = RI/2^N$): $(1 - 2^{-N})\varepsilon \le 2^{-(N+1)} \implies 2^{N+1} \le 3 + A_0\beta \approx 6670$ (equivalently $2^N \le 1 + (1 + A_0\beta)/2 \approx 3334.8$) $\implies N = 11$ (error $0.31\ \mathrm{LSB}$; $N = 12$ gives $0.61\ \mathrm{LSB}$).

## Grading notes

+2: $N = 11$ with $\beta = 2/3$ (loop gain $\approx 6.7\times10^3$) and a $0.5\text{-LSB}$ criterion at full scale. +1: correct $\beta$ and criterion with an off-by-one slip in reading the inequality. 0: $N = 12$ from a $1\text{-LSB}$ criterion with $\beta = 2/3$ stated. −2 (asserted as fact): $N = 12$ from $\beta = 1$ (ladder resistance ignored), or values from treating $10^6$ as the dc gain.
