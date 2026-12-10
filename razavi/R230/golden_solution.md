# Golden solution - R230

## Reference answer

Let $\beta_i=(\mu C_{ox})_i(W/L)_i$, with NMOS sources and bulks grounded and PMOS sources and bulks at $V_{DD}$ (zero body effect). Assume an external load keeps $M_4$ in saturation whenever it conducts ($V_{out}\le V_{DD}-|V_{ov3}|$, for example $V_{out}=0$); if that compliance limit is exceeded, $M_4$ enters triode and $I_{out}$ drops below the mirrored value.

With $\lambda=0$ (first-order square-law baseline), the fixed NMOS overdrive is $u=\sqrt{2I_{REF}/\beta_1}$ and the saturated branch current is $I_S=(\beta_2/\beta_1)I_{REF}$.

| Supply range | Output ($\lambda=0$ baseline) |
|---|---|
| $0\le V_{DD}\le |V_{THP}|=0.8\ \mathrm{V}$ | $I_{out}=0$, both PMOS devices off |
| $0.8\ \mathrm{V}<V_{DD}<V_{DD,1}$ | $I_{out}$ rises while $M_2$ is in triode |
| $V_{DD}\ge V_{DD,1}$ | $I_{out}=(\beta_4/\beta_3)I_S$, with $M_2$ saturated |

The saturation boundary is $V_{DD,1}=|V_{THP}|+u+\sqrt{2I_S/\beta_3}$. The rising segment meets both horizontal segments with zero slope. The plateau appears within $0\text{–}3\ \mathrm{V}$ only if $V_{DD,1}\le3\ \mathrm{V}$.

Including Table 2.1 channel-length modulation ($\lambda_n=0.1\ \mathrm{V}^{-1}$, $\lambda_p=0.2\ \mathrm{V}^{-1}$), both $V_{DS2}=V_{DD}-V_{SG3}$ and $V_{SD4}=V_{DD}-V_{out}$ increase with $V_{DD}$ above $V_{DD,1}$, so $I_{out}$ does not stay flat; instead it rises with a noticeable positive slope (for the plotted example with $V_{out}=0$, $V_{DD,1}\approx1.344\ \mathrm{V}$ and $I_{out}$ rises from $101.5\ \mu\mathrm{A}$ at $1.5\ \mathrm{V}$ to $142.2\ \mu\mathrm{A}$ at $3\ \mathrm{V}$).

![Output current versus supply for illustrative mirror sizes](/q/R230/solution-iout.svg)

## Grading notes

- +2: Shows zero current up to $0.8\ \mathrm{V}$, a rising segment with $M_2$ in triode, and the correctly scaled saturation region beyond $|V_{GS3}|+(V_{GS1}-V_{THN})$, either flat under $\lambda=0$ or with a positive slope above $V_{DD,1}$ when Table 2.1 $\lambda$ is included. An exact formula for the rising shape is optional. Stating the $M_4$ saturation compliance condition ($V_{out}\le V_{DD}-|V_{ov3}|$) is good practice.
- +1: Correct onset and saturation level, but the second boundary is missing or misplaced by one term, for example $|V_{GS3}|+V_{GS1}$.
- 0: Gives only the plateau as the current throughout the sweep.
- -2 (asserted as fact): Gives nonzero current at $V_{DD}=0$ or below $0.8\ \mathrm{V}$, assumes a linear/proportional rise from zero throughout the entire sweep, inverts the mirror ratios, or places onset at the $0.7\ \mathrm{V}$ NMOS threshold.
