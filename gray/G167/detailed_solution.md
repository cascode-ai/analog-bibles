# Detailed solution - G167

In both first-stage configurations, denote the differential input pair by $M_1$–$M_2$ and the current-mirror load by $M_3$–$M_4$ (with $M_3$ diode-connected at the drain of $M_1$, and $M_4$ connected to the first-stage output node at the drain of $M_2$). All transistors operate in the active region under the square-law model with no short-channel effects (neglecting channel-length modulation, $\lambda = 0$):

$$
|I_D| = \frac{1}{2}\mu C_{ox}\frac{W}{L}\bigl(|V_{GS}| - |V_t|\bigr)^2,\qquad
g_m = \frac{\partial |I_D|}{\partial |V_{GS}|} = \sqrt{2\mu C_{ox}\frac{W}{L}|I_D|}.
$$

Because the two op amps have identical second stages whose MOSFET gate inputs draw zero DC current, and the only mismatch is $|\Delta V_{t,\text{load}}| = |V_{t3} - V_{t4}| = 10\ \mathrm{mV}$ between the load transistors, we determine the input-referred offset magnitude $|V_{OS}|$ required to balance the first stage ($I_{D1} = I_{D3}$ and $I_{D2} = I_{D4}$) and compare it for the two device polarities.

### Step 1 — Input-referred offset from a load threshold mismatch

**Small-signal derivation:** Because $M_3$ and $M_4$ share the same gate-source voltage ($|V_{GS3}| = |V_{GS4}|$) and equal nominal $W/L$ and bias current, a threshold mismatch $|\Delta V_{t,\text{load}}|$ introduces a drain-current difference of magnitude

$$
|I_{D3} - I_{D4}| = g_{m,\text{load}}\,|\Delta V_{t,\text{load}}|
$$

between the two mirror branches (with $g_{m,\text{load}} = g_{m3} \approx g_{m4}$). Applying a differential input voltage $V_{OS}$ across the matched input pair $M_1$–$M_2$ (fed by a constant tail current) splits equally as $\pm V_{OS}/2$ across the two gate-source junctions, changing one drain current by $+\tfrac{1}{2}g_{m,\text{in}}V_{OS}$ and the other by $-\tfrac{1}{2}g_{m,\text{in}}V_{OS}$ (with $g_{m,\text{in}} = g_{m1} = g_{m2}$). Hence the input pair creates a branch-current difference of

$$
|I_{D1} - I_{D2}| = \left|\frac{1}{2}g_{m,\text{in}}V_{OS} - \left(-\frac{1}{2}g_{m,\text{in}}V_{OS}\right)\right| = g_{m,\text{in}}|V_{OS}|.
$$

At the balanced first-stage operating point, KCL at both drain nodes requires $I_{D1} = I_{D3}$ and $I_{D2} = I_{D4}$, so $|I_{D1} - I_{D2}| = |I_{D3} - I_{D4}|$:

$$
g_{m,\text{in}}|V_{OS}| = g_{m,\text{load}}\,|\Delta V_{t,\text{load}}| \implies
|V_{OS}| = \frac{g_{m,\text{load}}}{g_{m,\text{in}}}\,|\Delta V_{t,\text{load}}| = \frac{g_{m3}}{g_{m1}}\,|\Delta V_{t,\text{load}}|,\qquad |\Delta V_{t,\text{load}}| = 10\ \mathrm{mV}.
$$

*(Exact large-signal square-law check:)* Letting $k_{\text{in}} = \tfrac{1}{2}\mu_{\text{in}}C_{ox}(W/L)_{\text{in}}$ and $k_{\text{load}} = \tfrac{1}{2}\mu_{\text{load}}C_{ox}(W/L)_{\text{load}}$, the equal-$|V_{GS}|$ load condition $|V_{t3}| + \sqrt{I_{D1}/k_{\text{load}}} = |V_{t4}| + \sqrt{I_{D2}/k_{\text{load}}}$ gives $\bigl|\sqrt{I_{D1}} - \sqrt{I_{D2}}\bigr| = \sqrt{k_{\text{load}}}\,|\Delta V_{t,\text{load}}|$. For the matched input pair ($|V_{t1}| = |V_{t2}|$),

$$
|V_{OS}| = \bigl||V_{GS1}| - |V_{GS2}|\bigr| = \frac{\bigl|\sqrt{I_{D1}} - \sqrt{I_{D2}}\bigr|}{\sqrt{k_{\text{in}}}} = \sqrt{\frac{\mu_{\text{load}}C_{ox}(W/L)_{\text{load}}}{\mu_{\text{in}}C_{ox}(W/L)_{\text{in}}}}\,|\Delta V_{t,\text{load}}|.
$$

Thus, under the ideal square-law model ($\lambda = 0$), this expression is exact even for large signals and is independent of the bias current as long as all devices remain in the active region.

### Step 2 — Transconductance ratio and offset for each configuration

Because all transistors have equal $W/L$ and the pair and mirror carry the same nominal current per device, $g_m = \sqrt{2\mu C_{ox}(W/L)|I_D|} \propto \sqrt{\mu C_{ox}}$, so the ratio depends only on $\mu C_{ox}$:

$$
\frac{\mu_n C_{ox}}{\mu_p C_{ox}} = \frac{194\ \mu\mathrm{A/V^2}}{64.7\ \mu\mathrm{A/V^2}} \approx 2.9985 \approx 3.00.
$$

Retaining unrounded intermediate values:

- **(i) p-channel input pair ($M_1$–$M_2$), n-channel mirror load ($M_3$–$M_4$):**

$$
\frac{g_{m3}}{g_{m1}} = \sqrt{\frac{\mu_n C_{ox}}{\mu_p C_{ox}}} = \sqrt{\frac{194}{64.7}} \approx 1.7316\quad(\approx \sqrt{3} \approx 1.73),
$$

$$
|V_{OS,\text{(i)}}| = \sqrt{\frac{194}{64.7}} \times 10\ \mathrm{mV} \approx 17.32\ \mathrm{mV} \approx 17.3\ \mathrm{mV}.
$$

- **(ii) n-channel input pair ($M_1$–$M_2$), p-channel mirror load ($M_3$–$M_4$):**

$$
\frac{g_{m3}}{g_{m1}} = \sqrt{\frac{\mu_p C_{ox}}{\mu_n C_{ox}}} = \sqrt{\frac{64.7}{194}} \approx 0.5775\quad\left(\approx \frac{1}{\sqrt{3}} \approx 0.577\right),
$$

$$
|V_{OS,\text{(ii)}}| = \sqrt{\frac{64.7}{194}} \times 10\ \mathrm{mV} \approx 5.775\ \mathrm{mV} \approx 5.77\ \mathrm{mV}\quad(\approx 5.8\ \mathrm{mV}).
$$

Comparing the two magnitudes gives

$$
\frac{|V_{OS,\text{(i)}}|}{|V_{OS,\text{(ii)}}|} = \frac{\mu_n C_{ox}}{\mu_p C_{ox}} = \frac{194}{64.7} \approx 3.00.
$$

### Step 3 — Conclusion

**Configuration (ii), the n-channel input pair with a p-channel current-mirror load, gives the lower input offset voltage**: about $5.77\ \mathrm{mV}$ ($\approx 5.8\ \mathrm{mV}$) versus $17.3\ \mathrm{mV}$ for configuration (i), a reduction by a factor of about $3$. Physically, the higher-mobility n-channel devices give the input pair a larger transconductance $g_{m,\text{in}}$, which divides down any load current error, while the lower-$g_m$ p-channel devices translate the same $10\ \mathrm{mV}$ threshold mismatch into a smaller load current error. More generally, the load's contribution to input offset is minimized by keeping $g_{m,\text{load}}$ small relative to $g_{m,\text{in}}$—for example, by using longer channels or a smaller $W/L$ for the current-mirror load transistors.
