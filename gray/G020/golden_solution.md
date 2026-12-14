# Golden Solution - G020

## Reference answer

Using standard silicon/oxide constants ($\epsilon_{ox} = 3.45\times10^{-13}\,\mathrm{F/cm}$, $\epsilon_{Si} = 1.04\times10^{-12}\,\mathrm{F/cm}$, $q = 1.6\times10^{-19}\,\mathrm{C}$), the body effect is weak: $\gamma = 0.0946\,\mathrm{V^{1/2}}$, giving $V_t = 0.600$, $0.626$, and $0.646\,\mathrm{V}$ for $V_{SB} = 0$, $0.5$, and $1\,\mathrm{V}$. Since $V_{ov} \le 1.4\,\mathrm{V} < V_{DS} = 2\,\mathrm{V}$, the transistor is in the active region whenever it conducts, so the three curves are nearly identical square-law parabolas shifted right by only $26\,\mathrm{mV}$ and $46\,\mathrm{mV}$.

- $C_{ox} = \epsilon_{ox}/t_{ox} = 3.45\times10^{-13}/(80\times10^{-8}) = 4.31\times10^{-7}\,\mathrm{F/cm^2}$ ($4.31\,\mathrm{fF/\mu m^2}$); $\gamma = \sqrt{2q\epsilon_{Si}N_A}/C_{ox} = 4.08\times10^{-8}/4.31\times10^{-7} = 0.0946\,\mathrm{V^{1/2}}$.
- $V_t = V_{t0} + \gamma(\sqrt{2\phi_f + V_{SB}} - \sqrt{2\phi_f})$: $0.600\,\mathrm{V}$ ($V_{SB}=0$), $0.626\,\mathrm{V}$ ($V_{SB}=0.5\,\mathrm{V}$), $0.646\,\mathrm{V}$ ($V_{SB}=1\,\mathrm{V}$).
- Active-region current ($V_{GS} > V_t$): $I_D = \tfrac{1}{2}k'(W/L)(V_{GS}-V_t)^2(1+\lambda V_{DS}) = 1.017\,\mathrm{mA/V^2}\cdot(V_{GS}-V_t)^2$; $I_D = 0$ for $V_{GS} \le V_t$.

| $V_{SB}$ (V) | $V_t$ (V) | $I_D$ at $V_{GS}=1\,\mathrm{V}$ (mA) | $I_D$ at $V_{GS}=1.5\,\mathrm{V}$ (mA) | $I_D$ at $V_{GS}=2\,\mathrm{V}$ (mA) |
|---:|---:|---:|---:|---:|
| 0 | 0.600 | 0.163 | 0.823 | 1.99 (1.90 without $\lambda$) |
| 0.5 | 0.626 | 0.142 | 0.777 | 1.92 (1.83 without $\lambda$) |
| 1.0 | 0.646 | 0.127 | 0.741 | 1.86 (1.78 without $\lambda$) |

![ID–VGS characteristics at VDS = 2 V for VSB = 0, 0.5, and 1 V](/q/G020/solution-curves.svg)

## Grading notes

- +2: $\gamma$ computed from $N_A$ and $t_{ox}$ ($0.09$–$0.10\,\mathrm{V^{1/2}}$), threshold shifts $\approx 26\,\mathrm{mV}$ and $\approx 46\,\mathrm{mV}$ ($\pm 5\,\mathrm{mV}$), active region throughout, and $I_D(2\,\mathrm{V}) \approx 1.86$–$1.99\,\mathrm{mA}$ for $V_{SB} = 0\text{--}1\,\mathrm{V}$ within $\pm 5\%$ (with or without the $1+\lambda V_{DS}$ factor).
- +1: right curves with one slip, or values given only at a few points with the small spacing correctly described.
- 0: body effect computed with a slip that changes the shifts noticeably (e.g. by a factor $\approx 2$), rest sound.
- −2 (asserted as fact): a typical $\gamma$ (e.g. $0.4$–$0.5\,\mathrm{V^{1/2}}$) assumed instead of computing it (giving shifts of $0.1$–$0.25\,\mathrm{V}$); threshold decreasing with $V_{SB}$; or the device treated as in triode.
