# Golden Solution - R103

## Reference answer

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

The signed source-node balance is $I_X=V_X/R_S-I_{D1}$, with $V_D=3\,\mathrm V-R_DI_{D1}$ and $V_{SB1}=V_X$. Let $u=V_b-V_X-V_{TH}(V_X)$ and $A=\beta u^2/2$.

- If $u>0$ and $V_D-V_X\ge u$, $I_{D1}=A[1+\lambda_n(3\,\mathrm V-V_X)]/(1+\lambda_nR_DA)$. Otherwise, while on, solve the triode current with $V_{DS}=3\,\mathrm V-V_X-R_DI_{D1}$. Mark the region boundary if reached.
- For $V_b>0.7$ V, $I_X$ starts at $-I_{D1}(0)$ and rises. The zero occurs at $I_{D1}=V_X/R_S$. If the cutoff root $u=0$ is in the sweep, the curve joins $V_X/R_S$ tangentially there. For $V_b\le0.7$ V all points lie on that resistor line.

![Illustrative characteristic](/q/R103/solution-01.svg)

## Grading notes

+2 for the signed KCL, body effect, the actual on-region equations and a justified sketch with the transitions reached. Give the resistor-only branch when justified and accept an explicit, self-consistent $\lambda=0$ approximation. +1 for the correct shape with one relevant transition or model effect missing. 0 for omitting an active branch. −2 for treating $V_X$ as the drain voltage or claiming that the depicted $I_X$ decreases throughout.
