# Golden Solution - G204

## Reference answer

$v_o/v_i = -\dfrac{\beta(\beta + 2)R_L}{R_S + r_{\pi1} + (\beta + 1)r_{\pi2}} \approx -49.1$.

- $g_{m1} = I_{C1}/V_T \approx 0.385\ \mathrm{mA/V}$, $r_{\pi1} = \beta V_T/I_{C1} = 260\ \mathrm{k\Omega}$; $g_{m2} = I_{C2}/V_T \approx 38.5\ \mathrm{mA/V}$, $r_{\pi2} = \beta V_T/I_{C2} = 2.6\ \mathrm{k\Omega}$.
- Input resistance $R_i = r_{\pi1} + (\beta + 1)r_{\pi2} = 260\ \mathrm{k\Omega} + 262.6\ \mathrm{k\Omega} = 522.6\ \mathrm{k\Omega}$; $i_{b1} = v_i/(R_S + R_i) = v_i/(622.6\ \mathrm{k\Omega})$.
- $i_{b2} = (\beta + 1)i_{b1}$; output current $i_{c1} + i_{c2} = \beta i_{b1} + \beta(\beta + 1)i_{b1} = \beta(\beta + 2)i_{b1} = 10\,200\,i_{b1}$.
- $v_o = -10\,200 \times 3\ \mathrm{k\Omega}\,i_{b1}$ → $v_o/v_i = -(10\,200 \times 3\ \mathrm{k\Omega})/(622.6\ \mathrm{k\Omega}) \approx -49.1$.

## Grading notes

+2: −49.1 (±2% for intermediate rounding), using the correct Darlington topology and method ($R_i = r_{\pi1} + (\beta + 1)r_{\pi2} \approx 523\ \mathrm{k\Omega}$, $R_S$ included, and both collector currents $i_{c1} + i_{c2} = \beta(\beta + 2)i_{b1}$ counted). +1: $Q_1$'s collector current neglected ($\beta(\beta + 1)$, giving −48.7), or another small slip or unstated $\beta + 1 \approx \beta$ / $\beta + 2 \approx \beta$ approximation (e.g., $\beta^2$ in the numerator giving −48.2, or dropping $+1$/$+2$ in both numerator and $R_i$ giving −48.4). 0: correct small-signal model and method (including $R_S$, $R_i$, and both collector currents), with an arithmetic or unit error giving a clearly wrong value. −2 (asserted as fact): $R_S$ ignored ($\approx -58.6$), $r_{\pi1}$ or the $(\beta + 1)$ impedance reflection in $R_i$ omitted ($\approx -84.4$), input-stage attenuation ignored altogether ($-g_{m2}R_L \approx -115$, or ignoring both $R_S$ and $r_{\pi1}$ giving $\approx -116.5$), or a non-inverting (positive) gain.
