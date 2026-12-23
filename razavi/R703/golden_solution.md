# Golden Solution - R703

## Reference answer

Both double (with the resistivity of the heavily doped gate polysilicon unchanged, the usual ideal-scaling convention for conductors).

- In general $R'_\square/R_\square = R'_G/R_G = 2\rho'/\rho$: ideal scaling shrinks all lateral and vertical dimensions by 2, including the thickness $t$ of the gate poly, so $R_\square = \rho/t$ doubles when $\rho$ is fixed.
- The gate resistance along the width is $R_\square$ times the number of squares $W/L$. After scaling, $W/L = 50\ \mu\mathrm{m}/0.25\ \mu\mathrm{m}$ is still 200 squares, so the gate resistance doubles: from $200R_\square$ to $200(2R_\square)$ end to end (the distributed effective value $R_\square W/(3L)$ also doubles).
- Why $\rho$ is held fixed: the constant-field rule "doping × 2" is applied to the substrate/well doping to scale depletion widths; gate poly is already degenerately doped near solid solubility, and conductor resistivities are kept constant in Dennard's scaling (which is why interconnect and gate resistance worsen with scaling). If one nevertheless doubles the poly doping with constant mobility, $\rho$ halves and both quantities stay unchanged; that is a non-standard reading.
- Consequence: since $g_m$ is unchanged by ideal scaling, the product $R_Gg_m$ doubles and gate-resistance noise worsens; $R_GC_G$ stays constant ($C_G$ halves) instead of halving like the intrinsic delays, so the gate RC becomes relatively worse. More fingers or silicided gates are needed to compensate.

## Grading notes

- +2: sheet resistance ×2 (poly thickness halves, resistivity $\rho$ fixed) and total gate resistance ×2 ($W/L$, i.e. the number of squares $= 200$, unchanged; accept either the end-to-end value $200R_\square \to 400R_\square$ or the distributed effective value $R_\square W/(3L)$ or $R_\square W/(12L)$, all doubling). Also +2 when the answer gives this as its conclusion and adds the doubled-poly-doping case (both unchanged) as a side alternative.
- +1: both conclusions right (×2) with an incomplete justification (e.g., the thickness-halving argument or the $W/L$-invariance argument missing); or the doubled-poly-doping reading (both unchanged) taken as the main conclusion with an explicit assumption, while the constant-resistivity case (both ×2) is also worked out correctly as the alternative.
- 0: an explicitly reasoned conclusion that both stay unchanged because the poly doping is raised by 2 along with the other doping levels (with constant mobility, $\rho' = \rho/2$), without the constant-resistivity case; or only one of the two quantities answered correctly without committing any of the conceptual errors listed under -2 (for example, $R_\square$ doubled correctly while $R_G$ is left unchanged because $W$ is halved and $L$ scaling is forgotten, or one of the two quantities is omitted).
- -2 (asserted as fact): gate resistance claimed to halve or quarter (e.g., scaling $R_G$ with $W$ alone while omitting both $L$ and $R_\square$ scaling, or treating $R_G \propto WL$), or sheet resistance claimed unchanged or decreased while the poly resistivity $\rho$ is taken as constant (forgetting that poly thickness $t$ halves).
