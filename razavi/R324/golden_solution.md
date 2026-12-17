# Golden Solution - R324

## Reference answer

Take $C_1>0$ and first consider the stable case $0<R_1<\infty$.

1. Resistive one-port seen by $C_1$: With the main input set to zero and $C_1$ removed, the remaining network between terminals A and B contains only linear resistors and controlled sources (no independent sources and no energy-storage elements). Its port relation is therefore a frequency-independent resistance $V_X = R_1 I_{\text{rest}}$, where $R_1$ is by definition the resistance seen by $C_1$.
2. Driving-point impedance $V_X/I_X$: Applying test current $I_X$ ($I_{in}$ in Fig. 1) in parallel with $C_1$, KCL gives $I_X = C_1 s\,V_X + V_X/R_1$, so

$$\frac{V_X(s)}{I_X(s)} = R_1 \parallel \frac{1}{C_1 s} = \frac{R_1}{1 + R_1 C_1 s},$$

which has a single pole at $s_p = -1/(R_1 C_1)$, i.e. pole magnitude $\omega_p = 1/(R_1 C_1)$.
3. With independent sources zeroed, $C_1\,dV_X/dt=-V_X/R_1$, so $V_X(t)=V_X(0)e^{-t/(R_1C_1)}$. This is the only natural mode. The main transfer function retains $s_p$ if its input excites this mode and its output observes it. Otherwise the pole can cancel.

For other cases use the port conductance $G=1/R_1$. From $I_X=(G+sC_1)V_X$ we obtain $s_p=-G/C_1$. For $R_1<0$ the pole is in the right half-plane, the natural response grows, and $|s_p|=1/(|R_1|C_1)$. An open port has $G=0$, so $1/(sC_1)$ has a pole at the origin. A short clamps $V_X=0$, leaving no independent capacitor state.

## Grading notes

+2: argues that the network seen by $C_1$ (input zeroed) is purely resistive, hence $V_X/I_X = R_1\parallel 1/(C_1s)$ with pole $1/(R_1C_1)$, and justifies that the main transfer function shares this pole (natural frequency / common determinant of the circuit equations, independent of excitation point). +1: the impedance step proven, the "same pole" part only asserted. 0: just restates $\tau = R_1C_1$ without the parallel-combination argument. −2 (asserted as fact): claims the pole depends on the input source location or on the output chosen, or derives a pole $1/(R_1C_1)$ with $R_1$ computed with the main input left active (not zeroed), stated as the general rule.
