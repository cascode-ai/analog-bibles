# Golden Solution - grsim-03-04

## Reference answer

- Edge of the triode region: $V_i \approx 1.281\ \mathrm{V}$, $V_o \approx 0.681\ \mathrm{V}$, and $A_v \approx -6.81$.
- Unity small-signal voltage gain in the active region ($|A_v| = 1$, i.e. $A_v = -1$): $V_i = 0.70\ \mathrm{V}$ and $V_o = 2.95\ \mathrm{V}$.
- Maximum small-signal voltage gain: $|A_v|_{\max} \approx 6.81$ ($A_v \approx -6.81$), attained at the edge of the triode region ($V_i \approx 1.281\ \mathrm{V}$, $V_o \approx 0.681\ \mathrm{V}$).

Key derivations and verification (with $k' = \mu_n C_{ox} = 200\ \mu\mathrm{A/V^2}$, $W/L = 10$, $k'(W/L) = 2\ \mathrm{mA/V^2}$, $\lambda = 0$, and $V_{ov} = V_i - V_t$):

- Active-region transfer curve ($V_{ov} > 0$, $V_o \ge V_{ov}$): $I_D = \tfrac{1}{2}k'(W/L)V_{ov}^2$, so $V_o = V_{DD} - I_D R_D = 3\ \mathrm{V} - (5\ \mathrm{V^{-1}})V_{ov}^2$, and the small-signal gain is $A_v = dV_o/dV_i = -g_m R_D = -k'(W/L)R_D V_{ov} = -(10\ \mathrm{V^{-1}})V_{ov}$.
- Triode edge ($V_o = V_{ov}$): $3 - 5V_{ov}^2 = V_{ov} \Rightarrow 5V_{ov}^2 + V_{ov} - 3 = 0 \Rightarrow V_{ov} = (-1 + \sqrt{61})/10 \approx 0.681\ \mathrm{V}$, giving $V_i = V_t + V_{ov} \approx 1.281\ \mathrm{V}$, $V_o \approx 0.681\ \mathrm{V}$, and $A_v \approx -6.81$.
- Active-region unity gain ($|A_v| = 1$): $(10\ \mathrm{V^{-1}})V_{ov} = 1 \Rightarrow V_{ov} = 0.10\ \mathrm{V}$, giving $V_i = 0.70\ \mathrm{V}$ and $V_o = 3 - 5(0.10)^2 = 2.95\ \mathrm{V}$. Because $V_o = 2.95\ \mathrm{V} > V_{ov} = 0.10\ \mathrm{V}$, the transistor is in the active region.
- Maximum gain: $|A_v|$ rises linearly with $V_{ov}$ in the active region, whereas in the triode region ($V_o < V_{ov}$), implicit differentiation of $V_o = V_{DD} - R_D k'(W/L)(V_{ov}V_o - V_o^2/2)$ yields $A_v = -R_D k'(W/L)V_o/[1 + R_D k'(W/L)(V_{ov} - V_o)]$, whose magnitude decreases monotonically as $V_i$ increases. Thus $|A_v|_{\max} \approx 6.81$ occurs at the triode edge.
- Expected SPICE verification: a DC sweep of $V_i$ from $0$ to $3\ \mathrm{V}$ with a level-1 NMOS model (`kp=200u vto=0.6 lambda=0`, `W=10u L=1u`) reproduces $V_o(V_i)$ and its derivative $dV_o/dV_i$ at all key points within the sweep step.

![Common-source transfer curve Vo(Vi) and small-signal gain magnitude −Av, with the unity-gain point and triode edge marked](/q/grsim-03-04/solution-transfer.svg)

## Grading notes

Hand results: +2 requires all of $V_i \approx 1.28\ \mathrm{V}$, $V_o \approx 0.68\ \mathrm{V}$, $A_v \approx -6.8$ at the triode edge; $V_i = 0.70\ \mathrm{V}$, $V_o = 2.95\ \mathrm{V}$ at unity gain; maximum $|A_v| \approx 6.8$ (within ±2%). A correct simulation shows a flat $V_o = 3\ \mathrm{V}$ below $V_i = 0.6\ \mathrm{V}$, a parabolic fall, slope −1 at $V_i = 0.70\ \mathrm{V}$, the steepest slope ≈ −6.8 at $V_i \approx 1.28\ \mathrm{V}$ ($V_o \approx 0.68\ \mathrm{V}$), and a flattening triode tail (with $\lambda = 0$ and no `LD`, agreement within ~1%). −2 (asserted as fact): the maximum gain placed elsewhere than at the triode edge, unity gain placed in the triode region, or $g_m$ taken from a wrong formula.
