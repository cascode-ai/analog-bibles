# Golden Solution - R100

## Reference answer

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

The output is the source of $M_2$. Let $D$ be its drain voltage. Solve $I_{D1}(V_{out})=I_{D2}(D,V_{out})=|I_{D3}(D,V_{in})|$ with $V_{SB2}=V_{out}$.

- With the illustrated bias, $M_2$ follows its fixed gate bias at low input, giving a nearly flat output. The output falls steeply as $M_3$ limits the current and $M_2$ loses drain headroom. With finite $\lambda$ this fall is continuous.
- Mark whichever boundaries are reached: $D=V_{in}+0.8$ V, $D=V_{b1}-V_{TH2}(V_{out})$, $V_{out}=V_{b2}-0.7$ V and $V_{in}=2.2$ V (PMOS cutoff).
- $M_1$ must provide a pull-down for the output to settle to 0 V after PMOS cutoff. If $V_{b2}\le0.7$ V, the output can float. If $V_{b1}\le0.7$ V but $M_1$ is on, the output stays at zero.

![Illustrative characteristic](/q/R100/solution-transfer.svg)

## Grading notes

+2 for the source-output topology, equal-current equations, the actual boundaries and a justified sketch including the cutoff behavior. Accept an explicitly ideal flat or vertical segment when the $\lambda=0$ model and headroom support it. +1 for the correct shape with one applicable transition or bias check missing. 0 for a trend with no follower or region reasoning. −2 for asserting positive gain or using the drain of $M_2$ as the output.
