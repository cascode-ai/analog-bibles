# Golden Solution - R163

## Reference answer

Each transistor has an equilibrium overdrive of 0.386 V at a 2 mA tail current, versus 0.273 V at 1 mA. For matched saturated devices, $I_D=I_{SS}/2$, so

$$V_{GS}-V_{TH}=\sqrt{\frac{2I_D}{\beta}}=\sqrt{\frac{I_{SS}}{\beta}},\qquad \beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}.$$

Doubling $I_{SS}$ multiplies the overdrive by $\sqrt{2}$.

## Grading notes

- +2: 0.386 V (±3%) with the $\sqrt{2}$ comparison.
- +1: Correct value with the comparison missing.
- 0: Correct formula with an arithmetic error.
- -2 (asserted as fact): 0.546 V from assigning the full 2 mA to one device at equilibrium, or scaling the overdrive by a factor of 2.
