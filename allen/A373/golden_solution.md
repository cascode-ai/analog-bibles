# Golden Solution - A373

## Reference answer

$V_{in} \gtrsim 100$ mV.
- Measuring $v_{out}(t)$ relative to the initial rail $V_{OL}$, the linear single-pole step response is $v_{out}(t) = A_v(0)V_{in}(1 - e^{-\omega_c t})$, whose slope is largest at $t = 0$: $A_v(0)V_{in}\,\omega_c$.
- Slewing begins when this initial slope exceeds the slew rate: $V_{in} > \dfrac{SR}{A_v(0)\,\omega_c} = \dfrac{10^6\ \mathrm{V/s}}{10^4\times10^3\ \mathrm{s^{-1}}} = 0.1$ V ($100$ mV).
- Equivalent half-swing criteria yield practically the same threshold: requiring the single-pole propagation delay $t_{p,\mathrm{lin}} = \tau_c\ln\dfrac{2k}{2k-1}$ ($\tau_c = 1/\omega_c = 1$ ms, $k = V_{in}/V_{in}(\min)$, $V_{in}(\min) = 0.1$ mV) to be shorter than the slew-limited delay $t_{p,\mathrm{slew}} = \dfrac{V_{OH}-V_{OL}}{2\,SR} = 0.5\ \mu$s gives $k > 1000.25$ ($V_{in} > 100.025$ mV); requiring the linear slope to still exceed $SR$ at half swing ($0.5$ V) gives $\omega_c(A_v(0)V_{in} - 0.5\ \mathrm{V}) > SR \Rightarrow V_{in} > 100.05$ mV (and $100.1$ mV across the full $1$ V swing).

## Grading notes

+2: threshold $\approx 100$ mV (anything $99.95\text{–}100.1$ mV, whether written with $>$ or $\ge$) obtained either by comparing the linear-response slope $A_v(0)V_{in}\omega_c$ (at $t = 0$, half swing, or full swing) with $SR$, or by comparing the single-pole and slew-rate-limited propagation delays $t_{p,\mathrm{lin}} = \tau_c\ln\frac{2k}{2k-1} < t_{p,\mathrm{slew}} = \frac{V_{OH}-V_{OL}}{2\,SR}$ (giving $V_{in} > 100.025$ mV, or $100$ mV under the large-$k$ approximation). +1: valid criterion with a minor arithmetic or factor-of-2 slip (e.g., omitting the factor of 2 in $t_{p,\mathrm{slew}}$ to get $50$ mV), or the right threshold ($\approx 100$ mV) with the criterion only sketched. 0: valid physical criterion (slope vs. $SR$ or $t_{p,\mathrm{lin}}$ vs. $t_{p,\mathrm{slew}}$) with an arithmetic or unit-conversion slip that shifts the threshold by roughly an order of magnitude (e.g., $10$ mV, $15.9$ mV from treating $\omega_c$ in rad/s as Hz, or $1$ V). −2 (asserted as fact): wrong physical criterion, such as omitting the dc gain ($SR/\omega_c = SR\cdot\tau_c = 1000$ V), equating the threshold to $V_{in}(\min) = 0.1$ mV, reversing the slewing inequality (claiming smaller steps slew), or claiming the comparator never slews.
