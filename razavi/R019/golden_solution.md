# Reference answer - R019

## Reference answer


The input is the PMOS source, the gate is at 1 V, and the well is at 3 V. With $x=V_{in}$, $y=V_{out}$, $\beta_p=\mu_pC_{ox}(W/L)$ and $k=\beta_pR_1$,

$$t(x)=0.8\,\mathrm V+(0.4\,\mathrm{V^{1/2}})[\sqrt{3.8\,\mathrm V-x}-\sqrt{0.8\,\mathrm V}],
\quad u=x-1\,\mathrm V-t(x),\quad d=x-y.$$

Output is zero through $x_{on}=1.98162\,\mathrm V$. For $u>0$, with the given $\lambda=0.2\,\mathrm{V^{-1}}$,

$$y=\begin{cases}ku^2(1+\lambda d)/2,&d\ge u,\\k(ud-d^2/2)(1+\lambda d),&0<d<u.\end{cases}$$

The curve starts with zero slope and joins triode smoothly at $y=1\,\mathrm V+t$. It enters triode before 3 V iff $k>2.016129\,\mathrm{V^{-1}}$. Examples: $k=1$ gives $y(3)=1.00699\,\mathrm V$; $k=10\,\mathrm{V^{-1}}$ gives boundary $(2.48451,1.90101)\,\mathrm V$ and $y(3)=2.75623\,\mathrm V$. Large $k$ brings the triode output closer to input from below.

![Transfer curves](/q/R019/solution-r019.svg)

## Grading notes

+2: correct PMOS polarity, body-effect turn-on, both given-λ load branches and the load-dependent triode condition. +1: correct overall transfer but omitted body effect (turn-on near 1.8 V). 0: correct turn-on but wrong conducting-region model. −2: nonzero low-input output, NMOS interpretation, or output treated as source.
