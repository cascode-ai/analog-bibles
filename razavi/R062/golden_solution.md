# Golden Solution - R062

## Reference answer

![Requested plots of the three relationships](/q/R062/solution-01.svg)

The ideal square-law saturation model applies for $V_{ov} = V_{GS}-V_{TH}>0$ and $V_{DS}\ge V_{ov}$. Plots (a) and (b) extend continuously to the origin. At fixed $I_D>0$, plot (c) diverges as $V_{ov}\to0^+$.

- $I_D$ vs overdrive ($W/L$ constant): $I_D = \tfrac12\mu_n C_{ox}(W/L)(V_{GS}-V_{TH})^2$, a parabola from the origin (integrating $g_m \propto V_{GS}-V_{TH}$); slope at each point = $g_m$.
- Overdrive vs $I_D$ ($W/L$ constant): $V_{GS}-V_{TH} = \sqrt{2I_D/[\mu_n C_{ox}(W/L)]}$, a square-root curve, steep near the origin and flattening (the inverse of the first plot; $g_m \propto \sqrt{I_D}$ and overdrive = $2I_D/g_m$).
- $W/L$ vs overdrive ($I_D$ constant): $W/L = 2I_D/[\mu_n C_{ox}(V_{GS}-V_{TH})^2]$, falling as $1/(V_{GS}-V_{TH})^2$, steeper than the $1/(V_{GS}-V_{TH})$ fall of $g_m$ in the third panel ($W/L = g_m/[\mu_n C_{ox}(V_{GS}-V_{TH})]$).

## Grading notes

The parabola, square-root curve, and inverse-square curve carry equal weight on the −2 to +2 scale.

- +2: All three shapes ($I_D \propto V_{ov}^2$ at constant $W/L$, $V_{ov} \propto \sqrt{I_D}$ at constant $W/L$, and $W/L \propto 1/V_{ov}^2$ at constant $I_D$) and their corresponding constant-parameter and boundary conditions are correct.
- +1: Two of the three curves are correct (with the third missing or wrong, e.g., taking $W/L \propto 1/V_{ov}$ at constant $I_D$ while the other two curves are right), or all three qualitative shapes are right with one minor slip (such as a single misstated exponent or an omitted condition).
- 0: Only one of the three curves is correct, with the other two missing or wrong without asserting the errors listed under −2.
- −2 (asserted as fact): Wrong shapes are asserted as fact on two or more curves (including all three curves wrong), e.g., copying the given $g_m$ plots to assert linear $I_D$ vs overdrive at constant $W/L$ together with $W/L \propto 1/V_{ov}$ at constant $I_D$, or claiming $W/L$ increases with overdrive at constant $I_D$ alongside another wrong shape.
