# Golden Solution - G376

## Reference answer

$\overline{i_i^2} \approx 4.61\times10^{-19}\ \mathrm{A^2}$ ($i_{i,\mathrm{rms}} \approx 0.68\ \mathrm{nA}$) under the standard uncorrelated two-port approximation, or $4.79\times10^{-19}\ \mathrm{A^2}$ ($i_{i,\mathrm{rms}} \approx 0.69\ \mathrm{nA}$) from an exact correlated nodal analysis; white noise contributes $\approx 3.32\times10^{-19}\ \mathrm{A^2}$ (exact $3.43\times10^{-19}\ \mathrm{A^2}$) and base-current flicker noise $\approx 1.29\times10^{-19}\ \mathrm{A^2}$ (exact $1.37\times10^{-19}\ \mathrm{A^2}$).

- First transistor: $I_B = I_C/\beta = 5\ \mu\mathrm{A}$, $g_m = I_C/(kT/q) = 38.46\ \mathrm{mS} \approx 38.5\ \mathrm{mS}$ ($1/(2g_m) = 13\ \Omega$, $r_\pi = \beta/g_m = 5.2\ \mathrm{k\Omega}$). Input-referred noise generators of $Q_1$:
  $$\frac{\overline{i_{ia}^2}}{\Delta f} = 2qI_B\left(1 + \frac{f_a}{f}\right) + \frac{2qI_C}{\beta^2} = \left[1.60\times10^{-24}\left(1 + \frac{5000\ \mathrm{Hz}}{f}\right) + 8.0\times10^{-27}\right]\mathrm{A^2/Hz},$$
  $$\frac{\overline{v_{ia}^2}}{\Delta f} \approx 4kT\left(r_b + \frac{1}{2g_m}\right) = 4kT(313\ \Omega) = 5.20\times10^{-18}\ \mathrm{V^2/Hz}.$$
  Following stages and collector loads are negligible ($< 0.01\%$, referred through the first-stage gain $|A_{v1}| \approx 95$ or through $\beta$).
- Shunt-shunt feedback (loop gain $T \approx 3.9\times10^5 \gg 1$, neglecting $v_{ia}$–$i_{ia}$ correlation):
  $$\frac{\overline{i_i^2}}{\Delta f} = \frac{\overline{i_{ia}^2}}{\Delta f} + \frac{\overline{v_{ia}^2}}{R_F^2\,\Delta f} + \frac{4kT}{R_F} = (1.60\times10^{-24} + 8.0\times10^{-27} + 5.20\times10^{-26} + 1.66\times10^{-24})\ \mathrm{A^2/Hz} + \frac{8.0\times10^{-21}\ \mathrm{A^2}}{f} = 3.32\times10^{-24}\ \mathrm{A^2/Hz} + \frac{8.0\times10^{-21}\ \mathrm{A^2}}{f}.$$
- Integration over $0.01\ \mathrm{Hz}$–$100\ \mathrm{kHz}$: white $(3.320\times10^{-24}\ \mathrm{A^2/Hz})(10^5\ \mathrm{Hz}) = 3.320\times10^{-19}\ \mathrm{A^2}$; flicker $(8.0\times10^{-21}\ \mathrm{A^2})\ln(10^7) = (8.0\times10^{-21}\ \mathrm{A^2})(16.12) = 1.289\times10^{-19}\ \mathrm{A^2}$; total $\overline{i_i^2} = 4.61\times10^{-19}\ \mathrm{A^2} \implies i_{i,\mathrm{rms}} = 0.68\ \mathrm{nA}$.
- Exact correlated/nodal check: retaining the correlation between $v_{ia}$ and $i_{ia}$ through $r_b$ multiplies $Q_1$'s base-current noise power by $(1 + r_b/R_F)^2 = (1.03)^2 = 1.061$ and combines $i_{nc1}$ coherently as $(1/\beta + 1/(g_m R_F) + r_b/(\beta R_F))^2$, yielding $\overline{i_i^2} = 3.426\times10^{-19} + 1.368\times10^{-19} = 4.794\times10^{-19}\ \mathrm{A^2} \approx 4.79\times10^{-19}\ \mathrm{A^2} \implies i_{i,\mathrm{rms}} = 0.69\ \mathrm{nA}$.

## Grading notes

- +2: 0.63–0.73 nA rms (covering both the uncorrelated textbook value 0.68 nA and the exact correlated nodal value 0.69 nA) with $Q_1$'s base-current shot and flicker noise, the 10-kΩ feedback-resistor noise $4kT/R_F$, and flicker integrated as $f_a\ln(f_2/f_1)$.
- +1: All three dominant noise sources ($Q_1$ base shot noise, $Q_1$ base flicker noise with $\ln(f_2/f_1)$, and $R_F$ thermal noise) included, with the result outside 0.63–0.73 nA (within 20%) because a secondary term (such as $2qI_C/\beta^2$ or $\overline{v_{ia}^2}/R_F^2$) is mishandled or due to a minor arithmetic slip.
- 0: One dominant source is omitted—e.g., flicker noise omitted (≈ 0.58 nA), feedback-resistor noise omitted (≈ 0.54–0.56 nA), or base shot noise omitted (≈ 0.55 nA)—with otherwise correct work.
- −2 (asserted as fact): Base-current noise multiplied by $\beta^2$, input current noise taken as $2qI_C$, flicker noise integrated as white or as $1/f^2$, or an answer off by more than 3×.
