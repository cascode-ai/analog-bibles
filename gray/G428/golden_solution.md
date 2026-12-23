# Golden Solution - G428

## Reference answer

$\left|dV_{od}/dt\right| \approx 0.471$ V/ns ($471$ V/μs, or $\approx 0.47$ V/ns).

- During slewing one input transistor turns off and the other carries the full tail current $I_{D5} + I_{D6} = 4.0$ mA. For example, with $M_1$ carrying $4.0$ mA and $M_2$ off, $M_{1A}$ gets $4.4 - 4.0 = 0.4$ mA ($>0$, still active) against $2.4$ mA sunk by $M_{3A}$ (net $2.0$ mA out of $V_{o1}$), while $M_{2A}$ carries $4.4$ mA against $2.4$ mA sunk by $M_{4A}$ (net $2.0$ mA into $V_{o2}$). The two output currents sum to zero, so the output common mode and CMFB tail current $I_{D6}$ stay undisturbed, giving $I_{\text{slew}} = (I_{D5} + I_{D6})/2 = 2.0$ mA per output (same magnitude for the opposite step).
- Load per output (inputs are not virtual grounds while slewing, and $dV_{s1}/dt = dV_{s2}/dt = 0$ after the step): $C_{L\text{eff}} = C_L + \dfrac{C_2(C_1 + C_{ia})}{C_2 + C_1 + C_{ia}} = 6 + \dfrac{4(6.58)}{10.58} = 8.488\text{ pF} \approx 8.49$ pF.
- Each output slews at $|dV_o/dt| = I_{\text{slew}}/C_{L\text{eff}} = 2.0\ \text{mA}/8.488\ \text{pF} \approx 0.236$ V/ns in opposite directions, so $|dV_{od}/dt| = I_{\text{slew}}/(C_{L\text{eff}}/2) = (I_{D5} + I_{D6})/C_{L\text{eff}} = 4.0\ \text{mA}/8.488\ \text{pF} \approx 0.471$ V/ns ($471$ V/μs).

## Grading notes

+2: $\approx 0.46\text{–}0.48$ V/ns (or $460\text{–}480$ V/μs), with $2.0$ mA per output and $C_{L\text{eff}} \approx 8.5$ pF (equivalently, total tail current $4.0$ mA divided by $C_{L\text{eff}}$ after confirming $M_{1A}$ stays active). +1: per-output $0.236$ V/ns with the DM value implied, or a small arithmetic slip in $C_{L\text{eff}}$. 0: $C_{ia}$ ignored (giving $0.50$ V/ns), op-amp inputs treated as virtual grounds ($C_{L\text{eff}} = C_L + C_2 = 10$ pF, giving $0.40$ V/ns), or $C_L$ alone used ($0.67$ V/ns), with otherwise correct reasoning. −2 (asserted as fact): $4.0$ mA per output ($0.94$ V/ns), $4.4$ mA used as the slewing current, or a single-ended value given as the DM slew rate with wrong reasoning.
