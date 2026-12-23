# Golden Solution - R625

## Reference answer

About $0.5\ \mathrm{mV}$.
- After cancellation, the overall input-referred offset is $V_{OS,tot} = V_{OS}/(1 + A_v) \approx V_{OS}/A_v$ (with $C_{in}$ and charge injection neglected).
- Doubling $W$ of the input differential pair at constant bias current, channel length $L$, and load: the threshold mismatch $\Delta V_{TH} \propto 1/\sqrt{WL}$ falls by $\sqrt{2}$; the overdrive $V_{ov} \propto 1/\sqrt{W}$ falls by $\sqrt{2}$ (and $g_{mN} \propto \sqrt{W}$ rises by $\sqrt{2}$), so load mismatch terms also fall by $\sqrt{2}$, while the input-pair $W/L$ mismatch term falls by at least $\sqrt{2}$ (by $2$ under Pelgrom's area law). With $\Delta V_{TH}$ and load mismatch dominating, the amplifier's own offset drops to $V_{OS}' \approx V_{OS}/\sqrt{2}$.
- The voltage gain $A_v = g_m R_{out}$ rises by $\sqrt{2}$ because $g_m = \sqrt{2\mu_n C_{ox}(W/L)I_D} \propto \sqrt{W}$ while the output resistance $R_{out}$ (unchanged load in parallel with $r_O = 1/(\lambda I_D)$) stays constant.
- Overall (for $A_v \gg 1$): $V_{OS,tot}' \approx 1\ \mathrm{mV}/(\sqrt{2}\cdot\sqrt{2}) = 0.5\ \mathrm{mV}$ (more exactly, $\frac{1 + A_v}{\sqrt{2} + 2A_v}\times 1\ \mathrm{mV}$, which is $0.51\ \mathrm{mV}$ at $A_v = 10$ and $0.50\ \mathrm{mV}$ for $A_v \ge 30$).

## Grading notes

+2: $\approx 0.5\ \mathrm{mV}$ with both effects clearly justified and applied to the residual $V_{OS}/(1 + A_v) \approx V_{OS}/A_v$: amplifier offset reduced by $\sqrt{2}$ (larger area lowers $\Delta V_{TH}$, lower overdrive / higher $g_m$ lowers load and $W/L$ terms; noting that Pelgrom scaling reduces the smaller input-pair $W/L$ term by $2$ while $\Delta V_{TH}$ and load mismatch dominate is also full credit) and gain increased by $\sqrt{2}$ ($g_m \propto \sqrt{W}$ at fixed $I_D$, $L$, and load).
+1: $0.5\ \mathrm{mV}$ with one of the two effects justified only loosely.
0: only one effect considered, giving $\approx 0.71\ \mathrm{mV}$, with sound reasoning otherwise.
-2 (asserted as fact): offset unchanged at $1\ \mathrm{mV}$ (claiming cancellation makes it independent of the amplifier), a larger offset, or $0.25\ \mathrm{mV}$ from asserting gain $\propto W$ for square-law devices.
