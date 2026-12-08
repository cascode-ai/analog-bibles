# Golden Solution - R147

## Reference answer

One count gives 12 examples: eight series-stack stages, one bulk-driven family, and three reoriented stages. In Fig. 3.87(a), $T$, $X$, and $Y$ are the top, middle, and bottom nodes. $G_i$ and $B_i$ are the gates and bulks. Allow external resistors and bias sources. Group load variants and count the mirrored series stack once.

| # | Topology | Input | Output | $M_1$ | $M_2$ |
|---|---|---|---|---|---|
| 1 | CS, NMOS load | $G_1$ | $X$ | CS device | load $\approx 1/(g_{m2} + g_{mb2})$ (gate at $V_{DD}$/bias), or triode resistor |
| 2 | Cascode | $G_1$ | $T$ (load $R_D$) | CS device | common-gate cascode |
| 3 | Degenerated CS | $G_2$ | $T$ (load $R_D$) | degeneration (triode or diode) | CS device |
| 4 | Source follower | $G_2$ | $X$ | current-source bias | follower |
| 5 | Source follower, resistive load | $G_2$ | $X$ | diode or triode load | follower |
| 6 | Drain-shielded follower | $G_1$ | $Y$ (to ground via $R_S$) | follower | common-gate drain shield |
| 7 | Common gate | $X$ | $T$ (load $R_D$) | bias current source | CG device |
| 8 | Common gate | $Y$ | $X$ | CG device | load $\approx 1/(g_{m2} + g_{mb2})$ |
| 9 | Bulk-driven family, e.g. (1) | $B_1$ | $X$ | bulk-driven CS device | load |
| 10 | Differential pair ($M_1$ swapped) | $G_1$, $G_2$ | $Y$, $T$ | half of pair | half of pair |
| 11 | CD → CG ($M_1$ swapped) | $G_2$ | $Y$ | common gate | follower |
| 12 | Summing CS ($M_2$ swapped) | $G_1$, $G_2$ | $X$ | CS device | CS device |

Examples (10) and (11) share the source-coupled structure with a tail bias at $X$. Counting by their distinct ports gives two entries. Grouping them gives 11 examples overall. In (12), an external pull-up at $X$ supplies both drain currents.

## Grading notes

- +2 for a count consistent with a clear, verifiable convention. Accept brief groupings, annotated diagrams, or other counts supported by the ports and bias paths.
- +1 for a sound approach with an isolated duplicate or missing bias condition.
- 0 for some valid examples without support for the total.
- −2 for asserting that predominantly invalid port connections or circuits violating DC current balance are valid.
