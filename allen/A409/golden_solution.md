# Golden Solution - A409

## Reference answer

$t_p/\tau_L = \ln(25/3) \approx 2.12$ (unrounded $2.120$, equivalently $t_p \approx 2.12\,\tau_L$, dimensionless normalized delay).
- Amplifier stage (zero initial output, single-pole time constant $\tau_a = 1/\omega_{-3\,\mathrm{dB}} = \tau_L$, dc gain $A_{v0} = 5\ \mathrm{V/V}$): with input step $0.05(V_{OH}-V_{OL})$, the normalized output is $v_{amp}(t)/(V_{OH}-V_{OL}) = 5(0.05)(1 - e^{-t/\tau_L}) = 0.25(1 - e^{-t/\tau_L})$. It reaches $\Delta V_i/(V_{OH}-V_{OL}) = 0.1$ at $t_1/\tau_L = -\ln(1 - 0.1/0.25) = -\ln 0.6 = \ln(5/3) \approx 0.5108$ ($t_1 \approx 0.511\,\tau_L$).
- Latch stage: from $\Delta V_i = 0.1(V_{OH}-V_{OL})$ to half the output swing $(V_{OH}-V_{OL})/2$, $t_2/\tau_L = \ln[(V_{OH}-V_{OL})/(2\Delta V_i)] = \ln(0.5/0.1) = \ln 5 \approx 1.6094$ ($t_2 \approx 1.609\,\tau_L$).
- Total normalized propagation delay: $t_p/\tau_L = (t_1 + t_2)/\tau_L = \ln(5/3) + \ln 5 = \ln(25/3) \approx 2.120 \approx 2.12$ (equivalently $t_p \approx 2.120\,\tau_L$).

## Grading notes

+2: $t_p/\tau_L \approx 2.12$ (dimensionless, or equivalently $t_p \approx 2.12\,\tau_L$; $\pm 3\%$, i.e. $2.06\text{–}2.18$) with both components $t_1/\tau_L \approx 0.511$ ($0.51$) and $t_2/\tau_L \approx 1.609$ ($1.61$). A harmless notation typo that does not affect the subsequent calculation (e.g., a misplaced parenthesis in the latch-delay expression followed by the correct $\ln 5$) does not lower +2. +1: both stage delay expressions set up correctly, with a minor algebraic or arithmetic slip in an intermediate step that still leaves the total within $\pm 3\%$. 0: only one of the two stage delays formulated and evaluated correctly, or the right overall method with a slip that moves the total outside the $\pm 3\%$ tolerance (without asserting a −2 error). −2 (asserted as fact): amplifier delay ignored (treated as instantaneous without justification), latch delay computed as $\tau_L\ln 2$, or wrong exponential sign in the amplifier or latch model (e.g., modelling the single-pole amplifier step response as exponentially growing instead of saturating).
