# Detailed solution - A042

With uniform oxide thickness and fringing fields neglected, each capacitance is proportional to the area of its square top plate. Modeling the $0.05\ \mu\mathrm{m}$ edge variation as a tolerance $|\delta| \le 0.05\ \mu\mathrm{m}$ on each square's side length $d$, the worst-case mismatch between two equal capacitors occurs when one plate is at its maximum side length and the other is at its minimum; requiring their capacitance ratio to stay within $0.1\%$ determines $d$.

### Step 1 — Capacitance of a square plate

For a drawn side length $d$ and a side-length error $\delta$ satisfying $|\delta| \le 0.05\ \mu\mathrm{m}$,

$$
C = C_{\mathrm{area}}\,(d + \delta)^2,
$$

where $C_{\mathrm{area}}$ is the uniform capacitance per unit area shared by both capacitors.

### Step 2 — Worst-case pair mismatch condition

When the two plates deviate independently in opposite directions, one capacitor has side $d + 0.05\ \mu\mathrm{m}$ and the other has side $d - 0.05\ \mu\mathrm{m}$. Matching the two capacitors to $0.1\%$ requires

$$
\frac{C_1}{C_2} = \left(\frac{d + 0.05\ \mu\mathrm{m}}{d - 0.05\ \mu\mathrm{m}}\right)^2 \le 1.001
\quad\Rightarrow\quad
\frac{d + 0.05\ \mu\mathrm{m}}{d - 0.05\ \mu\mathrm{m}} \le \sqrt{1.001} \approx 1.0005.
$$

### Step 3 — Solve for the side length

Solving the linear inequality for $d$ gives

$$
d \ge \frac{(0.05\ \mu\mathrm{m})(1 + 1.0005)}{1.0005 - 1} = 200.1\ \mu\mathrm{m}.
$$

A first-order small-error expansion confirms the same result directly: each square capacitor has a fractional area deviation up to $2\delta/d$, and opposite deviations of two capacitors add in the worst case, so

$$
\frac{\Delta C}{C} \approx \frac{4\delta}{d} = \frac{0.20\ \mu\mathrm{m}}{d} \le 0.001
\quad\Rightarrow\quad d \ge 200\ \mu\mathrm{m}.
$$

### Step 4 — Required capacitor size and boundary conventions

Each square capacitor must measure at least about $200\ \mu\mathrm{m} \times 200\ \mu\mathrm{m} = 4\times 10^4\ \mu\mathrm{m}^2$ (roughly $40\ \mathrm{pF}$ at a typical $1\ \mathrm{fF/\mu m^2}$ oxide density). Because the edge uncertainty is a fixed length, the relative area error shrinks only as $1/d$. Note two alternative conventions sometimes used in layout tolerances: if $0.1\%$ refers to a single capacitor's deviation from nominal rather than the worst-case pair difference, $2\delta/d \le 0.001$ yields $d \ge 100\ \mu\mathrm{m}$; conversely, if $\pm 0.05\ \mu\mathrm{m}$ acts on each of the two opposite edges of a side ($\pm 0.10\ \mu\mathrm{m}$ per side), the required linear dimension doubles ($400\ \mu\mathrm{m}$ worst-case pair, or $200\ \mu\mathrm{m}$ per-capacitor tolerance). In practice, matched capacitor ratios are built from arrays of identical unit capacitors with common-centroid placement and dummy surroundings so systematic edge shifts track across the pair.
