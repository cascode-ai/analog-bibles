# Golden Solution - R484

## Reference answer

Under the problem's convention (numerator proportional to $1 - s/\omega_z$), the zero is at $\omega_z = s_z = \dfrac{1}{C_C(g_{m9}^{-1} - R_z)}$: in the right half plane for $R_z < 1/g_{m9}$ (reducing to $g_{m9}/C_C$ for $R_z = 0$), at infinity for $R_z = 1/g_{m9}$, and in the left half plane for $R_z > 1/g_{m9}$.

Derivation (zero-output method):
- Let $V_E$ denote the small-signal gate voltage of $M_9$ (node E). At $s = s_z$, $V_{out} = 0$ while $V_{in} \ne 0$, which requires $V_E \ne 0$ (otherwise no current flows in $C_E$, the compensation branch, or $R_S$, forcing $V_{in} = 0$). Since $V_{out} = 0$, $R_L$ and $C_L$ carry no current, so KCL at the output involves only $M_9$ and the $R_z$–$C_C$ branch.
- Because $M_9$ is a PMOS transistor with its source at ac ground ($V_{DD}$), its small-signal current into the output is $g_{m9}V_{SG9} = -g_{m9}V_E$. The current from node E through the compensation branch into the output is $V_E/[R_z + 1/(sC_C)]$.
- KCL at the output: $-g_{m9}V_E + \dfrac{V_E}{R_z + 1/(sC_C)} = 0$. Dividing by $V_E \ne 0$ gives $R_z + \dfrac{1}{s_zC_C} = \dfrac{1}{g_{m9}}$, hence $\omega_z = s_z = \dfrac{1}{C_C(g_{m9}^{-1} - R_z)}$ (with no finite zero when $R_z = 1/g_{m9}$).
- Equivalently, in the full transfer function, the numerator before clearing fractions is proportional to $Y_c - g_{m9}$ with $Y_c = sC_C/(1 + sR_zC_C)$; multiplying numerator and denominator by $(1 + sR_zC_C)$ yields a numerator proportional to $-g_{m9} + sC_C(1 - g_{m9}R_z) = -g_{m9}\,[1 - sC_C(g_{m9}^{-1} - R_z)] = -g_{m9}(1 - s/\omega_z)$. Thus $R_S$, $C_E$, $R_L$, and $C_L$ appear only in the denominator and affect only the poles.
- The result is exact in this model. The "$\approx$" accounts for the neglected capacitances of $M_9$, specifically $C_{GD9}$ (which adds $sC_{GD9}$ in parallel with $Y_c$).

## Grading notes

+2: valid derivation (zero-output/KCL method or the numerator of the full transfer function) reaching $\omega_z = 1/[C_C(g_{m9}^{-1} - R_z)]$ consistent with the problem's RHP-positive convention (numerator $\propto 1 - s/\omega_z$, i.e., $s_z = +\omega_z$); also accept equivalent derivations using the opposite $1 + s/\omega_z$ convention if the zero is explicitly identified as RHP for $R_z < 1/g_{m9}$ and LHP for $R_z > 1/g_{m9}$. +1: correct expression with a minor sign-convention ambiguity (e.g., not linking $s_z$ to the $1 - s/\omega_z$ convention) or an incomplete justification of why $R_S$, $C_E$, $R_L$, and $C_L$ drop out (e.g., omitting why $V_E \ne 0$ or why load current vanishes). 0: correct physical KCL setup (opposite-signed PMOS and feedforward currents, zero load current at $V_{out} = 0$) with a purely algebraic slip and none of the conceptual errors listed under -2. -2 (asserted as fact): a zero depending on $R_S$, $C_E$, $R_L$, or $C_L$; a sign error in the PMOS or feedforward current leading to $R_z + g_{m9}^{-1}$ in the denominator (such as $\pm 1/[C_C(R_z + 1/g_{m9})]$); or claiming that $R_z$ shifts the poles but not the zero.
