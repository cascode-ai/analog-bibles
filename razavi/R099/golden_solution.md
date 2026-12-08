# Golden Solution - R099

## Reference answer

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

$M_3$ is the PMOS input. Let $X$ be the voltage between the NMOS devices. Solve $I_{D1}=I_{D2}=|I_{D3}|$ with $V_{SB2}=X$. With a conducting pull-down stack, the output decreases and reaches zero when $M_3$ cuts off at $V_{in}=2.2$ V.

- With saturation headroom, the output starts near 3 V with $M_3$ in triode and drops steeply through the three-saturation interval. Find the actual $M_3$, $M_2$ and $M_1$ boundaries by imposing $V_{out}=V_{in}+0.8$ V, $V_{out}=V_{b1}-V_{TH2}(X)$ and $X=V_{b2}-0.7$ V, respectively, in KCL.
- The input estimate $2.2-(V_{b2}-0.7)\sqrt{\beta_1/\beta_3}$, in V, uses $\lambda=0$ and saturated, positively biased devices. Without headroom the steep segment can be absent. If either NMOS gate bias is at or below 0.7 V, $V_{out}=3$ V while $M_3$ is on and the node floats after its cutoff in the ideal model.

![Illustrative characteristic](/q/R099/solution-transfer.svg)

## Grading notes

+2 for identifying the input device, the equal-current equations, the headroom and cutoff conditions, and a sketch with the boundaries actually reached. A justified curve without a three-saturation interval or an explicit self-consistent zero-modulation approximation earns the same credit. +1 for the correct shape with one applicable transition or bias check missing. 0 for a trend with no region or bias reasoning. −2 for asserting a rising transfer or interchanging the input and bias devices.
