# Golden Solution - R166


**Model and parameter assumptions.** Use the Chapter 4 hand calculation with an ideal tail current source, saturated square-law devices, and channel-length modulation omitted from the input-device equations. The question does not specify drain loads or bias voltages, so Table 2.1's \(\lambda=0.1\ \mathrm{V^{-1}}\) is not used in this hand model. From \(U_O=350\ \mathrm{cm^2/(V\,s)}\) and \(t_{ox}=9\times10^{-9}\ \mathrm m\), \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\), giving \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\); the hand calculation rounds this to \(134\ \mu\mathrm{A/V^2}\).

## Reference answer

The entries are magnitudes of $V_{in1}-V_{in2}$. Either polarity gives the same transconductance drop.

| $I_{SS}$ | 10% drop | 90% drop | Full steering |
|---|---|---|---|
| 2 mA | 0.197 V | 0.526 V | 0.546 V |
| 1 mA | 0.139 V | 0.372 V | 0.386 V |

With $V_{ov}=\sqrt{I_{SS}/\beta}$ and $\beta=\mu_nC_{ox}(W/L)$, set $x=|V_{in1}-V_{in2}|/V_{ov}$. Within $x\le\sqrt{2}$,

$$\frac{G_m}{G_{m0}}=\frac{2-x^2}{\sqrt{4-x^2}}.$$

The remaining fractions 0.9 and 0.1 give $x=0.50924$ and $1.36143$, respectively. Doubling $I_{SS}$ multiplies both voltage thresholds by $\sqrt{2}$.

## Grading notes

- +2: About 0.197 V and 0.526 V (±3%) at 2 mA, and about 0.139 V and 0.372 V at 1 mA, or the statement that the 1 mA values are $1/\sqrt{2}$ of the 2 mA values. Noting the $\sqrt{2}$ increase in $G_{m0}$ is optional.
- +1: Correct 2 mA values with the 1 mA comparison missing or wrong.
- 0: One value correct.
- -2 (asserted as fact): A narrower range at higher current or values obtained from an incorrect expression.
