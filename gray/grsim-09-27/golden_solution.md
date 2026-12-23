# Golden Solution - grsim-09-27

## Reference answer

Hand estimates (the simulation should agree within the accuracy of the parasitic-capacitance estimates, roughly a factor of 1.5–2 on pole frequencies and $R_x$):

Open-loop (forward) gain, output loaded by $R_F + R_x \approx 1\text{ MΩ}$ (in the series-shunt feedback configuration, output loading is $1\text{ MΩ} + R_x \approx 1\text{ MΩ}$ and dc input loading $R_x \| 1\text{ MΩ}$ draws zero dc gate current, so the low-frequency forward voltage gain equals the 1-MΩ-loaded open-loop gain):
- Hand calculation: $g_{m1}R_1 = 207$ ($R_1 = 2.13\text{ MΩ}$); $g_{m6}(R_2 \| 1\text{ MΩ}) = 194\text{ μA/V} \times 516\text{ kΩ} = 100$; $a_0 \approx 2.1 \times 10^4$ ($\approx 86\text{ dB}$). Level-1 ngspice gives $a_0 = 2.55 \times 10^4$ ($88.1\text{ dB}$), $f_{p1} = 15.7\text{ kHz}$, $-135^\circ$ at $6.84\text{ MHz}$ ($|a| = 46.7$), and $-180^\circ$ at $29.1\text{ MHz}$ ($|a| = 3.21$).
- Parasitics (2-μm-wide diffusions, junction capacitances at the bias voltages): at node X (gate of $M_6$) $C_1 \approx 0.58\text{ pF}$ ($C_{gs6} \approx 0.40\text{ pF}$ plus drain junctions and overlaps of $M_2$, $M_4$); at the output $C_2 \approx 0.19\text{ pF}$; $C_{gd6} = 35\text{ fF}$ between them.
- Two-pole response (pole splitting by $C_{gd6}$): $p_1 \approx 18\text{ kHz}$, $p_2 \approx 9\text{ MHz}$, right-half-plane zero $g_{m6}/(2\pi C_{gd6}) \approx 0.9\text{ GHz}$, plus a current-mirror pole-zero pair near $30/60\text{ MHz}$. Phase passes $-135^\circ$ near $7\text{–}9\text{ MHz}$. In the pure two-pole approximation alone the unity-gain phase margin would be only $\approx 10^\circ$, and once the mirror pole-zero pair and RHP zero are included, phase crosses $-180^\circ$ near $27\text{–}29\text{ MHz}$ while $|a| > 1$, so unity-gain feedback is unstable.

![Open-loop gain magnitude and phase of the uncompensated CMOS op amp with a 1-MΩ load from 1 kHz to 1 GHz: dc gain 88.1 dB, dominant pole 15.7 kHz, −135° at 6.84 MHz, and −180° at 29.1 MHz where |a| = +10.1 dB](/q/grsim-09-27/solution-open-loop.svg)

Hand-estimated $R_x$ for given phase margins (feedback factor $\beta = R_x/(1\text{ MΩ} + R_x)$, closed-loop gain $\approx 1/\beta$):

| PM | $\beta$ | $R_x$ | Closed-loop gain | Loop crossover |
|---|---|---|---|---|
| 80° | $\approx 0.004\text{–}0.005$ | $\approx 4\text{–}5\text{ kΩ}$ | $\approx 210\text{–}250$ (47 dB) | $\approx 1.5\text{–}1.7\text{ MHz}$ |
| 60° | $\approx 0.013\text{–}0.016$ | $\approx 13\text{–}17\text{ kΩ}$ | $\approx 60\text{–}75$ (36 dB) | $\approx 4.5\text{–}5.3\text{ MHz}$ |
| 45° | $\approx 0.025\text{–}0.034$ | $\approx 26\text{–}36\text{ kΩ}$ | $\approx 30\text{–}40$ (30 dB) | $\approx 7\text{–}9\text{ MHz}$ |
| 20° | $\approx 0.075\text{–}0.17$ | $\approx 80\text{–}210\text{ kΩ}$ | $\approx 6\text{–}13$ (16–22 dB) | $\approx 14\text{–}24\text{ MHz}$ |

(The lower $R_x$ in each range includes the mirror pole-zero pair.) These values come from the open-loop data, where $M_1$'s gate is driven from an ideal source. In the feedback circuit it is driven from $R_x \| 1\text{ MΩ}$, and its effective input capacitance ($\approx 0.3\text{–}0.4\text{ pF}$ near crossover) adds a pole ($\approx 5\text{–}22\text{ MHz}$ for these $R_x$) that lowers the margin. Setting $R_x$ with the feedback network in place (simulated loop gain via double injection at $M_1$'s gate) gives $R_x = 3.69, 10.3, 15.1$, and $23.6\text{ kΩ}$ for $80^\circ, 60^\circ, 45^\circ$, and $20^\circ$ (closed-loop dc gains $269, 97.7, 67.0, 43.3$; $-3\text{-dB}$ bandwidths $1.83, 7.06, 9.63, 11.7\text{ MHz}$; peaking $0, 0.07, 2.5, 10.0\text{ dB}$; step overshoots $0\%, 8.1\%, 23.5\%, 50.9\%$). By contrast, the values read directly from the simulated open-loop data ($3.79, 12.1, 21.9$, and $68.6\text{ kΩ}$) give actual margins of $79.7^\circ, 54.5^\circ, 24.7^\circ$, and $-37^\circ$ (an oscillating loop).

Closed-loop behaviour expected from second-order theory: PM 80° $\to$ damping $\approx 1.2$, no peaking, no overshoot; 60° $\to \approx 0.3\text{ dB}$ peaking, $\approx 9\%$ overshoot; 45° $\to \approx 2.4\text{ dB}$ peaking, $\approx 23\%$ overshoot; 20° $\to \approx 9\text{ dB}$ peaking near the crossover and $\approx 55\text{–}57\%$ overshoot with prolonged ringing. The $-3\text{-dB}$ bandwidth rises as the closed-loop gain falls, but the response becomes increasingly peaked and the step response increasingly oscillatory.

![Closed-loop gain magnitude in dB versus frequency for the four phase margins: flat at 48.6 dB with no peaking at 80°, then progressively lower gain and stronger peaking near 6–8 MHz up to 10.0 dB at 20°](/q/grsim-09-27/solution-closed-loop.svg)

![Closed-loop output responses to a 100-mV output step: smooth settling at 80° (0% overshoot), 8.1% overshoot at 60°, 23.5% at 45°, and 50.9% with prolonged ringing at 20°](/q/grsim-09-27/solution-step.svg)

## Grading notes

A correct simulation of the uncompensated op amp shows $\approx 85\text{–}89\text{ dB}$ dc gain, a dominant pole in the $10\text{–}30\text{ kHz}$ range, a second pole in the few-MHz to $\sim 15\text{-MHz}$ range, and phase reaching $-180^\circ$ in the tens of MHz while $|a| > 1$. The forward voltage gain of the feedback configuration must be identified as the 1-MΩ-loaded open-loop gain (since $R_F + R_x \approx 1\text{ MΩ}$), with note of the high-frequency input pole when $R_x \| 1\text{ MΩ}$ loads $M_1$'s gate. $R_x$ must increase monotonically as the required margin decreases ($\approx 3\text{–}6\text{ kΩ}$ for 80°, $\approx 10\text{–}20\text{ kΩ}$ for 60°, $\approx 15\text{–}40\text{ kΩ}$ for 45°, and $\approx 20\text{ kΩ}$ to a few hundred $\text{kΩ}$ for 20°), with values within about a factor of 2 of the hand estimates, or the lower values ($\approx 3.7, 10.3, 15.1, 23.6\text{ kΩ}$) found with the feedback network in place, which include the pole from $M_1$'s gate capacitance; the margins must be confirmed in the closed-loop circuit. Closed-loop plots must show no peaking at 80°, slight peaking at 60°, $\approx 2\text{–}3\text{ dB}$ at 45°, and large ($\approx 8\text{–}10\text{ dB}$) peaking at 20°; step responses for a 100-mV output step must show overshoot $\approx 0\%$, $\approx 5\text{–}12\%$, $\approx 20\text{–}28\%$, and $\approx 50\text{–}60\%$ respectively. Comments should tie the peaking/overshoot and bandwidth trade-off to the phase margin. Results with the opposite trend (more overshoot at larger margin) or a stable unity-gain configuration indicate an error.
