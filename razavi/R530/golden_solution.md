# Golden Solution - R530

## Reference answer

Lower the dominant pole by a factor of 2, which halves the loop gain-bandwidth product and unity-gain crossover frequency. Then $|\beta H|$ again reaches unity at the new output pole $\omega_{p2}/2$. With Miller compensation, this means doubling $C_C$.

- Doubling $C_L$ halves the output pole: $\omega'_{p2} \approx \omega_{p2}/2$ (for Miller compensation, this requires $C_C, C_L \gg C_E$, where $C_E$ is the first-stage output capacitance).
- For $|\beta H|$ to cross unity at $\omega'_{p2}$ (45° phase margin with $\omega'_{p1} \ll \omega'_{p2}$), the loop gain-bandwidth product must satisfy $\omega'_T = \beta A_0\omega'_{p1} = \sqrt{2}\,\omega'_{p2}$, i.e., $\omega'_{p1} = \sqrt{2}\,\omega'_{p2}/(\beta A_0)$ (or $\omega'_{p1} \approx \omega'_{p2}/(\beta A_0)$ under the straight-line Bode asymptote). In either convention $\omega'_{p1} \propto \omega'_{p2}$, so $\omega_{p1}$ must be halved.
- With Miller compensation, $\omega_{p1} \approx 1/(R_1 g_{m2} R_L C_C) \propto 1/C_C$ and $\omega_T = \beta g_{m1}/C_C$, so doubling $C_C$ halves both. Meanwhile, $\omega_{p2} \approx g_{m2}/C_L$ (for $C_C, C_L \gg C_E$) is barely affected by $C_C$ once $C_C \gg C_E$. (With simple shunt dominant-pole compensation at the first stage, doubling that node's capacitance likewise halves $\omega_{p1}$.)
- If a series nulling resistor $R_z$ is used, $R_z = 1/g_{m2}$ keeps the right-half-plane zero eliminated at infinity regardless of $C_C$, while for $R_z > 1/g_{m2}$ doubling $C_C$ also halves the left-half-plane zero $\omega_z = 1/[C_C(R_z - 1/g_{m2})]$ along with $\omega_{p2}$, so to first order the zero keeps scaling with the poles (only a fine retune may be needed).
- The price is half the closed-loop bandwidth (and half the slew rate). Restoring $\omega_{p2}$ by doubling the output-stage $g_{m2}$ (and power) would avoid that, but it changes the op amp rather than its compensation.

## Grading notes

+2: reduce the dominant pole (and loop unity-gain frequency / gain-bandwidth product) by a factor of 2, e.g., double $C_C$ in Miller compensation (or double the dominant-pole node capacitance in shunt dominant-pole compensation), so that $|\beta H| = 1$ at $\omega_{p2}/2$. Noting the halved bandwidth is a plus. A side remark that a nulling-resistor zero should be rechecked or retuned after the change is acceptable caution, not a false claim. +1: only an alternative fix (double the output-stage $g_m$ to restore $\omega_{p2}$, or re-place a compensation zero onto the new output pole) without lowering the dominant pole, or "increase $C_C$" / "lower $\omega_{p1}$" without the factor of 2. 0: a vague "make the compensation stronger" without saying what changes. -2 (asserted as fact): decrease $C_C$, raise the dominant pole, or "no change needed".
