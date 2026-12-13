# Detailed solution - R281

At fixed $V_{DS}$, temperature and model parameters, the drain-voltage factor is independent of $V_{GS}$.

### Step 1 — Identify the drain-voltage factor

For $V_{DS} \gg V_T$, $\exp(-V_{DS}/V_T)$ is negligible (at $V_{DS} = 4V_T \approx 0.1$ V it is already $e^{-4} = 0.018$), so

$$1 - \exp\!\left(\frac{-V_{DS}}{V_T}\right) \approx 1, \qquad I_D \approx \mu C_d\frac{W}{L}V_T^2\exp\!\left(\frac{V_{GS} - V_{TH}}{V_T}\right).$$

The drain current approaches its subthreshold saturation value after a few thermal voltages.

### Step 2 — Differentiate with respect to $V_{GS}$

At fixed $V_{DS}$, temperature and model parameters, the drain-voltage factor is independent of $V_{GS}$.

$$g_m=\left.\frac{\partial I_D}{\partial V_{GS}}\right|_{V_{DS},T}=\mu C_d\frac WL V_T e^{(V_{GS}-V_{TH})/V_T}(1-e^{-V_{DS}/V_T})=\frac{I_D}{V_T}.$$

### Step 3 — Saturation approximation

Applying the saturation condition to the bracket in the full derivative gives

$$g_m \approx \mu C_d\frac WL V_T e^{(V_{GS}-V_{TH})/V_T}\qquad (V_{DS}\gg V_T).$$

The ratio $g_m=I_D/V_T$ has the same form as a bipolar transistor's $g_m = I_C/V_T$. (Real devices show $g_m = I_D/(\zeta V_T)$ with a nonideality factor $\zeta > 1$, since the gate controls the surface potential only partially; the model given here has $\zeta = 1$.)

### Step 4 — Interpretation and comparison with strong inversion

Transconductance efficiency. In subthreshold,

$$\frac{g_m}{I_D} = \frac{1}{V_T} \approx \frac{1}{26\ \mathrm{mV}} = 38.5\ \mathrm{V^{-1}},$$

independent of size and current. In strong inversion (square law), $g_m/I_D = 2/(V_{GS} - V_{TH})$, which is $10\ \mathrm{V^{-1}}$ for an overdrive of 0.2 V. 

Numerical example. At $I_D = 1\ \mu\mathrm{A}$:

$$g_m = \frac{1\ \mu\mathrm{A}}{26\ \mathrm{mV}} = 38.5\ \mu\mathrm{S},$$

whereas a square-law device with $V_{GS} - V_{TH} = 0.2$ V at the same current would have $g_m = 2(1\ \mu\mathrm{A})/(0.2\ \mathrm{V}) = 10\ \mu\mathrm{S}$.

Link with the triode on-resistance. In deep triode ($V_{DS} \ll V_T$) the same model gives $R_{on} = V_T/I_{D,sat}$, with $I_{D,sat}$ the saturation current at the same $V_{GS}$; numerically, $g_m$ in saturation equals $1/R_{on}$ in deep triode at the same $V_{GS}$.

### Result

After differentiating the full model, use the following saturation approximation.

$$g_m \approx \mu C_d\frac WL V_T e^{(V_{GS}-V_{TH})/V_T}\qquad (V_{DS}\gg V_T).$$

**Common mistake:** Using the square-law formulas $g_m = \sqrt{2\mu C_{ox}(W/L)I_D}$ or $g_m = 2I_D/(V_{GS} - V_{TH})$. In subthreshold the $I_D$–$V_{GS}$ law is exponential, so $g_m$ is proportional to $I_D$ itself, not to its square root.

**Common mistake:** Writing $g_m = I_DV_T$. $g_m$ must be in A/V, which $I_D/V_T$ is; $I_DV_T$ is a power.

**Common mistake:** Differentiating the drain factor as though it varied with gate voltage. It can be retained throughout the derivative. Here $V_T=kT/q$ is the thermal voltage at the specified temperature.
