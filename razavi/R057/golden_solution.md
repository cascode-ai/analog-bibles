# Reference answer

## Reference answer

### Determined jump and general equation

The question does not give $V_Y(0^-)$, so the transistor current cannot initially be equated to $I_1$. Define $K=V_{DD}-V_Y(0^-)$, $[v]_+=\max(v,0)$ and $\beta=\mu_nC_{ox}W/L$. Floating-gate KCL and capacitor continuity give $V_X-V_Y=K$ and equal full input-step jumps at both nodes.

Let $z=V_X-V_{DD}-V_{TH}$, $I_{sat}=\beta[K-V_{TH}]_+^2/2$ and $A=I_{sat}-I_1$. With the specified $\lambda=\gamma=0$,

$$I_M=I_{sat}-\frac{\beta}{2}[z]_+^2,\qquad C_2z'=A-\frac{\beta}{2}[z]_+^2,\qquad V_Y=V_X-K.$$

This signed model includes source–drain reversal and requires current-source compliance and negligible junction current.

$V_X(0^+)=V_{DD}+V_0$, $V_Y(0^+)=V_{DD}-K+V_0$, $z_0=V_0-V_{TH}>0$; the common initial slope is $(A-\beta z_0^2/2)/C_2$.

- $A>0$: approach $z_*=\sqrt{2A/\beta}$, rising, falling or constant according as $z_0$ is below, above or equal to $z_*$.
- $A=0$: $z=z_0/[1+\beta z_0t/(2C_2)]$ falls with a $1/t$ tail.
- $A<0$: keep falling; below $z=0$ the slope is $A/C_2$ until a model boundary.

### Conditional pre-step equilibrium example

Only an added pre-step dc-equilibrium assumption gives $K=V_{TH}+\sqrt{2I_1/\beta}$ and $A=0$. Then

$$V_X=V_{DD}+V_{TH}+\frac{V_0-V_{TH}}{1+t/\tau},\quad V_Y=V_X-K,\quad\tau=\frac{2C_2}{\beta(V_0-V_{TH})}.$$

After the upward jump both fall asymptotically to $V_{DD}+V_{TH}$ and $V_{DD}-\sqrt{2I_1/\beta}$. The figures show only this conditional example with stated parameters. Unknown $K$ prevents a unique complete waveform.

![V_X](/q/R057/solution-vx.svg)

![V_Y](/q/R057/solution-vy.svg)

## Grading notes

- +2: Correct common jump, conserved $K$, general KCL/initial slope, and subsequent trend from $I_{sat}-I_1$, with model limits. Also accept a clearly stated pre-step dc-equilibrium assumption followed by correct derivation and sketches of this conditional example. Do not present its final values as uniquely implied by the question.
- +1: Correct jump and main mechanism, but incomplete initial-condition dependence or later branches.
- 0: Only the jump is correct; later claims contradict the stated initial condition or KCL.
- −2 (asserted as fact): X held fixed, opposite node motions, or discharge of $C_1$ through the gate. Do not penalize a general-initial-condition waveform merely because it differs from the equilibrium example when its KCL is correct.
