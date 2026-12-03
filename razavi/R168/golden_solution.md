# Golden Solution - R168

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

For the differential signal and common-mode noise, multiply each peak-to-peak input by its respective gain:

$$
V_{o,\mathrm{signal,pp}}\approx |A_{DM}|(10\ \mathrm{mV})\approx73.4\ \mathrm{mV},
\qquad
V_{o,\mathrm{noise,pp}}=|A_{CM-DM}|(100\ \mathrm{mV})\approx49.3\ \mu\mathrm V.
$$

Their amplitude ratio is $\mathrm{SNR}\approx1.49\times10^3$ ($20\log_{10}\mathrm{SNR}\approx63.45\ \mathrm{dB}$).

## Grading notes

- +2. Obtain an SNR of about 1,400–1,600 (about 63–64 dB) using $R_{SS}=10\ \mathrm{k}\Omega$, differential gain near 7.3 (the $g_mR_D$ approximation is sufficient), and the conversion gain $g_m\Delta R_D/(1+2g_mR_{SS})$.
- +1. Use the correct method with one slip and a result within ±25%, or report the linear ratio and dB conversion inconsistently.
- 0. Give the correct differential gain and conversion formula with a major numerical error, or calculate only the CMRR.
- -2. Assert a noise gain based on the symmetric pair's single-ended common-mode gain $R_D/(2R_{SS})$, use a wrong formula for $R_{SS}$ such as $\lambda/I_D$, or claim the output SNR equals the input ratio of 0.1.
