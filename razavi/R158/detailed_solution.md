# Detailed solution - R158

**Approach:** Write the pair's equivalent transconductance as a function of the differential input, normalize it to its equilibrium value, and solve $G_m/G_{m0} = 0.9$ and $0.1$. With $u = x^2$, where $x$ is the input normalized to the overdrive, each condition becomes a quadratic.

### Step 1 — Large-signal characteristic

Because neither the drain voltages $V_{DS}$ nor a drain load resistance $R_D$ is specified, we assume the conducting devices have sufficient drain headroom for saturation and follow Section 4.2.2 by modeling the pair with an ideal tail current source $I_{SS}$ and the $\lambda=0$ saturation square-law model (neglecting Table 2.1's $\lambda = 0.1\ \mathrm{V^{-1}}$). Let $\beta=\mu_nC_{ox}(W/L)$ and $\Delta V=V_{in1}-V_{in2}$. With $I_{D1} + I_{D2} = I_{SS}$ and $\Delta V = V_{GS1} - V_{GS2} = \sqrt{2I_{D1}/\beta} - \sqrt{2I_{D2}/\beta}$ (the equal thresholds cancel), squaring twice and using $(I_{D1} - I_{D2})^2 = I_{SS}^2 - 4I_{D1}I_{D2}$:

$$
\begin{aligned}
\Delta V^2 &= \frac{2}{\beta}\left(I_{SS} - 2\sqrt{I_{D1}I_{D2}}\right) \;\Rightarrow\; 4I_{D1}I_{D2} = \left(I_{SS} - \frac{\beta}{2}\Delta V^2\right)^2,\\
(I_{D1} - I_{D2})^2 &= I_{SS}^2 - \left(I_{SS} - \frac{\beta}{2}\Delta V^2\right)^2 = \frac{\beta^2}{4}\Delta V^2\left(\frac{4I_{SS}}{\beta} - \Delta V^2\right),\\
I_{D1} - I_{D2} &= \frac{\beta}{2}\,\Delta V\sqrt{\frac{4I_{SS}}{\beta} - \Delta V^2},
\end{aligned}
$$

The last line takes the sign of $\Delta V$, since the higher gate voltage gives the larger drain current. Before the second squaring, $2\sqrt{I_{D1}I_{D2}}=I_{SS}-\frac{\beta}{2}\Delta V^2\ge0$, which requires $|\Delta V|\le\sqrt{2I_{SS}/\beta}$. At equality one device reaches cutoff.

### Step 2 — Equivalent transconductance and its normalized form

With $K = 4I_{SS}/\beta$ and the product rule:

$$G_m = \frac{\partial(I_{D1} - I_{D2})}{\partial\Delta V} = \frac{\beta}{2}\left[\sqrt{K - \Delta V^2} - \frac{\Delta V^2}{\sqrt{K - \Delta V^2}}\right] = \frac{\beta}{2}\,\frac{K - 2\Delta V^2}{\sqrt{K - \Delta V^2}} .$$

With the equilibrium overdrive $V_{ov} = \sqrt{I_{SS}/\beta}$ (each device carries $I_{SS}/2 = \tfrac12\beta V_{ov}^2$), $K = 4V_{ov}^2$; with $x = \Delta V/V_{ov}$:

$$
\begin{aligned}
G_m &= \frac{\beta}{2}\,\frac{4V_{ov}^2 - 2x^2V_{ov}^2}{V_{ov}\sqrt{4 - x^2}} = \beta V_{ov}\,\frac{2 - x^2}{\sqrt{4 - x^2}},\\
G_{m0} &= G_m(x = 0) = \beta V_{ov}\cdot\frac{2}{2} = \beta V_{ov} = \sqrt{\beta I_{SS}},\\
\frac{G_m}{G_{m0}} &= \frac{2 - x^2}{\sqrt{4 - x^2}} .
\end{aligned}
$$

The ratio falls monotonically from its maximum value of 1 at equilibrium ($x = 0$, where $G_m = G_{m0} = G_m(0)$) to 0 at $x = \sqrt2$ (full steering); beyond that one device is off and $G_m = 0$. The requested 10% and 90% drops are measured relative to this equilibrium maximum $G_{m0}$, corresponding to $G_m/G_{m0} = 0.9$ and $0.1$.

### Step 3 — Numbers for this pair

From Table 2.1, $\mu_n = \mathrm{UO} = 350\ \mathrm{cm^2/(V\cdot s)}$ and $t_{ox} = \mathrm{TOX} = 9\ \mathrm{nm}$, so

$$C_{ox} = \frac{\varepsilon_{ox}}{t_{ox}} = \frac{3.9 \times 8.854\times 10^{-12}\ \mathrm{F/m}}{9\times 10^{-9}\ \mathrm{m}} \approx 3.84\ \mathrm{fF/\mu m^2}, \qquad \mu_n C_{ox} \approx 134\ \mu\mathrm{A/V^2}.$$

$$
\begin{aligned}
\beta &= (134\ \mu\mathrm{A/V^2})(50/0.5) = 13.4\ \mathrm{mA/V^2},\\
V_{ov} &= \sqrt{\frac{I_{SS}}{\beta}} = \sqrt{\frac{1\ \mathrm{mA}}{13.4\ \mathrm{mA/V^2}}} \approx 0.273\ \mathrm{V},\\
G_{m0} &= \beta V_{ov} = (13.4\ \mathrm{mA/V^2})(0.273\ \mathrm{V}) = 3.66\ \mathrm{mS},\\
\Delta V_{cut} &= \sqrt2\,V_{ov} \approx 0.386\ \mathrm{V}\ \ \text{(full steering, } G_m = 0\text{)}.
\end{aligned}
$$

### Step 4 — 10% drop: $G_m/G_{m0} = 0.9$

Set $u = x^2$ and square the condition; $2 - u > 0$ in the valid range, so roots with $u > 2$ are discarded:

$$
\begin{aligned}
\frac{2 - u}{\sqrt{4 - u}} &= 0.9\\
(2 - u)^2 &= 0.81\,(4 - u)\\
u^2 - 4u + 4 &= 3.24 - 0.81u\\
u^2 - 3.19u + 0.76 &= 0 ,
\end{aligned}
$$

$$u = \frac{3.19 \pm \sqrt{3.19^2 - 4(0.76)}}{2} = \frac{3.19 \pm \sqrt{10.1761 - 3.04}}{2} \approx \frac{3.19 \pm 2.671}{2} .$$

The roots are $u = 0.2593$ and $u = 2.931$; the second lies beyond full steering (a root introduced by squaring). So

$$
\begin{aligned}
u &= 0.2593, \qquad x = \sqrt{0.2593} = 0.5092,\\
\Delta V_{10\%} &= xV_{ov} = (0.5092)(0.2732\ \mathrm{V}) \approx 0.139\ \mathrm{V}.
\end{aligned}
$$

Check: $(2 - 0.2593)/\sqrt{4 - 0.2593} = 1.7407/1.9341 = 0.900$.

### Step 5 — 90% drop: $G_m/G_{m0} = 0.1$

$$
\begin{aligned}
(2 - u)^2 &= 0.01\,(4 - u)\\
u^2 - 4u + 4 &= 0.04 - 0.01u\\
u^2 - 3.99u + 3.96 &= 0,\\
u &= \frac{3.99 \pm \sqrt{3.99^2 - 4(3.96)}}{2} = \frac{3.99 \pm \sqrt{15.9201 - 15.84}}{2} \approx \frac{3.99 \pm 0.2830}{2}.
\end{aligned}
$$

The roots are $u = 1.8535$ and $u = 2.1365$; discard the one above 2:

$$
\begin{aligned}
x &= \sqrt{1.8535} = 1.3614,\\
\Delta V_{90\%} &= xV_{ov} = (1.3614)(0.2732\ \mathrm{V}) \approx 0.372\ \mathrm{V}.
\end{aligned}
$$

Check: $(2 - 1.8535)/\sqrt{4 - 1.8535} = 0.1465/1.4651 = 0.100$.

### Step 6 — $G_m$ versus the input

| $\Delta V$ (V) | $x = \Delta V/V_{ov}$ | $G_m/G_{m0}$ | $G_m$ (mS) |
|---|---|---|---|
| 0 | 0 | 1.000 | 3.66 |
| 0.050 | 0.183 | 0.987 | 3.61 |
| 0.139 | 0.509 | 0.900 | 3.29 |
| 0.273 | 1.000 | 0.577 | 2.11 |
| 0.372 | 1.361 | 0.100 | 0.37 |
| 0.386 | 1.414 | 0 | 0 |

$G_m$ is even in $\Delta V$, so each drop occurs at either sign of the tabulated magnitude. It decreases to zero continuously as $|\Delta V|$ reaches the full-steering threshold. The 90% drop occurs about 14 mV before that threshold.

### Result

The 10% drop occurs at $\Delta V\approx\pm0.139\ \mathrm{V}$. The 90% drop occurs at $\Delta V\approx\pm0.372\ \mathrm{V}$.

**Common mistake:** Linearizing the characteristic (a constant $G_m$ or a first-order expansion), which gives meaningless drop points such as 27 mV for 10%. Use the bias-dependent $G_m$ to find a specified drop.

**Common mistake:** Keeping the extraneous roots of the quadratics ($u = 2.93$ or $u = 2.14$, i.e. $\Delta V = 0.47$ V or $0.40$ V). They lie beyond the 0.386-V full-steering voltage, where one transistor is off and the formula is not valid.
