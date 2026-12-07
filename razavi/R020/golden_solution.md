# Reference answer - R020

## Reference answer


The body is driven by $x=V_{in}$ and $y=V_{out}=V_{GS}=3\,\mathrm V-V_S$. With $\beta=\mu_nC_{ox}(W/L)$, $C=2I_1/\beta$, $b=3\,\mathrm V-y-x$, and $\lambda=0.1\,\mathrm{V^{-1}}$, the non-forward-biased, compliant branch satisfies

$$[y-V_{TH}(b)]^2(1+\lambda y)=C,\quad y>V_{TH}(b),\quad b\ge0,$$

where $V_{TH}(b)=0.7\,\mathrm V+\gamma[\sqrt{0.9\,\mathrm V+b}-\sqrt{0.9\,\mathrm V}]$, $\gamma=0.45\,\mathrm{V^{1/2}}$. Its overdrive is not constant. With $u=y-V_{TH}$ and $\eta=dV_{TH}/db$,

$$\frac{dy}{dx}=-\frac{\eta}{1+\eta+\lambda u/[2(1+\lambda y)]}.$$

At zero bias, $(y_0-0.7\,\mathrm V)^2(1+\lambda y_0)=C$ and $x_0=3\,\mathrm V-y_0$. For $C=0.04\,\mathrm{V^2}$, $(x_0,y_0)=(2.10836,0.89164)\,\mathrm V$. Output falls with increasing slope magnitude. Above the reachable zero-bias point a source–body junction model is needed; the drain–body junction stays non-forward-biased.

![Transfer curve](/q/R020/solution-r020.svg)

## Grading notes

 +2: correct differential output and body input, given-λ current balance, decreasing branch, zero-bias condition and compliance/junction limits. +1: correct trend but one limit or slope detail omitted. 0: mechanism only or incorrect local slope. −2: constant/increasing non-forward-biased output or gate-input interpretation.
