# Golden Solution - A414

## Reference answer

$t_p/\tau_L \approx 1.60$ (equivalently $t_p \approx 1.60\,\tau_L$, with $t_1/\tau_L \approx 0.682$ and $t_2/\tau_L \approx 0.916$).

Normalize voltages to $V_{OH}-V_{OL}$ and time to $\tau_L$ ($t_n = t/\tau_L$):
- Three cascaded identical single-pole stages ($A_v = 5$ and $\omega_{-3\mathrm{dB}} = 1/\tau_L$ per stage, total DC gain $5^3 = 125$): for an input step of $0.05$, the normalized preamplifier output is $v_{\mathrm{amp}}(t_n) = 125\times 0.05\left[1 - e^{-t_n}(1 + t_n + t_n^2/2)\right] = 6.25\left[1 - e^{-t_n}(1 + t_n + t_n^2/2)\right]$.
- Reaching the latch threshold $\Delta V_i/(V_{OH}-V_{OL}) = 0.2$ requires $1 - e^{-t_n}(1 + t_n + t_n^2/2) = 0.2/6.25 = 0.032$, which gives $t_n = t_1/\tau_L \approx 0.6821$ (small-$t_n$ cubic estimate $(6\times 0.032)^{1/3} \approx 0.577$).
- Latch regeneration to half the output swing: $t_2/\tau_L = \ln(0.5/0.2) = \ln 2.5 \approx 0.9163$.
- Total normalized propagation delay (from unrounded intermediate values): $t_p/\tau_L = 0.6821 + 0.9163 = 1.598 \approx 1.60$.

## Grading notes

+2: $t_p/\tau_L \approx 1.57\text{–}1.62$ (equivalently $t_p \approx 1.57\text{–}1.62\,\tau_L$) with $t_1/\tau_L \approx 0.68$ from the three-pole step response and $t_2/\tau_L \approx 0.92$. +1: small-$t$ cubic approximation ($t_1/\tau_L \approx 0.58$, $t_p/\tau_L \approx 1.49$) stated as approximate, or one minor arithmetic slip. 0: three stages treated as a single pole of gain 125 ($t_1/\tau_L \approx 0.033$, $t_p/\tau_L \approx 0.95$), with the latch term right. −2 (asserted as fact): latch delay wrong in form, amplifier delay ignored, or stage gains added ($15$) instead of multiplied ($125$).
