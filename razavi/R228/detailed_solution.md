# Detailed solution - R228

**Approach:** Determine which factors in the saturation current law change with temperature, then scale the known 300 K current.

### Step 1 — Overdrive at both temperatures

The gate draws negligible dc current, so $V_{GS}=V_{DD}R_2/(R_1+R_2)$. Use the ideal divider model with a temperature-independent resistance ratio. With $V_{DD}$ fixed and $V_{TH}$ temperature independent, the overdrive $V_{ov}=V_{GS}-V_{TH}$ is constant. For a saturated $M_1$ with $\lambda=0$,

$$I_{out}(T)=\tfrac12\mu_n(T) C_{ox}(W/L)V_{ov}^2.$$

From Table 2.1 at the nominal temperature $T=300\ \mathrm{K}$ (`UO` $=350\ \mathrm{cm^2/V/s}$, `TOX` $=9\times10^{-9}\ \mathrm{m}$) and $\varepsilon_{ox}=3.9\varepsilon_0\approx3.453\times10^{-11}\ \mathrm{F/m}$, $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.837\ \mathrm{mF/m^2}$ and $\mu_n(300\ \mathrm{K})C_{ox}\approx134.3\ \mu\mathrm{A/V^2}\approx134\ \mu\mathrm{A/V^2}$. With $W/L=50/0.5=100$, the 300 K coefficient is $\mu_n C_{ox}(W/L)\approx(134\ \mu\mathrm{A/V^2})(100)=13.4\ \mathrm{mA/V^2}$, so

$$V_{ov}=\sqrt{\frac{2I_{out}(300\ \mathrm{K})}{\mu_n(300\ \mathrm{K}) C_{ox}(W/L)}}
=\sqrt{\frac{2(0.5\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}}
\approx0.273\ \mathrm{V}.$$

The overdrive is positive and saturation requires $V_{DS}\ge V_{ov}$ at both temperatures.

### Step 2 — Scale the current and calculate the change

In the ratio of the two currents, $C_{ox}$, $W/L$ and $V_{ov}^2$ cancel. With the given $\mu_n\propto T^{-3/2}$ law and absolute temperatures,

$$\frac{I_{out}(370\ \mathrm{K})}{I_{out}(300\ \mathrm{K})}
=\frac{\mu_n(370\ \mathrm{K})}{\mu_n(300\ \mathrm{K})}
=\left(\frac{370\ \mathrm{K}}{300\ \mathrm{K}}\right)^{-3/2}
\approx0.7301.$$

Thus $I_{out}(370\ \mathrm{K})\approx(0.5\ \mathrm{mA})(0.7301)\approx0.365\ \mathrm{mA}$. Subtracting the 300 K current gives $\Delta I_{out}\approx-0.135\ \mathrm{mA}$, and dividing by that initial current gives $\Delta I_{out}/I_{out}(300\ \mathrm{K})\approx-27.0\%$.

**Common mistake:** Keep the negative exponent from the mobility law. At fixed overdrive the current is directly proportional to mobility.
