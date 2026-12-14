# Golden Solution - G021

## Reference answer

Using standard silicon/oxide constants ($\epsilon_{ox} = 3.45\times10^{-13}\,\mathrm{F/cm}$, $\epsilon_{Si} = 1.04\times10^{-12}\,\mathrm{F/cm}$, $q = 1.6\times10^{-19}\,\mathrm{C}$): $C_{ox} = 4.31\,\mathrm{fF/\mu m^2}$, $\gamma = \sqrt{2q\epsilon_{Si}N_A}/C_{ox} = 0.0946\,\mathrm{V^{1/2}}$, $V_t = V_{t0} + \gamma(\sqrt{2\phi_f+V_{SB}} - \sqrt{2\phi_f}) = 0.646\,\mathrm{V}$, $V_{ov} = V_{GS} - V_t = 0.354\,\mathrm{V}$. Since $V_{DS} = 2\,\mathrm{V} > V_{ov}$, the transistor is in the active region with $I_{D0} = \tfrac{1}{2}k'(W/L)V_{ov}^2 = 121.3\,\mu\mathrm{A}$ ($I_D = I_{D0}(1+\lambda V_{DS}) = 127.1\,\mu\mathrm{A}$).

| Element | Relation | Value |
|---|---|---|
| $g_m$ | $k'(W/L)V_{ov}(1+\lambda V_{DS})$ | $0.719\,\mathrm{mA/V}$ ($0.686\,\mathrm{mA/V}$ without CLM) |
| $g_{mb}$ | $\chi g_m$, $\chi = \gamma/(2\sqrt{2\phi_f+V_{SB}}) = 0.0374$ | $26.9\,\mu\mathrm{A/V}$ ($25.7\,\mu\mathrm{A/V}$ without CLM) |
| $r_o$ | $1/(\lambda I_{D0})$ | $343\,\mathrm{k\Omega}$ ($328\,\mathrm{k\Omega}$ using $I_D$ with CLM) |
| $C_{gs}$ | $\tfrac{2}{3}WLC_{ox} + C_{ol}$ | $30.8\,\mathrm{fF}$ ($28.8\,\mathrm{fF} + 2\,\mathrm{fF}$) |
| $C_{gd}$, $C_{gb}$ | Overlap only (active region); given | $2\,\mathrm{fF}$, $5\,\mathrm{fF}$ |
| $C_{sb}$ | $C_{sb0}/\sqrt{1 + V_{SB}/\psi_0}$ ($V_{SB} = 1\,\mathrm{V}$) | $12.8\,\mathrm{fF}$ |
| $C_{db}$ | $C_{db0}/\sqrt{1 + V_{DB}/\psi_0}$ ($V_{DB} = V_{DS}+V_{SB} = 3\,\mathrm{V}$) | $8.7\,\mathrm{fF}$ |

![Four-terminal NMOS small-signal equivalent circuit at VGS = 1 V, VDS = 2 V, VSB = 1 V](/q/G021/solution-small-signal.svg)

## Grading notes

- +2: correct topology; $V_t \approx 0.646\,\mathrm{V}$; $g_m$ in $0.68$–$0.73\,\mathrm{mA/V}$, $g_{mb}$ in $24$–$28\,\mu\mathrm{A/V}$, $r_o$ in $320$–$350\,\mathrm{k\Omega}$, $C_{gs}$ in $30$–$32\,\mathrm{fF}$, $C_{gd} = 2\,\mathrm{fF}$, $C_{gb} = 5\,\mathrm{fF}$, $C_{sb}$ in $12.3$–$13.4\,\mathrm{fF}$, $C_{db}$ in $8.3$–$9.1\,\mathrm{fF}$.
- +1: one element wrong by a slip, or $C_{db}$ computed with $V_{DS}$ instead of $V_{DB}$ ($\approx 10.1\,\mathrm{fF}$).
- 0: two or three elements wrong (e.g. overlap omitted and body effect neglected in $V_t$), topology right; or a unit/arithmetic slip in an otherwise correct method (e.g. $80\,\text{Å}$ converted to $8\times10^{-6}\,\mathrm{cm}$, giving $\gamma \approx 0.95\,\mathrm{V^{1/2}}$ and $V_t \approx 1.06\,\mathrm{V}$) that leads the answer to call the device cut off and drop $g_m$, $g_{mb}$, and $r_o$ while getting the junction, overlap, and $C_{gb}$ elements right (not −2).
- −2 (asserted as fact): a typical $\gamma$ assumed instead of computing it (giving $g_{mb}$ several times too large), triode capacitances ($C_{gd} = WLC_{ox}/2$) used in the active region, $C_{gs} = WLC_{ox}$ without the $2/3$, wrong topology, or the device taken as in triode.
