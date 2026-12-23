# Golden Solution - R671

## Reference answer

50 Ω, unchanged.
- With λ = γ = 0, the input impedance of a common-gate stage is $1/g_m$, whatever the load.
- $g_m = \mu C_{ox}(W/L)(V_{GS}-V_{TH}) \to \mu(\alpha C_{ox})\dfrac{W/\alpha}{L/\alpha}\cdot\dfrac{V_{GS}-V_{TH}}{\alpha} = \mu C_{ox}(W/L)(V_{GS}-V_{TH})$: unchanged. Equivalently, in $g_m = \sqrt{2\mu C_{ox}(W/L)I_D}$, $C_{ox}$ rises by α and $I_D$ falls by α.
- So $R_{in} = 1/g_m$ stays 50 Ω, while the bias current (and the power) drop.

## Grading notes

- +2: 50 Ω (unchanged), showing $R_{in} = 1/g_m$ (independent of the load for $\lambda = \gamma = 0$) and proving $g_m$ is invariant under ideal scaling (via $g_m = \mu C_{ox}(W/L)V_{ov}$, $g_m = 2I_D/V_{ov}$, or $g_m = \sqrt{2\mu C_{ox}(W/L)I_D}$).
- +1: 50 Ω (unchanged) with a brief or sketchy justification (e.g., stating $g_m$ is invariant without showing how the scaling factors cancel).
- 0: correct $R_{in} = 1/g_m$ (load-independent) and correct ideal-scaling parameter rules ($W/L$ unchanged, $C_{ox} \to \alpha C_{ox}$, $V_{ov} \to V_{ov}/\alpha$, $I_D \to I_D/\alpha$) with an isolated algebraic slip that changes the final factor, or a valid proof that $g_m$ is invariant without connecting it to $R_{in} = 1/g_m$; does not apply to the conceptual errors under −2.
- −2 (asserted as fact): asserting a scaled impedance ($50/\alpha$, $50\alpha$, $50\sqrt{\alpha}$ Ω, or another scaled value) due to a conceptual scaling error (such as scaling $R_{in}$ directly with geometry, treating $W/L$ as changing with $\alpha$, or omitting $C_{ox}$ scaling in $g_m$), claiming the input impedance depends on the load despite $\lambda = 0$, or using a wrong CG input-impedance formula (e.g., $R_{in} = g_m$).
