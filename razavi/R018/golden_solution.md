# Reference answer - R018

## Reference answer


The output is the electrical source; the input is the drain. Define $\beta=\mu_nC_{ox}(W/L)$, $k=\beta R_1$, $x=V_{in}$, $y=V_{out}$, $u=3\,\mathrm V-y-V_{TH}(y)$ and $d=x-y$, with

$$V_{TH}(y)=0.7\,\mathrm V+
(0.45\,\mathrm{V^{1/2}})\left[\sqrt{0.9\,\mathrm V+y}-\sqrt{0.9\,\mathrm V}\right].$$

For the given $\lambda=0.1\,\mathrm{V^{-1}}$,

$$y=\begin{cases}k(ud-d^2/2)(1+\lambda d),&0\le d<u,\\ku^2(1+\lambda d)/2,&d\ge u>0.\end{cases}$$

The curve starts at the origin with slope $k(2.3\,\mathrm V)/[1+k(2.3\,\mathrm V)]$, turns smoothly at $x_k=3\,\mathrm V-V_{TH}(y_k)$, and has a small positive saturation slope. Its strong-device limit is $\min(x,1.965197\,\mathrm V)$; finite $k$ gives lower outputs. No unique numerical curve follows without $R_1$ and device size.

![Transfer curve](/q/R018/solution-transfer.svg)

## Grading notes

+2: correct terminals, both load equations with the given λ, continuous transition, and body-effect upper bound. +1: correct trend with body effect omitted or a minor boundary error. 0: shape without a governing equation. −2: asserts tracking to 3 V, inversion, or zero output. A finite load requires positive overdrive; do not require a zero boundary slope.
