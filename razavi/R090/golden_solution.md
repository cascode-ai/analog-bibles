# Golden Solution - R090

## Reference answer
Use a first-order square-law model with $\beta=\mu_nC_{ox}W/L$, neglecting channel-length modulation.

- Cutoff: $V_{out}=3$ V up to $V_{in}=V_{TH0}=0.7$ V. At turn-on $I_D=0$, so $V_S=0$ and there is zero body bias.
- Saturation: $V_{in}=V_{TH}(I_DR_S)+\sqrt{2I_D/\beta}+I_DR_S$ and $V_{out}=V_{DD}-R_DI_D$. The falling curve starts with zero slope and approaches $-R_D/[(1+\eta)R_S]$ if $g_m R_S\gg1$, where $\eta=dV_{TH}/dV_S$.
- The triode boundary is $V_{out}=V_{in}-V_{TH}(V_S)$. Solve $V_{DD}-(R_D+R_S)I_D=\sqrt{2I_D/\beta}$ and insert the current into the saturation input formula. A triode segment occurs only when the resulting input is below $V_{DD}$. At equality the sweep ends at the boundary. The lower bound is $V_{DD}R_S/(R_D+R_S)$.

![Example transfer characteristic](/q/R090/solution-01.svg)

## Grading notes

- +2 for the cutoff plateau to 0.7 V, the saturation curve with source degeneration, and a check of whether the triode boundary is reached. If reached, locate it using $V_{out}=V_{in}-V_{TH}$ and describe any triode segment approaching the lower bound $V_{DD}R_S/(R_D+R_S)$. The strong-degeneration slope limit applies when $g_mR_S\gg1$.
- +1 for the correct overall curve with one applicable feature missing.
- 0 for a falling common-source curve that omits source degeneration and the output bound.
- −2 for asserting a non-inverting response, zero output with positive $R_S$, or a high gain independent of $R_S$.

