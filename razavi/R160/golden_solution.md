# Golden Solution - R160


**Model and parameter assumptions.** Use the Chapter 4 hand calculation with an ideal tail current source, saturated square-law devices, and channel-length modulation omitted from the input-device equations. The question does not specify drain loads or bias voltages, so Table 2.1's \(\lambda=0.1\ \mathrm{V^{-1}}\) is not used in this hand model. From \(U_O=350\ \mathrm{cm^2/(V\,s)}\) and \(t_{ox}=9\times10^{-9}\ \mathrm m\), \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\), giving \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\); the hand calculation rounds this to \(134\ \mu\mathrm{A/V^2}\).

## Reference answer

Let $\Delta V=V_{in1}-V_{in2}$, $\beta=\mu_nC_{ox}(W/L)$, and $I_{SS}$ be the tail current. In the two-device saturated conduction range $|\Delta V|<\sqrt{2I_{SS}/\beta}$, the current difference and branch currents are

$$
\Delta I_D=I_{D1}-I_{D2}
 =\frac{\beta}{2}\Delta V\sqrt{\frac{4I_{SS}}{\beta}-\Delta V^2},
\qquad
I_{D1}=\frac{I_{SS}+\Delta I_D}{2},\quad I_{D2}=\frac{I_{SS}-\Delta I_D}{2}.
$$

At $\Delta V=50\ \mathrm{mV}$, both sizes lie in this range.

| $W/L$ | $I_{D1}$ (mA) | $I_{D2}$ (mA) | $\Delta I_D$ (mA) |
|---|---:|---:|---:|
| $25/0.5$ | 0.5646 | 0.4354 | 0.1292 |
| $50/0.5$ | 0.5911 | 0.4089 | 0.1823 |

The narrower pair produces about $1/\sqrt2$ of the wider pair's current imbalance.

## Grading notes

- +2. Obtain 0.565/0.435 mA (±2%) and compare with 0.591/0.409 mA, showing the smaller imbalance of about $1/\sqrt2$. Accept the exact square-law solution or the small-signal estimate $\Delta I_D\approx G_{m0}\Delta V$, with equilibrium transconductance $G_{m0}=\sqrt{\beta I_{SS}}$. The relative errors in the estimated current differences are about 0.21% and 0.42%, respectively. A harmless notation slip, such as omitting the common-source voltage when only the difference of the overdrives is used, does not cost credit.
- +1. Give the correct sharing for $25/0.5$ with the comparison missing.
- 0. Get only one of the two cases right when both are attempted, including an error confined to the $50/0.5$ case.
- -2. Assert branch currents that do not add up to 1 mA, or use an incorrect formula that gives the wrong sharing for $25/0.5$, such as a larger imbalance for the narrower pair.
