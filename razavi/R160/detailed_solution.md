# Detailed solution - R160


**Model and parameter assumptions.** Use the Chapter 4 hand calculation with an ideal tail current source, saturated square-law devices, and channel-length modulation omitted from the input-device equations. The question does not specify drain loads or bias voltages, so Table 2.1's \(\lambda=0.1\ \mathrm{V^{-1}}\) is not used in this hand model. From \(U_O=350\ \mathrm{cm^2/(V\,s)}\) and \(t_{ox}=9\times10^{-9}\ \mathrm m\), \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\), giving \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\); the hand calculation rounds this to \(134\ \mu\mathrm{A/V^2}\).

### 1. Find the current difference for a fixed tail current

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

### 2. Check the range and calculate the branch currents

For $W/L=25/0.5$, $\beta=(134\ \mu\mathrm{A/V^2})(50)=6.7\ \mathrm{mA/V^2}$. The full-steering threshold is $\sqrt{2I_{SS}/\beta}\approx0.546\ \mathrm V$. Doubling the width doubles $\beta$ to $13.4\ \mathrm{mA/V^2}$ and lowers the threshold to $0.386\ \mathrm V$. Both thresholds exceed the applied $0.050\ \mathrm V$, so both devices conduct in either case.

Using step 1 at $W/L=25/0.5$,

$$
\begin{aligned}
S &=\sqrt{\frac{4(1\ \mathrm{mA})}{6.7\ \mathrm{mA/V^2}}-(0.050\ \mathrm V)^2}
    \approx 0.7710\ \mathrm V,\\
\Delta I_D&=\frac{6.7\ \mathrm{mA/V^2}}2(0.050\ \mathrm V)S
    \approx0.12915\ \mathrm{mA}.
\end{aligned}
$$

Adding and subtracting the current sum and difference gives $I_{D1}=(I_{SS}+\Delta I_D)/2$ and $I_{D2}=(I_{SS}-\Delta I_D)/2$. For the first pair this gives $(1\pm0.12915)\ \mathrm{mA}/2$, with the plus sign for branch 1. Use the same formulas at $\beta=13.4\ \mathrm{mA/V^2}$ to compare both sizes.

| $W/L$ | $S$ (V) | $I_{D1}$ (mA) | $I_{D2}$ (mA) | $\Delta I_D$ (mA) |
|---|---:|---:|---:|---:|
| $25/0.5$ | 0.7710 | 0.5646 | 0.4354 | 0.1292 |
| $50/0.5$ | 0.5441 | 0.5911 | 0.4089 | 0.1823 |

The larger input on side 1 gives that side the higher current in both cases, and the branch currents add to $1\ \mathrm{mA}$.

### 3. Compare the imbalance

The ratio of the two current differences is $0.1292/0.1823\approx0.709$. For $|\Delta V|\ll\sqrt{2I_{SS}/\beta}$, setting $\Delta V^2\approx0$ inside the square root in step 1 gives $\Delta I_D\approx G_{m0}\Delta V$ with $G_{m0}=\sqrt{\beta I_{SS}}$. This explains why halving $\beta$ makes the imbalance about $1/\sqrt2$ as large. The relative error of the estimate, $|G_{m0}\Delta V/\Delta I_D-1|$, is about 0.21% for $25/0.5$ and 0.42% for $50/0.5$.
