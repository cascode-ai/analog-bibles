# Detailed solution - R456

**Approach.** With zero differential input the first stage is balanced and $V_Y = V_X = V_{GS3}$. Node Y is the gate of $M_5$, so $M_5$ carries its intended 1 mA only if $V_{GS3}$ equals the $V_{GS5}$ it needs; equal gate-source voltages (for grounded-source NMOS devices in saturation with $\lambda = 0$) mean equal current densities $I_D/(W/L)$, which fixes $(W/L)_3 = (W/L)_4$.

### Step 1 — The voltage at Y, the voltage $M_5$ needs, and operating regions

With $V_{in} = 0$ the 1-mA tail current from $M_7$ splits equally between the two halves of the differential pair:

$$I_{D1} = I_{D2} = I_{D3} = I_{D4} = 0.5\ \mathrm{mA}.$$

Choosing $M_3$ and $M_4$ identical, i.e., $(W/L)_4 = (W/L)_3$, they share the same gate voltage (node X), grounded sources, and equal drain currents, so by symmetry their drain voltages are also equal:

$$V_Y = V_X = V_{GS3}.$$

$M_3$, $M_4$, and $M_5$ all have grounded sources ($V_{SB} = 0$), so none of them experience body effect and all share $V_{TH} = V_{TH0} = 0.7$ V. $M_5$ carries $I_{D5} = 1$ mA with $(W/L)_5 = 239$, i.e., $V_{ov5} = 0.25$ V:

$$V_{GS5} = V_{TH0} + V_{ov5} = 0.7\ \mathrm{V} + 0.25\ \mathrm{V} = 0.95\ \mathrm{V}.$$

Since $V_{GS5} = V_Y = V_{GS3}$ and $V_{TH3} = V_{TH5} = V_{TH0}$, the design condition is

$$V_{GS3} = 0.95\ \mathrm{V}, \qquad\text{i.e.,}\qquad V_{ov3} = V_{ov5} = 0.25\ \mathrm{V}.$$

Checking operating regions: $M_3$ is diode-connected, so $V_{DS3} = V_{GS3} = 0.95\ \mathrm{V} > V_{ov3} = 0.25\ \mathrm{V}$ (saturation); $M_4$ has $V_{DS4} = V_Y = V_X = 0.95\ \mathrm{V} > V_{ov4} = 0.25\ \mathrm{V}$ (saturation); and $M_5$ is in saturation whenever $V_{out} \ge V_{ov5} = 0.25\ \mathrm{V}$.

### Step 2 — Current-density argument

Neglecting channel-length modulation ($\lambda = 0$, as no $\lambda$ is specified), the long-channel saturation square law for an NMOS device is

$$I_D = \frac{1}{2}\mu_nC_{ox}\left(\frac{W}{L}\right)V_{ov}^2 \quad\Longrightarrow\quad V_{ov} = \sqrt{\frac{2}{\mu_nC_{ox}}\cdot\frac{I_D}{W/L}} ,$$

where $V_{ov} = V_{GS} - V_{TH0}$. Thus two grounded-source NMOS devices in saturation have the same $V_{GS}$ (and $V_{ov}$) if and only if their current densities are equal:

$$
\begin{aligned}
\frac{I_{D3}}{(W/L)_3} &= \frac{I_{D5}}{(W/L)_5}\\
\left(\frac{W}{L}\right)_3 = \left(\frac{W}{L}\right)_4 &= \frac{I_{D3}}{I_{D5}}\left(\frac{W}{L}\right)_5 = \frac{0.5\ \mathrm{mA}}{1\ \mathrm{mA}}\times239 = 119.5 .
\end{aligned}
$$

### Step 3 — Direct square-law computation (check)

Solving the saturation square law directly with $I_{D3} = 0.5\ \mathrm{mA}$, $\mu_nC_{ox} = 134\ \mu\mathrm{A/V^2}$, and $V_{ov3} = 0.25\ \mathrm{V}$:

$$
\begin{aligned}
\left(\frac{W}{L}\right)_3 = \left(\frac{W}{L}\right)_4 &= \frac{2I_{D3}}{\mu_nC_{ox}V_{ov3}^2}\\
&= \frac{2\,(0.5\ \mathrm{mA})}{(134\ \mu\mathrm{A/V^2})(0.25\ \mathrm{V})^2}\\
&= \frac{1\times10^{-3}\ \mathrm{A}}{(134\times10^{-6}\ \mathrm{A/V^2})(0.0625\ \mathrm{V^2})}\\
&= \frac{1\times10^{-3}\ \mathrm{A}}{8.375\times10^{-6}\ \mathrm{A}}\\
&\approx 119.4 \approx 119 .
\end{aligned}
$$

The $0.1$ difference between $119.5$ (Step 2) and $119.4$ (Step 3) is purely rounding: the given $(W/L)_5 = 239$ is rounded from $2(1\ \mathrm{mA})/[(134\ \mu\mathrm{A/V^2})(0.25\ \mathrm{V})^2] \approx 238.8$.

With $L_{eff} = 0.5\ \mu\mathrm{m}$ and unrounded intermediate values: $W_3 = W_4 = 119.4\times0.5\ \mu\mathrm{m} \approx 59.7\ \mu\mathrm{m} \approx 60\ \mu\mathrm{m}$ (or $119.5\times0.5\ \mu\mathrm{m} = 59.75\ \mu\mathrm{m} \approx 60\ \mu\mathrm{m}$).

### Step 4 — What the condition achieves

$M_3$ and $M_5$ now form a current mirror (through $M_4$, which reproduces $V_X$ at Y) with ratio $(W/L)_5/(W/L)_3 = 2$, mirroring the 0.5 mA in $M_3$ as 1 mA in $M_5$.

If instead $M_3$ (and $M_4$) were made equal to $M_5$, $(W/L)_3 = 239$, its overdrive at 0.5 mA would drop by $\sqrt{2}$:

$$V_{ov3} = \sqrt{\frac{2\,(0.5\ \mathrm{mA})}{(134\ \mu\mathrm{A/V^2})(239)}} = \sqrt{0.03122}\ \mathrm{V} \approx 0.177\ \mathrm{V},$$

so $V_X = V_Y \approx 0.7 + 0.177 = 0.877$ V with zero input. Because $M_5$ now mirrors $M_3$ 1:1 (equivalently $V_{ov5} = V_{ov3} \approx V_{ov5,\text{nom}}/\sqrt{2}$), $M_5$ would carry only

$$I_{D5} \approx 1\ \mathrm{mA}\times\left(\frac{0.177\ \mathrm{V}}{0.25\ \mathrm{V}}\right)^2 \approx 0.5\ \mathrm{mA},$$

half of what $M_6$ supplies (exact $0.5\ \mathrm{mA}$ from $(W/L)_5/(W/L)_3 = 1$). Restoring 1 mA in $M_5$ would require node Y to rise by about $0.25 - 0.177 = 0.073$ V (sitting about $0.073$ V above X), i.e., a differential input of about $0.073\ \mathrm{V}/A_1$, a few millivolts for a first-stage gain of about 20: a **systematic offset**, which the condition $V_{GS3} = V_{GS5}$ avoids.

### Result

$$\left(\frac{W}{L}\right)_{3,4} = \frac{I_{D3}}{I_{D5}}\left(\frac{W}{L}\right)_5 = 119.5 \approx \frac{2(0.5\ \mathrm{mA})}{(134\ \mu\mathrm{A/V^2})(0.25\ \mathrm{V})^2} \approx 119.4 \approx 119,$$

i.e., half of $(W/L)_5$, or $W_3 = W_4 \approx 59.7\ \mu\mathrm{m} \approx 60\ \mu\mathrm{m}$ with $L_{eff} = 0.5\ \mu\mathrm{m}$. This gives $V_{GS3} = V_{GS5} = 0.95$ V.

**Common mistake.** Making $M_3$ equal to $M_5$ ($W/L = 239$) because "equal $V_{GS}$ needs equal devices". Equal $V_{GS}$ requires equal *current density*, and $M_3$ carries half the current of $M_5$.

**Common mistake.** Matching $V_{GS3}$ to the PMOS $M_6$, or using the PMOS mobility for $M_3$. $M_3$ is an NMOS whose gate voltage drives the NMOS $M_5$, so the reference is $V_{GS5}$ with $\mu_nC_{ox}$.
