# Golden Solution - G022

## Reference answer

At $V_{DS} = 3\ \mathrm{V}$ and $V_{SB} = 0$, the transition frequency $f_T$ is approximately $3.51\ \mathrm{GHz}$, $7.89\ \mathrm{GHz}$, and $12.3\ \mathrm{GHz}$ at $V_{GS} = 1$, $1.5$, and $2\ \mathrm{V}$, respectively ($3.27$, $7.36$, and $11.5\ \mathrm{GHz}$ if the $1+\lambda V_{DS}$ factor is omitted from $g_m$).

| $V_{GS}$ (V) | $V_{ov}$ (V) | $g_m$ (mA/V) | $f_T$ with $1+\lambda V_{DS}$ (GHz) | $f_T$ without $1+\lambda V_{DS}$ (GHz) |
| --- | --- | --- | --- | --- |
| 1 | 0.4 | 0.832 | 3.51 | 3.27 |
| 1.5 | 0.9 | 1.87 | 7.89 | 7.36 |
| 2 | 1.4 | 2.91 | 12.3 | 11.5 |

- Definition: $f_T = \dfrac{g_m}{2\pi(C_{gs}+C_{gd}+C_{gb})}$ with the drain, source, and body at ac ground.
- Gate capacitances: using the standard $\mathrm{SiO_2}$ permittivity $\epsilon_{ox} = 3.45\times10^{-13}\ \mathrm{F/cm}$ and $t_{ox} = 80\ \text{Å} = 80\times10^{-8}\ \mathrm{cm}$, $C_{ox} = \epsilon_{ox}/t_{ox} = 4.3125\ \mathrm{fF/\mu m^2} \approx 4.31\ \mathrm{fF/\mu m^2}$. In the active region ($V_{DS} = 3\ \mathrm{V} > V_{ov}$ at all three biases), $C_{gs} = \tfrac{2}{3}WLC_{ox} + C_{gs,\text{ov}} = 28.75 + 2 = 30.75\ \mathrm{fF}$, $C_{gd} = 2\ \mathrm{fF}$ (overlap only), and $C_{gb} = 5\ \mathrm{fF}$, giving $C_{gs}+C_{gd}+C_{gb} = 37.75\ \mathrm{fF}$.
- Transconductance: with $V_{SB} = 0$, $V_t = 0.6\ \mathrm{V}$ and $g_m = k'(W/L)(V_{GS}-V_t)(1+\lambda V_{DS}) = (1.94\ \mathrm{mA/V^2})\,V_{ov}\,(1.072)$, yielding $0.832$, $1.87$, and $2.91\ \mathrm{mA/V}$ for $V_{ov} = 0.4$, $0.9$, and $1.4\ \mathrm{V}$.
- Scaling: because the gate capacitance is bias-independent in the active region and $g_m \propto V_{ov}$, $f_T$ increases linearly with overdrive voltage.

## Grading notes

- +2: all three values within $\pm 5\%$ of either set ($3.51/7.89/12.3\ \mathrm{GHz}$ or $3.27/7.36/11.5\ \mathrm{GHz}$), with $C_{gs}$ including both the $2/3$ channel factor and overlap capacitance, and both $C_{gd}$ and $C_{gb}$ included.
- +1: one value off due to an arithmetic slip, or the overlap capacitances (or $C_{gd}$ alone) omitted (values $\approx 6\text{--}12\%$ high).
- 0: $C_{gb}$ omitted (giving values $\approx 15\%$ high), or only one or two of the three bias points correct.
- -2 (asserted as fact): $C_{gs} = WLC_{ox}$ without the $2/3$ factor combined with other errors giving values off by $> 25\%$, claiming $f_T$ is independent of $V_{GS}$, or computing $g_m$ with a wrong formula (e.g., missing $W/L$).
