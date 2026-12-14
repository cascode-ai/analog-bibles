# Golden Solution - R292

## Reference answer

The small-signal model with $g_m$ and $C_{GS}$ gives $L\simeq159$ nH. With the input set to zero, the gate sees $R_S$ to ground and the source sees

$$
Z_{out}=\frac{1+sR_SC_{GS}}{g_m+sC_{GS}},\qquad
L=\frac{C_{GS}}{g_m}\left(R_S-\frac1{g_m}\right).
$$

Using $g_m=\sqrt{2\mu_n C_{ox}(W/L)I_D}\simeq5.18$ mS and $C_{GS}=\tfrac23WLC_{ox}+WC_{GSO}\simeq84$ fF gives 159 nH. Here $C_{GSO}\simeq C_{GDO}$ by symmetric overlap. Using the intrinsic 64 fF alone gives 121 nH. The 159 nH value is the low-frequency slope of $Z_{out}(s)$ and the inductance in the pictured series–parallel equivalent.

## Grading notes

+2: $L \approx 159$ nH (±5%, i.e. 151–167 nH) from a correct model with $g_{mb}=0$: $Z_{out} = (1 + R_SC_{GS}s)/(g_m + C_{GS}s)$ with the series form $1/g_m + (R_S - 1/g_m)\|sL$, $L = C_{GS}(R_S - 1/g_m)/g_m$; the low-frequency expansion $Z \approx 1/g_m + sL$; the exact parallel form $R_S\|(R_x + sL)$ with $L = R_S^2C_{GS}/(g_mR_S - 1) \approx 165$ nH; or the approximation $L \approx R_SC_{GS}/g_m \approx 162$ nH. Also +2: $\approx 121$ nH (±5%) with $C_{GS}$ taken without overlap and this stated; $\approx 153$ nH (±5%) if $r_O$ is included; or a self-consistent body-effect calculation using the tabulated `GAMMA` and `PHI` with an explicitly stated DC $V_{SB}$ assumption (for example, $V_{SB}=0$ gives $g_{mb}\approx 1.23$ mS, yielding $L = C_{GS}(g_mR_S-1)/(g_m+g_{mb})^2 \approx 104$ nH, or $\approx 129$–$131$ nH from the textbook $g_m+g_{mb}$ substitution, ±5% around the stated model). +1: correct formula and model with an arithmetic slip beyond ±5%. 0: correct $Z_{out}$ expression but no inductance value, or $C_{GS}$ taken as the full $WLC_{ox}$ (+ overlap) for the saturated device ($\approx 220$ nH). -2 (asserted as fact): $L = R_SC_{GS}$ or $C_{GS}/g_m^2$, a capacitive output impedance claimed, or $g_m$ off by a formula error.
