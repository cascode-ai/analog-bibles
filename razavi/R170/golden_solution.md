# Golden Solution - R170

## Reference answer

Following the standard Chapter 4 small-signal model, neglect channel-length modulation and body effect in $M_1$ and $M_2$, and use $\lambda$ only for the tail output resistance $R_{SS}$. From Table 2.1 ($U_O=350\ \mathrm{cm^2/V/s}$, $t_{ox}=9\ \mathrm{nm}$), $C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$ and $\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$. At the DC bias, the two input MOSFETs share $V_{GS}$. With both in saturation, the 1 mV threshold difference $\Delta V_{TH}$ gives the same difference in overdrive magnitude. Let $I_{SS}$ be the tail current and $g_m$ the nominal input-device transconductance. The small-signal parameters, gains and output peak-to-peak amplitudes are

$$
\begin{aligned}
\beta&=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2},
&g_m&\approx\sqrt{\beta I_{SS}}=3.66\ \mathrm{mS},\\
\Delta g_m&=\beta\Delta V_{TH}=13.4\ \mu\mathrm S,
&R_{SS}&\approx\frac1{\lambda I_{SS}}=10\ \mathrm{k}\Omega .
\end{aligned}
$$

$$
|A_{DM}|\approx g_mR_D=7.32,\qquad
|A_{CM-DM}|\approx\frac{\Delta g_m R_D}{1+2g_mR_{SS}}=3.61\times10^{-4}.
$$

$$
V_{o,\mathrm{signal,pp}}\approx |A_{DM}|(10\ \mathrm{mV})\approx73.2\ \mathrm{mV},
\qquad
V_{o,\mathrm{noise,pp}}=|A_{CM-DM}|(100\ \mathrm{mV})\approx36.1\ \mu\mathrm V.
$$

Their amplitude ratio is $\mathrm{SNR}\approx2.03\times10^3$ ($20\log_{10}\mathrm{SNR}\approx66.1\ \mathrm{dB}$).

## Grading notes

- +2. Obtain an SNR of about 1,900–2,150 (65.6–66.6 dB) under the standard Chapter 4 model (neglecting $\lambda$ and $\gamma$ for $M_1,M_2$ and using $\lambda$ only for $R_{SS}$), with $\Delta g_m=\beta\Delta V_{TH}$ or $g_m\Delta V_{TH}/V_{ov}$, where $V_{ov}$ is the nominal overdrive. Use the conversion gain $\Delta g_mR_D/(1+2g_mR_{SS})$ or its equivalent with $g_{m1}+g_{m2}$ in place of $2g_m$. If a solution consistently retains $M_1,M_2$ body effect ($\mathrm{SNR}\approx 2.4\times 10^3$) or both body effect and $\lambda$, grade consistently with that model.
- +1. Make one slip with an SNR within ±25%.
- 0. Use the correct approach with a major numerical error, or give only the CMRR.
- -2. Assert the mismatch acts only as an input signal and leaves the noise unaffected, use an incorrect transconductance mismatch such as $\Delta g_m/g_m=\Delta V_{TH}/V_{GS}$ or $2\Delta V_{TH}/V_{ov}$, or omit $1+2g_mR_{SS}$.
