# Golden Solution - G326

## Reference answer

Slew rate $\approx 333$ V/μs (with the standard Bode-asymptote value $C_L = 1.5$ pF); $\approx 471$ V/μs if the exact two-pole crossover value $C_L = g_{m1}/(\sqrt{2}\,|p_2|) \approx 1.06$ pF (unrounded $1.0607$ pF) is used.

- 45° phase-margin design ($a_0 \gg 1$): the asymptotic condition $\omega_u \approx g_{m1}/C_L = |p_2|$ gives $C_L = g_{m1}/|p_2| = 1.5$ pF; accounting for the $1/\sqrt{2}$ magnitude rolloff of $p_2$ at $\omega = |p_2|$ gives $C_L = g_{m1}/(\sqrt{2}\,|p_2|) \approx 1.061$ pF.
- When slewing in unity-gain feedback, one side of the input pair cuts off and the entire tail current $I_{\text{TAIL}}$ charges or discharges $C_L$ (pulled out through $M_2$–$M_{2A}$ when $M_1$ is off, or mirrored via $M_1$–$M_{1A}$ and $M_{3A}$–$M_3$–$M_4$–$M_{4A}$ into the output when $M_2$ is off), symmetrically in both directions:
  - Asymptotic $C_L = 1.5$ pF: $|dV_o/dt|_{\max} = I_{\text{TAIL}}/C_L = 0.5\ \mathrm{mA}/1.5\ \mathrm{pF} \approx 333$ V/μs.
  - Exact-crossover $C_L = 1.5/\sqrt{2}\ \mathrm{pF} \approx 1.0607$ pF: $|dV_o/dt|_{\max} = I_{\text{TAIL}}/C_L = \sqrt{2}\,I_{\text{TAIL}}|p_2|/g_{m1} \approx 471$ V/μs.

## Grading notes

+2: $\mathrm{SR} = I_{\text{TAIL}}/C_L \approx 333$ V/μs (with $C_L = 1.5$ pF) or $\approx 471$ V/μs (consistent with exact-crossover $C_L \approx 1.06$ pF), accept ±5%. +1: correct formula $\mathrm{SR} = I_{\text{TAIL}}/C_L$ with a minor arithmetic slip in $C_L$. 0: correct $C_L$, but $\mathrm{SR}$ computed with half the tail current ($\approx 167$ V/μs for $C_L = 1.5$ pF, or $\approx 236$ V/μs for $C_L \approx 1.06$ pF). −2 (asserted as fact): treating slew rate as a small-signal bandwidth quantity set directly by $g_{m1}$ or $|p_2|$ without $I_{\text{TAIL}}$ current limiting (instead of $I_{\text{TAIL}}/C_L$), or dividing $I_{\text{TAIL}}$ by an internal capacitance rather than $C_L$.
