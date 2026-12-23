# Detailed solution - R714

**Approach.** Find the wire's total resistance and capacitance (parallel-plate term, which scales with width, plus fringe term, which does not), evaluate the wire's delay as a distributed RC line, $T_D = \tfrac12R_{wire}C_{wire}$ (Elmore delay), and compare it with the lumped time constant $R_SC_{wire}$ of the 500-Ω driver.

### Step 1 — Wire resistance and capacitance

The wire has $L/W = 1000\ \mu\mathrm{m}/2\ \mu\mathrm{m} = 500$ squares, half as many as a 1-µm wire:

$$R_{wire} = R_\square\frac{L}{W} = (0.04\ \Omega/\square)(500) = 20\ \Omega .$$

Per unit length, the parallel-plate part grows with the width, $c_{pp} = (7.0\ \mathrm{aF/\mu m^2})(2\ \mu\mathrm{m}) = 14\ \mathrm{aF/\mu m}$, while the fringe (both edges) stays $c_{fr} = 30\ \mathrm{aF/\mu m}$:

$$c = 14 + 30 = 44\ \mathrm{aF/\mu m}, \qquad C_{wire} = cL = (44\ \mathrm{aF/\mu m})(1000\ \mu\mathrm{m}) = 44\ \mathrm{fF}.$$

### Step 2 — Delay of the wire itself (distributed RC line)

The wire is a distributed RC line with $r = R_{wire}/L$ and $c = C_{wire}/L$ per unit length.

<!-- diagram: diagram-01.cir -->

In the Elmore delay for the full driver-plus-wire circuit above (taking the continuum limit $N \to \infty$), the capacitance element $c\,dx$ at distance $x$ is charged through total upstream resistance $R_S + rx$. Isolating the wire's own resistance $rx$ (i.e., an ideal zero-impedance driver, $R_S = 0$) gives the wire's intrinsic distributed delay:

$$T_D = \int_0^L (rx)(c\,dx) = \frac{rcL^2}{2} = \frac12R_{wire}C_{wire} = \tfrac12(20\ \Omega)(44\times10^{-15}\ \mathrm{F}) = \tfrac12(0.88\ \mathrm{ps}) = 0.44\ \mathrm{ps}.$$

(With the 50%-of-a-step definition for the line alone under an ideal zero-impedance driver, $T_{50} \approx 0.38R_{wire}C_{wire} = 0.334\ \mathrm{ps} \approx 0.33\ \mathrm{ps}$; note that this is a 50% propagation delay rather than a time constant, and not the total delay with the 500-Ω source.)

### Step 3 — Lumped time constant of the driver

$$\tau_{lumped} = R_SC_{wire} = (500\ \Omega)(44\times10^{-15}\ \mathrm{F}) = 22\ \mathrm{ps}.$$

### Step 4 — Comparison

$$\frac{R_SC_{wire}}{T_D} = \frac{22\ \mathrm{ps}}{0.44\ \mathrm{ps}} = 50 = \frac{2R_S}{R_{wire}} = \frac{2(500)}{20}.$$

The total Elmore delay from the source to the end of the wire is

$$T_{total} = \int_0^L (R_S + rx)(c\,dx) = R_SC_{wire} + \tfrac12R_{wire}C_{wire} = 22 + 0.44 = 22.44\ \mathrm{ps} \approx 22.4\ \mathrm{ps},$$

of which the wire's own resistance accounts for only $0.44/22.44 \approx 2\%$ (and similarly, the exact 50% step-response delay of the full circuit is $\approx 15.6\ \mathrm{ps}$ vs. $\ln 2 \cdot R_SC_{wire} \approx 15.25\ \mathrm{ps}$ lumped, a $+2.3\%$ difference): the driver charging the wire capacitance sets the delay.

**Comparison with a 1-µm-wide wire** (same length and layer):

| Width | $R_{wire}$ | $C_{wire}$ | $\tfrac12R_{wire}C_{wire}$ | $R_SC_{wire}$ | Total |
|---|---|---|---|---|---|
| 1 µm | 40 Ω | 37 fF | 0.74 ps | 18.5 ps | 19.24 ps |
| 2 µm | 20 Ω | 44 fF | 0.44 ps | 22 ps | 22.44 ps |

Widening halves the resistance ($40\ \Omega \to 20\ \Omega$) and doubles the bottom-plate capacitance ($7\ \mathrm{fF} \to 14\ \mathrm{fF}$), while the fringe term stays fixed at $30\ \mathrm{fF}$. Thus total capacitance rises by only 19 % ($37\ \mathrm{fF} \to 44\ \mathrm{fF}$), so the wire's own delay falls. With a 500-Ω driver, however, the dominant $R_SC_{wire}$ *increases* with the extra capacitance, so the wider wire is slower overall. Widening pays off only when the wire resistance is large enough relative to the driver resistance (specifically, minimizing $T_{total}$ with respect to $W$ requires $R_{wire}C_{fr}/2 > R_SC_{pp}$, which for this 1,000-µm line holds only below $W_{opt} \approx 0.41\ \mu\mathrm{m}$).

### Result

- $R_{wire} = 20\ \Omega$, $C_{wire} = 14 + 30 = 44\ \mathrm{fF}$.
- Distributed wire delay $T_D = \tfrac12R_{wire}C_{wire} = 0.44\ \mathrm{ps}$ ($\approx 0.33\ \mathrm{ps}$ for the 50% step delay of the wire alone under an ideal driver).
- Lumped time constant $R_SC_{wire} = 22\ \mathrm{ps}$, **50 times larger** than $T_D$; total source-to-end Elmore delay $T_{total} = 22.44\ \mathrm{ps} \approx 22.4\ \mathrm{ps}$.

The wire's own delay is negligible; the driver dominates.

**Common mistake.** Scaling the fringe capacitance with the width (giving 60 aF/µm). The fringe comes from the two edges and is given per unit length; only the parallel-plate part doubles.

**Common mistake.** Thinking that a wider wire has more resistance, or using $W/L$ for the number of squares. A wider wire has *fewer* squares ($L/W = 500$), hence half the resistance of the 1-µm wire.

**Common mistake.** Concluding that widening the wire speeds up the signal. It reduces the small distributed term, but the dominant $R_SC_{wire}$ grows with the added capacitance.
