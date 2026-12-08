# Golden Solution - R098

## Reference answer

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

With $M_3$ biased on ($V_{b2}<2.2$ V), the output starts at 3 V for $V_{in}\le0.7$ V and falls once the NMOS stack draws current. Let $X$ be the $M_1$ drain voltage. Solve $I_{D1}=I_{D2}=|I_{D3}|$ with $V_{SB2}=X$.

- For the illustrated bias, the output declines slowly with $M_3$ in triode, drops steeply when all three are saturated, then falls more slowly as $M_2$ and $M_1$ enter triode.
- The finite-$\lambda$ boundaries are $V_{out}=V_{b2}+0.8$ V, $V_{out}=V_{b1}-V_{TH2}(X)$ and $X=V_{in}-0.7$ V. Solve the equal-current equations at each and check which boundaries exist. The ideal current match $0.7+(2.2-V_{b2})\sqrt{\beta_3/\beta_1}$, in V, is a $\lambda=0$ estimate with saturation headroom.
- If $M_3$ is off, the output can be pulled to zero by an on NMOS stack and can float when neither path conducts. If the stack is disabled while $M_3$ is on, the output stays at 3 V.

![Illustrative characteristic](/q/R098/solution-transfer.svg)

## Grading notes

+2 for identifying the input device, the equal-current equations, the headroom and cutoff conditions, and a sketch with the boundaries actually reached. A justified curve without a three-saturation interval or an explicit self-consistent zero-modulation approximation earns the same credit. +1 for the correct shape with one applicable transition or bias check missing. 0 for a trend with no region or bias reasoning. −2 for asserting a rising transfer or interchanging the input and bias devices.
