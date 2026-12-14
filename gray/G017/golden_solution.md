# Golden Solution - G017

## Reference answer

Tie the corresponding terminals of two matched transistors. At the same total $I_C$, each carries $I_C/2$. Use the forward-active hybrid-π model with fixed $\beta_0$, $V_A$, $\tau_F$ and compare depletion capacitances at the same junction biases, or with their bias dependence neglected.

| Composite element | Relative to the original device |
|---|---|
| $g_m,\ r_\pi,\ r_o,\ r_\mu,\ C_b$ | Same |
| $C_{je},\ C_\mu,\ C_{cs}$ | Twice the original values |
| $r_b,\ r_c,\ r_{ex}$ | Half the original values |
| $C_\pi$ | $C_b+2C_{je}$ |

Per device, $g_m=I_C/V_T$ and $C_b=\tau_Fg_m$ scale with branch current, while $r_\pi=\beta_0/g_m$, $r_o=V_A/I_C$ and $r_\mu=5\beta_0r_o$ scale inversely. The two branch transconductances and capacitances add, and two equal resistances in parallel halve. Depletion capacitance scales with total junction area.

## Grading notes

+2: capacitances ($C_{je}$, $C_\mu$, $C_{cs}$) doubled, resistances ($r_b$, $r_c$, $r_{ex}$) halved, and $g_m$, $r_\pi$, $r_o$, $r_\mu$, $C_b$ stated unchanged. Omitting $r_{ex}$ or the $f_T$/$V_{BE}$ remarks is fine. +1: the main groups right but one element misclassified in a minor way (e.g. $C_{cs}$ said unchanged). 0: only one of the two groups (capacitances or resistances) identified correctly, the rest missing. -2 (asserted as fact): $g_m$ doubled or halved, $r_\pi$ or $r_o$ halved, $C_b$ doubled, or the capacitances claimed unchanged.
