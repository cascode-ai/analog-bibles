# Golden Solution - R124

## Reference answer

For $V_C=V_Y-V_X$, the two node equations give $I_{D1}=-C_1\,dV_C/dt$ and $I_{D2}=0$. If $V_{b2}>V_{TH0}$, $M_2$ is on and $V_{DS2}=0$, so $V_X=0$ and $V_Y(0)=V_{DD}$.

- Let $U=V_{b1}-V_{TH0}>0$. For $\lambda=0$ and $U<V_{DD}$, $V_Y$ falls at $-\beta_1 U^2/(2C_1)$ until $V_Y=U$, then decays to zero in triode. The tail time constant is $C_1/(\beta_1 U)$. If $U\ge V_{DD}$, the triode decay starts immediately. Finite $\lambda$ gives a slightly curved saturation ramp.
- With $X$ clamped and $M_1$ off, $V_Y=V_{DD}$ throughout. With $M_2$ off, the initial condition specifies only $V_Y(0)-V_X(0)=V_{DD}$, and the common mode is undetermined in the ideal circuit.

![Both devices initially on, with λ = 0](/q/R124/solution-waveforms.svg)

## Grading notes

- +2 — Use KCL to obtain $I_{D2}=0$, explain the clamp with $M_2$ on, and sketch the discharge from $V_{DD}$ to zero with the correct regions for the stated biases. Allow a curved ramp with finite $\lambda$.
- +1 — Correct conducting waveforms with the clamp argument or region distinction missing.
- 0 — Correct $V_Y$ but incorrect $V_X$ for the clamped case.
- −2 — Assert discharge through $M_2$, increasing $V_Y$, or a nonzero final $V_Y$ when both transistors are on.
