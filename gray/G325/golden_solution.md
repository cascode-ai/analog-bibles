# Golden Solution - G325

## Reference answer

$C_L = 1.5\ \mathrm{pF}$ using the standard Bode-asymptote rule $\omega_u \approx g_{m1}/C_L = |p_2|$; using the exact two-pole unity-gain crossover (with $a_0 \gg 1$) gives $C_L = g_{m1}/(\sqrt{2}\,|p_2|) \approx 1.06\ \mathrm{pF}$ (unrounded $1.061\ \mathrm{pF}$).

- With matched input pair $M_1$–$M_2$ and a 1:1 PMOS cascode mirror $M_3$–$M_4$, the short-circuit transconductance is $G_m = g_{m1}$ and the output resistance is $R_o$, giving DC gain $a_0 = g_{m1}R_o \gg 1$ and dominant output pole $p_1 \approx -1/(R_o C_L)$.
- For unity-gain feedback ($f = 1$), the loop gain is $T(s) = f\,a(s) = a(s) = a_0/[(1 - s/p_1)(1 - s/p_2)]$, with asymptotic unity-gain frequency $\omega_u \approx a_0|p_1| = g_{m1}/C_L$.
- For $45^\circ$ phase margin ($\omega \gg |p_1|$), the crossover falls at $\omega_{gc} = |p_2| = 200\ \mathrm{Mrad/s}$:
  - Bode-asymptote rule ($\omega_u = |p_2|$): $C_L = g_{m1}/|p_2| = (0.3 \times 10^{-3}\ \mathrm{A/V})/(2 \times 10^8\ \mathrm{rad/s}) = 1.5\ \mathrm{pF}$ (actual two-pole crossover $\omega_{gc} \approx 157\ \mathrm{Mrad/s}$, $\mathrm{PM} \approx 51.8^\circ$).
  - Exact two-pole crossover ($a_0 \gg 1$): $|T(j|p_2|)| \approx g_{m1}/(\sqrt{2}\,C_L|p_2|) = 1 \Rightarrow C_L = g_{m1}/(\sqrt{2}\,|p_2|) = 1.5/\sqrt{2}\ \mathrm{pF} \approx 1.06\ \mathrm{pF}$.

## Grading notes

+2: $C_L \approx 1.5\ \mathrm{pF}$ (±5%) with the standard Bode-asymptote rule $\omega_u = g_{m1}/C_L = |p_2|$, or $C_L \approx 1.06\ \mathrm{pF}$ (±5%, unrounded $1.061\ \mathrm{pF}$) with the exact two-pole crossover reasoning ($|T(j|p_2|)| = 1$) stated. +1: correct method with a minor arithmetic slip. 0: correct idea but a factor of $2\pi$ error (treating $200\ \mathrm{Mrad/s}$ as $200\ \mathrm{MHz}$), giving $\approx 0.24\ \mathrm{pF}$ (or $\approx 0.17\ \mathrm{pF}$ with the exact-crossover $\sqrt{2}$ factor), with otherwise sound work. −2 (asserted as fact): $C_L$ from $g_{m1}/(2|p_2|)$ or other wrong phase-margin/transconductance criteria, or the dominant pole attributed to an internal cascode/mirror node instead of the output node.
