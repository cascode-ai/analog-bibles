# Golden solution - R186

## Reference answer

$$V_{out}=V_X-V_Y=0\ \mathrm{V}\qquad (0\le V_{in1}=V_{in2}\le 3\ \mathrm{V}).$$

Equal inputs with matched branches give $V_X=V_Y$, and $R_1$ carries no current. The node equations enforce this even when the shared DC output level is undetermined.

![Zero differential output over the equal-input sweep](/q/R186/solution-vout.svg)

## Grading notes

- +2: Gives the zero differential output over the sweep and explains it by symmetry. A correct comment on the common output level is optional.
- 0: Describes only the voltage at one output node and identifies it as $V_{out}$, without giving the zero differential response.
- -2 (asserted as fact): Predicts a nonzero differential response that varies with the common input.
