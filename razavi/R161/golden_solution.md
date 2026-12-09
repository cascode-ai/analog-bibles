# Golden Solution - R161


**Model and parameter assumptions.** Use the Chapter 4 hand calculation with an ideal tail current source, saturated square-law devices, and channel-length modulation omitted from the input-device equations. The question does not specify drain loads or bias voltages, so Table 2.1's \(\lambda=0.1\ \mathrm{V^{-1}}\) is not used in this hand model. From \(U_O=350\ \mathrm{cm^2/(V\,s)}\) and \(t_{ox}=9\times10^{-9}\ \mathrm m\), \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\), giving \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\); the hand calculation rounds this to \(134\ \mu\mathrm{A/V^2}\).

## Reference answer

Let $\Delta V=V_{in1}-V_{in2}$, $\beta=\mu_nC_{ox}(W/L)$, and $I_{SS}$ be the tail current. At $\Delta V=50\ \mathrm{mV}$, both sizes satisfy $|\Delta V|<\sqrt{2I_{SS}/\beta}$ and both devices operate in saturation. Here $G_m\equiv\partial\Delta I_D/\partial\Delta V$. The differential-current slope and its equilibrium value are

$$
G_m=\frac{\beta}{2}\,
     \frac{4I_{SS}/\beta-2\Delta V^2}{\sqrt{4I_{SS}/\beta-\Delta V^2}},
\qquad
G_{m0}=\sqrt{\beta I_{SS}}.
$$

| $W/L$ | $G_m$ at 50 mV (mS) | $G_{m0}$ (mS) |
|---|---:|---:|
| $25/0.5$ | 2.572 | 2.588 |
| $50/0.5$ | 3.614 | 3.661 |

At 50 mV, the wider pair's transconductance is about $\sqrt2$ times that of the narrower pair.

## Grading notes

- +2. Evaluate $G_m$ at 50 mV using the finite-input slope or an equivalent calculation. Obtain approximately 2.57 mS (±1%) and compare with approximately 3.61 mS for $50/0.5$, with a ratio near $\sqrt2$. The smaller relative drop for the narrower pair (0.6% versus 1.3%), or listing the equilibrium values 2.59 and 3.66 mS, is optional.
- +1. Give the equilibrium values 2.59 and 3.66 mS as the answer with a comparison, or give the correct finite-input result for $25/0.5$ with the comparison missing.
- 0. Get only one case right when both are attempted, including an error confined to the $50/0.5$ case.
- -2. Assert a result from an incorrect formula that gives the wrong value for $25/0.5$, such as using the single-device $g_m$ at 1 mA or claiming a larger $G_m$ for the narrower pair.
