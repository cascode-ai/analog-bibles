# Golden Solution - R234

## Reference answer

$$
V_b=2\left[V_{TH}+\sqrt{\frac{2I_{REF}}{\mu_n C_{ox}(W/L)}}\right]\approx1.873\ \mathrm V .
$$

- The diode-connected reference sets $V_X=V_{GS1}\approx0.937\ \mathrm V$.
- Setting $V_Y=V_X$ gives $I_{D2}=I_{D3}=I_{REF}$, so saturated $M_3$ requires $V_{GS3}=V_{GS1}$.
- This bias requires $V_P\ge V_b-V_{TH}\approx1.173\ \mathrm V$.

## Grading notes

- +2: $V_b$ in the range 1.85–1.89 V with $V_{GS}\approx0.94\ \mathrm V$.
- +1: Correct relation $V_b=V_{GS1}+V_{GS3}$ with a small arithmetic slip.
- 0: Correct relation but uses a wrong $W/L$ such as 20 or 100.
- -2 if asserted as fact: Uses $V_b=V_{GS}$ or $V_b=V_{GS}+V_{TH}$, or applies a body-effect threshold shift despite $\gamma=0$.
