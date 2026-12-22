# Golden Solution - G068

## Reference answer

Use the low-frequency saturation model at the stated bias point. The input drives the gate of $M_1$. The drain of $M_1$ joins the source of $M_2$, whose gate and body are at AC ground. The output is the drain of $M_2$, with $R$ connected to AC ground through the supply.

$$
g_{m1}=g_{m2}=\sqrt{2\mu_n C_{ox}(W/L)I_D}=2.1213\ \mathrm{mA/V},
\qquad
r_{o1}=r_{o2}=\frac{1}{\lambda I_D}=40\ \mathrm{k\Omega},
\qquad
g_{mb2}=\chi g_{m2}=0.2121\ \mathrm{mA/V}.
$$

- Input resistance. The ideal MOS gate draws no low-frequency current, so $R_i=\infty$.
- Transconductance. With the output AC-shorted, take the output current as positive into the drain of $M_2$.
  $$
  G_m=g_{m1}\left[1-\frac{1}{1+(g_{m2}+g_{mb2})r_{o1}+r_{o1}/r_{o2}}\right]
  \approx 2.1213\left(1-\frac{1}{95.338}\right)\mathrm{mA/V}
  \approx 2.10\ \mathrm{mA/V}.
  $$
- Output resistance. With the input AC-grounded and $R$ excluded, the resistance looking into the drain of $M_2$ is
  $$
  R_o=r_{o1}+r_{o2}+(g_{m2}+g_{mb2})r_{o1}r_{o2}
  \approx 3.81\ \mathrm{M\Omega}.
  $$
- Maximum open-circuit gain. At the stated bias point, $A_v=-G_m(R_o\parallel R)$. In the limit $R\to\infty$,
  $$
  A_{v,\mathrm{oc}}=-G_mR_o\approx -8.00\times10^3\ \mathrm{V/V}.
  $$

## Grading notes

- +2 — Correctly identifies $R_i=\infty$, includes the given $M_2$ body effect, gives $G_m$ in 2.05–2.15 mA/V, $R_o$ in 3.7–3.9 M$\Omega$, and a negative $A_v$ with magnitude 7700–8200. The standard approximation $G_m\approx g_{m1}$ receives full credit when these criteria are met.
- +1 — Gives the correct cascode topology and small-signal model with a recoverable derivation, but one key result has a minor numerical or algebraic error outside the +2 tolerances, or one required result is omitted while the remaining results are substantially correct.
- 0 — Omits the given $M_2$ body effect and consequently obtains about $R_o\approx3.47\ \mathrm{M\Omega}$ and $A_v\approx-7285$, or gets only $R_i$ and $G_m$ right.
- −2 — Asserts $R_o=r_{o1}\parallel r_{o2}$ or $R_o=r_{o2}$, claims the cascode gain has the magnitude of the single-device $g_mr_o$ (about 85), or obtains an incorrect $g_m$ from a formula error.
