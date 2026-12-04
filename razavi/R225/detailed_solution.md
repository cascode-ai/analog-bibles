# Detailed solution - R225

**Approach:** Find the gate voltage that produces the specified current, then choose the divider ratio that supplies that voltage.

### Step 1 — Required gate voltage

The source and bulk are grounded, so $V_{GS}=V_G$ and the given $V_{TH}$ applies. With $M_1$ saturated and $\lambda=0$,

$$I_{out}=\tfrac12\mu_n C_{ox}(W/L)V_{ov}^{2},\qquad V_{ov}=V_{GS}-V_{TH}.$$

For a conducting device take the positive root. The effective dimensions give $W/L=50/0.5=100$, so $\mu_nC_{ox}(W/L)=(134\ \mu\mathrm{A/V^2})(100)=13.4\ \mathrm{mA/V^2}$.

$$V_{ov}=\sqrt{\frac{2I_{out}}{\mu_nC_{ox}(W/L)}}=\sqrt{\frac{2(0.5\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}}\approx0.273\ \mathrm{V},\qquad
V_{GS}=V_{TH}+V_{ov}\approx0.973\ \mathrm{V}.$$

### Step 2 — Divider ratio and model check

The gate draws no dc current. The current through $R_1$ and $R_2$ is therefore the same. The voltage drops are $V_{DD}-V_{GS}$ across the upper resistor $R_1$ and $V_{GS}$ across the lower resistor $R_2$. By Ohm's law,

$$\frac{R_2}{R_1+R_2}=\frac{V_{GS}}{V_{DD}}\approx0.324,\qquad
\frac{R_2}{R_1}=\frac{V_{GS}}{V_{DD}-V_{GS}}\approx
\frac{0.973\ \mathrm{V}}{3\ \mathrm{V}-0.973\ \mathrm{V}}\approx0.480.$$

Substituting this ratio into the divider recovers $V_{GS}\approx0.973\ \mathrm{V}$ and hence $I_{out}\approx0.500\ \mathrm{mA}$. The positive overdrive confirms conduction. Saturation requires $V_{DS}\ge V_{ov}\approx0.273\ \mathrm{V}$, which the problem assumes at the drain.

**Common mistake:** Use the lower resistor $R_2$ when forming the divider fraction. Setting $V_{GS}=V_{TH}$ would give zero current in this model.
