# Detailed solution - R162


**Model and parameter assumptions.** Use the Chapter 4 hand calculation with an ideal tail current source, saturated square-law devices, and channel-length modulation omitted from the input-device equations. The question does not specify drain loads or bias voltages, so Table 2.1's \(\lambda=0.1\ \mathrm{V^{-1}}\) is not used in this hand model. From \(U_O=350\ \mathrm{cm^2/(V\,s)}\) and \(t_{ox}=9\times10^{-9}\ \mathrm m\), \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\), giving \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\); the hand calculation rounds this to \(134\ \mu\mathrm{A/V^2}\).

### 1. Find the current difference and its range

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

### 2. Normalize the slope to its equilibrium value

With $K=4I_{SS}/\beta$, differentiate the result of step 1 using the product rule.

$$
\begin{aligned}
G_m &= \frac{\partial\Delta I_D}{\partial\Delta V}
     = \frac{\beta}{2}\left(\sqrt{K-\Delta V^2}
       -\frac{\Delta V^2}{\sqrt{K-\Delta V^2}}\right)\\
    &= \frac{\beta}{2}\frac{K-2\Delta V^2}{\sqrt{K-\Delta V^2}},
       \qquad K=\frac{4I_{SS}}{\beta}.
\end{aligned}
$$

At equilibrium each device carries $I_{SS}/2$, so its overdrive is $V_{ov}=\sqrt{I_{SS}/\beta}$. Thus $K=4V_{ov}^2$ and $G_{m0}=G_m(0)=(\beta/2)\sqrt K=\beta V_{ov}$. Writing $x=\Delta V/V_{ov}$ and canceling the common factor $\beta V_{ov}$ gives

$$
\frac{G_m}{G_{m0}}=\frac{2-x^2}{\sqrt{4-x^2}},
\qquad |x|<\sqrt2.
$$

The ratio depends only on $x^2$, so both input polarities yield the same drop. At $|x|=\sqrt2$, the slope reaches zero and the current difference meets its constant full-steering value.

### 3. Solve for the two fractional drops

Let $r=G_m/G_{m0}$ be the remaining fraction and $u=x^2$. A drop of 10% gives $r=0.90$, and a drop of 90% gives $r=0.10$. The physical roots obey $0\le u<2$, so $2-u>0$. Square $2-u=r\sqrt{4-u}$ and solve for $u$:

$$
\begin{aligned}
(2-u)^2 &= r^2(4-u),\\
u^2-(4-r^2)u+4(1-r^2)&=0,\\
u &= \frac{4-r^2\pm r\sqrt{8+r^2}}2.
\end{aligned}
$$

For $0<r<1$, the plus root is greater than 2. The minus root is in the conducting range and satisfies the original positive-sign equation. At $r=0.90$, it gives $u\approx0.2593$ and $|x|\approx0.5092$. At $r=0.10$, it gives $u\approx1.8535$ and $|x|\approx1.3614$. Substitution into the unsquared ratio gives 0.90 and 0.10, respectively.

### 4. Convert the normalized magnitudes to volts

For $W/L=25/0.5$, $\beta=(134\ \mu\mathrm{A/V^2})(50)=6.7\ \mathrm{mA/V^2}$. With $I_{SS}=1\ \mathrm{mA}$,

$$
\begin{aligned}
V_{ov}&=\sqrt{\frac{1\ \mathrm{mA}}{6.7\ \mathrm{mA/V^2}}}\approx0.3863\ \mathrm V,\\
|\Delta V|_{10\%}&=|x|_{10\%}V_{ov}\approx(0.5092)(0.3863\ \mathrm V)\approx0.197\ \mathrm V,\\
|\Delta V|_{90\%}&=|x|_{90\%}V_{ov}\approx(1.3614)(0.3863\ \mathrm V)\approx0.526\ \mathrm V.
\end{aligned}
$$

For $W/L=50/0.5$, doubling $\beta$ gives $13.4\ \mathrm{mA/V^2}$ and $V_{ov}\approx0.2732\ \mathrm V$. Use the same $|x|$ values for that pair. The full-steering magnitude is $\sqrt2 V_{ov}$ in each case.

| $W/L$ | 10% drop (V) | 90% drop (V) | Full steering (V) |
|---|---:|---:|---:|
| $25/0.5$ | 0.197 | 0.526 | 0.546 |
| $50/0.5$ | 0.139 | 0.372 | 0.386 |

Both drop points precede full steering for each size. At fixed tail current, halving $W/L$ raises $V_{ov}$ and thus the input magnitude for any given fractional drop by $\sqrt2$. The signs of the two possible inputs are opposite, and their magnitudes are as tabulated.
