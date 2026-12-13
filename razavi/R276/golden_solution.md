# Golden Solution - R276

## Reference answer

Since $C_1$ connects X ($+$) to Y ($-$) with $v_C(0^+)=V_X(0^+)-V_Y(0^+)=V_{DD}$, in the matched channel model with body-junction currents ignored the PMOS drain currents $J_3,J_4$ into X and Y satisfy $J_3+J_4=I_{SS}$. With both PMOS devices saturated, $J_3\approx I_{SS}/2$ keeps X near the mirror voltage $V_X\approx V_{DD}-|V_{Tp}|-\sqrt{I_{SS}/\beta_p}$ ($\beta_p=\mu_p C_{ox}(W/L)_{3,4}$), while initially $V_Y(0^+)=V_X(0^+)-V_{DD}$. In the illustrated case Y starts below the common source P, so $M_2$ conducts in reverse. Y rises, crosses P, passes through forward triode and enters saturation at $V_Y=1.5\ \mathrm V-V_{Tn}(V_P)$. At finite $\lambda$, X falls slightly as $C_1$ discharges and both voltages converge to the same balanced bias. The tail time constant is $\tau=2C_1(r_{O2}\parallel r_{O4})$ near equilibrium.

A grounded body can inject current at negative Y. The illustrated startup is for the junction-free model. The physical early waveform depends on junctions and precharge.

![Transient voltages at X and Y](/q/R276/solution-waveforms.svg)

## Grading notes

+2: Sketch X near the mirror voltage and Y starting one supply voltage lower in the junction-free case, then rising through the model's transitions to X with finite output conductance. Accept a junction-limited startup if its assumptions and capacitor constraint are shown. +1: Correct initial and final relationship with an incomplete transition. 0: Gives only an isolated bias condition. −2: Treats the whole transient as fixed Y or uses an incompatible capacitor polarity.
