# Golden Solution - R138

## Reference answer

Part (a) supplies $I_D=0.5\ \mathrm{mA}$, $V_{GS2}-V_{GS1}=0.5\ \mathrm V$, and $\lambda=0$. The problem prints $\mathrm{V^{-1}}$ for $\gamma$. The square-root difference in the threshold law has units of $\mathrm{V^{1/2}}$, so the Table 2.1 GAMMA definition requires $\gamma=0.45\ \mathrm{V^{1/2}}$.

$(W/L)_1 \approx 8.4 \times 10^3$ (an enormous device, e.g., $W \approx 4.2$ mm for $L = 0.5\ \mu\mathrm{m}$), $(W/L)_2 \approx 11.7$ (unchanged, $V_b = 1.5$ V); minimum input $V_{in,min} \approx 1.69$ V.

- $V_{out} = 1.5$ V, so $V_{SB1} = 1.5$ V: $V_{TH1} = 0.7 + 0.45(\sqrt{2.4} - \sqrt{0.9}) = 0.9702$ V. With $V_{GS1} = 1$ V, the overdrive is only $V_{ov1} = 0.0298$ V $\implies (W/L)_1 = 1\ \mathrm{mA}/[134\ \mu\mathrm{A/V^2} \times (0.0298\ \mathrm{V})^2] \approx 8.4 \times 10^3$ (using unrounded $V_{ov1}$; in practice the device would be near weak inversion, where the square law is stretched).
- $M_2$ (source grounded, no body effect): $V_{GS2} = 1.5$ V, $V_{ov2} = 0.8$ V, $(W/L)_2 \approx 11.7$.
- $M_2$ saturated requires $V_{out} \ge 0.8$ V. There $V_{TH1} = 0.7 + 0.45(\sqrt{1.7} - \sqrt{0.9}) = 0.8598$ V and $V_{GS1} = 0.8598 + 0.0298 = 0.8896$ V, so $V_{in,min} = 0.8 + 0.8896 \approx 1.69$ V (lower than the 1.8 V without body effect, because $V_{TH1}$ drops as $V_{out}$ falls).

## Grading notes

+2: $V_{TH1}$ ≈ 0.97 V, $(W/L)_1$ ≈ 8.4×10³ (±10%), $(W/L)_2$ ≈ 11.7, $V_{in,min}$ ≈ 1.69 V (±0.02 V). Also award full credit when the answer flags the printed unit and uses the dimensionally correct GAMMA coefficient. +1: minimum input computed with $V_{TH1}$ frozen at its 1.5-V value (≈ 1.80 V), or one slip elsewhere. 0: sizes right but the minimum input missing or wrong in method. -2 (asserted as fact): body effect applied to $M_2$, $(W/L)_1$ left at the γ = 0 value (≈ 83), or the minimum input set by $M_1$ instead of $M_2$.
