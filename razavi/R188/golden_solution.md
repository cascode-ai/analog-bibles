# Golden Solution - R188

## Reference answer

The equal gate voltages and matched branches give equal output voltages. The resistor string carries zero current.

$$V_{out}=V_X-V_Y=0,\qquad 0\le V_{in1}=V_{in2}\le3\ \mathrm{V}.$$

![Zero differential output during the common-mode sweep](/q/R188/solution-transfer.svg)

## Grading notes

- +2: Zero differential output throughout, justified by symmetry. Comments on the common level are a bonus.
- 0: Only a single-ended output voltage is described as $V_{out}$, with no zero differential result.
- -2 (asserted as fact): A nonzero differential output that varies with the common input.
