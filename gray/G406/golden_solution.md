# Golden Solution - G406

## Reference answer

$A_{dm} \approx -5.000$ (exact $-300000/59999 \approx -5.00008$), $A_{cm} = 0$, $A_{dm-cm} = 0$, $A_{cm-dm} \approx +0.0167$ (exact $+1000/59999$).

- With ideal negative feedback ($a_{dm} \to -\infty \Rightarrow v_{i1} = v_{i2} = v_i$), zero op-amp input current, and $R_4 = R_3$: $v_{o1} = v_i(1 + R_3/R_1) - (R_3/R_1)v_{s1}$ and $v_{o2} = v_i(1 + R_3/R_2) - (R_3/R_2)v_{s2}$.
- Enforcing $v_{oc} = 0$ ($v_{o1} + v_{o2} = 0$) gives $v_i = \dfrac{R_3(v_{s1}/R_1 + v_{s2}/R_2)}{2 + R_3/R_1 + R_3/R_2} \approx \dfrac{4.95050v_{s1} + 5.05051v_{s2}}{12.00100}$.
- Subtracting yields $v_{od} = v_i(R_3/R_1 - R_3/R_2) - R_3(v_{s1}/R_1 - v_{s2}/R_2)$.
- CM input ($v_{s1} = v_{s2} = v_{sc}$): $v_i = \dfrac{50000}{59999}v_{sc} \approx 0.83335v_{sc}$, $v_{od} = \dfrac{2R_3(R_1 - R_2)}{2R_1R_2 + R_3(R_1 + R_2)}v_{sc} = \dfrac{1000}{59999}v_{sc} \approx +0.0167v_{sc}$. To first order, $A_{cm-dm} \approx \dfrac{R_3}{R}\dfrac{\Delta R}{R + R_3} = \dfrac{5(0.02)}{6} = \dfrac{1}{60} \approx +0.0167$, with $R = 1\ \mathrm{k\Omega}$ and $\Delta R = R_1 - R_2 = 0.02\ \mathrm{k\Omega}$.
- DM input ($v_{s1} = v_{sd}/2$, $v_{s2} = -v_{sd}/2$): $v_i = -\dfrac{250}{59999}v_{sd} \approx -0.00417v_{sd}$, $v_{od} = -\dfrac{R_3(R_1 + R_2 + 2R_3)}{2R_1R_2 + R_3(R_1 + R_2)}v_{sd} = -\dfrac{300000}{59999}v_{sd} \approx -5.00008v_{sd}$.
- Since the op amp forces $v_{oc} = 0$ for any input, $A_{cm} = A_{dm-cm} = 0$ even with the resistor mismatch.

## Grading notes

+2: $A_{dm} \approx -5$, $A_{cm} = 0$, $A_{dm-cm} = 0$, $A_{cm-dm} \approx +0.0167$ (±5%; sign must match the stated definitions). +1: all right except the sign of $A_{cm-dm}$, or a small slip in its value. 0: $A_{dm}$, $A_{cm}$, $A_{dm-cm}$ right, while $A_{cm-dm}$ is missing or nonzero but wrong (without claiming $A_{cm-dm} = 0$). −2 (asserted as fact): $A_{cm-dm} = 0$ (mismatch effect missed), nonzero $A_{cm}$ or $A_{dm-cm}$ despite $a_{cm} = 0$, or $A_{dm}$ noticeably different from −5 (e.g. −4.95).
