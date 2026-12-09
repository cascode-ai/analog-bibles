# Golden Solution - R164


**Model and parameter assumptions.** Use the Chapter 4 hand calculation with an ideal tail current source, saturated square-law devices, and channel-length modulation omitted from the input-device equations. The question does not specify drain loads or bias voltages, so Table 2.1's \(\lambda=0.1\ \mathrm{V^{-1}}\) is not used in this hand model. From \(U_O=350\ \mathrm{cm^2/(V\,s)}\) and \(t_{ox}=9\times10^{-9}\ \mathrm m\), \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\), giving \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\); the hand calculation rounds this to \(134\ \mu\mathrm{A/V^2}\).

## Reference answer

| $I_{SS}$ | $I_{D1}$ | $I_{D2}$ | $\Delta I_D$ | $\Delta I_D/I_{SS}$ |
|---|---|---|---|---|
| 2 mA | 1.129 mA | 0.871 mA | 0.258 mA | 12.9% |
| 1 mA | 0.591 mA | 0.409 mA | 0.182 mA | 18.2% |

At $\Delta V=V_{in1}-V_{in2}=50$ mV, both devices conduct in saturation. With $\beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$,

$$\Delta I_D=I_{D1}-I_{D2}=\frac{\beta}{2}\Delta V\sqrt{\frac{4I_{SS}}{\beta}-\Delta V^2},
\qquad I_{D1,2}=\frac{I_{SS}\pm\Delta I_D}{2}.$$

The 2 mA case has about $\sqrt{2}$ times the absolute current difference and a smaller fractional imbalance.

## Grading notes

- +2: 1.13/0.87 mA (±2%) and the comparison that the absolute imbalance is larger while the relative imbalance is smaller. Accept the small-signal estimate $G_{m0}\Delta V$, which gives 1.129/0.871 mA at 2 mA and agrees with the exact result within 0.3%.
- +1: Correct values with the comparison missing.
- 0: One case right, including correct 2 mA sharing with an error confined to the 1 mA case.
- -2 (asserted as fact): The currents fail to sum to 2 mA, or a formula error gives the wrong 2 mA sharing, such as a smaller absolute imbalance than at 1 mA.
