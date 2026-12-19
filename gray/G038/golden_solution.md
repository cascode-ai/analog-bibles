# Golden Solution - G038

## Reference answer

The parasitic junction is between the $p$ base diffusion and the $n$ epi. For a zero-bias one-sided step junction use $c_{j0}=\sqrt{q\epsilon_{\mathrm{Si}}N_D/(2\psi_0)}=1.23\times10^{-4}\ \mathrm{pF/\mu m^2}$ with the Fig. 2.17 background $N_D=10^{15}\ \mathrm{cm^{-3}}$ and an effective built-in voltage $\psi_0\approx0.55\ \mathrm V$.

Neglecting the head contribution to series resistance, let $L$ be the body length, $W$ the width, $h=26\ \mu\mathrm m$ the side of each head, and $x_j=3\ \mu\mathrm m$ the junction depth.

$$
L=\frac{R}{R_\square}W=100W,\qquad
A_b=LW+2h^2,\qquad P=2L+2(4h-W),\qquad A_s=\frac{\pi}{2}x_jP .
$$

The perimeter $P$ excludes the internal necks. With quarter-cylinder sidewalls, $C_{j0}=c_{j0}(A_b+A_s)$. The column at $10^{-4}\ \mathrm{pF/\mu m^2}$ uses a rounded per-area estimate.

| Width $W$ (μm) | $L$ (μm) | $A_b$ (μm²) | $A_s$ (μm²) | $C_{j0}$ at $10^{-4}$ (pF) | $C_{j0}$ at $1.23\times10^{-4}$ (pF) |
| --- | --- | --- | --- | --- | --- |
| 6 | 600 | 4952 | 6578 | 1.15 | 1.42 |
| 12 | 1200 | 15,752 | 12,177 | 2.79 | 3.44 |

## Grading notes

- +2: $L=600$ and $1200\ \mu\mathrm m$, bottom and sidewall included (quarter-cylinder or vertical-wall approximation), both clubheads included, and totals of 0.9–1.5 pF and 2.3–3.6 pF, respectively.
- +1: Uses the right method for both widths with one slip, omits the sidewall for one width, or explicitly omits the clubheads (about 0.93 and 2.6 pF with sidewalls).
- 0: Gets only one width right or omits the sidewalls throughout (about 0.5 and 1.6 pF).
- −2 (asserted as fact): Uses a per-area capacitance off by a factor of ten or more (for example by using the substrate or emitter–base value instead of the base–epi value), takes the length as 100 μm, or claims the capacitance decreases with increasing width.
