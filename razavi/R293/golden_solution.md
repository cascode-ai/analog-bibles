# Golden Solution - R293

## Reference answer

$$
Z_{in}=\frac{1}{sC_1}+\frac{1}{g_m}.
$$

The gate draws no signal current, so the test current $I_x$ passes through $C_1$ and $C_2$ into the drain. The ideal $I_1$ is open in the small-signal model and $\lambda=0$, so drain KCL gives $I_x=g_m V_A$, where $V_A$ is the gate voltage. Add the drop $I_x/(sC_1)$ to $V_A$ to find the port voltage.

## Grading notes

+2: $Z_{in} = 1/(C_1s) + 1/g_m$ with the KCL argument that the current through $C_2$ must equal $g_mV_A$. +1: correct result with a sketchy justification, or the impedance at node A ($1/g_m$) right but $C_1$ forgotten in the final sum. 0: method right (KCL at A and D) with an algebra slip. -2 (asserted as fact): a result containing $C_2$ (e.g., Miller $C_2(1 + A)$ with a finite gain, or $1/(C_1s) + 1/(C_2s)$), or $Z_{in}$ purely capacitive.
