# Golden solution - R192

## Reference answer

$$V_{out}=0\ \mathrm{V}\qquad(0\le V_{in1}=V_{in2}\le 3\ \mathrm{V}).$$

The two branches obey the same current balance. The plotted line is the symmetric response, including at any bias where the ideal model leaves the individual output voltages undetermined.

![Differential output against common input](/q/R192/solution-vout.svg)

## Grading notes

- +2: Gives zero differential output throughout the sweep and justifies it by symmetry. A correct comment about the common output level is optional.
- 0: Describes only a single-ended output voltage as $V_{out}$ and omits the zero differential response.
- -2 (asserted as fact): Gives a nonzero differential response that varies with the common input.
