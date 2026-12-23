# Golden Solution - R328

## Reference answer

About 15.6 μV rms: the input-referred PSD is ≈ 2.44×10⁻¹⁸ V²/Hz (≈ 1.56 nV/√Hz), flat over the band.

- $g_m = \sqrt{2\mu_nC_{ox}(W/L)I_D} = \sqrt{2(134\ \mu\mathrm{A/V^2})(100)(1\ \mathrm{mA})} = 5.18$ mS.
- $\overline{V_{n,in}^2} = 4kT\left(\dfrac{\gamma}{g_m} + \dfrac{1}{g_m^2R_D}\right) \approx 1.656\times10^{-20}\,(128.8 + 18.7) \approx 2.44\times10^{-18}\ \mathrm{V^2/Hz}$ ($M_1$ contributes ≈ 87%, $R_D$ ≈ 13%).
- Over 0–100 MHz: $2.44\times10^{-18}\times10^{8} = 2.44\times10^{-10}\ \mathrm{V^2}$, i.e. $\sqrt{\cdot} \approx 15.6\ \mu\mathrm{V_{rms}}$.
- $r_O$ (if included) is noiseless and scales the gain and the output noise equally, so it does not change the input-referred value. (With $\gamma = 1$ the result would be ≈ 18.7 μV rms.)

## Grading notes

+2: about 15.6 μV rms (±5%, i.e., 14.8–16.4 μV rms), or the PSD $2.44\times10^{-18}\ \mathrm{V^2/Hz}$ ($1.56\ \mathrm{nV/\sqrt{Hz}}$) integrated correctly over 100 MHz, with both the transistor term $4kT\gamma/g_m$ and the load term $4kT/(g_m^2R_D)$. +1: correct PSD with an integration slip (e.g., forgetting the square root to leave $2.44\times10^{-10}\ \mathrm{V^2}$, or multiplying the bandwidth by $2\pi$ to obtain $\approx 39.2\ \mu\mathrm{V}$), or a small arithmetic/rounding slip (result within ~5–20% with correct method and both terms included). 0: only the transistor term ($\approx 14.6\ \mu\mathrm{V}$ rms) with the method otherwise right, or a correct symbolic expression with no final numerical value. -2 (asserted as fact): the load noise added without dividing by the gain ($4kTR_D$ directly, giving $\approx 59\ \mu\mathrm{V}$), $g_m$ off by a formula error, $\gamma$ changed from the given $2/3$ without saying so so that the value is off, or any other result off by more than ~20% due to a wrong expression or arithmetic breakdown (excluding the +1 integration slips above where the PSD itself is correct).
