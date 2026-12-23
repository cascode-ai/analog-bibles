# Golden Solution - R477

## Reference answer

PM ≈ 4.5° (exact: 4.53°), with gain crossover at $\omega_u \approx 63.2\,\omega_{p1}$ ($f_u \approx 63.2\ \mathrm{MHz}$ for $f_{p1} = 1\ \mathrm{MHz}$).
- With normalized frequency $x = \omega/\omega_{p1}$ (and $\beta = 1$), $|H(j\omega)| = 1000/\sqrt{(1 + x^2)(1 + x^2/16)} = 1$ gives $x_u = 63.18 \approx 63.2$ (quick estimate: $\sqrt{4000} \approx 63.25$).
- Phase at crossover: $\angle H(j\omega_u) = -[\tan^{-1}(63.18) + \tan^{-1}(15.795)] = -(89.09° + 86.38°) = -175.47° \approx -175.5°$, so $\mathrm{PM} = 180° - 175.47° = 4.53° \approx 4.5°$.
- Only the pole ratio $\omega_{p2}/\omega_{p1} = 4$ affects the phase margin. Doubling the second pole from $2\omega_{p1}$ to $4\omega_{p1}$ improves the PM only slightly (from ≈ 3.8° to ≈ 4.5°), because with $A_0 = 1000$ the crossover still lies far above both poles.

## Grading notes

+2: PM 4.2–4.8° with a crossover near 63 $\omega_{p1}$. +1: correct method, small numerical inaccuracy (PM 3.5–5.5°). 0: crossover placed at $A_0\omega_{p1}$ with otherwise correct reasoning (PM ≈ 0.3°). -2 (asserted as fact): PM of tens of degrees, or the crossover placed below the second pole.
