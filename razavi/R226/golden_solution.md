# Golden Solution - R226

## Reference answer

At the stated bias, the current-normalized sensitivity is $2.37\ \mathrm{V^{-1}}$.

- Let $\alpha=R_2/(R_1+R_2)=V_{GS}/V_{DD}$ and $V_{ov}=V_{GS}-V_{TH}$. Differentiating $I_{out}=\tfrac12\mu_n C_{ox}(W/L)(\alpha V_{DD}-V_{TH})^2$ gives
  $$\frac{\partial I_{out}}{\partial V_{DD}}=g_m\alpha,\qquad
  \frac{1}{I_{out}}\frac{\partial I_{out}}{\partial V_{DD}}=\frac{2\alpha}{V_{ov}}.$$
- At $I_{out}=0.5\ \mathrm{mA}$, $V_{ov}=\sqrt{2I_{out}/[\mu_n C_{ox}(W/L)]}\approx0.273\ \mathrm{V}$ and $\alpha=(V_{TH}+V_{ov})/V_{DD}\approx0.324$. The unnormalized derivative is about $1.19\ \mathrm{mA/V}$. Multiplying the current-normalized sensitivity by $V_{DD}$ gives the dimensionless sensitivity $2V_{GS}/V_{ov}\approx7.12$.

## Grading notes

- +2: Either normalization, clearly stated, correct within ±5% with the proper expression or its equivalent. Accept $2.37\ \mathrm{V^{-1}}$ for current-only normalization or about 7.1 for the dimensionless sensitivity.
- +1: Correct expression with a small numerical slip, or only the unnormalized $1.19\ \mathrm{mA/V}$ given correctly.
- 0: Correct method with the divider fraction or overdrive taken from a wrong design point.
- -2 (if asserted as fact): A linear dependence that omits the factor 2 (for example, $1.19\ \mathrm{V^{-1}}$ or 3.6 dimensionless), a claim that current falls as $V_{DD}$ rises, or a claim that current is independent of $V_{DD}$.
