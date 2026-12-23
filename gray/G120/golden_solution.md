# Golden Solution - G120

## Reference answer

$R_{L,\min} \approx 316\ \Omega$ (≈ 0.32 kΩ).
- Bias and load line (neglecting base currents): $I_Q = (V_{CC} - V_{BE(\text{on})})/R_3 = 14.3\ \mathrm{V}/5\ \mathrm{k\Omega} = 2.86$ mA, and $V_{ce1} = V_{CC} - (I_{c1} - I_Q)R_L$ with intercepts $V_0 = V_{CC} + I_QR_L$ and $I_0 = I_Q + V_{CC}/R_L$. The instantaneous dissipation along the load line peaks at its midpoint: $P_{\max} = V_0I_0/4 = (V_{CC} + I_QR_L)^2/(4R_L)$.
- Setting $(15 + 0.00286R_L)^2/(4R_L) = 0.2$ W gives $R_L = 316.2\ \Omega \approx 316\ \Omega$ (the other root, $\approx 87.0$ kΩ, is irrelevant: for large $R_L$ the midpoint lies far outside the reachable range and the dissipation stays below $\approx 85$ mW). Graphically: the load line through $Q\,(15\ \mathrm{V},\ 2.86\ \mathrm{mA})$ tangent to the 0.2 W hyperbola. (Retaining $I_{e1} = \frac{\beta_F+1}{\beta_F}I_{c1} = 1.01I_{c1}$ shifts the root slightly to $313\ \Omega$.)
- Check: midpoint at $V_{ce1} = 7.95$ V, $I_{c1} = 25.2$ mA ($V_o = +7.05$ V), within the 30 mA drive limit and below the 14.8 V saturation limit, so it is reachable. Any smaller $R_L$ gives a steeper load line whose reachable segment crosses above the 0.2 W hyperbola.

## Grading notes

+2: $R_L$ within 300–330 Ω with a correct tangency/midpoint (or equivalent graphical/algebraic maximization) argument that includes $I_Q$. +1: 281 Ω from $V_{CC}^2/(4R_L)$ neglecting $I_Q$, or a graphical estimate (or single minor arithmetic slip) outside 300–330 Ω but within ±15% (≈ 269–364 Ω) with sound reasoning. 0: correct method stated, but no numerical result or a numerical error beyond ±15% (without asserting a −2 conceptual error). −2 (asserted as fact): a maximum $R_L$ instead of a minimum, $R_L = V_{CC}/I_Q$ or other unrelated values, or the dissipation limit applied at the quiescent point only.
