# Golden Solution - R457

## Reference answer

$(W/L)_{1,2} \approx 206$ (W ≈ 103 μm), giving $g_{m1} \approx 2.81$ mS and $|V_{OD1}| \approx 0.36$ V.

- Output stage: $A_2 = g_{m5}(r_{O5}\|r_{O6}) = 8\ \mathrm{mS} \times 3.33\ \mathrm{k\Omega} = 26.67 \approx 26.7$, so the first stage must give $A_1 = 500/26.67 = 18.75$.
- First stage: $A_1 = g_{m1}(r_{O2}\|r_{O4})$, with $r_{O2} = 1/(0.2 \times 0.5\ \mathrm{mA}) = 10$ kΩ (PMOS) and $r_{O4} = 1/(0.1 \times 0.5\ \mathrm{mA}) = 20$ kΩ → 6.67 kΩ; $g_{m1} = 18.75/6.67\ \mathrm{k\Omega} = 2.81$ mS.
- $(W/L)_1 = g_{m1}^2/(2\mu_pC_{ox}I_D) = (2.8125\ \mathrm{mS})^2/(2 \times 38.4\ \mu\mathrm{A/V^2} \times 0.5\ \mathrm{mA}) \approx 206$.

## Grading notes

+2: $(W/L)_{1,2} \approx 206$ (195–215), with $A_2 = 26.7$, $A_1 = 18.75$, $r_{O2}\|r_{O4} = 6.67$ kΩ (with $r_{O2} = 10$ kΩ and $r_{O4} = 20$ kΩ if listed individually), and PMOS $\mu_pC_{ox}$. +1: correct method with a small slip (e.g., coarser rounding of $A_2$ or $g_{m1}$ leaving $(W/L)_{1,2}$ outside 195–215 but within ±10%, i.e., 185–227; or swapping $\lambda_p$ and $\lambda_n$ when stating individual $r_{O2}$ and $r_{O4}$, which leaves $r_{O2}\|r_{O4} = 6.67$ kΩ and $(W/L)_{1,2} \approx 206$ unchanged). 0: right method but the first-stage output resistance or branch current wrong by a slip that changes $(W/L)_{1,2}$ by more than 10% (e.g., using $r_{O2}$ or $r_{O4}$ alone instead of $r_{O2}\|r_{O4}$, giving $(W/L)_{1,2} \approx 92$ or $23$; using the same $\lambda$ for both $M_2$ and $M_4$, giving $10$ kΩ or $5$ kΩ and $(W/L)_{1,2} \approx 92$ or $366$; or using the full 1 mA tail current instead of 0.5 mA per branch in $r_O$, giving $3.33$ kΩ and $(W/L)_{1,2} \approx 412$ or $824$). −2 (asserted as fact): $\mu_nC_{ox}$ used for the PMOS input pair (giving $(W/L)_{1,2} \approx 59$), the first-stage gain set to 500 alone (ignoring $A_2$), or $g_m$ formula errors.
