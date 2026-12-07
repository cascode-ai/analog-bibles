# Reference answer - R029

## Reference answer


With $V_X(0)=1\,\mathrm V$ and the original lower node $V_S(0)=3\,\mathrm V$, X is the effective source. Charge moves from $C_2$ to $C_1$: $V_X$ rises, $V_S$ falls, and the figure's $I_X<0$ tends upward to zero. For $\beta=\mu_nC_{ox}(W/L)$ and the specified body effect and $\lambda=0.1\,\mathrm{V^{-1}}$,

$$I_X(0)=-(0.00682137\,\mathrm{V^2})\beta,\qquad
C_1(V_X-1\,\mathrm V)=C_2(3\,\mathrm V-V_S).$$

Let $c+V_{TH}(c)=2\,\mathrm V$, giving $c=1.09181495\,\mathrm V$. With $r=C_2/C_1$,

$$r_{crit}=\frac{c-1\,\mathrm V}{3\,\mathrm V-c}=0.04811638.$$

- $r<r_{crit}$: triode equalization at $V_X=V_S\to(1+3r)/(1+r)\,\mathrm V$.
- $r>r_{crit}$: reverse saturation until $V_X\to c$, $V_S\to3\,\mathrm V-(c-1\,\mathrm V)/r$.
- Equality: both limits coincide at $c$.

These are ideal channel-model limits, neglecting subthreshold and junction leakage. The figures use $\beta=1\,\mathrm{mA/V^2}$ and $C_1=1\,\mathrm{pF}$.

![V_X waveform](/q/R029/solution-vx.svg)

![I_X waveform](/q/R029/solution-ix.svg)

## Grading notes

+2: source/drain interchange, negative initial current with given λ, new charge conservation, rising X and correct ratio-dependent limits. +1: correct direction and mechanism but missing conservation or a branch. 0: arithmetic error with valid mechanism. −2: asserts the old positive-current discharge, a grounded source, or the old ratio boundary. Signed current increasing from a negative value toward zero is correct.
