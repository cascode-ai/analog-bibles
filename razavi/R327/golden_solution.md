# Golden Solution - R327

## Reference answer

Setting $C_{GD} = 0$ gives $\xi = C_{GS}C_{DB}$, numerator $-g_mR_D$, and denominator $R_SR_DC_{GS}C_{DB}s^2 + (R_SC_{GS} + R_DC_{DB})s + 1 = (1 + R_SC_{GS}s)(1 + R_DC_{DB}s)$. Hence

$$\frac{V_{out}}{V_{in}}(s) = \frac{1}{1 + R_SC_{GS}s}\cdot\frac{-g_mR_D}{1 + R_DC_{DB}s}.$$

- First factor ($V_X/V_{in}$): gate node $X$ sees only $R_S$ to $V_{in}$ and $C_{GS}$ to ground, giving the input-node pole $\omega_{p,\mathrm{in}} = 1/(R_SC_{GS})$.
- Second factor ($V_{out}/V_X$): drain current $g_mV_X$ drives $R_D \parallel (1/sC_{DB})$ ($\lambda = 0$), giving the output-node pole $\omega_{p,\mathrm{out}} = 1/(R_DC_{DB})$.
- Setting $C_{GD}=0$ removes reverse loading and capacitive feedforward, sending the right-half-plane zero to infinity. The controlled source $g_mV_X$ still drives the output in one direction, so the two node responses multiply exactly.

## Grading notes

+2: substitution $C_{GD} = 0$, factorization of the denominator into $(1 + R_SC_{GS}s)(1 + R_DC_{DB}s)$, and identification of each factor with the input-node and output-node poles (no reverse loading or capacitive feedforward, with forward drive through $g_mV_X$). +1: correct factorization without interpreting the factors, or the interpretation with the algebra only asserted. 0: substitution done but the factorization not shown. −2 (asserted as fact): factors with mixed time constants (e.g., $R_SC_{DB}$), a remaining zero, or a claim that the result does not factor.
