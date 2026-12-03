# Golden solution - R194

## Reference answer

$$V_{out}=0\ \mathrm{V}\qquad(0\le V_{in1}=V_{in2}\le 3\ \mathrm{V}).$$

Matched folding branches carry equal cascode currents under equal inputs. The two equal load resistors therefore have equal voltage drops throughout the sweep.

![Differential output against common input](/q/R194/solution-vout.svg)

## Grading notes

- +2: Gives zero differential output throughout the sweep and justifies it by symmetry. A correct comment about the common output level is optional.
- 0: Describes only a single-ended output voltage as $V_{out}$ and omits the zero differential response.
- -2 (asserted as fact): Gives a nonzero differential response that varies with the common input.
