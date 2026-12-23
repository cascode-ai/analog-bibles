# Detailed solution - A453

Monotonicity requires that increasing the digital code never reverses the direction of the output (i.e., the output magnitude $|v_{OUT}|$ never decreases, $\Delta|v_{OUT}| \ge 0$). Write the charge-transfer expression for the output, evaluate the step at the worst major-carry transition where one large capacitor replaces all smaller ones, include capacitor mismatch, and find when that step becomes negative.

### Step 1 — Output as a sum of capacitor ratios

At the start of a conversion, the reset switch across $C_X$ closes while all bit switches are connected to ground, discharging every capacitor with the op amp's inverting summing node at virtual ground ($v_- = 0$). When the reset switch opens and each bit $b_i \in \{0, 1\}$ switches $C_i$ to $V_{REF}$ ($b_i = 1$) or ground ($b_i = 0$), charge conservation at the virtual-ground node gives

$$
-\sum_{i=0}^{N-1} b_i C_i V_{REF} - C_X v_{OUT} = 0
\implies
v_{OUT} = -\frac{V_{REF}}{C_X}\sum_{i=0}^{N-1} b_i C_i.
$$

For $V_{REF} > 0$ the output is negative, with magnitude

$$
|v_{OUT}| = \frac{V_{REF}}{C_X}\sum_{i=0}^{N-1} b_i C_i,
\qquad C_i = 2^{N-1-i}C\ (\text{nominal}),
\qquad 1\,\mathrm{LSB} = \frac{C}{C_X}V_{REF} = \frac{V_{REF}}{2^N}.
$$

Each output level is set by a different combination of binary-weighted capacitors $C_i$, so mismatch among them alters individual step sizes. (Any error in $C_X$ alone scales all outputs by the same positive factor $1/C_X$, producing a pure gain error that cannot change the sign of any step.)

### Step 2 — Step at the MSB transition

At the MSB major-carry transition $0111\ldots1 \to 1000\ldots0$, the MSB capacitor $C_0$ turns on while all smaller capacitors $C_1, \ldots, C_{N-1}$ turn off, so the output-magnitude step is

$$
\Delta|v_{OUT}| = \frac{V_{REF}}{C_X}\left(C_0 - \sum_{i=1}^{N-1} C_i\right).
$$

Nominally $C_0 = 2^{N-1}C$ and $\sum_{i=1}^{N-1} C_i = (2^{N-1}-1)C$, giving $\Delta|v_{OUT}| = (C/C_X)V_{REF} = 1\,\mathrm{LSB}$. Now let each bit capacitor deviate from its nominal value by up to $\pm\Delta C/C$. In the worst case, $C_0$ is low by $\Delta C/C$ and all smaller capacitors $C_1, \ldots, C_{N-1}$ are high by $\Delta C/C$:

$$
\Delta|v_{OUT}|
= \frac{V_{REF}}{C_X}\left[2^{N-1}C\left(1-\frac{\Delta C}{C}\right) - (2^{N-1}-1)C\left(1+\frac{\Delta C}{C}\right)\right]
= \left[1 - (2^N - 1)\frac{\Delta C}{C}\right]\,\mathrm{LSB}.
$$

Thus the worst-case differential nonlinearity at the MSB transition is

$$
\mathrm{DNL} = \Delta|v_{OUT}| - 1\,\mathrm{LSB} = -(2^N - 1)\frac{\Delta C}{C}\,\mathrm{LSB}.
$$

Other major-carry transitions give smaller magnitudes; for example, $0011\ldots1 \to 0100\ldots0$ gives $\mathrm{DNL} = -(2^{N-1} - 1)\frac{\Delta C}{C}\,\mathrm{LSB}$.

### Step 3 — Condition for nonmonotonicity

The step becomes negative ($\Delta|v_{OUT}| < 0$, i.e., the output magnitude decreases when the code increases) whenever

$$
(2^N - 1)\frac{\Delta C}{C} > 1 \quad (\mathrm{DNL} < -1\,\mathrm{LSB}).
$$

This sign-reversal condition $C_0 < \sum_{i=1}^{N-1} C_i$ depends only on the matching within the binary-weighted capacitor array and is independent of $C_X$. For example, with $0.2\%$ capacitor matching ($\Delta C/C = 0.002$), $N = 8$ remains monotonic ($255 \times 0.002 = 0.51 < 1$), whereas nonmonotonicity can occur for $N \ge 9$ ($511 \times 0.002 = 1.022 > 1$, giving $\Delta|v_{OUT}| = -0.022\,\mathrm{LSB}$).

**Yes**, the DAC can be nonmonotonic. Its levels are formed by binary-weighted components, so monotonicity is not guaranteed by the structure (as it is in a resistor-string or thermometer-coded DAC); worst-case monotonicity ($\Delta|v_{OUT}| \ge 0$) is guaranteed only if $(2^N - 1)\Delta C/C \le 1$ (and strictly positive steps require $(2^N - 1)\Delta C/C < 1$).
