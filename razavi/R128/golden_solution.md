# Golden Solution - R128

## Reference answer

$M_1$ enters the triode region first, at $V_{out,min} \approx 2.43$ V ($I_D \approx 0.566$ mA, $V_{in} \approx 0.99$ V). With both devices saturated, the output spans from ≈ 2.43 V up to the cutoff limit $V_{out} \to V_{DD} = 3$ V ($I_D \to 0^+$), giving a full output range of ≈ 0.57 V; below the 2.5-V bias point the downward headroom is only ≈ 66 mV (corresponding to a maximum symmetric swing around 2.5 V of ≈ 0.132 $\mathrm{V_{pp}}$).

- Using part (a)'s $V_b \approx 1.705$ V and Table 2.1 ($\mu_nC_{ox} \approx 134\ \mu\mathrm{A/V^2}$, neglecting $\lambda$ in hand calculation), as $V_{out}$ falls the current rises: $V_{out} = 3 - I_DR_D$. With $V_b$ fixed, $V_X = V_b - V_{TH2}(V_X) - \sqrt{2I_D/\beta_2}$ falls, while $M_1$ needs $V_X \ge \sqrt{2I_D/\beta_1}$ ($\beta_1 = 13.4$, $\beta_2 = 2.68\ \mathrm{mA/V^2}$).
- $M_1$'s margin (50 mV at 0.5 mA) closes at $I_D = 0.566$ mA: $V_X = V_{ov1} = 0.291$ V, $V_{out} = 2.434$ V.
- $M_2$ is far from triode there: it needs $V_{out} \ge V_b - V_{TH2} \approx 0.94$ V, a margin of ≈ 1.5 V.
- Upper limit: $V_{out} \to V_{DD}$ is approached in the cutoff limit $I_D \to 0^+$ ($R_D$ load), with both devices remaining saturated up to cutoff.

## Grading notes

+2: $M_1$ identified as entering triode first (because $V_X$ falls as the current rises), with $V_{out,min}$ ≈ 2.43 V (±0.02 V) and a clearly distinguished swing statement: either the full saturation range ≈ 0.57 V up to the $V_{DD} = 3$ V cutoff limit ($I_D \to 0^+$), the downward headroom ≈ 66 mV (60–70 mV) below the 2.5-V bias point, or the maximum symmetric swing ≈ 0.132 $\mathrm{V_{pp}}$ around 2.5 V. +1: $M_1$ first with the right mechanism but the limit only estimated roughly (e.g., 2.40–2.47 V without body effect) or the upper limit / swing definition omitted. 0: correct statement that $M_1$ enters first but no numbers. -2 (asserted as fact): $M_2$ entering triode first with $V_{out,min} \approx V_b - V_{TH2} \approx 0.93$ V (constant-current assumption), or a swing of the order of 1.5 V or more.
