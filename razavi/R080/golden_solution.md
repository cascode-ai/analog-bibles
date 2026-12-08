# Golden Solution - R080

## Reference answer

With the source at fixed $V_S$, $V_{SB}=V_S-V_B$. At zero or reverse bias across the source–bulk junction, making $V_B$ more negative raises $V_{TH}$. Define $V_{ov}=V_{GS}-V_{TH}$ and $\beta=\mu_nC_{ox}W/L$. Initial saturation requires $V_{DS}\ge V_{ov0}>0$, where $V_{ov0}=V_{GS}-V_{TH}(V_{SB}=V_S)$. Saturation continues while $V_{ov}>0$. The square law and the leading-order output resistance give

$$
\begin{aligned}
V_{TH}&=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_S-V_B}-\sqrt{2|\phi_F|}\right),\\
V_{B,\mathrm{off}}&=V_S+2|\phi_F|-\left[\sqrt{2|\phi_F|}+\frac{V_{GS}-V_{TH0}}{\gamma}\right]^2,\\
g_m&=\beta V_{ov},\qquad r_O=\frac{2}{\lambda\beta V_{ov}^2},\qquad
g_mr_O=\frac{2}{\lambda V_{ov}}.
\end{aligned}
$$

Before cutoff, $g_m$ decreases toward zero with a diminishing slope magnitude, while $r_O$ and $g_mr_O$ diverge. In ideal cutoff $g_m=g_{ds}=0$, so $r_O$ is formally infinite and $g_mr_O$ is undefined. The example with $V_S=0$ gives $V_{B,\mathrm{off}}\approx-3.343\ \mathrm V$.

![Gate transconductance g_m](/q/R080/solution-transconductance.svg)

![Output resistance r_O](/q/R080/solution-output-resistance.svg)

![Intrinsic gain g_m r_O](/q/R080/solution-intrinsic-gain.svg)

## Grading notes

- +2 for all three body-effect curves and ideal cutoff at a finite negative bulk voltage. On approach from saturation, $g_m$ tends to zero while $r_O$ and $g_mr_O$ diverge. In cutoff, $g_m=0$, $r_O$ is formally infinite, and $g_mr_O$ is undefined. Accept any illustrative bias that starts in saturation.
- +1 for all three trends and the body-effect explanation, with cutoff omitted or the one-sided limits left indistinguishable from behavior in cutoff.
- 0 for two correct trends.
- −2 for asserting that $g_m$ increases, $r_O$ decreases, $V_{TH}$ falls with negative bulk bias, or $g_mr_O$ is constant.

