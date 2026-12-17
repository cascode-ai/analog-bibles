# Detailed solution - A041

Mismatch between two nominally identical MOS transistors arises from random local fluctuations (edge roughness and discrete dopants), systematic die-level gradients (gate-oxide thickness, doping, mechanical stress, temperature), and asymmetric local surroundings or parasitics. An optimal matching layout suppresses each mechanism systematically through unit-finger decomposition, two-dimensional common-centroid placement, identical orientation and dummy boundaries, and symmetric routing.

### Step 1 — Split each transistor into identical unit fingers

A single $40\ \mu\mathrm{m}/0.3\ \mu\mathrm{m}$ stripe would have an extreme aspect ratio, span a large distance sensitive to gradients, and prevent interleaving. Dividing each device into four parallel unit fingers of $W_f/L = 10\ \mu\mathrm{m}/0.3\ \mu\mathrm{m}$ preserves the total aspect ratio:

$$
\frac{W}{L} = \frac{4 \times 10\ \mu\mathrm{m}}{0.3\ \mu\mathrm{m}} = \frac{40\ \mu\mathrm{m}}{0.3\ \mu\mathrm{m}}.
$$

All eight active fingers are drawn as identical unit cells with the same width, length, gate pitch, contact count, and contact-to-gate clearance (chosen slightly larger than the design-rule minimum to reduce contact-alignment sensitivity).

### Step 2 — Arrange fingers in a 2D common-centroid pattern

Place the fingers in a two-row cross-coupled array with dummy gates `D` at both ends of each row:

| Row | Gate sequence |
|---|---|
| Top row | D A B B A D |
| Bottom row | D B A A B D |

Numbering the four active columns $1$ through $4$ from left to right, transistor $A$ occupies $(1, 4)$ in the top row and $(2, 3)$ in the bottom row, while transistor $B$ occupies $(2, 3)$ in the top row and $(1, 4)$ in the bottom row. Both devices therefore share the exact same centroid $(x_c, y_c)$ at the center of the array along both $x$ and $y$, so any linear spatial gradient across the array shifts $A$ and $B$ equally and cancels to first order. (A single-row interdigitated layout `D A B B A A B B A D` also achieves a common centroid along $x$.)

When $A$ and $B$ share a common source $S$ (as in a differential pair or common-source current mirror), adjacent fingers share diffusions along a continuous active strip as `S - D - D_A - A - S - B - D_B - B - S - A - D_A - D - S` in the top row (with `D_A` and `D_B` swapped in the bottom row) and dummy gates `D` tied to the off rail ($V_{SS}$ for NMOS, $V_{DD}$ for PMOS). If all four source/drain terminals ($S_A, D_A, S_B, D_B$) must be electrically independent, off-biased dummy separator gates or four matched $2$-finger active islands (`D A A D` and `D B B D` cross-coupled over `D B B D` and `D A A D`) prevent terminal shorting while preserving the same 2D common centroid.

![Cross-coupled common-centroid layout of two 40 µm / 0.3 µm transistors inside a common guard ring: top row D A B B A D, bottom row D B A A B D, sharing the center centroid](/q/A041/solution-layout.svg)

### Step 3 — Same orientation and identical local surroundings

- Orientation: all polysilicon gate stripes run straight (no bends) and parallel in the same direction so tilted implants, mask misalignment, and anisotropic stress affect $A$ and $B$ identically. Because shared diffusions alternate source-to-drain current direction from finger to finger, the `A B B A` / `B A A B` assignment gives each transistor two left-to-right fingers and two right-to-left fingers, cancelling directional implant asymmetry.
- Dummy gates: placing tied-off dummy fingers `D` at both ends of every row ensures every active finger sees identical neighboring gate poly during lithography/etching and sits at an equal distance from the shallow-trench-isolation (STI) boundary, equalizing STI mechanical stress (LOD/WPE).
- Guard ring and placement: enclose the entire matched array within a single continuous guard ring / substrate (or well) tie, spaced well away from (or equidistant to) well edges, power devices, and digital switching noise.

### Step 4 — Symmetric interconnect

Route the gate, source, and drain metal traces of $A$ and $B$ symmetrically with matched wire lengths, widths, and contact/via counts so parasitic series resistances and capacitances match. Avoid routing unrelated metal lines asymmetrically over one transistor's active channels, which would perturb local mechanical stress and coupling capacitance. With systematic gradients and boundary asymmetries cancelled, the residual mismatch is set only by the large total active gate area $W L = 40\ \mu\mathrm{m} \times 0.3\ \mu\mathrm{m} = 12\ \mu\mathrm{m}^2$ per device.
