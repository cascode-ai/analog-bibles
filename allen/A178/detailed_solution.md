# Detailed solution - A178

An output stays within the all-saturated range as long as every transistor between it and a supply rail keeps $|V_{DS}|\ge V_{dsat}$. With each cascode gate biased at the extreme that places the transistor on its rail side at the edge of saturation (maximum $V_{BP2}$ for a p-channel cascode, minimum $V_{BN2}$ for an n-channel cascode), every device in the stack between the output and the rail costs its own saturation voltage. Compute the saturation voltages from the bias currents, add them up for each circuit, and compare.

### Step 1 — Saturation voltages

In the square-law model a saturated transistor needs $|V_{DS}|\ge V_{dsat}=\sqrt{2I_D/[K'(W/L)]}$. With equal $W/L$ and $K'_N=2K'_P$:

$$
V_{dsat,P}=\sqrt{\frac{2I}{K'_P(W/L)}}=\sqrt2\,V_{dsat,N},\qquad V_{dsat}(2I)=\sqrt2\,V_{dsat}(I),
$$

where $V_{dsat,N}$ and $V_{dsat,P}$ refer to devices at current $I$. The input transistors of Circuits 5 and 6 carry $2I$, so they need $\sqrt2$ times the saturation voltage of a device of the same type at $I$.

### Step 2 — Device stacks above and below the output

Reading the figure, the transistors between the output and each rail, and the resulting limits, are:

| Circuit | Above the output | $v_o(\max)$ | Below the output | $v_o(\min)$ |
|---|---|---|---|---|
| 1 | p source | $V_{DD}-V_{dsat,P}$ | n cascode, n input | $2V_{dsat,N}$ |
| 2 | p input, p cascode | $V_{DD}-2V_{dsat,P}$ | n sink | $V_{dsat,N}$ |
| 3 | p source, p cascode | $V_{DD}-2V_{dsat,P}$ | n cascode, n input | $2V_{dsat,N}$ |
| 4 | p input, p cascode | $V_{DD}-2V_{dsat,P}$ | n cascode, n sink | $2V_{dsat,N}$ |
| 5 | p source | $V_{DD}-V_{dsat,P}$ | n cascode, n input at $2I$ | $(1+\sqrt2)V_{dsat,N}$ |
| 6 | p input at $2I$, p cascode | $V_{DD}-(1+\sqrt2)V_{dsat,P}$ | n sink | $V_{dsat,N}$ |

For example, in Circuit 6 the p input carries $2I$ and requires $V_{DD}-V_{S,\text{cas}}\ge\sqrt2\,V_{dsat,P}$, while the p cascode carries $I$ and requires $V_{S,\text{cas}}-v_o\ge V_{dsat,P}$, giving $v_o(\max)=V_{DD}-(1+\sqrt2)V_{dsat,P}$. Similarly, in Circuit 5 the n input carries $2I$ and needs $\sqrt2\,V_{dsat,N}$ while the n cascode needs $V_{dsat,N}$, giving $v_o(\min)=(1+\sqrt2)V_{dsat,N}$. In Circuits 5 and 6 the extra bias current source (or sink) connects to the cascode's source node rather than the output, so it does not add to the stack at the output (in Circuit 6 the extra n-channel sink only requires $V_{S,\text{cas}}\ge V_{dsat,N}$, which is automatically met whenever $v_o(\max)\ge v_o(\min)$ since $V_{S,\text{cas}}=v_o(\max)+V_{dsat,P}>v_o(\max)\ge V_{dsat,N}$).

### Step 3 — Lowest $v_o(\max)$

For any circuit with a p-channel cascode carrying $I$ above the output (Circuits 2, 3, 4 and 6), the cascode's source-gate voltage is $V_{SG,\text{cas}}=|V_{TP}|+V_{dsat,P}$, fixing its source at $V_{S,\text{cas}}=V_{BP2}+|V_{TP}|+V_{dsat,P}$. Keeping the cascode saturated requires $V_{S,\text{cas}}-v_o\ge V_{dsat,P}$, i.e., $v_o\le V_{BP2}+|V_{TP}|$, while keeping the upper p-channel device saturated requires $V_{DD}-V_{S,\text{cas}}\ge V_{dsat,\text{upper}}$, i.e.,

$$
V_{BP2}\le V_{DD}-|V_{TP}|-V_{dsat,P}-V_{dsat,\text{upper}}.
$$

Circuits 2, 3, 4 and 6 each have two p-channel devices above the output, so they are lower than Circuits 1 and 5 ($v_o(\max)=V_{DD}-V_{dsat,P}$). Among the four, Circuit 6's p input carries $2I$ and needs $V_{dsat,\text{upper}}=\sqrt2\,V_{dsat,P}$ instead of $V_{dsat,P}$:

$$
V_{DD}-(1+\sqrt2)V_{dsat,P}\approx V_{DD}-2.41\,V_{dsat,P}<V_{DD}-2V_{dsat,P}.
$$

**Circuit 6 has the lowest $v_o(\max)$**, $V_{DD}-(1+\sqrt2)V_{dsat,P}$.

This uses the usual convention that each circuit's cascode gate is set on its own at the maximum that keeps the transistor above it saturated. If the drawn $V_{BP2}$ line is taken literally as one voltage shared by all circuits, it must satisfy Circuit 6, $V_{BP2}\le V_{DD}-|V_{TP}|-(1+\sqrt2)V_{dsat,P}$; then Circuits 2, 3, 4 and 6 all tie at $v_o(\max)=V_{BP2}+|V_{TP}|\le V_{DD}-(1+\sqrt2)V_{dsat,P}$, with equality at the maximum allowable $V_{BP2}$.
