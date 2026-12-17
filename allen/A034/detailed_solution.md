# Detailed solution - A034

The unwanted M5–M4 capacitance arises wherever Metal 5 lies directly above exposed Metal 4 with only the inter-metal dielectric (IMD) between them. Because Metal 5 and the MiM capacitor top plate are shorted together by vias (forming the same electrical node), any portion of Metal 5 that stays strictly over the top plate is electrostatically shielded from Metal 4 by the top plate: electric field lines from Metal 4 terminate on the bottom surface of the top plate as part of the desired MiM capacitance, while zero potential difference exists between M5 and the top plate. The layout objective is therefore to confine M5 inside the top-plate outline and exit across the exposed M4 margin through a single minimum-width strap.

### Step 1 — Source of the parasitic in Fig. 2.4-1(a)

In the cross section of Fig. 2.4-1(a), Metal 5 is drawn as a wide plate overhanging both edges of the capacitor top plate and extending across the exposed Metal 4 bottom plate (which connects downward via a contact/via to Metal 3). Those overhanging regions form an M5–M4 parallel-plate capacitor directly across the two capacitor terminals, adding unmodeled parasitic capacitance in parallel with the desired MiM capacitor.

### Step 2 — Square layout in relative dimensions (top view)

Choose $1$ relative unit as the minimum M5 strap width and $0.5$ unit as the minimum design-rule enclosure margin:

- Top plate (MiM capacitor metal): A $10 \times 10$ square occupying $[0, 10] \times [0, 10]$.
- Metal 4 bottom plate: An $11 \times 11$ square occupying $[-0.5, 10.5] \times [-0.5, 10.5]$, enclosing the top plate by the minimum $0.5$-unit margin on all four sides. Its terminal exits on the left side (either in M4 or down through vias to Metal 3 as in Fig. 2.4-1(a)).
- Metal 5 landing and exit strap: A $9 \times 9$ square occupying $[0.5, 9.5] \times [0.5, 9.5]$, entirely inside the $10 \times 10$ top-plate outline and connected to the top plate by a $6 \times 6$ via array for low series resistance. On the right side (opposite the M4 lead to minimize lead-to-lead fringing), M5 exits as a single $1$-unit-wide strap ($y \in [4.5, 5.5]$).
- Routing rule: Keep all other Metal 5 traces away from the M4 footprint.

![Top view of the square MiM capacitor layout minimizing M5–M4 overlap](/q/A034/solution-layout.svg)

### Step 3 — Quantitative check of the remaining M5–M4 capacitance

The only unshielded region where M5 faces exposed M4 directly is where the $1$-unit-wide strap crosses the $0.5$-unit right-hand M4 margin ($x \in [10, 10.5]$, $y \in [4.5, 5.5]$):

$$
A_{\mathrm{M5\text{--}M4}} = (1)(0.5) = 0.5\ \text{unit}^2,
\qquad
A_{\mathrm{MiM}} = (10)(10) = 100\ \text{unit}^2 .
$$

Using the parallel-plate relation $C = (\varepsilon / t)A$, the ratio of parasitic M5–M4 overlap capacitance to desired MiM capacitance is

$$
\frac{C_{\mathrm{M5\text{--}M4}}}{C_{\mathrm{MiM}}}
= \frac{\varepsilon_{\mathrm{IMD}} / t_{\mathrm{IMD}}}{\varepsilon_{\mathrm{MiM}} / t_{\mathrm{MiM}}}\cdot\frac{A_{\mathrm{M5\text{--}M4}}}{A_{\mathrm{MiM}}}
= \frac{C'_{\mathrm{M5\text{--}M4}}}{C'_{\mathrm{MiM}}}\cdot 0.005 .
$$

The area ratio alone is already $0.5\%$; furthermore, the M5–M4 inter-metal dielectric thickness $t_{\mathrm{IMD}}$ is typically at least $10$ times thicker than the thin MiM insulator $t_{\mathrm{MiM}}$ ($C'_{\mathrm{M5\text{--}M4}} / C'_{\mathrm{MiM}} \lesssim 0.1$), reducing the remaining M5–M4 overlap capacitance to well below $0.05\%$ of $C_{\mathrm{MiM}}$. If design rules permit locally notching the $0.5$-unit M4 margin beneath the M5 exit strap, even this $0.5\ \text{unit}^2$ overlap is eliminated completely.

### Step 4 — Alternative tab layout

In processes that do not require the bottom plate (M4) to enclose the entire top plate, extend a narrow contact tab of the top-plate layer beyond one edge of the $10 \times 10$ M4 bottom plate, and land the via to M5 and the outgoing M5 trace on that external tab. Metal 5 then never crosses over Metal 4 at all.
