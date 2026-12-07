# Golden Solution - R033

## Reference answer

Neglect parasitic capacitance at node X and use the $\lambda=0$ approximation. Define $\beta=\mu_n C_{ox}(W/L)$.

### Initial voltage and jump

Before the step, $M_1$ is off and $V_X=2\ \mathrm{V}$. The capacitor voltage stays at 2 V at the instant of the input step, so $V_X$ jumps by the full 3 V to 5 V.

### Discharge

With the gate at 3 V and $V_{TH}=0.7\ \mathrm{V}$, the overdrive is 2.3 V. For $V_X\ge 2.3\ \mathrm{V}$, $M_1$ is in saturation and $I_D=\tfrac12\beta(2.3\ \mathrm{V})^2=2.645\,\beta\,\mathrm{V^2}$. Thus $V_X$ falls linearly to 2.3 V with slope $dV_X/dt=-I_D/C_1$.

In triode $V_X$ approaches 0 V. The tail is approximately exponential, with time constant $\tau=C_1/[\beta(2.3\ \mathrm{V})]$. The X plate ends up 3 V below the input plate, so $V_{C1}=V_X-V_{in}\to-3\ \mathrm{V}$.

The plotted straight saturation segment is the $\lambda=0$ approximation. With the Table 2.1 value $\lambda=0.1\ \mathrm{V^{-1}}$, the current contains $1+\lambda V_X$, so the saturation descent is curved and enters triode earlier. The 2.3 V transition voltage and the zero final voltage are the same in both models.

![R033 example $V_X(t)$ waveform](/q/R033/solution-vx.svg)

## Grading notes

- +2: $V_X$ = 2 V before, jump to 5 V at the step, saturation discharge to 2.3 V (linear under stated $\lambda=0$, curved with the table value), then triode decay to 0 V. Times written with the voltage units left implicit (e.g., $t_1 \approx 1.02\,C_1/\beta$, meaning $1.02\ \mathrm{V^{-1}}\cdot C_1/\beta$) are fine.
- +1: jump and final value right but the two discharge phases not distinguished.
- 0: final value right but the jump missed (or jump right but end value wrong).
- −2 (asserted as fact): $V_X$ settling at 5 V, staying at 2 V, or the jump going the wrong way.
