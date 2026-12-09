# Golden Solution - R163


**Model and parameter assumptions.** Use the Chapter 4 hand calculation with an ideal tail current source, saturated square-law devices, and channel-length modulation omitted from the input-device equations. The question does not specify drain loads or bias voltages, so Table 2.1's \(\lambda=0.1\ \mathrm{V^{-1}}\) is not used in this hand model. From \(U_O=350\ \mathrm{cm^2/(V\,s)}\) and \(t_{ox}=9\times10^{-9}\ \mathrm m\), \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\), giving \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\); the hand calculation rounds this to \(134\ \mu\mathrm{A/V^2}\).

## Reference answer

Each transistor has an equilibrium overdrive of 0.386 V at a 2 mA tail current, versus 0.273 V at 1 mA. For matched saturated devices, $I_D=I_{SS}/2$, so

$$V_{GS}-V_{TH}=\sqrt{\frac{2I_D}{\beta}}=\sqrt{\frac{I_{SS}}{\beta}},\qquad \beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}.$$

Doubling $I_{SS}$ multiplies the overdrive by $\sqrt{2}$.

## Grading notes

- +2: 0.386 V (±3%) with the $\sqrt{2}$ comparison.
- +1: Correct value with the comparison missing.
- 0: Correct formula with an arithmetic error.
- -2 (asserted as fact): 0.546 V from assigning the full 2 mA to one device at equilibrium, or scaling the overdrive by a factor of 2.
