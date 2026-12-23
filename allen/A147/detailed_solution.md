# Detailed solution - A147

The offset is the differential input that balances the two outputs. With diode-connected loads, equal outputs mean equal source–gate voltages on M3 and M4, so the load currents are fixed by the load thresholds; the input voltages needed to carry those currents then follow from the square law of M1 and M2. Writing $V_{OS} = v_1 - v_2 = V_{GS1} - V_{GS2}$ in this way separates the threshold mismatch of the input pair from that of the loads, and shows how each is weighted.

### Step 1 — Assumptions

- All devices are enhancement-mode ($V_{T1}, V_{T2} > 0$ for NMOS and $V_{T3}, V_{T4} < 0$ for PMOS), saturated, and obey the square-law model $I_D = \tfrac{\beta}{2}(V_{GS} - V_T)^2$ (or $I_D = \tfrac{\beta}{2}(V_{SG} - |V_T|)^2$ for PMOS); channel-length modulation ($\lambda = 0$) and body-effect mismatch are neglected (M1 and M2 share the same source node and substrate, so equal body-effect parameters shift both thresholds identically and cancel; M3 and M4 have their sources and wells tied to $V_{DD}$).
- Nominal values: $\beta_{10} = \beta_{20} = 10^{-5}\ \mathrm{A/V^2}$ and $\beta_{30} = \beta_{40} = 10^{-6}\ \mathrm{A/V^2}$ (only the ratio $\beta_3/\beta_1 = \beta_4/\beta_2 = 0.1$ enters the result), with every device deviating by the same signed fraction $\delta = \Delta\beta_i/\beta_i$ (within $\pm 5\%$), as stated. Writing $\beta_i = \beta_{i0}(1 + \delta)$ gives $\beta_3/\beta_1 = \beta_{30}(1 + \delta)/[\beta_{10}(1 + \delta)] = 0.1$ and $\beta_4/\beta_2 = \beta_{40}(1 + \delta)/[\beta_{20}(1 + \delta)] = 0.1$ exactly.
- The four thresholds vary independently within $|V_{Ti}| = 1 \pm 0.01\ \mathrm{V}$.
- $V_{OS}$ is defined as the differential input $v_1 - v_2$ (matching the gate labels in Fig. 1) that makes $v_{o1} = v_{o2}$. Because M1 and M2 share a common source node, $v_1 - v_2 = V_{GS1} - V_{GS2}$.

### Step 2 — Load currents at balance

M3 and M4 have their sources at $V_{DD}$ and are diode-connected, so $v_{o1} = v_{o2}$ means both have the same source–gate voltage $V_{SG} = V_{DD} - v_{o1} = V_{DD} - v_{o2}$ (with $V_{SG} > |V_{T3}|, |V_{T4}|$ since both loads are saturated and conducting):

$$
I_1 = \frac{\beta_3}{2}(V_{SG} - |V_{T3}|)^2, \qquad I_2 = \frac{\beta_4}{2}(V_{SG} - |V_{T4}|)^2,
$$

with $I_1 + I_2 = I_{SS}$ setting $V_{SG}$.

### Step 3 — Input voltages and offset

M1 carries $I_1$ in saturation ($V_{GS1} > V_{T1}$), so

$$
V_{GS1} = V_{T1} + \sqrt{\frac{2I_1}{\beta_1}} = V_{T1} + \sqrt{\frac{\beta_3}{\beta_1}}\,(V_{SG} - |V_{T3}|),
$$

and likewise $V_{GS2} = V_{T2} + \sqrt{\beta_4/\beta_2}\,(V_{SG} - |V_{T4}|)$. Subtracting, with $\beta_3/\beta_1 = \beta_4/\beta_2 = 0.1$, the common $V_{SG}$ cancels:

$$
V_{OS} = v_1 - v_2 = V_{GS1} - V_{GS2} = (V_{T1} - V_{T2}) + \sqrt{\frac{\beta_3}{\beta_1}}\,(|V_{T4}| - |V_{T3}|).
$$

Two consequences follow: the equal fractional $\beta$ changes produce no offset, and $V_{OS}$ does not depend on $I_{SS}$. Because M1 and M3 are in series and carry the same current $I_1$, the load threshold mismatch is weighted by $\sqrt{\beta_3/\beta_1} = \sqrt{2\beta_3 I_1}/\sqrt{2\beta_1 I_1} = g_{m3}/g_{m1} = \sqrt{0.1} \approx 0.316$, reflecting how a load mismatch is referred to the input through the ratio of transconductances.

### Step 4 — Worst case

Each threshold difference can reach $\pm(1.01 - 0.99) = \pm 0.02\ \mathrm{V}$. The worst case occurs when both differences are at their extremes with signs that add:

$$
|V_{OS}|_{\max} = 0.02\ \mathrm{V} + \sqrt{0.1}\,(0.02\ \mathrm{V}) = (0.02 + 0.006325)\ \mathrm{V} = 0.0263\ \mathrm{V} \approx 26\ \mathrm{mV},
$$

giving a worst-case input offset voltage of $V_{OS} = \pm 26.3\ \mathrm{mV}$ ($\approx \pm 26\ \mathrm{mV}$). The input pair contributes $20\ \mathrm{mV}$ directly; the loads add $6.3\ \mathrm{mV}$, reduced by the factor $0.316$. Making the loads weaker relative to the input pair (smaller $\beta_3/\beta_1$) would reduce the load contribution further.
