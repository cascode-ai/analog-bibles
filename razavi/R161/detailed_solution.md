# Detailed solution - R161


**Model and parameter assumptions.** Use the Chapter 4 hand calculation with an ideal tail current source, saturated square-law devices, and channel-length modulation omitted from the input-device equations. The question does not specify drain loads or bias voltages, so Table 2.1's \(\lambda=0.1\ \mathrm{V^{-1}}\) is not used in this hand model. From \(U_O=350\ \mathrm{cm^2/(V\,s)}\) and \(t_{ox}=9\times10^{-9}\ \mathrm m\), \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\), giving \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\); the hand calculation rounds this to \(134\ \mu\mathrm{A/V^2}\).

### 1. Find the current difference

Let $I_{SS}$ be the tail current, $\beta=\mu_nC_{ox}(W/L)$, and $\Delta V=V_{in1}-V_{in2}$. Assume the drain voltages allow each conducting NMOS to remain in saturation ($V_{DS}\ge V_{GS}-V_{TH}$). For this hand calculation, channel-length modulation is omitted (\(\lambda=0\)), so the current in each device is $I_{Di}=\beta V_{ov,i}^2/2$, where $V_{ov,i}=V_{in,i}-V_S-V_{TH}$ and $V_S$ is the common-source voltage. The common source and equal thresholds give $V_{ov,1}-V_{ov,2}=\Delta V$.

Define the sum $S=V_{ov,1}+V_{ov,2}$. The ideal tail source sets $I_{D1}+I_{D2}=I_{SS}$. Using the sum and difference of the two overdrives,

$$
\begin{aligned}
I_{SS} &= \frac{\beta}{2}(V_{ov,1}^2+V_{ov,2}^2)
       = \frac{\beta}{4}(S^2+\Delta V^2),\\
S &= \sqrt{\frac{4I_{SS}}{\beta}-\Delta V^2},\\
\Delta I_D &= I_{D1}-I_{D2}
            = \frac{\beta}{2}(V_{ov,1}-V_{ov,2})(V_{ov,1}+V_{ov,2})
            = \frac{\beta}{2}\Delta V S.
\end{aligned}
$$

The two overdrives are $(S+\Delta V)/2$ and $(S-\Delta V)/2$. Both are positive when $S>|\Delta V|$, which gives $|\Delta V|<\sqrt{2I_{SS}/\beta}$. At equality one branch reaches cutoff and the other carries the full tail current.

### 2. Differentiate at the operating point

Write $S=\sqrt{K-\Delta V^2}$, with $K=4I_{SS}/\beta$. The product rule applied to $\Delta I_D=(\beta/2)\Delta V S$ gives

$$
\begin{aligned}
G_m &= \frac{\partial\Delta I_D}{\partial\Delta V}
     = \frac{\beta}{2}\left(\sqrt{K-\Delta V^2}
       -\frac{\Delta V^2}{\sqrt{K-\Delta V^2}}\right)\\
    &= \frac{\beta}{2}\frac{K-2\Delta V^2}{\sqrt{K-\Delta V^2}},
       \qquad K=\frac{4I_{SS}}{\beta}.
\end{aligned}
$$

At equilibrium, $\Delta V=0$, so $G_{m0}=(\beta/2)\sqrt K=\sqrt{\beta I_{SS}}$. This equals the transconductance of one device at half the tail current.

### 3. Evaluate the slope at 50 mV and compare

With $W/L=25/0.5$, $\beta=(134\ \mu\mathrm{A/V^2})(50)=6.7\ \mathrm{mA/V^2}$. Doubling $W/L$ doubles $\beta$ to $13.4\ \mathrm{mA/V^2}$. By step 1, the two-device conduction limits $\sqrt{2I_{SS}/\beta}$ are about 0.546 V and 0.386 V. Both exceed the applied 50 mV.

For the narrower pair, $K=4(1\ \mathrm{mA})/(6.7\ \mathrm{mA/V^2})\approx0.5970\ \mathrm{V^2}$. Substituting $\Delta V=0.050\ \mathrm V$ into step 2 gives

$$
G_m\approx(3.35\ \mathrm{mA/V^2})
          \frac{0.5920\ \mathrm{V^2}}{0.7710\ \mathrm V}
       \approx 2.572\ \mathrm{mS}.
$$

Use the same expression for the wider pair. The relative drop in each case is $1-G_m/G_{m0}$.

| $W/L$ | $K$ (V²) | $G_{m0}$ (mS) | $G_m$ at 50 mV (mS) | Relative drop |
|---|---:|---:|---:|---:|
| $25/0.5$ | 0.5970 | 2.588 | 2.572 | 0.63% |
| $50/0.5$ | 0.2985 | 3.661 | 3.614 | 1.26% |

At equilibrium the ratio of the wider pair's transconductance to that of the narrower pair is exactly $\sqrt2$. At 50 mV it is about $3.614/2.572=1.405$. The same 50 mV uses a smaller fraction of the narrower pair's two-device conduction range, and its slope falls by a smaller percentage.
