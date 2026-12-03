# Golden solution - R182

## Reference answer

$$V_{out}=V_X-V_Y=0\ \mathrm{V}\qquad (0\le V_{in1}=V_{in2}\le 3\ \mathrm{V}).$$

Equal inputs and matched branches give equal output voltages, so there is no current through $R_1$. The plot is a horizontal line at zero.

![Zero differential output over the equal-input sweep](/q/R182/solution-vout.svg)

## Grading notes

- +2: Zero differential output throughout, justified by symmetry. A correct comment on the common output level is optional. In cutoff, any common level between $2.2\ \mathrm{V}$ and $V_{DD}$ is consistent with the ideal square-law model.
- 0: Correctly describes only a single-ended node voltage and labels it $V_{out}$, without stating that the differential output is zero.
- -2 (asserted as fact): Gives a nonzero differential output that varies with the common input, for example an S-curve or a ramp.
