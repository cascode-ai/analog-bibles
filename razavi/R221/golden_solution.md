# Golden solution - R221

## Reference answer

The common-node increment is $\Delta V_P=0$ under matched, linear differential drive. In the transconductance model the identical devices at the same bias have a common $g_m$, and KCL at P gives
$$
\frac{\Delta V_P}{R_T}
=\Delta I_1+\Delta I_2
=g_m(\Delta V_{in1}+\Delta V_{in2})-2g_m\Delta V_P.
$$
The input sum is zero and $2g_m+1/R_T>0$, so the voltage across $R_T$ is unchanged.

## Grading notes

- +2: Correct KCL including $\Delta V_P/R_T$, or a correct Thévenin or superposition proof, showing $\Delta V_P=0$ with the linearity and symmetry conditions.
- +1: Correct conclusion with a minor gap, such as failing to link equal $g_m$ to the symmetric bias.
- 0: A purely verbal symmetry claim without an equation.
- -2 (asserted as fact): Claims the result fails with a resistive tail, or assumes $\Delta I_1+\Delta I_2=0$ as the starting point of the proof.
