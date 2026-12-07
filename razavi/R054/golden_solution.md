# Golden Solution - R054

## Reference answer

### Bias domain and illustration

Use the stated $\lambda=\gamma=0$. The main formulas below take $V_X\ge0$ and $V_G\ge0$. The plotted $0\le V_X\le3\ \mathrm{V}$ window is an example based on $V_{DD}$, not a limit imposed by the restored question; equal $\beta_n,\beta_p$ is a size choice. PMOS turn-on, a transconductance zero or a crossing between curves need not occur inside a particular window. For example, $V_G=1.5\ \mathrm{V}$ gives boundaries $0.8$ and $2.3\ \mathrm{V}$ and a zero at $3.1\ \mathrm{V}$, outside the graph; $V_G=1\ \mathrm{V}$ gives a zero at $2.1\ \mathrm{V}$. At $V_G=2.2\ \mathrm{V}$ the PMOS only reaches threshold at the endpoint $V_X=3\ \mathrm{V}$.

For a wider gate sweep, the PMOS saturation expressions extend to $V_G\ge-0.8\ \mathrm{V}$. If $V_G<-0.8\ \mathrm{V}$ and $V_X>0$, the NMOS is off and the PMOS is in triode:

$$I_X=\beta_p[(V_X-V_G-0.8\ \mathrm{V})V_X-V_X^2/2],\qquad g_{m,eq}=-\beta_pV_X.$$

At $V_G=-0.8\ \mathrm{V}$ these match the saturation expressions. Negative $V_X$ requires reassignment of effective terminals and is outside the illustrated sweep.

The NMOS and PMOS are in parallel between X and ground with gates tied to $V_G$; $I_X = I_N + I_P$.
- NMOS (source at ground): off if $V_G < 0.7$ V. Otherwise triode for $V_X < V_G - 0.7$: $I_N = \beta_n[(V_G - 0.7)V_X - V_X^2/2]$; saturated for $V_X > V_G - 0.7$: $I_N = \tfrac12\beta_n(V_G - 0.7)^2$.
- PMOS (source at X, drain at ground): on only for $V_X > V_G + 0.8$, and then always saturated (its $V_{SD} = V_X$ exceeds $V_{SG} - |V_{THP}|$): $I_P = \tfrac12\beta_p(V_X - V_G - 0.8)^2$.
- $I_X$ vs $V_X$ for a given $V_G > 0.7$ V: triode rise, flat plateau $\tfrac12\beta_n(V_G - 0.7)^2$ from $V_G - 0.7$ to $V_G + 0.8$, then a second parabolic rise from the PMOS. For $V_G < 0.7$ V: zero until $V_X = V_G + 0.8$, then the PMOS parabola. Increasing $V_G$ raises the plateau and pushes the PMOS turn-on to the right (it disappears from the 0–3 V range for $V_G > 2.2$ V); curves for different $V_G$ can cross at high $V_X$.
- Equivalent transconductance $g_{m,eq} = \partial I_X/\partial V_G = g_{mN} - g_{mP}$: $\beta_nV_X$ in the NMOS triode region, $\beta_n(V_G - 0.7)$ on the plateau, then $\beta_n(V_G - 0.7) - \beta_p(V_X - V_G - 0.8)$ once the PMOS conducts, decreasing linearly with slope $-\beta_p$, crossing zero at $V_X = V_G + 0.8 + (\beta_n/\beta_p)(V_G - 0.7)$ and becoming negative (raising $V_G$ turns the PMOS down). For $V_G < 0.7$ V it is 0 and then $-\beta_p(V_X - V_G - 0.8)$.

![Illustrative $I_X$ versus $V_X$ curves](/q/R054/solution-ix.svg)

![Illustrative equivalent transconductance curves](/q/R054/solution-gm.svg)

## Grading notes

- +2: Correct parallel currents, operating-region boundaries and $g_{m,eq}=g_{mN}-g_{mP}$ within the stated bias domain. Show each segment that falls inside the selected window. A second rise, negative $g_{m,eq}$ or a curve crossing is required only when the parameters and window produce it. Explain the PMOS saturation condition, or use its triode branch when appropriate.
- +1: Correct current sketch with a partial transconductance/sign error or incomplete region justification. One isolated algebraic slip, such as omitting $0.7\ \mathrm{V}$ from the NMOS triode expression while boundaries and plateau are correct, is also +1 if the rest is consistent.
- 0: Only one device is analysed correctly.
- −2 (asserted as fact): Devices treated as series, wrong effective source, or adding the PMOS transconductance with a positive sign.
