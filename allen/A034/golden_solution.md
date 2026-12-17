# Golden Solution - A034

## Reference answer

Confine Metal 5 inside the capacitor top-plate outline (same electrical node, so the top plate shields M4 from M5) and route M5 out through one narrow strap across a minimum M4 margin, avoiding the wide overhanging M5 of Fig. 2.4-1(a).

- Top plate: $10 \times 10$ square ($A_{\mathrm{MiM}} = 100\ \text{unit}^2$).
- Metal 4 bottom plate: $11 \times 11$ square ($0.5$-unit enclosure margin); lead exits on the left (M4 or vias to Metal 3).
- Metal 5: $9 \times 9$ square inside the top-plate outline with a via array, exiting on the right as a $1$-unit-wide strap (no other M5 routed over M4).
- Remaining M5–M4 overlap: $A_{\mathrm{M5\text{--}M4}} = 1 \times 0.5 = 0.5\ \text{unit}^2$ ($0.5\%$ of $A_{\mathrm{MiM}}$, $< 0.05\%$ of $C_{\mathrm{MiM}}$ due to thick inter-metal oxide; reducible to $0$ by notching M4 under the strap, or by landing M5 on an external top-plate tab if rules allow).

![Top view of the square MiM capacitor layout minimizing M5–M4 overlap](/q/A034/solution-layout.svg)

## Grading notes

+2: a sketch or clear description, with relative dimensions, in which the M5–M4 overlap over exposed M4 is reduced to a narrow lead or removed: either M5 is confined to the top-plate area (shielded from M4 by the top plate, with that reason stated) and leaves through a narrow lead across a minimum M4 margin (notching M4 under the lead is also fine), or the M5 via, landing and lead are placed entirely outside the M4 footprint (a top-plate contact tab extending past the bottom plate); the second kind needs no shielding argument. Many real MiM processes require the bottom plate to enclose the top plate, which rules out the tab; do not deduct for it here. A mislabelled layer name that does not change the layout is a trivial slip. +1: correct idea (minimize M5 over M4, narrow lead) without explaining why M5 over the top plate is harmless, or without dimensions. 0: only generic advice (e.g. "use a thicker dielectric between M4 and M5", "keep metals apart") without a layout. −2 (asserted as fact): enlarging M5 to cover the whole bottom plate presented as the solution, or any layout that increases the area of M5 directly over exposed M4.
