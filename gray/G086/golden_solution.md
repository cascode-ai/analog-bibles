# Golden Solution - G086

## Reference answer

$v_o/v_i \approx +109$, $R_o \approx 119$ kΩ.

- All four transistors operate in saturation with $I_D = 50$ µA each, $L_{\text{eff},n} = 0.76$ µm, and $L_{\text{eff},p} = 0.64$ µm ($X_d = 0$).
- Using unrounded $k'_n = \mu_n\varepsilon_{ox}/t_{ox} = 126.6\ \mu\mathrm{A/V^2}$ and $\lambda_n = 0.08/0.76 = 0.1053\ \mathrm{V^{-1}}$: $g_{m1} = \sqrt{2k'_n(W_n/L_{\text{eff},n})I_D} = \sqrt{2(126.6\ \mu)(50/0.76)(50\ \mu)} = 0.913$ mS ($V_{ov,n} \approx 0.110$ V), $r_{o2} = 1/(\lambda_nI_D) = 190$ kΩ, and $r_{o4} = 1/(\lambda_pI_D) = 320$ kΩ. (Using the rounded problem values $k'_n = 127\ \mu\mathrm{A/V^2}$ and $\lambda_n = 0.105\ \mathrm{V^{-1}}$ gives $g_{m1} = 0.914$ mS, $r_{o2} = 190.5$ kΩ, $R_o = 119.4$ kΩ, and $v_o/v_i = +109.1$.)
- $R_o \approx r_{o2}\|r_{o4} = 119.2\ \mathrm{k\Omega} \approx 119$ kΩ; $G_m \approx g_{m1}$ (the current mirror doubles the single-ended transconductance), so $v_o/v_i = G_mR_o = +108.8 \approx +109$ (non-inverting from the gate of $M_1$).
- A full three-node small-signal solution gives $v_o/v_i = +108.6$ and $R_o = 119.5$ kΩ (with $g_{m3} = g_{m4} = 0.948$ mS from unrounded $k'_p = 57.55\ \mu\mathrm{A/V^2}$).

## Grading notes

+2: positive (non-inverting) gain in $+100$ to $+118$ and $R_o$ in $110$–$128$ kΩ, with $L_{\text{eff}}$ used for both $W/L$ and $\lambda$. Using $r_o = (1+\lambda V_{DS})/(\lambda I_D)$ with a stated $V_{DS}$ is acceptable within these ranges. +1: one minor slip (e.g., a small arithmetic slip that moves a value slightly outside the ranges, or the right magnitude with an inverted minus sign for $v_o/v_i$). 0: lateral diffusion ignored ($L = 1$ µm, giving $R_o \approx 167$ kΩ and gain $\approx +133$) with an otherwise correct analysis, or $R_o$ correct and gain wrong (beyond a single minor slip) without asserting any −2 conceptual error. −2 (asserted as fact): gain computed as $g_mR_o/2$, $R_o$ taken as $r_{o2}$ alone or as $2r_{o2}\|r_{o4}$, the PMOS $g_m$ used for the input pair, or a wrong process ($k' = 194\ \mu\mathrm{A/V^2}$, $\lambda = 0.02$), even if the other requested quantity is correct.
