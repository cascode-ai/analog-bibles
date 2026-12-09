# Golden Solution - R171

## Reference answer

Following the standard Chapter 4 small-signal approximation (neglecting channel-length modulation and body effect in $M_1, M_2$ and retaining $\lambda$ only for $R_{SS}$), the CMRR is about $2.03\times10^4$ (86.1 dB). From Table 2.1 ($U_O=350\ \mathrm{cm^2/V/s}$, $t_{ox}=9\ \mathrm{nm}$), $C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$ and $\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$. At $I_D\approx I_{SS}/2$, the saturation square law gives $g_m=\sqrt{2\beta I_D}=3.66$ mS, where $\beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$.

The common gate and source voltages give $|\Delta g_m|=\beta|\Delta V_{TH}|=13.4\ \mu\mathrm{S}$. The tail output resistance is $R_{SS}\approx1/(\lambda I_{SS})=10$ kΩ.

$$\mathrm{CMRR}=\frac{|A_{DM}|}{|A_{CM-DM}|}\approx
\frac{g_m}{|\Delta g_m|}(1+2g_mR_{SS}).$$

The equal $R_D$ factors cancel between the two gains.

## Grading notes

- +2: 19,000–21,500 (85.6–86.6 dB) with the correct expression under the standard Chapter 4 model (neglecting $\lambda,\gamma$ in $M_1,M_2$ and using $\lambda$ only for $R_{SS}$). If a solution consistently retains $M_1,M_2$ body effect ($\mathrm{CMRR}\approx 2.42\times 10^4$) or both body effect and $\lambda$, grade consistently with that model.
- +1: One slip (within ±25%).
- 0: Correct formula with a gross numerical error.
- -2 (asserted as fact): CMRR equals only $g_m/|\Delta g_m|$ (273), use of the symmetric common-mode gain, or use of an incorrect relation for $\Delta g_m$.
