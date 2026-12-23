# Golden Solution - R714

## Reference answer

Using a uniform distributed RC line with no additional termination load, the wire's own Elmore delay is $T_D = 0.44\ \mathrm{ps}$; the lumped driver time constant is $R_SC_{wire} = 22\ \mathrm{ps}$, exactly 50 times larger. The driver dominates.

- $R_{wire} = R_\square (L/W) = (0.04\ \Omega/\square)(1000\ \mu\mathrm{m}/2\ \mu\mathrm{m}) = 20\ \Omega$.
- $C_{wire} = (7.0\ \mathrm{aF/\mu m^2} \times 2\ \mu\mathrm{m} + 30\ \mathrm{aF/\mu m}) \times 1000\ \mu\mathrm{m} = 44\ \mathrm{fF}$ ($14\ \mathrm{fF}$ parallel-plate + $30\ \mathrm{fF}$ fringe).
- Wire's own distributed delay: $T_D = \tfrac12 R_{wire}C_{wire} = 0.44\ \mathrm{ps}$ (Elmore delay). Under a different metric—the 50% step-response delay of the line alone with an ideal zero-impedance driver—$T_{50} \approx 0.38 R_{wire}C_{wire} = 0.334\ \mathrm{ps} \approx 0.33\ \mathrm{ps}$.
- Lumped time constant: $\tau_{lumped} = R_SC_{wire} = (500\ \Omega)(44\ \mathrm{fF}) = 22\ \mathrm{ps}$. Including the wire resistance, the total source-to-end Elmore delay is $T_{total} = (R_S + R_{wire}/2)C_{wire} = 22.44\ \mathrm{ps} \approx 22.4\ \mathrm{ps}$ (wire resistance contributes only $\approx 2\%$).
- Comparison with a 1-μm-wide wire ($T_D = 0.74\ \mathrm{ps}$, $R_SC_{wire} = 18.5\ \mathrm{ps}$, $T_{total} = 19.24\ \mathrm{ps}$): doubling the width halves $R_{wire}$ ($40\ \Omega \to 20\ \Omega$) and doubles the bottom-plate capacitance ($7\ \mathrm{fF} \to 14\ \mathrm{fF}$), while the fringe capacitance stays fixed at $30\ \mathrm{fF}$. Because the fringe term does not grow, total capacitance rises by only 19% ($37\ \mathrm{fF} \to 44\ \mathrm{fF}$), so the wire's own delay drops; with a 500-Ω driver, however, the dominant $R_SC_{wire}$ increases with the added capacitance, making the overall delay longer.

## Grading notes

+2: $R_{wire} = 20\ \Omega$, $C_{wire} = 44\ \mathrm{fF}$, the lumped time constant $R_SC_{wire} = 22\ \mathrm{ps}$, and either reading of the delay through the wire—the wire's own distributed delay $\approx 0.44\ \mathrm{ps}$ ($\tfrac12 R_{wire}C_{wire}$) or $\approx 0.33\ \mathrm{ps}$ ($0.38 R_{wire}C_{wire}$), or the total source-to-end Elmore delay $(R_S + R_{wire}/2)C_{wire} = 22.44\ \mathrm{ps} \approx 22.4\ \mathrm{ps}$—all within $\pm 5\%$, with the conclusion that the wire's own contribution is negligible compared with $R_SC_{wire}$. The $50\times$ ratio ($\approx 2\%$ share) applies to $\tfrac12 RC$; the accepted $0.38 RC$ metric gives $\approx 66\times$ ($\approx 1.5\%$ of $R_SC_{wire}$) instead.

+1: one isolated numerical slip with the right method and conclusion.

0: fringe capacitance ignored ($C_{wire} = 14\ \mathrm{fF}$, giving $T_D = 0.14\ \mathrm{ps}$ and $R_SC_{wire} = 7\ \mathrm{ps}$) with the method otherwise right, or fringe capacitance doubled with the width ($C_{wire} = 74\ \mathrm{fF}$, giving $T_D = 0.74\ \mathrm{ps}$ and $R_SC_{wire} = 37\ \mathrm{ps}$), or values right without the comparison.

-2 (asserted as fact): wrong resistance formula (e.g., resistance doubling with width or using $W/L$ for the number of squares), the source resistance $R_S$ used in place of $R_{wire}$ in $T_D$, or the wire's own delay claimed comparable to or larger than $R_SC_{wire}$.
