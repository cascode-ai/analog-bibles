# Golden Solution - R596

## Reference answer

After settling, the gate voltage of $M_5$ returns essentially to its original value. The injected charge instead changes the voltage stored across $C_1$ and $C_2$, so the output CM level shifts by $\Delta V_{out,CM} = -\Delta q/(C_1 + C_2)$ ($= -\Delta q/(2C)$ for $C_1 = C_2 = C$). For an NMOS switch $\Delta q$ is negative (electrons), so the output CM rises by $|\Delta q|/(C_1 + C_2)$.

- The CM loop must keep $I_{D5} = I_{D3} + I_{D4}$, which is fixed by $V_b$, so $V_{GS5}$ (= $V_X$) cannot change in steady state.
- Charge conservation at the floating node X: $(C_1 + C_2)(\Delta V_X - \Delta V_{out,CM}) + C_{GS5}\Delta V_X = \Delta q$. With the loop, $\Delta V_{out,CM} = -A_{CM}\Delta V_X$, where $A_{CM} \approx g_{m5}(r_{O3} \parallel r_{O4})$ is the CM gain from X to the outputs. Hence $\Delta V_X = \Delta q/[(C_1 + C_2)(1 + A_{CM}) + C_{GS5}] \approx 0$ and $\Delta V_{out,CM} = -A_{CM}\Delta q/[(C_1 + C_2)(1 + A_{CM}) + C_{GS5}] \approx -\Delta q/(C_1 + C_2)$.
- Transient view: X first jumps by $\approx \Delta q/(C_1 + C_2 + C_{GS5})$ (assuming the outputs have not yet moved). The loop then moves both outputs by $-\Delta q/(C_1 + C_2)$ until X is restored.

## Grading notes

+2: final change of the $M_5$ gate voltage $\approx 0$ (restored by the CM loop, or the small residual $\Delta q/[(C_1 + C_2)(1 + A_{CM}) + C_{GS5}]$, or $\Delta q/[(C_1 + C_2)(1 + A_{CM})]$ when $C_{GS5}$ is neglected), and an output CM shift of $-\Delta q/(C_1 + C_2)$ (or the exact finite-gain form $-A_{CM}\Delta q/[(C_1 + C_2)(1 + A_{CM}) + C_{GS5}]$; i.e., magnitude $|\Delta q|/(C_1 + C_2)$ with the correct direction, opposite in sign to $\Delta q$ and upward for electrons from an NMOS switch). +1: the right output CM shift $-\Delta q/(C_1 + C_2)$ with the gate-voltage part missing or described only as the initial jump, or both steady-state results ($\Delta V_X \approx 0$ and magnitude $|\Delta q|/(C_1 + C_2)$) with a sign/direction error on $\Delta V_{out,CM}$. 0: only one of the two requested changes correct (e.g., $\Delta V_X \approx 0$ from the CM loop without finding $\Delta V_{out,CM}$), or only the initial gate jump $\Delta q/(C_1 + C_2 + C_{GS5})$ with no loop argument. -2 (asserted as fact): a permanent shift of the $M_5$ gate by $\Delta q/(C_1 + C_2)$ with the output CM unchanged, an output CM change of $\Delta q/C_{GS5}$, or a change multiplied by the loop gain.
