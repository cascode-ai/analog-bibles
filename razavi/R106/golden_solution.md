# Golden Solution - R106

## Reference answer

At node $P$, $I_X=I_{D1}(V_P)-I_1$. Let $V_P^*=V_{b2}-0.7\,\mathrm V$ and $V_{P0}$ be the triode solution of $I_{D1}(V_{P0})=I_1$.

- If $V_{b1}>V_{P0}+V_{TH2}(V_{P0})$, the curve crosses zero at $V_X=V_{P0}$. Below it, $I_X<0$ and $M_2$ operates in reverse triode with $V_{SB2}=V_X$. Above it, $M_2$ conducts forward with $V_{SB2}=V_P$.
- If $M_1$ reaches saturation first, let $U_*=V_{b1}-V_P^*-V_{TH2}(V_P^*)$. The plateau $I_B-I_1$ begins at $V_{X,\mathrm{sat1}}=V_P^*+U_*-\sqrt{U_*^2-2(I_B-I_1)/\beta_2}$, provided $U_*\ge\sqrt{2(I_B-I_1)/\beta_2}$ and the boundary is in the sweep. The curve joins it horizontally. The $M_2$ saturation boundary $V_X=V_{b1}-V_{TH2}(V_P)$ leaves the plateau flat.
- If $M_2$ saturates first with $M_1$ in triode, the lower plateau follows from $I_X=I_{D1}(V_P)-I_1=\tfrac12\beta_2[V_{b1}-V_P-V_{TH2}(V_P)]^2$ with positive $M_2$ overdrive.

![Illustrative I_X versus V_X curve](/q/R106/solution-r106.svg)

## Grading notes

- +2. Correct KCL, plateau $I_B-I_1$ or a correctly derived lower plateau when $M_2$ saturates first, applicable transitions including the zero crossing, and negative current with reverse conduction at low $V_X$ for the illustrated case.
- +1. Plateau and upper transitions correct, with the low-$V_X$ negative-current region missing or unclear.
- 0. Wrong plateau sign or magnitude with qualitatively correct transitions.
- −2. Asserting $I_X=I_{D1}+I_1$, directing $I_1$ into $X$, or asserting that $I_X$ decreases as $V_X$ increases.
- For the illustrated values, allow ±0.01 V at the zero crossing, ±0.02 V at the saturation boundaries, and ±0.005 mA in current. Piecewise analysis in $V_P$, numerical root finding, and equivalent methods are accepted.
