# Detailed solution - R156

**Approach:** Use the common source voltage and the square law to find the current difference. The fixed tail current gives the sum, so the two branch currents follow.

### Step 1 — The three equations of the pair

Start with both devices conducting in saturation, which requires each $V_{DS}\ge V_{GS}-V_{TH}$. Because neither the drain voltages $V_{DS}$ nor a drain load resistance $R_D$ is specified, we assume sufficient drain headroom and follow Section 4.2.2 by modeling the pair with an ideal tail current source $I_{SS}$ and the $\lambda=0$ saturation square-law model (neglecting Table 2.1's $\lambda = 0.1\ \mathrm{V^{-1}}$). Let $\beta=\mu_nC_{ox}(W/L)$. KCL, the common source voltage, and the saturation law with $\lambda=0$ give

$$I_{D1} + I_{D2} = I_{SS}, \qquad \Delta V_{in} \equiv V_{in1} - V_{in2} = V_{GS1} - V_{GS2}, \qquad V_{GS} = V_{TH} + \sqrt{\frac{2I_D}{\beta}} .$$

The matched devices share a source node and have the same threshold voltage. The threshold terms cancel, giving

$$\Delta V_{in} = \sqrt{\frac{2I_{D1}}{\beta}} - \sqrt{\frac{2I_{D2}}{\beta}} .$$

### Step 2 — Derive $I_{D1} - I_{D2}$

Square both sides and use $I_{D1} + I_{D2} = I_{SS}$:

$$\Delta V_{in}^2 = \frac{2}{\beta}\left(I_{D1} + I_{D2} - 2\sqrt{I_{D1}I_{D2}}\right) = \frac{2}{\beta}\left(I_{SS} - 2\sqrt{I_{D1}I_{D2}}\right).$$

Before squaring again, isolate $2\sqrt{I_{D1}I_{D2}}=I_{SS}-\frac{\beta}{2}\Delta V_{in}^2$. Its nonnegative value requires $|\Delta V_{in}|\le\sqrt{2I_{SS}/\beta}$. Equality is the onset of full steering, where one current is zero. Squaring gives

$$4I_{D1}I_{D2} = \left(I_{SS} - \frac{\beta}{2}\Delta V_{in}^2\right)^2 .$$

With $(I_{D1} - I_{D2})^2 = (I_{D1} + I_{D2})^2 - 4I_{D1}I_{D2}$:

$$
\begin{aligned}
(I_{D1} - I_{D2})^2 &= I_{SS}^2 - \left(I_{SS} - \frac{\beta}{2}\Delta V_{in}^2\right)^2\\
&= I_{SS}^2 - I_{SS}^2 + \beta I_{SS}\Delta V_{in}^2 - \frac{\beta^2}{4}\Delta V_{in}^4\\
&= \frac{\beta^2}{4}\Delta V_{in}^2\left(\frac{4I_{SS}}{\beta} - \Delta V_{in}^2\right).
\end{aligned}
$$

Taking the root with the sign of $\Delta V_{in}$ (the side with the higher gate voltage carries more current):

$$I_{D1} - I_{D2} = \frac12\,\beta\,\Delta V_{in}\sqrt{\frac{4I_{SS}}{\beta} - \Delta V_{in}^2}.$$

For inputs beyond this threshold in the square-law model, the higher-gate-voltage device carries all of $I_{SS}$.

### Step 3 — Numerical values

From Table 2.1, $\mu_n = \mathrm{UO} = 350\ \mathrm{cm^2/(V\cdot s)}$ and $t_{ox} = \mathrm{TOX} = 9\ \mathrm{nm}$, so

$$C_{ox} = \frac{\varepsilon_{ox}}{t_{ox}} = \frac{3.9 \times 8.854\times 10^{-12}\ \mathrm{F/m}}{9\times 10^{-9}\ \mathrm{m}} \approx 3.84\ \mathrm{fF/\mu m^2}, \qquad \mu_n C_{ox} \approx 134\ \mu\mathrm{A/V^2}.$$

$$\beta = \mu_nC_{ox}\frac{W}{L} = (134\ \mu\mathrm{A/V^2})(100) = 13.4\ \mathrm{mA/V^2}.$$

Validity: $\sqrt{2I_{SS}/\beta} = \sqrt{2(1\ \mathrm{mA})/(13.4\ \mathrm{mA/V^2})} = 0.386$ V $\gg$ 50 mV, so both devices conduct. Then

$$
\begin{aligned}
\frac{4I_{SS}}{\beta} &= \frac{4(1\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}} = 0.2985\ \mathrm{V^2},\\
\Delta V_{in}^2 &= (0.05\ \mathrm{V})^2 = 0.0025\ \mathrm{V^2},\\
\sqrt{0.2985 - 0.0025}\ \mathrm{V} &= \sqrt{0.2960}\ \mathrm{V} = 0.5441\ \mathrm{V},\\
\frac12\beta\,\Delta V_{in} &= \frac12(13.4\ \mathrm{mA/V^2})(0.05\ \mathrm{V}) = 0.335\ \mathrm{mA/V},\\
I_{D1} - I_{D2} &= (0.335\ \mathrm{mA/V})(0.5441\ \mathrm{V}) = 0.1823\ \mathrm{mA}.
\end{aligned}
$$

### Step 4 — The individual currents

With $I_{D1} + I_{D2} = 1$ mA:

$$
\begin{aligned}
I_{D1} &= \frac{I_{SS} + (I_{D1} - I_{D2})}{2} = \frac{1 + 0.1823}{2}\ \mathrm{mA} = 0.591\ \mathrm{mA},\\
I_{D2} &= \frac{I_{SS} - (I_{D1} - I_{D2})}{2} = \frac{1 - 0.1823}{2}\ \mathrm{mA} = 0.409\ \mathrm{mA}.
\end{aligned}
$$

The branch currents give the following overdrives. Their difference can be checked against the input.

$$
\begin{aligned}
\sqrt{2I_{D1}/\beta} &= \sqrt{2(0.5911)/13.4}\ \mathrm{V} = 0.2970\ \mathrm{V},\\
\sqrt{2I_{D2}/\beta} &= \sqrt{2(0.4089)/13.4}\ \mathrm{V} = 0.2470\ \mathrm{V},
\end{aligned}
$$

and their difference, $V_{GS1} - V_{GS2} = 0.0500$ V, reproduces the 50-mV input.

### Step 5 — Comparison with the small-signal estimate

With $G_m = \sqrt{\beta I_{SS}} = \sqrt{(13.4\ \mathrm{mA/V^2})(1\ \mathrm{mA})} = 3.66$ mS, the linear estimate is

$$I_{D1} - I_{D2} \approx G_m\Delta V_{in} = (3.66\ \mathrm{mS})(50\ \mathrm{mV}) = 0.183\ \mathrm{mA},$$

The linear estimate is about 0.4% above the exact 0.1823 mA. The 50 mV input is small compared with the 386 mV full-steering threshold.

### Result

$$I_{D1} \approx 0.591\ \mathrm{mA}, \qquad I_{D2} \approx 0.409\ \mathrm{mA}\qquad (I_{D1} - I_{D2} \approx 0.182\ \mathrm{mA}),$$

from $I_{D1} - I_{D2} = \tfrac12\beta\Delta V_{in}\sqrt{4I_{SS}/\beta - \Delta V_{in}^2}$ with $\beta = 13.4\ \mathrm{mA/V^2}$. The side with the higher gate voltage ($M_1$) carries the larger current.

**Common mistake:** Assuming that 50 mV "switches" the pair and sends the whole 1 mA to $M_1$. Complete steering requires $|\Delta V_{in}| \ge \sqrt{2I_{SS}/\beta} = 0.386$ V; at 50 mV the imbalance is only about 18% of $I_{SS}$.

**Common mistake:** Using a wrong relation such as $\Delta I = \beta\Delta V_{in}^2$ (which gives 0.034 mA), or forgetting that the two currents must still add up to $I_{SS} = 1$ mA.
