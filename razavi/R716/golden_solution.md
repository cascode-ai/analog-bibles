# Golden Solution - R716

## Reference answer

**Metal 4** (the same choice as with aluminum). With copper interconnects of the same dimensions, the resistivity halves so every layer's sheet resistance halves ($40\ \mathrm{m}\Omega/\square$ for metals 1–3 and $20\ \mathrm{m}\Omega/\square$ for metal 4), while the capacitances to the substrate (set solely by geometry and dielectric) remain unchanged. Thus every layer's delay halves and the layer ranking is preserved.

Using the distributed-line Elmore delay $T_D = \tfrac12 R_{\mathrm{wire}}C_{\mathrm{wire}} = \tfrac12 R_\square L^2(C_{pp} + C_f/W)$ for $L = 1000\ \mu\mathrm{m}$ (computed from unrounded $R_{\mathrm{wire}} = R_\square L/W$ and $C_{\mathrm{wire}} = (C_{pp}W + C_f)L$):
- Metal 1 ($W = 0.35\ \mu\mathrm{m}$, $40\ \mathrm{m}\Omega/\square$): $R \approx 114.3\ \Omega$, $C = 90.5\ \mathrm{fF}$, $T_D \approx 5.17\ \mathrm{ps}$ (or $\approx 5.2\ \mathrm{ps}$).
- Metal 2 ($W = 0.45\ \mu\mathrm{m}$, $40\ \mathrm{m}\Omega/\square$): $R \approx 88.9\ \Omega$, $C = 56.75\ \mathrm{fF}$, $T_D \approx 2.52\ \mathrm{ps}$ (or $\approx 2.5\ \mathrm{ps}$).
- Metal 3 ($W = 0.50\ \mu\mathrm{m}$, $40\ \mathrm{m}\Omega/\square$): $R = 80.0\ \Omega$, $C = 44.5\ \mathrm{fF}$, $T_D = 1.78\ \mathrm{ps}$ (or $\approx 1.8\ \mathrm{ps}$).
- Metal 4 ($W = 0.60\ \mu\mathrm{m}$, $20\ \mathrm{m}\Omega/\square$): $R \approx 33.3\ \Omega$, $C = 34.2\ \mathrm{fF}$, $T_D = 0.570\ \mathrm{ps}$.

(Any consistent proportional delay definition, such as the lumped $RC$ time constant or the 50% step-response delay $\approx 0.38\,RC$, yields the same factor-of-$2$ reduction and still selects metal 4.)

## Grading notes

+2: metal 4, supported either by (a) computing per-layer copper $R$ and $C$ (and/or delays under any consistent proportional convention such as $T_D = \tfrac12 RC$, $0.38\,RC$, or $RC$) with halved sheet resistances (values within $\pm 5\%$), or (b) explicitly showing from the given parameters that copper halves every layer's $R_\square$ equally while leaving capacitances unchanged, and that metal 4 simultaneously minimizes both $R/L = R_\square/W$ and $C/L = C_{pp}W + C_f$ (or each factor in $R_\square(C_{pp} + C_f/W)$). +1: metal 4 with a single minor numerical slip, forgetting to halve $R_\square$ while otherwise computing the layer $R$, $C$, and delays correctly, or omitting the fringe capacitance term by oversight (ranking unchanged). 0: metal 4 with only a vague qualitative reason, or asserting that "the aluminum ranking is preserved" without justifying from the given parameters why metal 4 gives the lowest delay. -2 (asserted as fact): any other layer chosen; claiming that the wire capacitances change with the conductor metal; multiplying the fringe capacitance per unit length by the width $W$; or computing the wire resistance as $R_\square W/L$.
