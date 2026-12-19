# Golden Solution - G041

## Reference answer

Use the saturation square law $I_D=\tfrac12 K(V_{GS}-V_t)^2$, with $K=\mu_nC_{ox}(W/L)$ and channel-length modulation neglected. Both overdrives are positive. With $a=\sqrt{100/10}$, the ratio gives $V_t=(a(0.8\ \mathrm V)-1.5\ \mathrm V)/(a-1)=0.476\ \mathrm V$. The 100-μA point gives $K=2I_D/(V_{GS}-V_t)^2\approx191\ \mu\mathrm{A/V^2}$.

## Grading notes

+2: $V_t$ = 0.47–0.48 V and $\mu_nC_{ox}W/L$ = 185–197 μA/V². +1: one value right and the other with an arithmetic slip, or $k = \tfrac12\mu_nC_{ox}W/L$ ≈ 95 μA/V² reported and clearly labelled as the half-value. 0: correct square-root method with an algebra slip giving both values wrong. −2 (asserted as fact): linear (triode) model used for the active region, $V_t$ outside 0–0.8 V, or $\mu_nC_{ox}W/L$ given as 95 μA/V² while claiming it is $\mu_nC_{ox}W/L$.
