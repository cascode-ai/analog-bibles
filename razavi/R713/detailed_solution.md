# Detailed solution - R713

**Approach:** Compute the wire's total resistance and capacitance, evaluate its own Elmore delay, and compare it with the lumped time constant set by the 500-Ω driver. Keep the line's contribution separate from the source-resistance contribution.

Use a uniform distributed RC line with capacitance to the substrate as AC ground. Take the given source impedance as a resistance $R_S=500\ \Omega$ and evaluate the far end with no additional termination load, since none is specified. The source, $R_S$, and distributed wire resistances form a series path; the wire capacitances are shunts to ground. This is an RC delay approximation, not a propagation-time or transistor model.

### Step 1 — Wire resistance and capacitance

Let $L$ and $W$ denote the wire length and width. A rectangular wire has $L/W$ squares, so its sheet resistance $R_\square$ gives $R_{wire}=R_\square L/W$. Here $L/W = 1000\ \mu\mathrm{m}/1\ \mu\mathrm{m} = 1000$:

$$R_{wire} = R_\square\frac{L}{W} = (0.04\ \Omega/\square)(1000) = 40\ \Omega .$$

Let $C_A$ be the bottom-plate capacitance per area and $c_{fr}$ the two-sided fringe capacitance per length. The capacitance of an element of length $dx$ is $(C_AW+c_{fr})dx$, hence $c=C_AW+c_{fr}$ and $C_{wire}=cL$. There is no extra factor of two: the given $c_{fr}$ already includes both edges.

Per unit length, the parallel-plate capacitance is $c_{pp} = C_AW = (7.0\ \mathrm{aF/\mu m^2})(1\ \mu\mathrm{m}) = 7.0\ \mathrm{aF/\mu m}$ and $c_{fr} = 30\ \mathrm{aF/\mu m}$:

$$c = c_{pp} + c_{fr} = 37\ \mathrm{aF/\mu m}, \qquad C_{wire} = cL = (37\ \mathrm{aF/\mu m})(1000\ \mu\mathrm{m}) = 37{,}000\ \mathrm{aF} = 37\ \mathrm{fF}.$$

For this narrow wire the fringe component (30 fF) dominates the parallel-plate part (7 fF).

### Step 2 — Delay of the wire itself (distributed RC line)

The wire's resistance and capacitance are spread uniformly along it, with $r = R_{wire}/L$ and $c = C_{wire}/L$ per unit length. To isolate the wire's contribution, first take $R_S=0$. The four-section ladder below illustrates the topology; the calculation uses the continuous-line limit, not a four-section numerical approximation.

<!-- diagram: diagram-01.cir -->

The Elmore delay sums each capacitance times the resistance between the source and it; the element $c\,dx$ at distance $x$ is charged through $r\,x$:

$$T_D = \int_0^L (r\,x)(c\,dx) = rc\int_0^L x\,dx = \frac{rcL^2}{2} = \frac12(rL)(cL) = \frac12R_{wire}C_{wire} .$$

Thus the line contribution is equivalent to the total capacitance weighted by half the wire resistance. Substituting the Step 1 results gives

$$T_D = \tfrac12(40\ \Omega)(37\times10^{-15}\ \mathrm{F}) = \tfrac12(1.48\times10^{-12}\ \mathrm{s}) = 0.74\ \mathrm{ps}.$$

Elmore delay is a first-moment measure, not a 50% crossing time. For an ideal zero-resistance driver and the same unloaded uniform line, the alternative 50% step delay is $T_{50}\approx0.38R_{wire}C_{wire}\approx0.56\ \mathrm{ps}$. This alternative does not include $R_S$ and must not be used as the total delay of the driven circuit.

### Step 3 — Lumped time constant set by the driver

If the wire resistance is neglected, all its capacitance is charged through $R_S$. The resulting first-order RC time constant is

$$\tau_{lumped} = R_SC_{wire} = (500\ \Omega)(37\times10^{-15}\ \mathrm{F}) = 18.5\times10^{-12}\ \mathrm{s} = 18.5\ \mathrm{ps}.$$

### Step 4 — Comparison

$$\frac{R_SC_{wire}}{T_D} = \frac{18.5\ \mathrm{ps}}{0.74\ \mathrm{ps}} = 25 ,$$

simply because the wire resistance is far smaller than the driver's: $R_SC/(\tfrac12RC) = 2R_S/R_{wire} = 2(500)/40 = 25$.

With the real source resistance restored, a capacitance element $c\,dx$ is reached through $R_S+rx$. Thus the same Elmore sum for the combined delay becomes

$$T_{total}=\int_0^L(R_S+rx)c\,dx=R_SC_{wire}+\tfrac12R_{wire}C_{wire}.$$

$$T_{total}=(18.5+0.74)\ \mathrm{ps}=19.24\ \mathrm{ps}\approx19.2\ \mathrm{ps}.$$

The wire contributes $0.74/18.5=4\%$ of the lumped estimate, or $0.74/19.24\approx3.85\%$ of the total Elmore delay. Thus the source charging the wire capacitance dominates. If the accepted 50% line-only metric is used instead, its comparison with the lumped time constant is $18.5/0.56\approx33$, rather than 25; the dominance conclusion is unchanged.

**Common mistake:** Ignoring the fringe capacitance. Keeping only the 7-fF bottom-plate part gives 0.14 ps and 3.5 ps, both more than five times too small.

**Common mistake:** Inverting the number of squares. Use $L/W=1000$, not $W/L=10^{-3}$.

**Common mistake:** Substituting $R_S$ for the wire resistance in $T_D$. The wire's own contribution uses 40 Ω; the source contribution is separately $R_SC_{wire}$.
