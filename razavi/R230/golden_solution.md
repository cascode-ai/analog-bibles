# Golden solution - R230

## Reference answer

Let $\beta_i=(\mu C_{ox})_i(W/L)_i$. The fixed NMOS overdrive is $u=\sqrt{2I_{REF}/\beta_1}$, and the saturated branch current is $I_S=(\beta_2/\beta_1)I_{REF}$.

| Supply range | Output |
|---|---|
| $0\le V_{DD}\le |V_{THP}|=0.8\ \mathrm{V}$ | $I_{out}=0$, both PMOS devices off |
| $0.8\ \mathrm{V}<V_{DD}<V_{DD,1}$ | $I_{out}$ rises while $M_2$ is in triode |
| $V_{DD}\ge V_{DD,1}$ | $I_{out}=(\beta_4/\beta_3)I_S$, with $M_2$ saturated |

The second boundary is $V_{DD,1}=|V_{THP}|+u+\sqrt{2I_S/\beta_3}$. The rising segment meets both horizontal segments with zero slope. The plateau is visible in the requested sweep only if the boundary is at or below $3\ \mathrm{V}$.

![Output current versus supply for illustrative mirror sizes](/q/R230/solution-iout.svg)

## Grading notes

- +2: Shows zero current up to $0.8\ \mathrm{V}$, a rise with $M_2$ in triode, and the correctly scaled plateau beyond $|V_{GS3}|+(V_{GS1}-V_{THN})$. An exact formula for the rising shape is optional.
- +1: Correct onset and plateau, but the second boundary is missing or misplaced by one term, for example $|V_{GS3}|+V_{GS1}$.
- 0: Gives only the plateau as the current throughout the sweep.
- -2 (asserted as fact): Gives nonzero current at $V_{DD}=0$ or below $0.8\ \mathrm{V}$, assumes a proportional rise throughout, inverts the mirror ratios, or places onset at the $0.7\ \mathrm{V}$ NMOS threshold.
