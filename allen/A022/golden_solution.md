# Golden Solution - A022

## Reference answer

$BV \approx 58$ V (58.2–58.3 V), assuming a silicon step junction with the textbook default critical field $E_{max} = 3\times10^5$ V/cm, $\varepsilon_{Si} = 11.7\varepsilon_0 \approx 1.035\times10^{-12}$ F/cm, and $q = 1.6\times10^{-19}$ C.

The maximum field at the junction is $E_0 = \left[\frac{2qN_AN_D}{\varepsilon_{Si}(N_A+N_D)}\right]^{1/2}(\phi_0 + v_R)^{1/2}$; setting $E_0 = E_{max}$ at $v_R = BV$ and neglecting $\phi_0 \ll BV$:
$BV \approx \dfrac{\varepsilon_{Si}(N_A+N_D)}{2qN_AN_D}E_{max}^2 = \dfrac{(1.035\times10^{-12})(2\times10^{16})(3\times10^5)^2}{2(1.6\times10^{-19})(10^{16})^2} \approx 58.2$ V.
(Subtracting $\phi_0 \approx 0.70$ V gives $\approx 57.5$ V.)

## Grading notes

+2: 57–59 V from $BV = \varepsilon_{Si}(N_A+N_D)E_{max}^2/(2qN_AN_D)$ with $E_{max} = 3\times10^5$ V/cm, or an equivalent field calculation (e.g. $BV = \tfrac12 E_{max}W$ with $|x_p| = \varepsilon_{Si}E_{max}/(qN_A)$). +1: correct formula with a small arithmetic slip (within ±10%). 0: correct method with a factor-of-2 error (e.g. ≈ 29 V from using only one doping in the reduced concentration, or ≈ 116 V from omitting the factor of 2 in the denominator or the $\tfrac12$ in $\tfrac12 E_{max}W$), or a correct setup (correct formula and correct intermediate quantities such as $x_p$, $x_n$, $W$) with an arithmetic or unit slip in the final number, however large (e.g. $\tfrac12 E_{max}W$ evaluated as $5.8\times10^4$ V). −2 (asserted as fact): a value off by an order of magnitude or more that comes from a wrong formula or model, or an unsupported empirical-chart value that ignores the symmetric step-junction critical-field model and contradicts it.
