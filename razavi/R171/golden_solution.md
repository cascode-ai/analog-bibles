# Golden Solution - R171

## Reference answer

The CMRR is about $2.03\times10^4$ (86.1 dB). At $I_D\approx I_{SS}/2$, the saturation square law gives $g_m=\sqrt{2\beta I_D}=3.66$ mS, where $\beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$.

The common gate and source voltages give $|\Delta g_m|=\beta|\Delta V_{TH}|=13.4\ \mu\mathrm{S}$. The tail output resistance is $R_{SS}\approx1/(\lambda I_{SS})=10$ kΩ.

$$\mathrm{CMRR}=\frac{|A_{DM}|}{|A_{CM-DM}|}\approx
\frac{g_m}{|\Delta g_m|}(1+2g_mR_{SS}).$$

The equal $R_D$ factors cancel between the two gains.

## Grading notes

- +2: 19,000–21,500 (85.6–86.6 dB) with the correct expression.
- +1: One slip (within ±25%).
- 0: Correct formula with a gross numerical error.
- -2 (asserted as fact): CMRR equals only $g_m/|\Delta g_m|$ (273), use of the symmetric common-mode gain, or use of an incorrect relation for $\Delta g_m$.
