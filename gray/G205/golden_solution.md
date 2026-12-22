# Golden Solution - G205

## Reference answer

$v_o/v_i = -\dfrac{\beta(\beta + 1)R_L}{R_S + r_{\pi1} + (\beta + 1)r_{\pi2}} \approx -48.7$.

- $r_{\pi1} = 260\ \mathrm{k\Omega}$, $r_{\pi2} = 2.6\ \mathrm{k\Omega}$; $R_i = r_{\pi1} + (\beta+1)r_{\pi2} = 522.6\ \mathrm{k\Omega}$.
- $i_{b2} = (\beta+1)i_{b1}$, $i_{c2} = \beta(\beta+1)i_{b1} = 10100\,i_{b1}$, $i_{b1} = v_i/(R_S + R_i)$.
- $v_o/v_i = -10100\times3\ \mathrm{k\Omega}/622.6\ \mathrm{k\Omega} \approx -48.7$.

## Grading notes

+2: −48.7 (±2% for intermediate rounding), using the correct CC–CE topology and method ($R_i = r_{\pi1} + (\beta+1)r_{\pi2} \approx 523\ \mathrm{k\Omega}$, $R_S$ included, and only $Q_2$'s collector current $i_{c2} = \beta(\beta+1)i_{b1}$ flowing in $R_L$). +1: correct CC–CE topology with a small slip or unstated $\beta+1 \approx \beta$ approximation (e.g., $\beta^2$ instead of $\beta(\beta+1)$ in the numerator giving −48.2, or dropping $+1$ in both numerator and $R_i$ giving −48.4). 0: correct small-signal model and method (including $R_S$, $R_i$, and only $i_{c2}$ in $R_L$), with an arithmetic or unit error. −2 (asserted as fact): $R_S$ ignored ($\approx -58.0$), $r_{\pi1}$ or the $(\beta+1)$ impedance reflection in $R_i$ omitted ($\approx -83.6$), input-stage attenuation ignored altogether ($-g_{m2}R_L \approx -115$), $Q_1$'s collector current added to the output as in a Darlington stage ($\beta(\beta+2)$, giving $\approx -49.1$), or a non-inverting (positive) gain.
