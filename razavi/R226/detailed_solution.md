# Detailed solution - R226

**Approach:** Express the current as a function of the supply, then differentiate at the specified design point.

### Step 1 — Divider and device model

With the source grounded as drawn, assuming standard grounded NMOS bulk ($V_{SB}=0$, so $V_{TH}=V_{TH0}=0.7\ \mathrm{V}$) and negligible gate current, $V_{GS}=\alpha V_{DD}$, where $\alpha=R_2/(R_1+R_2)$ is held fixed as the supply varies. The saturation square law at $\lambda=0$ gives

$$I_{out}=\tfrac12\mu_n C_{ox}(W/L)(\alpha V_{DD}-V_{TH})^2,\qquad V_{ov}=\alpha V_{DD}-V_{TH}.$$

This expression applies locally while $V_{ov}>0$ and $V_{DS}\ge V_{ov}$.

### Step 2 — Supply derivative

The divider converts a small supply change into $\alpha$ times that gate voltage change. The transistor converts the gate voltage change into current through its transconductance $g_m=\partial I_{out}/\partial V_{GS}=\mu_nC_{ox}(W/L)V_{ov}$. Thus

$$\frac{\partial I_{out}}{\partial V_{DD}}
=\mu_n C_{ox}(W/L)V_{ov}\alpha=g_m\alpha,\qquad
\frac{1}{I_{out}}\frac{\partial I_{out}}{\partial V_{DD}}=\frac{2\alpha}{V_{ov}}.$$

The factor 2 follows from the square-law current. The derivative is positive at the conducting bias.

### Step 3 — Evaluate at the design point

From Table 2.1 (`UO` $=350\ \mathrm{cm^2/V/s}$, `TOX` $=9\times10^{-9}\ \mathrm{m}$) and $\varepsilon_{ox}=3.9\varepsilon_0\approx3.453\times10^{-11}\ \mathrm{F/m}$, $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.837\ \mathrm{mF/m^2}$ and $\mu_n C_{ox}\approx134.3\ \mu\mathrm{A/V^2}\approx134\ \mu\mathrm{A/V^2}$. With $W/L=50/0.5=100$, $\mu_n C_{ox}(W/L)\approx13.4\ \mathrm{mA/V^2}$ (using $134.3\ \mu\mathrm{A/V^2}$ changes the sensitivities by less than $0.1\%$). Solving the current equation for the positive overdrive gives

$$V_{ov}=\sqrt{\frac{2I_{out}}{\mu_n C_{ox}(W/L)}}
=\sqrt{\frac{2(0.5\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}}\approx0.27318\ \mathrm{V}.$$

Then $V_{GS}=V_{TH}+V_{ov}\approx0.97318\ \mathrm{V}$, $\alpha=V_{GS}/V_{DD}\approx0.32439$, and $g_m=\mu_n C_{ox}(W/L)V_{ov}\approx3.661\ \mathrm{mS}$. Using the formulas from Step 2,

$$\frac{\partial I_{out}}{\partial V_{DD}}\approx(3.661\ \mathrm{mS})(0.32439)\approx1.19\ \mathrm{mA/V},\qquad
\frac{1}{I_{out}}\frac{\partial I_{out}}{\partial V_{DD}}\approx\frac{2(0.32439)}{0.27318\ \mathrm{V}}\approx2.37\ \mathrm{V^{-1}}.$$

Multiplying by $V_{DD}$ gives $(V_{DD}/I_{out})\,\partial I_{out}/\partial V_{DD}=2V_{GS}/V_{ov}\approx7.12$. For a 1% supply increase, this predicts about 7.12% more current. Substituting $V_{DD}=3.03\ \mathrm{V}$ into the Step 1 square law gives about $0.5363\ \mathrm{mA}$, a 7.25% increase if the transistor remains saturated.
