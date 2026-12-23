# Golden Solution - A174

## Reference answer

Circuits 3 and 4 (equal).

Basis (using p-channel parameters at current $I$ as the reference, $g_{mP}$ and $r_{dsN} = 1/(\lambda_N I)$: with equal $W/L$, $K'_N = 2K'_P$, and $\lambda_P = 2\lambda_N$, we have $g_{mN} = \sqrt{2}\,g_{mP}$, $r_{dsP} = r_{dsN}/2$, and at current $2I$ we have $r_{dsN}(2I) = r_{dsN}/2$ and $r_{dsP}(2I) = r_{dsP}/2 = r_{dsN}/4$; a cascoded branch with source resistance $R_S$ has $R_{\text{cas}} = r_{ds,\text{cas}} + (1 + g_{m,\text{cas}}r_{ds,\text{cas}})R_S \approx g_{m,\text{cas}}r_{ds,\text{cas}}R_S$ for $g_mr_{ds} \gg 1$):
- C1: n-input + n-cascode ($R_{dn} \approx g_{mN}r_{dsN}^2 = \sqrt{2}\,g_{mP}r_{dsN}^2$), simple p-source load ($R_{up} = r_{dsP} = 0.5\,r_{dsN}$). $R_{out} \approx r_{dsP} = 0.5\,r_{dsN}$.
- C2: p-input + p-cascode ($R_{up} \approx g_{mP}r_{dsP}^2 = 0.25\,g_{mP}r_{dsN}^2$), simple n-sink load ($R_{dn} = r_{dsN}$). $R_{out} \approx r_{dsN}$.
- C3: n-input + n-cascode ($R_{dn} \approx g_{mN}r_{dsN}^2 = \sqrt{2}\,g_{mP}r_{dsN}^2$), p-cascode load ($R_{up} \approx g_{mP}r_{dsP}^2 = 0.25\,g_{mP}r_{dsN}^2$). Both sides are cascoded: $R_{out} \approx (g_{mP}r_{dsP}^2)\parallel(g_{mN}r_{dsN}^2) = \dfrac{8-\sqrt{2}}{31}\,g_{mP}r_{dsN}^2 \approx 0.212\,g_{mP}r_{dsN}^2$.
- C4: p-input + p-cascode, n-cascode load. Setting $v_{\text{in}} = 0$ leaves the exact same small-signal network as C3 on both sides of $v_{\text{out}}$, so $R_{out,4} = R_{out,3} \approx 0.212\,g_{mP}r_{dsN}^2$.
- C5: n-input at $2I$ plus extra p-source at $I$ feeding the n-cascode source ($R_{S,5} = r_{dsN}(2I)\parallel r_{dsP} = r_{dsN}/4$, $R_{dn} \approx \frac{\sqrt{2}}{4}\,g_{mP}r_{dsN}^2 \approx 0.354\,g_{mP}r_{dsN}^2$), simple p-source load ($R_{up} = r_{dsP}$). $R_{out} \approx r_{dsP} = 0.5\,r_{dsN}$.
- C6: p-input at $2I$ plus extra n-sink at $I$ at the p-cascode source ($R_{S,6} = r_{dsP}(2I)\parallel r_{dsN} = r_{dsN}/5$, $R_{up} \approx \frac{1}{10}\,g_{mP}r_{dsN}^2 = 0.100\,g_{mP}r_{dsN}^2$), simple n-sink load ($R_{dn} = r_{dsN}$). $R_{out} \approx r_{dsN}$.
- Since $g_{mP}r_{dsN} = 2/(\lambda_N V_{ov,P}) \gg 1$, the doubly cascoded C3 and C4 have output resistances of order $g_mr_{ds}^2$, larger than the single-$r_{ds}$ output resistances of C1, C2, C5, and C6 by a factor of order $g_mr_{ds} \gg 1$, and $R_{out,3} = R_{out,4}$ identically.

## Grading notes

+2: Circuits 3 and 4 (equal), both with cascoded devices on both sides, giving $R_{out} \approx (g_{mP}r_{dsP}^2)\parallel(g_{mN}r_{dsN}^2) = \frac{8-\sqrt{2}}{31}\,g_{mP}r_{dsN}^2 \approx 0.212\,g_{mP}r_{dsN}^2$ (recognizing that the two are equal and of order $g_mr_{ds}^2 \gg r_{ds}$ suffices even without evaluating the numerical prefactor). +1: Circuits 3 and 4 named with incomplete justification, or only one of Circuits 3 and 4 named after recognizing that both sides must be cascoded (e.g., overlooking that swapping the input side leaves $R_{out}$ unchanged). 0: correct output-resistance expressions for the circuits without making a clear choice. −2 (asserted as fact): any circuit with a simple current-source load (1, 2, 5, or 6) named as having the highest output resistance.
