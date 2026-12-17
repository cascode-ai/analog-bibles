# Golden Solution - A041

## Reference answer

Split each $40\ \mu\mathrm{m}/0.3\ \mu\mathrm{m}$ transistor ($A$ and $B$) into equal unit fingers—e.g. $4$ fingers of $10\ \mu\mathrm{m}/0.3\ \mu\mathrm{m}$ each—and interleave them in a two-row cross-coupled common-centroid array (`D A B B A D` over `D B A A B D`, or single-row `D A B B A A B B A D`, where `D` denotes tied-off dummy gates):

$$
\left(\frac{W}{L}\right)_A = \left(\frac{W}{L}\right)_B = \frac{4 \times 10\ \mu\mathrm{m}}{0.3\ \mu\mathrm{m}} = \frac{40\ \mu\mathrm{m}}{0.3\ \mu\mathrm{m}}.
$$

- Unit matching: identical drawn $W_f$, $L$, pitch, contact count, and gate-to-contact spacing (slightly above design-rule minimum) on all fingers.
- Common centroid: centroids of $A$ and $B$ coincide at the array center $(x_c, y_c)$ in both $x$ and $y$, cancelling first-order die gradients in oxide thickness, doping, stress, and temperature.
- Orientation invariance: all gate stripes are straight and parallel, with balanced current directions across shared diffusions (e.g. `[S] D [D_A] A [S] B [D_B] B [S] A [D_A] D [S]` for a common-source pair, or isolated $2\times 2$ unit islands if all four S/D terminals are independent).
- Dummy structures and guard ring: dummy gates `D` at both ends of every row equalize STI-edge stress and etch loading; enclose the array in one common guard ring / substrate (or well) tie away from well edges and heat/noise sources.
- Symmetric routing: equal-length, symmetric source/drain/gate metal interconnect and via counts for $A$ and $B$, avoiding asymmetric metal crossovers over active gates.

![Cross-coupled common-centroid layout of two 40 µm / 0.3 µm transistors inside a common guard ring: top row D A B B A D, bottom row D B A A B D, sharing the center centroid](/q/A041/solution-layout.svg)

## Grading notes

+2: splits each 40-µm device into several equal fingers (any reasonable number, e.g. 2, 4 or 8 per device), arranges them common-centroid (interdigitated ABBA-type or cross-coupled), keeps the same orientation/current direction (or a balanced arrangement), and adds dummies with symmetric surroundings and routing. +1: common-centroid interdigitation and orientation right but dummies or symmetric routing missing. 0: only generic statements ("place them close together, same orientation") without a splitting/interleaving scheme. −2 (asserted as fact): a layout with A and B side by side as single 40-µm devices called optimal, A and B fingers oriented perpendicular to each other, or a non-common-centroid split such as AABB presented as cancelling gradients.
