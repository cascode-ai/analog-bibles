# Detailed solution - G107

The input offset voltage is the differential input $V_{OS} = V_{BE1} - V_{BE2}$ (with $Q_2$'s base grounded) that brings the dc output to its balanced value $V_O = V_{SUP} - |V_{BE(\text{on})}|$. At that operating point all four transistors are forward-active with $V_{CE3} = V_{CE4}$ and $V_{CE1} = V_{CE2}$, so the Early effect cancels in both the pnp mirror and the npn differential pair. Find the collector-current ratio that the load forces on $Q_1$ and $Q_2$, then convert that ratio together with the npn $I_S$ ratio into $V_{BE1} - V_{BE2}$. Three effects contribute: the pnp mismatch, the npn mismatch, and the systematic base-current loss of the pnp mirror.

### Step 1 — Currents set by the load

With $V_O = V_{SUP} - |V_{BE(\text{on})}|$, $Q_3$ and $Q_4$ are forward-active with $V_{CE4} = V_{CE3}$ and share the same $V_{EB}$, so the Early effect plays no part and the exponential collector-current law gives

$$
I_{C4} = I_{C3}\frac{I_{S4}}{I_{S3}} .
$$

KCL at the collector of $Q_1$ (the diode-connected node of $Q_3$) shows that $Q_1$ supplies the collector current of $Q_3$ plus both pnp base currents (neglecting npn base currents and with no dc load current at the output):

$$
I_{C1} = I_{C3} + \frac{I_{C3} + I_{C4}}{\beta_F} = I_{C3}\left(1 + \frac{1 + I_{S4}/I_{S3}}{\beta_F}\right) \approx I_{C3}\left(1 + \frac{2}{\beta_F}\right), \qquad I_{C2} = I_{C4}.
$$

The $100\ \mu\mathrm{A}$ tail current sets the total bias ($I_{C1} + I_{C2} = 100\ \mu\mathrm{A}$), but cancels out of the collector-current ratio $I_{C1}/I_{C2}$.

### Step 2 — Offset voltage

Because $Q_1$ and $Q_2$ are forward-active with $V_{CE1} = V_{CE2}$, their Early factors also cancel, so $I_{C1}/I_{C2} = (I_{S1}/I_{S2})\exp[(V_{BE1} - V_{BE2})/V_T]$ and

$$
V_{OS} = V_{BE1} - V_{BE2} = V_T\ln\left(\frac{I_{C1}}{I_{S1}}\cdot\frac{I_{S2}}{I_{C2}}\right)
= V_T\ln\left[\frac{I_{S3}}{I_{S4}}\cdot\frac{I_{S2}}{I_{S1}}\left(1 + \frac{1 + I_{S4}/I_{S3}}{\beta_F}\right)\right]
\approx V_T\ln\left[\frac{I_{S3}}{I_{S4}}\cdot\frac{I_{S2}}{I_{S1}}\left(1 + \frac{2}{\beta_F}\right)\right].
$$

For small mismatches, defining $\Delta I_{SP}/I_{SP} = (I_{S3} - I_{S4})/I_{SP}$ and $\Delta I_{SN}/I_{SN} = (I_{S1} - I_{S2})/I_{SN}$ (where $I_{SP}$ and $I_{SN}$ are the nominal pnp and npn saturation currents) and linearizing $\ln(1 + x) \approx x$ gives

$$
V_{OS} \approx V_T\left(\frac{\Delta I_{SP}}{I_{SP}} - \frac{\Delta I_{SN}}{I_{SN}} + \frac{2}{\beta_F}\right).
$$

The first two terms are random, with either sign. The last is systematic: the mirror's base currents always make $I_{C1}$ larger than $I_{C2}$.

### Step 3 — Worst case

The random terms take their worst-case magnitudes ($5\%$ each) with the signs that reinforce the positive systematic term ($\Delta I_{SP}/I_{SP} = +0.05$ and $\Delta I_{SN}/I_{SN} = -0.05$):

$$
|V_{OS}| = (26\ \mathrm{mV})\left(0.05 + 0.05 + \frac{2}{15}\right) = (26\ \mathrm{mV})(0.2333) = 6.07\ \mathrm{mV} \approx 6.1\ \mathrm{mV}.
$$

Keeping only the $\beta$ term exact as $\ln(1 + 2/15)$ gives $(26\ \mathrm{mV})(0.10 + 0.1252) = 5.85\ \mathrm{mV}$. Keeping every term as an exact logarithm, with $I_{S4} = 0.95I_{S3}$, $I_{S2} = 1.05I_{S1}$, and exact pnp base current $(I_{C3} + 0.95I_{C3})/\beta_F$, gives

$$
|V_{OS}| = (26\ \mathrm{mV})\ln\frac{(1.05)(1 + 1.95/15)}{0.95} = (26\ \mathrm{mV})\ln(1.2489) = 5.78\ \mathrm{mV} \approx 5.8\ \mathrm{mV}
$$

(using symmetric $\pm 2.5\%$ deviations about nominal, $I_{S3}/I_{S4} = I_{S2}/I_{S1} = 1.025/0.975$, yields the same $5.78\ \mathrm{mV}$). Note that even when both random mismatches oppose the systematic term, $V_{OS}$ remains positive ($\approx +0.87\ \mathrm{mV}$ linearized, $+0.73\ \mathrm{mV}$ exact).

The worst-case offset is about 6 mV. More than half of it ($\approx 57\%$ linearized, $\approx 56\%$ exact) comes from the low $\beta_F$ of the lateral pnp transistors, which is why an emitter-follower buffer (beta helper) is often added to the mirror.
