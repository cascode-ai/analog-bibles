# Detailed solution - R217

**Approach:** A dc imbalance $V_{OS}$ between the inputs moves the pair off its balanced operating point, so one transistor carries more of $I_{SS}$ than the other, and the small sinusoids see the local slope of the large-signal characteristic $I_{D1} - I_{D2}$ versus $V_{in1} - V_{in2}$ at $V_{in1} - V_{in2} = V_{OS}$. Differentiate the square-law steering formula, normalise it to its value at balance, and solve for the $V_{OS}$ that lowers it by 5 %.

### Step 1 — The large-signal characteristic

Let $V_{ov1}$ and $V_{ov2}$ denote the overdrives. The ideal tail sets the total current, so the saturation square law gives $V_{ov1}^2+V_{ov2}^2=2I_{SS}/k$ with $k=\mu_nC_{ox}W/L$. The shared source and equal thresholds give $V_{ov1}-V_{ov2}=\Delta V_{in}$. Solve for the sum of the overdrives, then factor their difference of squares to find the current difference.

For two saturated devices, this gives the steering relation.

$$\Delta I \equiv I_{D1} - I_{D2} = \frac{k}{2}\,\Delta V_{in}\sqrt{\frac{4I_{SS}}{k} - \Delta V_{in}^2}, \qquad \Delta V_{in} = V_{in1} - V_{in2},$$

valid while both devices conduct, $|\Delta V_{in}| \le \sqrt{2I_{SS}/k}$. The differential output is $V_X - V_Y = -R_D\,\Delta I$, with X and Y the drains of $M_1$ and $M_2$.

### Step 2 — Small-signal gain at the shifted operating point

With $V_{in1} = V_{DC1} + v_1$, $V_{in2} = V_{DC2} + v_2$ and $V_{DC1} - V_{DC2} = V_{OS}$, for small $V_0$ the output follows the tangent of the characteristic at $\Delta V_{in} = V_{OS}$:

$$|A_v| = R_D\,G_m(V_{OS}), \qquad G_m(V_{OS}) = \frac{d\,\Delta I}{d\,\Delta V_{in}}\bigg|_{\Delta V_{in} = V_{OS}} .$$

By the product rule:

$$
\begin{aligned}
\frac{d\,\Delta I}{d\,\Delta V_{in}} &= \frac{k}{2}\left[\sqrt{\frac{4I_{SS}}{k} - \Delta V_{in}^2} + \Delta V_{in}\cdot\frac{-\Delta V_{in}}{\sqrt{4I_{SS}/k - \Delta V_{in}^2}}\right]\\
&= \frac{k}{2}\cdot\frac{4I_{SS}/k - 2\Delta V_{in}^2}{\sqrt{4I_{SS}/k - \Delta V_{in}^2}} ,
\end{aligned}
$$

so

$$G_m(V_{OS}) = \frac{k}{2}\cdot\frac{4I_{SS}/k - 2V_{OS}^2}{\sqrt{4I_{SS}/k - V_{OS}^2}} .$$

At balance $G_m(0) = \dfrac{k}{2}\cdot\dfrac{4I_{SS}/k}{\sqrt{4I_{SS}/k}} = \dfrac{k}{2}\sqrt{\dfrac{4I_{SS}}{k}} = \sqrt{kI_{SS}}$, the $g_m$ of each device at $I_{SS}/2$, as expected.

### Step 3 — Normalised form

Define the normalised imbalance

$$x = \frac{V_{OS}}{\sqrt{I_{SS}/k}} ,$$

where $\sqrt{I_{SS}/k}$ is each transistor's overdrive at balance ($I_{SS}/2 = \tfrac12kV_{ov}^2$). With $V_{OS}^2 = x^2I_{SS}/k$:

$$
\begin{aligned}
4\frac{I_{SS}}{k} - 2V_{OS}^2 &= \frac{I_{SS}}{k}(4 - 2x^2),\\
\sqrt{4\frac{I_{SS}}{k} - V_{OS}^2} &= \sqrt{\frac{I_{SS}}{k}}\sqrt{4 - x^2},\\
G_m(V_{OS}) &= \frac{k}{2}\sqrt{\frac{I_{SS}}{k}}\cdot\frac{4 - 2x^2}{\sqrt{4 - x^2}} = \sqrt{kI_{SS}}\cdot\frac{2 - x^2}{\sqrt{4 - x^2}} ,
\end{aligned}
$$

and dividing by $G_m(0) = \sqrt{kI_{SS}}$:

$$\frac{G_m(V_{OS})}{G_m(0)} = \frac{2 - x^2}{\sqrt{4 - x^2}} .$$

| $x$ | 0 | 0.2 | 0.3 | 0.3626 | 0.5 | 0.707 | 1.0 | 1.414 |
|---|---|---|---|---|---|---|---|---|
| $G_m/G_m(0)$ | 1 | 0.985 | 0.966 | 0.950 | 0.904 | 0.802 | 0.577 | 0 |

The gain falls slowly at first (quadratically in $x$) and reaches zero at the edge of the input range, $x = \sqrt2$, where one transistor turns off.

### Step 4 — Solve for a 5 % drop

Setting the ratio to 0.95, with $u = x^2$:

$$
\begin{aligned}
\frac{2 - u}{\sqrt{4 - u}} &= 0.95\\
(2 - u)^2 &= 0.9025\,(4 - u)\\
4 - 4u + u^2 &= 3.61 - 0.9025u\\
u^2 - 3.0975u + 0.39 &= 0 .
\end{aligned}
$$

The normalized gain decreases on $0\le u\le2$, so the 5% boundary is the only root in this interval. The other root is about 2.966, outside the interval.

$$u=\frac{3.0975-\sqrt{3.0975^2-4(0.39)}}{2}\approx0.13148977.$$

Thus $|x|=\sqrt{u}\approx0.3626$. Substituting the root into the unsquared gain ratio gives 0.950.

### Step 5 — The tolerable imbalance

$$|V_{OS}| \le 0.3626\sqrt{\frac{I_{SS}}{\mu_nC_{ox}W/L}} ,$$

about 36 % of the equilibrium overdrive. Since the full input range is $\Delta V_{in,max} = \sqrt{2I_{SS}/(\mu_nC_{ox}W/L)}$, equivalently

$$|V_{OS}| \le \frac{0.3626}{\sqrt2}\sqrt{\frac{2I_{SS}}{\mu_nC_{ox}W/L}} = 0.2564\sqrt{\frac{2I_{SS}}{\mu_nC_{ox}W/L}},$$

about 26 % of the input range.

For a numerical check, take $I_{SS} = 1$ mA and $\mu_nC_{ox}W/L = 13.4\ \mathrm{mA/V^2}$, $\sqrt{I_{SS}/k} = 0.273$ V, so $|V_{OS}| \le 0.3626\times0.273\ \mathrm{V} = 99$ mV. For comparison, an imbalance of half the input range ($x = 0.707$) costs 20 % of the gain.

**Common mistake:** Assuming the gain does not depend on $V_{OS}$ because "the signal is small". The small signal rides on a shifted bias point, where the slope of the steering characteristic is lower than at balance.

**Common mistake:** Letting the gain fall linearly with $V_{OS}$ (for example, allowing only 5 % of the overdrive). The characteristic is odd, so its slope is even in $V_{OS}$ and the drop is quadratic for small imbalance, which is why 36 % of the overdrive is tolerated.

**Common mistake:** Picking the wrong root of the quadratic (about 2.97), which lies beyond the input range $\sqrt{2I_{SS}/(\mu_nC_{ox}W/L)}$, where one transistor is off and the formula does not apply.
