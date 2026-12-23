# Golden Solution - A385

## Reference answer

$t_p = 0.100\ \mu\mathrm{s}$ ($100\ \mathrm{ns}$, slew-rate limited).
- Resolution $V_{in}(\min) = (V_{OH}-V_{OL})/A_v(0) = 1\ \mathrm{V}/10^4 = 0.1\ \mathrm{mV}$, overdrive ratio $k = V_{in}/V_{in}(\min) = 100\ \mathrm{mV}/0.1\ \mathrm{mV} = 1000$, and dominant-pole time constant $\tau_c = 1/\omega_p = 10\ \mu\mathrm{s}$. The unclipped single-pole linear delay would be only $t_{p,\mathrm{lin}} = \tau_c\ln[2k/(2k-1)] = (10\ \mu\mathrm{s})\ln(2000/1999) \approx 5.00\ \mathrm{ns}$.
- However, the linear response demands an initial slope of $A_v(0)V_{in}/\tau_c = A_v(0)V_{in}\omega_p = (1000\ \mathrm{V})(10^5\ \mathrm{s^{-1}}) = 100\ \mathrm{V/\mu s} = 20\,SR \gg 5\ \mathrm{V/\mu s}$ (staying $\ge 99.95\ \mathrm{V/\mu s}$ across the entire $0.5\ \mathrm{V}$ half-swing; equivalently $V_{in} = 100\ \mathrm{mV} \gg V_{in,\mathrm{slew}} = SR/[A_v(0)\omega_p] = 5\ \mathrm{mV}$).
- The output therefore slews over the whole half-swing: $t_p = \dfrac{(V_{OH}-V_{OL})/2}{SR} = \dfrac{0.5\ \mathrm{V}}{5\ \mathrm{V/\mu s}} = 0.100\ \mu\mathrm{s}$ ($100\ \mathrm{ns}$); beyond the $5\ \mathrm{mV}$ slewing threshold, more overdrive no longer reduces the delay.

## Grading notes

+2: $0.100\ \mu\mathrm{s}$ ($0.1\ \mu\mathrm{s}$ or $100\ \mathrm{ns}$) with a valid slewing argument (showing that the linear slope $A_v(0)V_{in}\omega_p = 100\ \mathrm{V/\mu s}$ exceeds $SR = 5\ \mathrm{V/\mu s}$ across the half-swing, or equivalently $V_{in} = 100\ \mathrm{mV} > V_{in,\mathrm{slew}} = 5\ \mathrm{mV}$; a first-order RC-plus-slew value of $\approx 0.0995\text{–}0.1005\ \mu\mathrm{s}$ is also +2). +1: right value ($0.1\ \mu\mathrm{s}$ / $100\ \mathrm{ns}$), weak or missing justification of slewing. 0: both the linear ($5\ \mathrm{ns}$) and slew-limited ($0.1\ \mu\mathrm{s}$) values computed with the choice left open, or slew limiting identified with an isolated arithmetic slip. −2 (asserted as fact): $5\ \mathrm{ns}$ (linear estimate) given as the answer, or $0.2\ \mu\mathrm{s}$ (full swing, ignoring the halfway definition stated in the prompt).
