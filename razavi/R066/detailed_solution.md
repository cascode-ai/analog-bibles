# Detailed solution - R066

Approach. The output swing of a CS stage with a current-source load is limited at the bottom by $M_1$ leaving saturation (when $V_{out}$ falls below $M_1$'s overdrive) and at the top by $M_2$ leaving saturation (when $V_{DD} - V_{out}$ falls below $M_2$'s overdrive). For a first-order estimate, use the square law at $I_D=0.5\ \mathrm{mA}$ without the DC channel-length modulation factor. The swing is $V_{DD}$ minus the two overdrives.

### Step 1 — Saturation conditions

The output sets $V_{DS1} = V_{out}$ and $V_{SD2} = V_{DD} - V_{out}$, while the bias ($V_{in}$ and $V_b$) sets the gate–source voltages. $M_1$ is saturated for $V_{DS1} \ge V_{ov1}$ and $M_2$ for $V_{SD2} \ge |V_{ov2}|$:

$$
\begin{aligned}
M_1:\quad &V_{out}\ge V_{ov1},\\
M_2:\quad &V_{DD}-V_{out}\ge |V_{ov2}|\quad\Longleftrightarrow\quad V_{out}\le V_{DD}-|V_{ov2}|.
\end{aligned}
$$

Both devices are saturated, and the stage has its full gain, for

$$V_{ov1} \le V_{out} \le V_{DD} - |V_{ov2}| .$$

Only the overdrives matter: the thresholds are part of $V_{GS}$, which is set by the bias, not of the $V_{DS}$ needed to stay saturated.

### Step 2 — Overdrive of $M_1$

Table 2.1 gives $t_{ox}=9\ \mathrm{nm}$ and $\mu_n=350$, $\mu_p=100$ in $\mathrm{cm^2/(V\cdot s)}$. With $C_{ox}=\epsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$ for $\epsilon_{ox}\approx3.9\epsilon_0$, the mobility products are $\mu_nC_{ox}\approx134.3$ and $\mu_pC_{ox}\approx38.37$ in $\mathrm{\mu A/V^2}$. Use the rounded values $134$ and $38.4$ below.

With $(W/L)_1 = 50/0.5 = 100$:

$$V_{ov1} = \sqrt{\frac{2I_D}{\mu_nC_{ox}(W/L)_1}} = \sqrt{\frac{2(0.5\times10^{-3}\ \mathrm{A})}{(134\times10^{-6}\ \mathrm{A/V^2})(100)}} = \sqrt{\frac{1\times10^{-3}}{1.34\times10^{-2}}}\ \mathrm{V} = \sqrt{0.0746}\ \mathrm{V} = 0.273\ \mathrm{V}.$$

### Step 3 — Overdrive of $M_2$

For the PMOS, $(W/L)_2 = 50/2 = 25$ (note the 2-µm length) and $\mu_pC_{ox} = 38.4\ \mu\mathrm{A/V^2}$:

$$|V_{ov2}| = \sqrt{\frac{2I_D}{\mu_pC_{ox}(W/L)_2}} = \sqrt{\frac{2(0.5\times10^{-3}\ \mathrm{A})}{(38.4\times10^{-6}\ \mathrm{A/V^2})(25)}} = \sqrt{\frac{1\times10^{-3}}{9.6\times10^{-4}}}\ \mathrm{V} = \sqrt{1.042}\ \mathrm{V} = 1.021\ \mathrm{V}.$$

The PMOS needs a large overdrive because its mobility is low and its long channel makes $W/L$ small. (The long $L$ is chosen for a high $r_{O2}$, i.e. high gain; the price is headroom.)

### Step 4 — Limits and swing

Lower limit ($M_1$ at the edge of saturation):

$$V_{out,min} = V_{ov1} = 0.273\ \mathrm{V}.$$

Upper limit ($M_2$ at the edge of saturation):

$$V_{out,max} = V_{DD} - |V_{ov2}| = 3 - 1.021 = 1.979\ \mathrm{V}.$$

Maximum swing:

$$\Delta V_{out,max} = V_{out,max} - V_{out,min} = V_{DD} - V_{ov1} - |V_{ov2}| = 3 - 0.273 - 1.021 = 1.706\ \mathrm{V} \approx 1.71\ \mathrm{V}.$$

Bias voltages. $V_{GS1} = 0.7 + 0.273 = 0.973$ V sets the dc input level. $V_{SG2} = 0.8 + 1.021 = 1.821$ V, so $V_b = 3 - 1.821 = 1.179$ V. Setting the quiescent output at the midpoint allows a symmetric swing of about $\pm0.85\ \mathrm V$ around $(0.273+1.979)/2\approx1.13\ \mathrm V$.

### If DC channel-length modulation is included

Let $V_Q=V_{out,Q}$ be the output at $I_Q=0.5\ \mathrm{mA}$ and $\beta_i=\mu_iC_{ox}(W/L)_i$. Use $\lambda_1=0.1\ \mathrm{V^{-1}}$ for $M_1$. With fixed PMOS gate bias and $\lambda_2=0.05\ \mathrm{V^{-1}}$, its overdrive magnitude is $u_p=\sqrt{2I_Q/[\beta_2(1+\lambda_2(V_{DD}-V_Q))]}$. The upper limit is then $V_{DD}-u_p$. At the lower limit $x=V_{out,\min}=V_{ov1}$, balance the two saturated device currents:

$$\frac{\beta_1 x^2}{2}(1+\lambda_1 x)
= I_Q\frac{1+\lambda_2(V_{DD}-x)}{1+\lambda_2(V_{DD}-V_Q)}.$$

Both limits depend on $V_Q$, which the problem leaves unspecified.

### Result

$$0.273\ \mathrm{V} = V_{GS1} - V_{TH1} \;\le\; V_{out} \;\le\; V_{DD} - |V_{GS2} - V_{TH2}| = 3 - 1.021 = 1.979\ \mathrm{V},$$

so the first-order maximum output swing with both devices saturated is

$$V_{DD} - V_{ov1} - |V_{ov2}| \approx 1.71\ \mathrm{V}.$$

Common mistake. Including the threshold voltages in the limits, e.g. $V_{out,min} = V_{GS1} = 0.97$ V or $V_{out,max} = V_{DD} - V_{SG2} = 1.18$ V. Saturation requires $V_{DS} \ge V_{GS} - V_{TH}$, the overdrive, not $V_{DS} \ge V_{GS}$.

Common mistake. Using $(W/L)_2 = 50/0.5$ or $\mu_nC_{ox}$ for the PMOS. With $(W/L)_2 = 25$ and $\mu_pC_{ox} = 38.4\ \mu\mathrm{A/V^2}$ the PMOS overdrive is about 1.02 V; the wrong values give a much smaller overdrive and an overly optimistic swing.
