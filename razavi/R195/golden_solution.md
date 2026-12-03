# Golden Solution - R195

## Reference answer

For a strong cross-coupled load, an increasing $V_{in1}$ takes $V_{out}$ from near $+3$ V to near $-3$ V with a regenerative jump. The initial high-left branch has $M_1$ and $M_4$ off and near-zero tail current.

The reverse sweep follows the mirror branch. In the illustrated example the two folds occur at 1.719 V and 1.281 V, giving hysteresis. The thresholds depend on sizing and bias. At a saturated symmetric bias the regeneration condition is $g_{m3}>1/r_{O1}+1/r_{O3}$.

![Calculated differential transfer and switching jumps for one latch example](/q/R195/solution-transfer.svg)

## Grading notes

- +2: Correct latch polarity and near-rail end states, initial tail-current collapse, abrupt switching, and hysteresis with sizing- and direction-dependent thresholds.
- +1: Recognizes abrupt latching but omits hysteresis or gives wrong end levels, or gives correct latching and hysteresis with reversed polarity.
- 0: Identifies negative resistance and possible instability without a definite sketch.
- -2 (asserted as fact): A smooth S-curve from ordinary diode loads or a linear amplifier with gain magnitude $g_{m1}(r_{O1}\parallel r_{O3})$. A conditional weak-feedback curve alongside the latch result is acceptable.
