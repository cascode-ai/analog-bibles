# Golden Solution - R265

## Reference answer

Use a square-law model with $\lambda\approx0$, $V_T=0.7\,\mathrm V$ and $\beta=\mu_n C_{\rm ox}(W/L)$. Take $V_{DD}>V_T$ and $V_0>0$ with the polarity drawn. The capacitor voltage is $v_C=V_Y-V_X$. At Y, $C_1\,dv_C/dt=-I_{D1}$. At X, $R_1$ supplies both drain currents, so $(V_{DD}-V_X)/R_1=I_{D1}+I_{D2}$.

- While $M_1$ is saturated, both currents are $I_1=\beta(V_{X1}-V_T)^2/2$, where $(V_{DD}-V_{X1})/R_1=2I_1$. The initial voltages are $V_{X1}$ and $V_{X1}+V_0$ at $t=0^+$. $V_X$ stays flat and $V_Y$ decreases linearly at $-I_1/C_1$.
- At $t_1=C_1(V_0+V_T)/I_1$, $V_Y=V_{X1}-V_T$ and $M_1$ enters triode. Use $I_{D1}=\beta[(V_X-V_T)V_Y-V_Y^2/2]$. The voltages and their slopes are continuous. $V_Y$ falls toward zero while $V_X$ rises toward $V_{X0}$, given by $(V_{DD}-V_{X0})/R_1=\beta(V_{X0}-V_T)^2/2$.
- The given initial condition is the capacitor voltage. The starting values at $0^+$ suffice for the sketch because the precharge circuit and node voltages at $0^-$ are unspecified.

![Time plots of Vₓ and Vᵧ starting at 0⁺](/q/R265/solution-waveforms.svg)

## Grading notes

- +2: draws the two starting levels, the flat $V_X$ and linear $V_Y$ while $M_1$ is saturated, and the subsequent rise of $V_X$ and decay of $V_Y$ to the correct limits.
- +1: gives the linear ramp and $V_Y\to0$ but omits the recovery of $V_X$ or reads the starting values incorrectly.
- 0: gives the endpoint of $V_Y$ with an incorrect mechanism.
- −2: makes $V_Y$ rise, settle at $V_X$ or $V_{DD}$, or asserts no capacitor-current transient.
