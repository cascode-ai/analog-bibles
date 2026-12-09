# Detailed solution - R165


**Model and parameter assumptions.** Use the Chapter 4 hand calculation with an ideal tail current source, saturated square-law devices, and channel-length modulation omitted from the input-device equations. The question does not specify drain loads or bias voltages, so Table 2.1's \(\lambda=0.1\ \mathrm{V^{-1}}\) is not used in this hand model. From \(U_O=350\ \mathrm{cm^2/(V\,s)}\) and \(t_{ox}=9\times10^{-9}\ \mathrm m\), \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\), giving \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\); the hand calculation rounds this to \(134\ \mu\mathrm{A/V^2}\).

### Step 1 — Find the current difference as a function of input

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

### Step 2 — Differentiate at fixed tail current

Use the product rule and the derivative $-\Delta V/\sqrt{K-\Delta V^2}$ of the square root, with $K=4I_{SS}/\beta$ fixed.

$$
\begin{aligned}
G_m&=\frac{\partial\Delta I_D}{\partial\Delta V}
=\frac{\beta}{2}\left(\sqrt{K-\Delta V^2}-\frac{\Delta V^2}{\sqrt{K-\Delta V^2}}\right)\\
&=\frac{\beta}{2}\frac{K-2\Delta V^2}{\sqrt{K-\Delta V^2}},
\qquad K=\frac{4I_{SS}}{\beta}.
\end{aligned}
$$

At equilibrium $\Delta V=0$, so $G_{m0}=(\beta/2)\sqrt K=\sqrt{\beta I_{SS}}$. Beyond the full-steering boundary, the ideal current difference is constant and $G_m=0$.

### Step 3 — Evaluate at 50 mV and compare

Here $\beta=(134\ \mu\mathrm{A/V^2})(50/0.5)=13.4\ \mathrm{mA/V^2}$. The cutoff magnitudes $\sqrt{2I_{SS}/\beta}$ are 0.546 V at 2 mA and 0.386 V at 1 mA, both above 50 mV. Use the two-device derivative in Step 2. With $I_{SS}=2$ mA and $\Delta V=0.050$ V,

$$
\begin{aligned}
K&=\frac{4(2\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}\approx0.5970\ \mathrm{V^2},\\
G_m&\approx(6.7\ \mathrm{mA/V^2})\frac{0.5920\ \mathrm{V^2}}{\sqrt{0.5945\ \mathrm{V^2}}}
\approx5.14\ \mathrm{mS}.
\end{aligned}
$$

For 1 mA, the same formula uses $K\approx0.2985\ \mathrm{V^2}$ and gives $G_m\approx3.6145$ mS. The percent reduction in either case is $100(1-G_m/G_{m0})$.

| $I_{SS}$ | $G_m$ at 50 mV | $G_{m0}$ | Reduction |
|---|---|---|---|
| 2 mA | 5.14 mS | 5.18 mS | 0.63% |
| 1 mA | 3.61 mS | 3.66 mS | 1.26% |

The ratio at 50 mV is about 1.42, close to the exact equilibrium ratio $\sqrt{2}$. The cutoff input magnitude increases as $\sqrt{I_{SS}}$, so 50 mV is a smaller fraction of that range at 2 mA.

**Common mistake:** Using $G_{m0}$ directly at 50 mV. The derivative in Step 2 must be evaluated at the specified nonzero input difference.
