# Golden Solution - A379

## Reference answer

The output rises from 0 V and crosses $V_{DD}/2 = 2$ V about 24 ns after the step; it then settles at $V_{OH} \approx 3.52$ V.
- Before the step: $v_{in} = V_{DD} = 4$ V, so $V_{SG6} = 0$ (M6 is off), and M7 holds $v_{out}$ at 0 V.
- After the step: $V_{SG6} = 3$ V, so M6 sources $\tfrac{50\cdot 10}{2}(2.3)^2 = 1.3225\ \mathrm{mA} \approx 1.32$ mA (saturated for $v_{out} \le 1.7$ V); M7 ($V_{GS7} = 1$ V) sinks at most $\tfrac{110\cdot 100}{2}(0.3)^2 = 0.495$ mA (in triode for $v_{out} < 0.3$ V, so even less initially).
- Net charging current $i_6 - i_7 = 1.3225 - 0.495 = 0.8275\ \mathrm{mA} \approx 0.83$ mA → slope $\approx 83$ V/µs; $t_d \approx \dfrac{10\ \mathrm{pF}\times 2\ \mathrm{V}}{0.8275\ \mathrm{mA}} \approx 24.2\ \mathrm{ns} \approx 24$ ns (exact integration including both triode regions gives $23.7$ ns; including typical channel-length modulation $\lambda_N = 0.04\ \mathrm{V^{-1}}, \lambda_P = 0.05\ \mathrm{V^{-1}}$ gives $\approx 20$ ns).
- Sketch: 0 V until $t = 0$, a nearly linear ramp ($\approx 83$ V/µs), rounding off above $1.7$ V as M6 enters triode, and an exponential approach (small-signal time constant $\tau = C_L/g_{ds6} \approx 11$ ns near steady state) to $V_{OH} \approx 3.52$ V, where the triode current of M6 equals $495\ \mu\mathrm{A}$.

## Grading notes

+2: correct initial state (output low, 0 V), rising output, net current $I_6 - I_7 \approx 0.8$ mA ($I_6 \approx 1.3$ mA, $I_7 \approx 0.5$ mA), delay $\approx 20\text{–}28$ ns, and a sketch that settles near $3.5$ V. +1: delay right but the final level or the sketch missing/vague, or $I_7$ neglected (delay $\approx 15$ ns) with everything else right. 0: correct method with a current computed wrongly by a slip. −2 (asserted as fact): output assumed to fall, sizes swapped between M6 and M7, a delay of order 100 ns or more from a wrong current, or the output claimed to swing to $V_{DD}$ with M7 conducting.
