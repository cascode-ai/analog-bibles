# Golden Solution - R125

## Reference answer

The capacitor’s negative plate is held at $V_{b1}$, so $V_Y(0)=V_{b1}+V_{DD}$. The series current satisfies $C_1\,dV_Y/dt=-I$ and $I_{D1}=I_{D2}$. With both devices on, $V_X,V_Y\to0$ and the marked capacitor voltage tends to $-V_{b1}$.

- For $\lambda=0$, $M_1$ starts saturated, so the current balance gives constant $V_X$ and a linear fall of $V_Y$. $M_1$ enters triode when $V_Y=V_{b1}-V_{TH1}(V_X)$ and $V_X$ then falls.
- If $M_2$ starts saturated, the linear ramp continues until $V_X=V_{b2}-V_{TH0}$. If $M_2$ starts in triode, the ramp curves as soon as $M_1$ enters triode. With both in triode, the voltages decay toward zero with an exponential tail.
- With finite $\lambda$, $V_X$ can fall from the start and the initial ramp can curve. If either gate bias is at or below $V_{TH0}$, the ideal discharge path is open, so $V_Y$ holds its initial value.

![Both devices initially on, with λ = 0 and two initial regions for M2](/q/R125/solution-waveforms.svg)

## Grading notes

- +2 — Correct initial voltage, region-dependent discharge and final voltages, including the marked capacitor voltage. Accept either initial region of $M_2$ with the corresponding conditions, or a finite-$\lambda$ sketch with appropriate curvature.
- +1 — Correct overall discharge with a missed bias offset or region transition.
- 0 — Correct final state with incorrect waveform shapes.
- −2 — Assert a nonzero $V_Y$ limit in the conducting case, ground the capacitor’s negative plate, or make $V_X$ rise during the discharge.
