# Golden Solution - R195

## Reference answer

Take $V_{out}=V_X-V_Y$ (left drain minus right drain) and adopt the complementary differential sweep $V_{in2}=V_{DD}-V_{in1}$. For a strong cross-coupled load, an increasing $V_{in1}$ takes $V_{out}$ from near $+V_{DD}$ to near $-V_{DD}$ with a regenerative jump (choosing $V_{out}=V_Y-V_X$ mirrors the curve). The initial high-left branch has $M_1$ and $M_4$ off and near-zero tail current.

The reverse sweep follows the mirror branch. In the illustrated $V_{DD}=3\ \mathrm{V}$ complementary-sweep example ($V_{in2}=3\ \mathrm{V}-V_{in1}$, $\lambda=\gamma=0$), the two folds occur at 1.719 V and 1.281 V, giving hysteresis. The thresholds depend on sizing and bias. At a saturated symmetric bias the regeneration condition is $g_{m3}>1/r_{O1}+1/r_{O3}$.

![Calculated differential transfer and switching jumps for one latch example](/q/R195/solution-transfer.svg)

## Grading notes

- +2: Correct physical latch states and near-rail end levels ($\pm V_{DD}$) for $V_{out}=V_X-V_Y$ (or the mirrored curve if $V_{out}=V_Y-V_X$ is explicitly stated), initial tail-current collapse, abrupt switching, and hysteresis with sizing- and direction-dependent thresholds.
- +1: Recognizes abrupt latching but omits hysteresis, gives wrong end levels, or misidentifies which physical side is high on the initial branch.
- 0: Identifies negative resistance and possible instability without a definite sketch.
- -2 (asserted as fact): A smooth S-curve from ordinary diode loads or a linear amplifier with gain magnitude $g_{m1}(r_{O1}\parallel r_{O3})$. A conditional weak-feedback curve alongside the latch result is acceptable.
