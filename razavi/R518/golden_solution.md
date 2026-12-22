# Golden Solution - R518

## Reference answer

Both are straight lines through the origin, the same shapes as for the square law. With $\beta = kW/L$: $g_m = k(W/L)(V_{GS}-V_{TH})^2 \propto W/L$ and $I_D = (k/3)(W/L)(V_{GS}-V_{TH})^3 \propto W/L$. Their ratio is fixed at $g_m/I_D = 3/(V_{GS}-V_{TH})$ (versus $2/(V_{GS}-V_{TH})$ for the square law). Linear scaling of both with $W$ at constant overdrive holds for any device law, because widening the device at a fixed overdrive is equivalent to putting identical devices in parallel.

![g_m and I_D versus W/L at constant overdrive](/q/R518/solution-curves.svg)

## Grading notes

+2: both $g_m$ and $I_D$ linear in $W/L$ through the origin. Noting that this matches the square-law case or that $g_m/I_D = 3/V_{ov}$ is a plus, not required. +1: right shapes with a wrong remark about the slopes. 0: only one curve right. -2 (asserted as fact): either curve nonlinear in $W/L$ (e.g., $g_m \propto (W/L)^{1/3}$), or $I_D$ independent of $W/L$.
