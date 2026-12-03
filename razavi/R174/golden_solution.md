# Golden Solution - R174

## Reference answer

Under the stated square-law model, $A_{CM-DM}=0$ and the CMRR is infinite. Each conducting diode load carries its own branch current.

$$
\frac{g_{m1}}{g_{m3}}=\frac{g_{m2}}{g_{m4}}
=\sqrt{\frac{\beta_n}{\beta_p}}\approx4.18,\qquad \beta=\mu C_{ox}(W/L).
$$

The two drains therefore move together under common-mode drive. The static offset magnitude is $\sqrt{\beta_n/\beta_p}|\Delta V_{TH}|\approx4.18$ mV.

### Equal-load approximation

Freezing the two diode loads at the same resistance gives the conventional finite estimate.

$$\mathrm{CMRR}_{\rm approx}=\frac{g_m}{\Delta g_m}(1+2g_mR_{SS})\approx2.02\times10^4\quad(86\ \mathrm{dB}).$$

Here $g_m=\sqrt{2\beta_n(I_{SS}/2)}\approx2.59$ mS, $\Delta g_m=\beta_n|\Delta V_{TH}|=13.4\ \mu\mathrm{S}$, and $R_{SS}=1/(\lambda I_{SS})=20$ kΩ.

## Grading notes

- +2 for either result, or for both:
  - Infinite CMRR from $A_{CM-DM}=0$, justified by the equal branch gain ratios or the independence of $V_X-V_Y$ from the common-mode input.
  - 19,000–21,500 (85.6–86.6 dB) from the equal-load estimate using $R_{SS}=20$ kΩ and $\Delta g_m=\beta_n\Delta V_{TH}$.
- +1 for any of the following:
  - One slip in the equal-load estimate, within ±25%.
  - A stated inclusion of body effect (about 24,000) or of $\lambda$ in $M_1$–$M_4$ (about $1.8\times10^4$).
  - The defined CM-to-CM ratio $1+2g_mR_{SS}\approx104.5$ (40.4 dB) as the main result, with either correct CM-to-DM result as a qualified alternative.
- 0: Correct formula with a gross numerical error, or 104.5 with the CM-to-CM definition and no CM-to-DM result.
- -2 (asserted as fact): Infinite CMRR for a wrong reason such as an ideal tail or universally irrelevant threshold mismatch, $g_m/\Delta g_m$ alone, or wrong $R_{SS}$ (e.g. 10 kΩ from 1 mA).
