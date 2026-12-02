# Detailed solution - R155

**Approach:** At equilibrium the two matched devices share the tail current equally. The saturation square law then gives the overdrive.

### Step 1 — Current in each device

At equilibrium ($V_{in1} = V_{in2}$) the matched devices have equal $V_{GS}$ and $V_{TH}$. In saturation, with $\lambda=0$, their currents are equal even if their drain voltages differ. This assumes that each drain has enough headroom for $V_{DS}\ge V_{ov}$. Denote the tail current by $I_{SS}$. Applying KCL at the common source gives $I_{D1}+I_{D2}=I_{SS}$, so

$$I_{D1} = I_{D2} = \frac{I_{SS}}{2} = \frac{1\ \mathrm{mA}}{2} = 0.5\ \mathrm{mA}.$$

### Step 2 — Solve for the overdrive

Let $V_{ov}=V_{GS}-V_{TH}$. With

$$\beta = \mu_nC_{ox}\frac{W}{L} = \left(134\ \mu\mathrm{A/V^2}\right)\left(\frac{50}{0.5}\right) = (134\ \mu\mathrm{A/V^2})(100) = 13.4\ \mathrm{mA/V^2},$$

use the saturation law $I_D=\frac12\beta V_{ov}^2$ and set $I_D=I_{SS}/2$

$$
\begin{aligned}
\frac{I_{SS}}{2} &= \frac12\,\beta\,V_{ov}^2\\
V_{ov} &= \sqrt{\frac{I_{SS}}{\beta}} .
\end{aligned}
$$

The two factors of $\tfrac12$ cancel. Numerically:

$$
\begin{aligned}
V_{ov} &= \sqrt{\frac{1\ \mathrm{mA}}{13.4\ \mathrm{mA/V^2}}}\\
&= \sqrt{0.07463\ \mathrm{V^2}}\\
&= 0.273\ \mathrm{V}.
\end{aligned}
$$

### Result

$$V_{GS} - V_{TH} = \sqrt{\frac{I_{SS}}{\mu_nC_{ox}(W/L)}} = \sqrt{\frac{1\ \mathrm{mA}}{(134\ \mu\mathrm{A/V^2})(100)}} \approx 0.273\ \mathrm{V},$$

with each transistor carrying $I_{SS}/2 = 0.5$ mA.

**Common mistake:** Putting the full tail current in each device: $\sqrt{2(1\ \mathrm{mA})/(13.4\ \mathrm{mA/V^2})} = 0.386$ V. That is the overdrive of a single device carrying all of $I_{SS}$, which happens only when the pair is completely steered.

**Common mistake:** Dropping the factor $\tfrac12$ of the square law, i.e. writing $I_D = \beta V_{ov}^2$. With $I_D = 0.5$ mA this gives $\sqrt{0.5\ \mathrm{mA}/13.4\ \mathrm{mA/V^2}} = 0.193$ V, too small by a factor of $\sqrt{2}$.
