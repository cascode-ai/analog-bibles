# Golden Solution - R516

## Reference answer

$I_D = \dfrac{\beta}{3}(V_{GS} - V_{TH})^3$ (for $V_{GS} \ge V_{TH}$ in saturation).

Since $g_m = \partial I_D/\partial V_{GS} = \beta(V_{GS}-V_{TH})^2$ (with constant $V_{TH}$), integrating at fixed $V_{DS}$ with $I_D = 0$ at $V_{GS} = V_{TH}$ (no current at threshold in this model) gives $I_D = \beta(V_{GS}-V_{TH})^3/3$ for $V_{GS} \ge V_{TH}$ in saturation.

## Grading notes

+2: $I_D = \beta(V_{GS}-V_{TH})^3/3$, with the integration constant zero (stated or implied). +1: correct but with an unspecified integration constant left in. -2 (asserted as fact): $\beta(V_{GS}-V_{TH})^3$ (missing the 1/3), $2\beta(V_{GS}-V_{TH})^3/3$, $\tfrac12\beta(V_{GS}-V_{TH})^2$, or any square-law form.
