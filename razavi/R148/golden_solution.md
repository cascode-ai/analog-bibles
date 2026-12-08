# Golden Solution - R148

## Reference answer

Counting the basic single-stage amplifier families of Chapter 3 gives 13 examples, including the standard folded cascode. Cascades such as common-drain–common-gate and common-gate–common-gate can be counted under a broader convention. In Fig. 3.87(b), $T$, $X$, and $Y$ are the top, middle, and bottom nodes. $M_1$ is NMOS, $M_2$ is PMOS, and $G_i$ and $B_i$ are the gates and bulks. Allow external resistors and bias sources. Group current-source, diode-connected and triode loads of a given CS stage, and count bulk drive as one family. A triode load requires $0<|V_{DS}|<|V_{GS}|-|V_{TH}|$.

| # | Topology | Input | Output | $M_1$ (NMOS) | $M_2$ (PMOS) |
|---|---|---|---|---|---|
| 1 | NMOS CS | $G_1$ | $X$ | CS device | current-source / diode / triode load |
| 2 | PMOS CS | $G_2$ | $X$ | current-source / diode / triode load | CS device |
| 3 | CMOS inverter amplifier | $G_1 = G_2$ | $X$ | CS device | CS device |
| 4 | NMOS common gate | $Y$ | $X$ | CG device | load |
| 5 | PMOS common gate | $T$ | $X$ | load | CG device |
| 6 | NMOS follower (both swapped) | $G_1$ | $X$ | follower | follower-type load $\approx 1/(g_{m2} + g_{mb2})$ |
| 7 | PMOS follower (both swapped) | $G_2$ | $X$ | follower-type load | follower |
| 8 | Push-pull follower (both swapped) | $G_1$, $G_2$ via level shifts | $X$ | follower | follower |
| 9 | NMOS CS, PMOS degeneration (both swapped) | $G_1$ | $Y$ ($R_D$ to $V_{DD}$) | CS device | degeneration |
| 10 | PMOS CS, NMOS degeneration (both swapped) | $G_2$ | $T$ ($R_D$ to ground) | degeneration | CS device |
| 11 | Folded cascode ($M_2$ swapped, $I_B$ into $X$) | $G_1$ | $T$ | CS input device | CG cascode |
| 12 | Folded cascode ($M_1$ swapped, $I_B$ out of $X$) | $G_2$ | $Y$ | CG cascode | CS input device |
| 13 | Bulk-driven family, e.g. (1) | $B_1$ | $X$ | bulk-driven CS device | current-source load |

When both devices are swapped, current flows from $Y$ through the NMOS, $X$, and the PMOS to $T$. Examples (9) and (10) each use a resistor at the output drain. When only one device is swapped, both currents leave or both enter $X$. The folded stages need DC bias at $X$ with sufficient small-signal impedance and an output load. This count excludes the weak drain-to-source transfer through finite $r_O$.

## Grading notes

- +2 for a count consistent with a clear, verifiable convention. Accept brief groupings, annotated diagrams, or other counts supported by the ports and bias paths.
- +1 for a sound approach with an isolated duplicate or missing bias condition.
- 0 for some valid examples without support for the total.
- −2 for asserting that predominantly invalid port connections or circuits violating DC current balance are valid.
