# Golden Solution - R169

## Reference answer

Use the small-signal model with matched input MOSFETs in saturation and $I_{SS}$ the tail current. The transconductance, tail resistance, and two gains are

$$
g_m=\sqrt{2\mu_n C_{ox}(W/L)(I_{SS}/2)}\approx3.66\ \mathrm{mS},
\qquad
R_{SS}\approx\frac{1}{\lambda I_{SS}}=10\ \mathrm{k}\Omega,
\qquad
\Delta R_D=0.005R_D=10\ \Omega.
$$

$$
|A_{DM}|=g_m(R_D+\Delta R_D/2)\approx7.34,\qquad
|A_{CM-DM}|=\frac{g_m\Delta R_D}{1+2g_mR_{SS}}\approx4.93\times10^{-4}.
$$

$$
\mathrm{CMRR}=\frac{|A_{DM}|}{|A_{CM-DM}|}
=\frac{R_D+\Delta R_D/2}{\Delta R_D}(1+2g_mR_{SS})
\approx1.49\times10^4\quad(83.45\ \mathrm{dB}).
$$

## Grading notes

- +2. Obtain 14,000–15,500 (82.9–83.8 dB) with correct gain expressions. The approximation $|A_{DM}|\approx g_mR_D$ is sufficient.
- +1. Make one slip with a result within ±25%, or explicitly state an alternative model including input-device output resistance or body effect and obtain consistent numbers (up to about 18,000).
- 0. Give the correct formula with a gross numerical error.
- -2. Assert a CMRR based on the symmetric pair's single-ended common-mode gain $R_D/(2R_{SS})$, omit $1+2g_mR_{SS}$ (giving about 200), or use a wrong formula for $R_{SS}$.
