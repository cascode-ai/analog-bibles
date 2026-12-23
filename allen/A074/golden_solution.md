# Golden Solution - A074

## Reference answer

$v_{out}(t_1) \approx 1.42$ V (error ≈ 0.58 V below the 2.0-V input).

- Before the falling edge $C_1$ has charged to $V_S = 2.0$ V (since $V_H - V_T = 3.977\ \mathrm{V} > 2.0$ V), so $V_{SB} = 2$ V and $V_T = 0.7 + 0.4(\sqrt{2.7} - \sqrt{0.7}) = 1.023$ V.
- $U = 5\ \mathrm{V}/10\ \mathrm{ns} = 5\times10^8$ V/s, $\beta = (110\ \mu\mathrm{A/V^2})(5) = 550\ \mu\mathrm{A/V^2}$, $C_{channel} = (5\ \mu\mathrm{m})(1\ \mu\mathrm{m})(24.7\times10^{-4}\ \mathrm{F/m^2}) = 12.35$ fF.
- (Slow-regime check: $V_{HT} = 5 - 2 - 1.023 = 1.977$ V, $\beta V_{HT}^2/(2C_L) = 3.58\times10^{10}$ V/s ≫ $U$.)
- First term: $\dfrac{5 + 6.175}{30}\sqrt{\dfrac{\pi \times 5\times10^8 \times 30\times10^{-15}}{2 \times 550\times10^{-6}}} = 0.3725 \times 0.207 = 0.077$ V.
- Second term (overlap feedthrough after M1 turns off, gate swinging from $V_S + V_T$ to 0): $\dfrac{5}{30}(2 + 1.023 - 0) = 0.504$ V.
- $V_{error} = 0.581$ V, so $v_{out}(t_1) = 2.0 - 0.581 = 1.419$ V $\approx 1.42$ V. The large error comes from the overlap capacitance (5 fF) being a sixth of $C_1$.

## Grading notes

+2: $v_{out}(t_1)$ = 1.40–1.44 V ($V_{error}$ = 0.56–0.60 V) using the body-effect threshold $V_T \approx 1.02$ V ($1.023$ V) and both terms of the given slow-regime expression. +1: correct setup (including body effect $V_T \approx 1.02$ V, $W\cdot\mathrm{CGDO} = 5$ fF, and both terms) with one isolated minor numerical or substitution slip (e.g., omitting the factor of $1/2$ on $C_{channel}$ to get $\approx 1.38$ V, or a small arithmetic slip keeping the result within about ±0.03 V of the +2 window), or deliberately using the exact post-turn-off capacitive divider $W\cdot\mathrm{CGDO}/(C_L + W\cdot\mathrm{CGDO})$ instead of the stated $W\cdot\mathrm{CGDO}/C_L$ approximation (giving $\approx 1.49$ V) with body effect and both terms otherwise right. 0: body effect ignored ($V_T = 0.7$ V, giving $v_{out} \approx 1.47$ V) with the rest right; $V_{error} \approx 0.58$ V computed correctly with body effect but not subtracted from 2.0 V to give $v_{out}$; one of the two error terms omitted (e.g., overlap feedthrough only giving $\approx 1.50$ V, or channel term only giving $\approx 1.92$ V) while the retained term and body effect are right; or correct method with a larger isolated arithmetic slip outside the +1 tolerance. −2 (asserted as fact): $v_{out}$ above 2.0 V (wrong sign of injected charge, e.g., 2.58 V); overlap capacitance taken from table defaults such as $5\ \mu\mathrm{m} \times 220$ pF/m = 1.1 fF instead of the stated 5 fF (giving $\approx 1.84$ V); high gate level $V_H$ (5 V) used in place of $V_S$ in the overlap term (giving $\approx 0.92$ V) or full gate swing $V_H - V_L$ (5 V) used in place of $V_S + V_T - V_L$ (giving $\approx 1.09$ V); fast-regime expression applied despite the slow-regime statement (giving $\approx 0.76$ V); or a value near 1.78 V, which the stated data do not produce.
