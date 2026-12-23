# Golden Solution - R517

## Reference answer

$g_m = (3I_D)^{2/3}\beta^{1/3} = \sqrt[3]{9\beta I_D^2} \approx 2.08\,\beta^{1/3}I_D^{2/3}$, and $g_m = \dfrac{3I_D}{V_{GS} - V_{TH}}$ (in saturation, $V_{GS} > V_{TH}$).

- Integrating $g_m = \partial I_D/\partial V_{GS} = \beta(V_{GS}-V_{TH})^2$ at fixed $V_{DS}$ (constant $V_{TH}$, neglecting channel-length modulation) with $I_D = 0$ at $V_{GS} = V_{TH}$ gives $I_D = \beta(V_{GS}-V_{TH})^3/3$ for $V_{GS} \ge V_{TH}$, so $V_{GS}-V_{TH} = (3I_D/\beta)^{1/3}$.
- Substituting into $g_m = \beta(V_{GS}-V_{TH})^2$ gives $g_m = \beta(3I_D/\beta)^{2/3} = (3I_D)^{2/3}\beta^{1/3}$.
- Dividing for $V_{GS} > V_{TH}$: $g_m/I_D = 3/(V_{GS}-V_{TH})$, so $g_m = 3I_D/(V_{GS}-V_{TH})$. These replace the square-law forms $\sqrt{2\mu C_{ox}(W/L)I_D}$ and $2I_D/(V_{GS}-V_{TH})$.

## Grading notes

- +2: both expressions correct (any algebraically equivalent form accepted, e.g., $(3I_D)^{2/3}\beta^{1/3}$, $3^{2/3}\beta^{1/3}I_D^{2/3}$, $\sqrt[3]{9\beta I_D^2}$, or $\approx 2.08\,\beta^{1/3}I_D^{2/3}$ with the exact form; and $3I_D/(V_{GS}-V_{TH})$), derived from $I_D = \beta(V_{GS}-V_{TH})^3/3$.
- +1: correct cubic current law $I_D = \beta(V_{GS}-V_{TH})^3/3$ and both expressions have the right functional form ($g_m \propto \beta^{1/3}I_D^{2/3}$ and $g_m \propto I_D/(V_{GS}-V_{TH})$), with an isolated numerical-coefficient slip in one expression (e.g., $3^{1/3}$ instead of $3^{2/3}$).
- 0: exactly one of the two expressions is correct after establishing $I_D = \beta(V_{GS}-V_{TH})^3/3$ while the other fails due to an isolated algebraic or fractional-power slip (e.g., obtaining $g_m = 3I_D/(V_{GS}-V_{TH})$ correctly but mis-squaring $(3I_D/\beta)^{1/3}$ to write $\beta^{1/3}(3I_D)^{1/3}$); or both expressions keep the right power-law scalings ($\beta^{1/3}I_D^{2/3}$ and $I_D/(V_{GS}-V_{TH})$) after omitting the integration factor $1/3$ consistently (giving $I_D = \beta(V_{GS}-V_{TH})^3$, $g_m = \beta^{1/3}I_D^{2/3}$, and $g_m = I_D/(V_{GS}-V_{TH})$). Does not apply when square-law formulas are asserted for this device.
- −2 (asserted as fact): asserting the square-law forms ($\sqrt{2\beta I_D}$ or $2I_D/(V_{GS}-V_{TH})$) as valid for this device; or failing to obtain the cubic current law $I_D \propto (V_{GS}-V_{TH})^3$ and asserting an incorrect power law such as $g_m \propto I_D^{1/3}$ or $g_m \propto I_D^{1/2}$ with neither expression validly derived.
