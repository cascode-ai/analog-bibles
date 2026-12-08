# Detailed solution - R131

Use the edge-of-triode condition and the square law to find the DC input voltage. Evaluate $g_m$ at that bias and include source degeneration in the gain.

### Step 1 — The edge-of-triode condition

$V_{DS} = V_{GS} - V_{TH}$, and both sides share $V_S$:

$$V_{out}-V_S=V_{in}-V_S-V_{TH}\quad\Longrightarrow\quad V_{out}=V_{in}-V_{TH}.$$

the drain sits one threshold below the gate. As $V_{in}$ rises, the current grows and $V_{out}$ falls, so this happens at one input level.

### Step 2 — $V_{in}$ and $V_{out}$ through the overdrive

Table 2.1 gives $\mu_n=350\ \mathrm{cm^2/(V\,s)}=0.035\ \mathrm{m^2/(V\,s)}$ and an oxide thickness of 9 nm. For SiO₂ with relative permittivity 3.9,

$$C_{ox}=\frac{3.9\epsilon_0}{9\times10^{-9}\ \mathrm m}\approx3.837\times10^{-3}\ \mathrm{F/m^2},\qquad \mu_nC_{ox}=(0.035\ \mathrm{m^2/(V\,s)})C_{ox}\approx134.29\ \mu\mathrm{A/V^2}.$$

Then $\beta=\mu_nC_{ox}(W/L)\approx13.429\ \mathrm{mA/V^2}$ and $I_D=\beta V_{ov}^2/2$.

$$V_{out} = V_{DD} - I_DR_D, \qquad V_{in} = V_{GS} + V_S = V_{TH} + V_{ov} + I_DR_S ,$$

with $V_{TH} = 0.7$ V regardless of $V_S$, since $\gamma = 0$.

### Step 3 — Solve for the overdrive

Substituting into $V_{out} = V_{in} - V_{TH}$:

$$V_{DD} - I_DR_D = V_{ov} + I_DR_S\quad\Longrightarrow\quad V_{DD} = V_{ov} + \tfrac12\beta(R_D + R_S)\,V_{ov}^2 .$$

The quadratic coefficient is $\tfrac12\beta(R_D+R_S)\approx14.772\ \mathrm{V^{-1}}$. Use the positive root with voltages entered in volts.

$$14.772\,V_{ov}^2+V_{ov}-3=0,$$

$$V_{ov}=\frac{-1+\sqrt{1+4(14.772)(3)}}{2(14.772)}\ \mathrm V\approx0.41808\ \mathrm V.$$

### Step 4 — Current, node voltages and the input level

$$
\begin{aligned}
I_D &= \tfrac12(13.429\ \mathrm{mA/V^2})(0.41808\ \mathrm V)^2 \approx 1.17360\ \mathrm{mA},\\
V_S &= (1.17360\ \mathrm{mA})(200\ \Omega)\approx0.23472\ \mathrm V,\\
V_{out} &=3\ \mathrm V-(1.17360\ \mathrm{mA})(2\ \mathrm{k\Omega})\approx0.65280\ \mathrm V,\\
V_{in} &= V_{TH}+V_{ov}+V_S\approx(0.7+0.41808+0.23472)\ \mathrm V=1.35280\ \mathrm V.
\end{aligned}
$$

Check: $V_{in} - V_{TH} = 1.353 - 0.7 = 0.653\ \mathrm{V} = V_{out}$ ✓, i.e. $V_{DS} = 0.653 - 0.235 = 0.418\ \mathrm{V} \approx V_{ov}$ ✓.

### Step 5 — Small-signal gain

The saturation and triode expressions have the same derivatives at the edge. With $\lambda=0$, the drain conductance is zero at this point.

$$g_m=(13.429\ \mathrm{mA/V^2})(0.41808\ \mathrm V)\approx5.614\ \mathrm{mS}.$$

With $\lambda=\gamma=0$, $i_d=g_m(v_{in}-i_dR_S)$ and $v_{out}=-i_dR_D$. Solving for the gain gives

$$A_v = \frac{v_{out}}{v_{in}} = -\frac{g_mR_D}{1 + g_mR_S} = -\frac{(5.61\ \mathrm{mS})(2\ \mathrm{k\Omega})}{1 + (5.61\ \mathrm{mS})(200\ \Omega)} = -\frac{11.22}{2.122} \approx -5.29 .$$

Compared with a typical bias of 0.5 mA ($g_m = 3.66$ mS, $A_v \approx -4.2$), the larger current gives a larger $g_m$ and gain, although $g_mR_S \approx 1.1$ already halves the gain relative to $-g_mR_D = -11.2$. This is the largest gain available with $M_1$ saturated: beyond this input, $M_1$ enters triode and the gain drops.

### Result

$$V_{in} \approx 1.353\ \mathrm{V}\quad(I_D \approx 1.17\ \mathrm{mA},\ V_{out} \approx 0.653\ \mathrm{V}),\qquad A_v = -\frac{g_mR_D}{1 + g_mR_S} \approx -5.29,$$

Here $V_{ov}\approx0.41808$ V and $g_m\approx5.614$ mS.
