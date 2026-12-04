# Golden Solution - R225

## Reference answer

$R_2/R_1\approx0.480$ (dimensionless).

- The saturation square law gives $V_{GS}=V_{TH}+\sqrt{2I_{out}/[\mu_nC_{ox}(W/L)]}\approx0.973\ \mathrm{V}$ at the specified current.
- The unloaded divider has $R_2$ on the ground side. Thus $R_2/(R_1+R_2)=V_{GS}/V_{DD}\approx0.324$ and $R_2/R_1=V_{GS}/(V_{DD}-V_{GS})\approx0.480$.

## Grading notes

- +2: $R_2/R_1$ between 0.47 and 0.49, using $V_{GS}\approx0.97\ \mathrm{V}$.
- +1: Correct $V_{GS}$ and divider fraction $R_2/(R_1+R_2)\approx0.324$, with a small slip in the final conversion (within ±5%).
- 0: Correct method with a computational error of more than 5%.
- -2 (if asserted as fact): Inverting the divider ratio ($R_2/R_1\approx2.1$), dropping the factor $1/2$ in the square law, or setting $V_{GS}$ equal to $V_{TH}$ or $V_{DD}$.
