# Detailed solution - R164


**Model and parameter assumptions.** Use the Chapter 4 hand calculation with an ideal tail current source, saturated square-law devices, and channel-length modulation omitted from the input-device equations. The question does not specify drain loads or bias voltages, so Table 2.1's \(\lambda=0.1\ \mathrm{V^{-1}}\) is not used in this hand model. From \(U_O=350\ \mathrm{cm^2/(V\,s)}\) and \(t_{ox}=9\times10^{-9}\ \mathrm m\), \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\), giving \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\); the hand calculation rounds this to \(134\ \mu\mathrm{A/V^2}\).

### Step 1 — Derive the signed current difference

Take matched devices in saturation, with an ideal tail current and channel-length modulation omitted in this hand calculation. Define $\beta=\mu_nC_{ox}(W/L)$, $\Delta V=V_{in1}-V_{in2}$ and $V_{ov,j}=V_{GSj}-V_{TH}$ for device $j$. While both devices conduct, $I_{Dj}=\beta V_{ov,j}^2/2$. The common source and equal thresholds give $V_{ov,1}-V_{ov,2}=\Delta V$. The tail source gives $I_{D1}+I_{D2}=I_{SS}$.

$$
\begin{aligned}
(V_{ov,1}+V_{ov,2})^2
&=2(V_{ov,1}^2+V_{ov,2}^2)-(V_{ov,1}-V_{ov,2})^2
=\frac{4I_{SS}}{\beta}-\Delta V^2,\\
\Delta I_D\equiv I_{D1}-I_{D2}
&=\frac{\beta}{2}(V_{ov,1}-V_{ov,2})(V_{ov,1}+V_{ov,2})
=\frac{\beta}{2}\Delta V\sqrt{\frac{4I_{SS}}{\beta}-\Delta V^2}.
\end{aligned}
$$

The sum of overdrives is positive. At full steering one overdrive is zero and the other is $|\Delta V|$, so the boundary is $|\Delta V|=\sqrt{2I_{SS}/\beta}$. The formula applies inside that boundary and extends to it by continuity. Beyond it the current difference is fixed at $+I_{SS}$ or $-I_{SS}$ according to the input polarity.

### Step 2 — Recover the branch currents

Adding and subtracting the current sum and difference gives

$$I_{D1}=\frac{I_{SS}+\Delta I_D}{2},\qquad I_{D2}=\frac{I_{SS}-\Delta I_D}{2}.$$

With $\beta=(134\ \mu\mathrm{A/V^2})(50/0.5)=13.4\ \mathrm{mA/V^2}$, the full-steering magnitudes $\sqrt{2I_{SS}/\beta}$ are 0.546 V at 2 mA and 0.386 V at 1 mA. A 50 mV input difference is below both boundaries, so the two-device formula applies in both cases. For 2 mA it gives

$$
\begin{aligned}
\Delta I_D
&=\frac{13.4\ \mathrm{mA/V^2}}{2}(0.050\ \mathrm{V})
\sqrt{\frac{4(2.000\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}-(0.050\ \mathrm{V})^2}\\
&\approx0.2583\ \mathrm{mA},\\
I_{D1}&\approx(2.000+0.2583)\ \mathrm{mA}/2=1.1292\ \mathrm{mA},\\
I_{D2}&\approx(2.000-0.2583)\ \mathrm{mA}/2=0.8708\ \mathrm{mA}.
\end{aligned}
$$

Both currents are positive, sum to 2 mA, and the higher-input device carries the larger current.

### Step 3 — Compare with the 1 mA split

Repeating the same calculation with $I_{SS}=1$ mA gives $\Delta I_D\approx0.1823$ mA. The resulting splits and fractions are

| $I_{SS}$ | $I_{D1}$ | $I_{D2}$ | $\Delta I_D$ | $\Delta I_D/I_{SS}$ |
|---|---|---|---|---|
| 2 mA | 1.129 mA | 0.871 mA | 0.258 mA | 12.9% |
| 1 mA | 0.591 mA | 0.409 mA | 0.182 mA | 18.2% |

Near equilibrium, the square root in Step 1 approaches $\sqrt{4I_{SS}/\beta}$, so $\Delta I_D\approx G_{m0}\Delta V$ with $G_{m0}=\sqrt{\beta I_{SS}}$. This explains why the absolute difference grows by roughly $\sqrt{2}$ when the tail current doubles. The relative difference falls because the total current grows faster than the difference.

**Common mistake:** Adding the same current to both 1 mA branches can satisfy the 2 mA sum but leaves the difference unchanged. Both the sum and the square-law input relation must hold.
