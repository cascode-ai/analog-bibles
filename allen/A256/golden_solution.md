# Golden Solution - A256

## Reference answer

$\Phi_M \approx 34.7^\circ$.

- The output pole scales as $1/C_L$ (with $C_{II} \approx C_L$ and $C_I \ll C_c, C_{II}$): $|p_2| = 2\,GB/4 = 0.5\,GB$, so $p_2 = -0.5\,GB$.
- The LHP zero set by the fixed nulling resistor, $z_1 = -1/[C_c(R_z - 1/g_{mII})]$, does not depend on $C_L$ and remains at $-2\,GB$; $GB = g_{mI}/C_c$ and the pole at $-3\,GB$ are also unchanged.
- Evaluating the phase margin at $\omega = GB$ (unity feedback $F = 1$, large dc gain so the dominant pole adds $\approx 90^\circ$ of lag): $\Phi_M = 180^\circ - 90^\circ - \arctan[GB/(0.5\,GB)] + \arctan[GB/(2\,GB)] - \arctan[GB/(3\,GB)] = 90^\circ - 63.43^\circ + 26.57^\circ - 18.43^\circ = 34.7^\circ$.
- (Because $|p_2| = 0.5\,GB < GB$, the actual unity-gain crossover drops to $\omega_u \approx 0.635\,GB \approx 0.64\,GB$, where the phase margin is $\approx 43.9^\circ \approx 44^\circ$. The problem specifies evaluating the phase at $\omega = GB$.)

## Grading notes

+2: $|p_2| = 0.5\,GB$ ($p_2 = -0.5\,GB$), LHP zero kept at $-2\,GB$ (adding phase lead), $GB$ and the $-3\,GB$ pole unchanged, and a phase margin of $34^\circ\text{–}35^\circ$ (exact $34.7^\circ$). +1: correct pole/zero scaling and signs with an arithmetic slip of a few degrees, or $\approx 44^\circ$ ($43^\circ\text{–}45^\circ$) obtained consistently at the true unity-gain crossover ($\omega_u \approx 0.64\,GB$) with that method stated. 0: correct $p_2 = -0.5\,GB$ and $z_1 = -2\,GB$ (LHP, lead) with $GB$ unchanged, but one non-dominant singularity omitted (e.g., omitting the $-3\,GB$ pole to get $\approx 53.1^\circ$, or omitting the LHP zero to get $\approx 8.1^\circ$) or a larger arithmetic slip; or explicitly stating as an assumption that the zero is retuned to track $p_2$ (giving $\approx 71.6^\circ$). −2 (asserted as fact): claiming as fact that the fixed nulling-resistor zero automatically moves with $p_2$ (preserving cancellation), dividing $GB$ by $4$, multiplying $|p_2|$ by $4$ instead of dividing by $4$, or counting the LHP zero as phase lag.
