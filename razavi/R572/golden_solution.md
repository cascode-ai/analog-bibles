# Golden Solution - R572

## Reference answer

Linear-resistor model: with $\beta = \mu_nC_{ox}(W/L)_1 = 5.36\ \mathrm{mA/V^2}$ and $V_{DD} - V_{TH} = 2.3$ V ($V_{SB} = 0$, no body effect), $R_{on} = 1/[\beta(V_{DD} - V_{TH})] = 1/(5.36\ \mathrm{mA/V^2} \times 2.3\ \mathrm{V}) = 81.1$ Ω, $\tau = R_{on}C_H = 81.1$ ps, and $t = \tau\ln(3\ \mathrm{V}/1\ \mathrm{mV}) = 8.01\tau = 0.649$ ns.

Square-law model: 49 ps in saturation plus 684 ps in triode = 0.733 ns.

Comparison: the resistor model underestimates the time by ≈ 84 ps (≈ 11% relative to the square-law time). The real transistor always conducts less than the resistor. In saturation its current is capped at $\tfrac12\beta(2.3\ \mathrm{V})^2 = 14.2$ mA, whereas the resistor would draw 37 mA at 3 V. In triode its current $\beta[(V_{DD} - V_{TH})V_{out} - V_{out}^2/2]$ is below $V_{out}/R_{on}$. The two coincide only near the end ($V_{out} \ll 2(V_{DD} - V_{TH})$), where both decay with the same 81.1-ps time constant.

## Grading notes

+2: ≈ 0.65 ns (±5%) for the resistor model and ≈ 0.73 ns (±5%) for the square-law model, with the resistor model faster by ≈ 84 ps (≈ 11% relative to the square-law time, or ≈ 13% relative to the resistor time) and a sound physical explanation. +1: the resistor-model value right with only a qualitative comparison (correctly stating that the resistor model is optimistic/faster because the transistor conducts less current), or the square-law number off by a minor slip. 0: only the resistor-model value with no comparison, or with a flawed qualitative explanation that does not invert the sign of the comparison. -2 (asserted as fact): claiming the resistor model gives a longer time than the square-law model, or $\tau$ or the logarithm factor wrong by a formula error (e.g., $t = \tau$, $t = \tau\ln 3$, or using $V_{DD}$ in place of $V_{DD} - V_{TH}$ in $R_{on}$).
