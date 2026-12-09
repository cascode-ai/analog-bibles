# Golden Solution - R162


**Model and parameter assumptions.** Use the Chapter 4 hand calculation with an ideal tail current source, saturated square-law devices, and channel-length modulation omitted from the input-device equations. The question does not specify drain loads or bias voltages, so Table 2.1's \(\lambda=0.1\ \mathrm{V^{-1}}\) is not used in this hand model. From \(U_O=350\ \mathrm{cm^2/(V\,s)}\) and \(t_{ox}=9\times10^{-9}\ \mathrm m\), \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\), giving \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\); the hand calculation rounds this to \(134\ \mu\mathrm{A/V^2}\).

## Reference answer

Let $\Delta V=V_{in1}-V_{in2}$, $I_{SS}$ be the tail current, $\beta=\mu_nC_{ox}(W/L)$, $V_{ov}=\sqrt{I_{SS}/\beta}$ at equilibrium, and $x=\Delta V/V_{ov}$. In the two-device conduction range $|x|<\sqrt2$, the ratio to equilibrium transconductance $G_{m0}$ is

$$
\frac{G_m}{G_{m0}}=\frac{2-x^2}{\sqrt{4-x^2}},
\qquad
|\Delta V|=|x|V_{ov}.
$$

The ratios 0.90 and 0.10 give $|x|\approx0.5092$ and $1.3614$, respectively. The ratio is even in $\Delta V$, so either polarity of the tabulated magnitude gives the same drop.

| $W/L$ | $V_{ov}$ (V) | $\lvert\Delta V\rvert$ for 10% drop (V) | $\lvert\Delta V\rvert$ for 90% drop (V) |
|---|---:|---:|---:|
| $25/0.5$ | 0.3863 | 0.197 | 0.526 |
| $50/0.5$ | 0.2732 | 0.139 | 0.372 |

For each drop, the narrower pair requires $\sqrt2$ times the input magnitude of the wider pair.

## Grading notes

- +2. Obtain approximately 0.197 V and 0.526 V (±3%) and make the $\sqrt2$ comparison with 0.139 V and 0.372 V.
- +1. Give the correct values with the comparison missing, or have one value slightly off.
- 0. Give only one correct value.
- -2. Assert a narrower input range for smaller $W/L$, or report values obtained using an incorrect $G_m$ expression.
