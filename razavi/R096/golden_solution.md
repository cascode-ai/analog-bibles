# Golden Solution - R096

## Reference answer

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

The normal biased circuit is non-inverting. Write $I=I_{D1}=|I_{D2}|$ and $V_S=V_{in}+IR_S$. Use $V_{b1}-V_S-V_{TH}(V_S)$ and $V_{out}-V_S$ for $M_1$, and $2.2-V_{b2}$ and $3-V_{out}$ for $M_2$ (voltages in V).

- For the illustrated bias, $M_1$ first enters saturation at $V_{out}=V_{b1}-V_{TH}(V_S)$ and $M_2$ then leaves it at $V_{out}=V_{b2}+0.8$ V. Finite $\lambda$ gives a continuous gain region between them. Without saturation overlap there may be a both-triode interval instead.
- With $M_2$ conducting, $V_{out}=3$ V after $M_1$ cuts off at $V_{in}+V_{TH}(V_{in})=V_{b1}$, if reached. If $V_{b2}\ge2.2$ V, $M_2$ is off. With zero current, $M_1$ can tie the output to $V_{in}$ while its channel is on and the output may float when both devices are off.

![Illustrative characteristic](/q/R096/solution-plot.svg)

## Grading notes

+2 for the equal-current equations, body effect, actual region boundaries and a justified sketch, including cutoff or loss of DC bias where applicable. An explicit ideal zero-modulation approximation with valid headroom earns the same credit. +1 for the correct shape with a relevant boundary missing. 0 for only the non-inverting trend. −2 for claiming an inverting response or treating the input as a gate drive.
