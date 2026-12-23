# Golden Solution - R500

## Reference answer

$R_z \approx 0.49$ kΩ.
- Zero of the compensated $M_1$ stage: $s_z = 1/[C_C(1/g_{m1} - R_z)]$, with $1/g_{m1} = 193\ \Omega$; for $R_z > 1/g_{m1}$ it moves into the LHP at $\omega_z = 1/[C_C(R_z - 1/g_{m1})]$.
- First nondominant pole: output node, $\omega_{p2} \approx 1/[r_{O2}(C_L + C_{GD2} + C_{GS3} + C_{GD3})] = 1/(5\ \mathrm{k}\Omega \times 0.525\ \mathrm{pF}) \approx 3.8\times10^8$ rad/s ($3.75\times10^8$ rad/s in the full model).
- Setting $s_z = -\omega_{p2}$ gives $R_z = 1/g_{m1} + 1/(\omega_{p2}C_C) = 193\ \Omega + 1/(3.75\times10^8\ \mathrm{rad/s} \times 9\ \mathrm{pF}) \approx 193 + 296 \approx 489\ \Omega \approx 0.49\ \mathrm{k}\Omega$ ($485\ \Omega$ with the per-node $\omega_{p2} = 3.8\times10^8$ rad/s).
- With this $R_z$ the full model gives PM ≈ 89°: the output pole is cancelled and the remaining high-frequency poles are far away ($\approx 3.1\times10^{10}$ rad/s).

## Grading notes

+2: correct formula $R_z = 1/g_{m1} + 1/(\omega_{p2}C_C)$ with the output-node pole, giving $0.44\text{–}0.53$ kΩ. (Tolerance ranges assume the standard $g_m = \sqrt{2\mu C_{ox}(W/L)I_D}$ and $r_O = 1/(\lambda I_D)$ model; if the full $(1 + \lambda V_{DS})$ model is stated and applied consistently, verify the numbers against that model, where $R_z \approx 0.60\text{–}0.61$ kΩ.) +1: correct formula and output-node pole identified, with $\omega_{p2}$ estimated loosely so $R_z$ falls in $0.40\text{–}0.60$ kΩ outside the +2 range. 0: $R_z = 1/g_{m1}$ ($\approx 193\ \Omega$, sending the zero to infinity instead of onto $\omega_{p2}$) given as the answer; or correct formula and output-node pole with an arithmetic or approximation slip placing $R_z$ outside $0.40\text{–}0.60$ kΩ while remaining $> 1/g_{m1}$. -2 (asserted as fact): $R_z < 1/g_{m1}$ (leaving the zero in the RHP), the zero aligned with the node-B pole or the dominant input-node pole, or a formula error giving a value outside $0.30\text{–}0.80$ kΩ.
