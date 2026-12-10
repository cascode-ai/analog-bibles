# Golden Solution - R713

## Reference answer

Using a uniform distributed RC line with no additional termination load, the wire's own Elmore delay is 0.74 ps. The lumped source time constant is 18.5 ps, 25 times larger; the driver dominates.

Let $L$ and $W$ be the wire dimensions, $R_\square$ its sheet resistance, $C_A$ its bottom-plate capacitance per area, $c_{fr}$ its two-sided fringe capacitance per length, and $R_S=500\ \Omega$ the source resistance. Then

$$R_{wire}=R_\square L/W=40\ \Omega,\qquad C_{wire}=C_AWL+c_{fr}L=7\ \mathrm{fF}+30\ \mathrm{fF}=37\ \mathrm{fF}.$$

$$T_D=\tfrac12R_{wire}C_{wire}=0.74\ \mathrm{ps},\qquad \tau_{lumped}=R_SC_{wire}=18.5\ \mathrm{ps},\qquad \frac{\tau_{lumped}}{T_D}=25.$$

Including the source resistance, the total Elmore delay is

$$T_{total}=R_SC_{wire}+\tfrac12R_{wire}C_{wire}=19.24\ \mathrm{ps}\approx19.2\ \mathrm{ps}.$$

The wire term increases the lumped estimate by only 4%. A different metric, the 50% step delay of the line alone with an ideal zero-resistance driver, gives $T_{50}\approx0.38R_{wire}C_{wire}\approx0.56\ \mathrm{ps}$; it is not the total delay with the 500-Ω source.

## Grading notes

+2: wire delay ≈ 0.74 ps (½RC) or ≈ 0.56 ps (0.38RC), ±5%, the lumped value 18.5 ps, and the conclusion that the wire's own delay is negligible. The ≈ 25× comparison applies to ½RC; the accepted 0.38RC metric gives ≈ 33× instead.

+1: one numerical slip with the right conclusion.

0: fringe capacitance ignored (C = 7 fF, giving 0.14 ps and 3.5 ps) with the method otherwise right, or values right without the comparison.

-2 (asserted as fact): the number of squares inverted (W/L instead of L/W), the source resistance used as the wire resistance in $T_D$, or the wire delay claimed comparable to or larger than $R_SC$.
