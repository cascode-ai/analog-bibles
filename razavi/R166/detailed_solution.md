# Detailed solution - R166


**Model and parameter assumptions.** Use the Chapter 4 hand calculation with an ideal tail current source, saturated square-law devices, and channel-length modulation omitted from the input-device equations. The question does not specify drain loads or bias voltages, so Table 2.1's \(\lambda=0.1\ \mathrm{V^{-1}}\) is not used in this hand model. From \(U_O=350\ \mathrm{cm^2/(V\,s)}\) and \(t_{ox}=9\times10^{-9}\ \mathrm m\), \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\), giving \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\); the hand calculation rounds this to \(134\ \mu\mathrm{A/V^2}\).

### Step 1 — Determine the two-device operating range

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

### Step 2 — Normalize the differential transconductance

Set $V_{ov}=\sqrt{I_{SS}/\beta}$, the equilibrium overdrive obtained from $I_D=I_{SS}/2$. Differentiate Step 1 by the product rule at fixed $I_{SS}$. Then substitute $4I_{SS}/\beta=4V_{ov}^2$ and divide by the equilibrium slope.

$$
\begin{aligned}
G_m&=\frac{\partial\Delta I_D}{\partial\Delta V}
=\frac{\beta}{2}\frac{4I_{SS}/\beta-2\Delta V^2}{\sqrt{4I_{SS}/\beta-\Delta V^2}},\\
G_{m0}&=G_m(0)=\sqrt{\beta I_{SS}},\\
\frac{G_m}{G_{m0}}&=\frac{2-x^2}{\sqrt{4-x^2}},
\qquad x=\frac{|\Delta V|}{V_{ov}},\quad 0\le x\le\sqrt{2}.
\end{aligned}
$$

The ratio is even in $\Delta V$ and decreases from 1 to 0 as $x$ goes from zero to $\sqrt{2}$. At and beyond the full-steering boundary $G_m=0$ in the ideal model.

### Step 3 — Solve for the required remaining fraction

Let $r=G_m/G_{m0}$ and $u=x^2$. The 10% and 90% drops require $r=0.9$ and $r=0.1$. With $0\le u\le 2$, squaring the first equation gives the quadratic below.

$$
\begin{aligned}
2-u&=r\sqrt{4-u},\\
u^2-(4-r^2)u+4(1-r^2)&=0,\\
u&=\frac{4-r^2\ \pm\sqrt{(4-r^2)^2-16(1-r^2)}}{2}.
\end{aligned}
$$

For example, with $r=0.9$ the equation is $u^2-3.19u+0.76=0$. In both cases the larger root exceeds 2, so it lies beyond the full-steering boundary. The smaller roots give the required ratios when substituted in $(2-u)/\sqrt{4-u}$.

| Drop | $r$ | Accepted $u$ | Rejected $u$ | $x=\sqrt{u}$ |
|---|---|---|---|---|
| 10% | 0.9 | 0.259326 | 2.930674 | 0.509241 |
| 90% | 0.1 | 1.853490 | 2.136510 | 1.361429 |

### Step 4 — Convert to volts and compare

Use $\beta=(134\ \mu\mathrm{A/V^2})(50/0.5)=13.4\ \mathrm{mA/V^2}$ and $|\Delta V|=xV_{ov}$. The equilibrium overdrives are $\sqrt{(2\ \mathrm{mA})/\beta}\approx0.38633$ V and $\sqrt{(1\ \mathrm{mA})/\beta}\approx0.27318$ V. For example, the 10% drop at 2 mA occurs at $(0.509241)(0.38633\ \mathrm{V})\approx0.197$ V. Applying the same conversion to the other thresholds gives

| $I_{SS}$ | 10% drop | 90% drop | Full steering |
|---|---|---|---|
| 2 mA | 0.197 V | 0.526 V | 0.546 V |
| 1 mA | 0.139 V | 0.372 V | 0.386 V |

Each threshold is below its corresponding full-steering input. Either sign of the listed input difference gives the same reduction. Since the normalized threshold $x$ is fixed for a given $r$, doubling the tail current multiplies each threshold magnitude by $\sqrt{2}$.

**Common mistake:** Keeping a root of the squared equation with $u>2$. There the current is fully steered and $G_m/G_{m0}$ is zero.
