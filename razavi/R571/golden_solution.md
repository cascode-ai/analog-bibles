# Golden Solution - R571

## Reference answer

≈ 0.73 ns after $t_0$ (≈ 49 ps in saturation plus ≈ 684 ps in the triode region).

- $\beta = \mu_nC_{ox}W/L = 134\ \mu\mathrm{A/V^2} \times 40 = 5.36$ mA/V², $V_{DD} - V_{TH} = 2.3$ V. The source is the grounded input terminal, so $V_{SB} = 0$ (no body effect).
- Saturation ($V_{out}$ from 3 V to 2.3 V, measuring $t$ from $t_0$): constant current $\tfrac12\beta(2.3\ \mathrm{V})^2 = 14.18$ mA, so $t_1 = 2V_{TH}C_H/[\beta(V_{DD} - V_{TH})^2] = 0.7\ \mathrm{V} \times 1\ \mathrm{pF}/14.18\ \mathrm{mA} = 49.4$ ps.
- Triode: $C_H\,dV_{out}/dt = -\beta[(V_{DD} - V_{TH})V_{out} - V_{out}^2/2]$. The solution is $V_{out} = \dfrac{2(V_{DD} - V_{TH})e^{-u}}{1 + e^{-u}}$ with $u = \beta(V_{DD} - V_{TH})(t - t_1)/C_H$ and $C_H/[\beta(V_{DD} - V_{TH})] = 81.1$ ps.
- At $V_{out} = 1$ mV: $e^{-u} = 0.001/(4.6 - 0.001)$, so $u = 8.43$ and $t - t_1 = 684$ ps.
- Total: $49.4 + 684 \approx 733$ ps $\approx 0.73$ ns (a direct numerical integration gives the same).

## Grading notes

+2: 0.70–0.77 ns, with both the saturation interval (≈ 49 ps) and the triode-region solution (≈ 684 ps) correctly derived.

+1: the triode interval right (≈ 684 ps), but the saturation interval omitted (≈ 0.68 ns) or mishandled (e.g., ≈ 0.71 ns from missing the $\tfrac12$ in the saturation current only).

0: correct two-region square-law setup with an arithmetic slip (outside 0.70–0.77 ns) and no fundamental modeling error, or only a single-RC ($R_{on}C_H$) estimate (≈ 0.65 ns) offered for this square-law question.

-2 (asserted as fact): fundamental formula or modeling error, such as a factor-of-2 / missing-$\tfrac12$ error in the triode current equation (giving ≈ 0.37–0.39 ns, ≈ 1.42 ns, or a divergent integral), $V_{DD}$ used in place of $V_{DD} - V_{TH}$ as the overdrive (≈ 0.54 ns), body effect invented despite the grounded source ($V_{SB} = 0$), or $M_1$ treated as saturated throughout (≈ 0.21 ns).
