# Golden Solution - grsim-05-10

## Reference answer

(a) Dead band: $V_o = 0$ for $|V_i| < 0.6$ V. $V_o = V_i - 0.6$ V for $0.6 < V_i < 15.4$ V ($Q_1$ follower), $V_o = V_i + 0.6$ V for $-15.4 < V_i < -0.6$ V ($Q_2$ follower), slope 1; flat at $\pm 14.8$ V beyond ($Q_1$/$Q_2$ saturated).

(b) 1 V: output pulses of 0.4 V peak, conducting only while $|\sin\omega t| > 0.6$ ($\approx 36.9^\circ$–$143.1^\circ$ of each half cycle), i.e., heavy crossover distortion; $I_{c1}$ is positive pulses of 0.2 mA peak in the positive half, and $I_{c2}$ (out of the pnp collector) is the same in the negative half. 10 V: 9.4 V peak with a small notch ($\approx \pm 3.4^\circ$) at each zero crossing; collector-current half-sines of 4.7 mA peak. 20 V: output follows with the crossover notch ($\pm 1.7^\circ$) and is clipped flat at $\pm 14.8$ V for $|\sin\omega t| > 0.77$ ($\approx 50.4^\circ$–$129.6^\circ$); collector currents are flat-topped half-sines of 7.4 mA peak. (This assumes a driver that cannot exceed the supply. In a SPICE run with the ideal 20-V source the bases are driven above $V_{CC}$, so the saturated device's base–collector junction conducts into $V_{CC}$ through $r_c$: the output keeps rising slowly with slope $\approx r_c/(r_b+r_c) \approx 0.17$ to $\approx \pm 15.55$ V, and the saturated device's collector current reverses from $7.26$ mA before saturation to $\approx -28.0$ mA at the input peak.)

(c) Expected harmonics: $HD_2 \approx 0$ (odd-symmetric characteristic with matched devices). With the abrupt model: $HD_3 \approx 45.8\%$ (1 V), $2.7\%$ (10 V), $8.7\%$ (20 V, mostly clipping). With exponential devices ($I_S = 10^{-16}$ A gives $|V_{BE}| \approx 0.72$–$0.83$ V, so the effective dead band is wider, $\approx \pm 0.7$ V): ngspice gives $HD_2 < 10^{-7}\%$ at all three amplitudes, and $HD_3 \approx 53.4\%$ (1 V), $3.6\%$ (10 V), and $5.9\%$ (20 V, with soft clipping; hard clipping at $\pm 14.8$ V gives $7.7\%$). A simulation should land near the exponential values: very large distortion at 1 V, a few percent at 10 V, rising again at 20 V because of clipping; $HD_2$ negligible (it is nonzero only through pnp/npn mismatch, which these identical models do not have).

![Transfer characteristic: abrupt-turn-on sketch and ngspice curve, showing the dead band and the saturation limits](/q/grsim-05-10/solution-transfer.svg)

![Simulated output waveforms for 1-V, 10-V and 20-V inputs, with crossover distortion at the zero crossings and soft clipping at 20 V](/q/grsim-05-10/solution-waveforms.svg)

![Simulated collector currents of Q1 and Q2 for 1-V, 10-V and 20-V inputs](/q/grsim-05-10/solution-currents.svg)

## Grading notes

A correct result shows the dead band (about $\pm 0.6$ V abrupt, $\pm 0.7$–$0.8$ V in SPICE), unity slope outside it, saturation near $\pm 14.8$ V; crossover-dominated distortion that falls from tens of percent at 1 V to a few percent at 10 V and rises at 20 V due to clipping; $HD_2 \approx 0$. Tolerances: $HD_3$ within $\pm 25\%$ relative of 46–54% (1 V), 2.7–3.6% (10 V), 7.7–8.7% (20 V); at 20 V, 5.5–9% is accepted from a simulation whose soft clipping is described. +2 for all of this; +1 if the trend is right but one amplitude is clearly off; 0 if only (a)/(b) are right; −2 for a large $HD_2$ reported for this symmetric circuit, or distortion decreasing monotonically with amplitude through 20 V asserted.
