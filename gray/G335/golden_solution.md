# Golden Solution - G335

## Reference answer

The poles become complex at $\sigma \approx -1.57 \times 10^9$ rad/s ($f \approx 0.076$). The amplifier is stable for all $0 \le f \le 1$ ("unconditionally stable"), but only barely: with unity-gain feedback the poles are at $s \approx -5.00 \times 10^7 \pm j5.69 \times 10^9$ rad/s ($-8.0 \pm j905$ MHz, damping ratio $\zeta \approx 0.0088 \approx 0.009$). Instability would require $f > 1.03$ (low-frequency loop gain $T_0 \approx 1.78 \times 10^4$).

- Open-loop gain from KCL on [Fig. 1]: $a(s) = g_m\dfrac{(g_m - sC)R_1R_2}{1 + bs + as^2}$ with
  $a_0 = g_m^2R_1R_2 = 1.73 \times 10^4$ ($1.727 \times 10^4$ unrounded),
  $b = (C_2 + C)R_2 + (C_1 + C)R_1 + g_mR_1R_2C = 5.34 \times 10^{-8} + 1.753 \times 10^{-6} = 1.806 \times 10^{-6}$ s,
  $a = R_1R_2(C_1C_2 + CC_1 + CC_2) = 5.34 \times 10^{-16}$ s².
  Open-loop poles: $p_1 = -5.54 \times 10^5$ rad/s and $p_2 = -3.38 \times 10^9$ rad/s; right-half-plane zero at $z = +g_m/C = +9.85 \times 10^9$ rad/s.
- Closed-loop characteristic equation: $as^2 + (b - f\,a_0C/g_m)s + (1 + fa_0) = 0$, where the $s$ coefficient is $(C_2 + C)R_2 + (C_1 + C)R_1 + g_mR_1R_2C(1 - f)$.
- Root locus (single RHP zero, so the real-axis segments lie where an even number of real poles and zeros are to the right): between $p_2$ and $p_1$, and to the right of $z$. The two real poles move together, break away at $\sigma = -1.57 \times 10^9$ rad/s (from $\tfrac{1}{\sigma - p_1} + \tfrac{1}{\sigma - p_2} = \tfrac{1}{\sigma - z}$, or the vanishing discriminant, at $f = 0.076$), and trace a circle centred on $z$ of radius $r = \sqrt{(z-p_1)(z-p_2)} = 1.142 \times 10^{10}$ rad/s upward and to the right (calibration: $f = 0.1$: $-1.53 \times 10^9 \pm j0.95 \times 10^9$ rad/s; $f = 0.5$: $-0.87 \times 10^9 \pm j3.93 \times 10^9$ rad/s). The locus crosses the $j\omega$ axis at $f = 1.03$ ($\pm j5.77 \times 10^9$ rad/s) and would return to the real axis at $+2.13 \times 10^{10}$ rad/s (right of $z$) for $f \approx 14$, with one branch terminating on $z$ and the other going to $+\infty$.
- Stability for $0 \le f \le 1$: all quadratic coefficients remain positive because at $f = 1$ the $s$ coefficient is still $(C_2 + C)R_2 + (C_1 + C)R_1 = 5.34 \times 10^{-8}$ s $> 0$. With $f = 1$ (computed from unrounded intermediate values, $1 + a_0 \approx 1.727 \times 10^4$):
  $$s = \frac{-5.336 \times 10^{-8} \pm \sqrt{(5.336 \times 10^{-8})^2 - 4(5.339 \times 10^{-16})(1.727 \times 10^4)}}{2(5.339 \times 10^{-16})} \approx -5.00 \times 10^7 \pm j5.69 \times 10^9\ \mathrm{rad/s}.$$

![Root locus in units of 10⁹ rad/s: poles at −3.38 and −5.54×10⁻⁴ meet at −1.57 (f = 0.076), then follow a circular arc centred on the RHP zero at +9.85; f = 1 gives −0.05 ± j5.69; the dashed continuation crosses the jω axis at f = 1.03 (±j5.77)](/q/G335/solution-root-locus.svg)

## Grading notes

- +2: inclusion of the RHP zero $g_m/C$ in the loop gain, break-away at $\approx -1.57 \times 10^9$ rad/s ($\pm 10\%$), the conclusion "stable for $0 \le f \le 1$" with unity-gain poles $\approx -5.0 \times 10^7 \pm j5.7 \times 10^9$ rad/s ($\pm 10\%$; or $-8.0 \pm j905$ MHz), and a locus sketch bending toward the right half-plane (crossing only for $f$ slightly above 1).
- +1: correct conclusion and unity-gain poles with the break-away value or sketch missing, or a minor slip.
- 0: the RHP zero ignored, giving poles $\approx -1.7 \times 10^9 \pm j5.4 \times 10^9$ rad/s and a locus that stays far from the $j\omega$ axis, with otherwise correct working.
- −2 (asserted as fact): a claim that the amplifier becomes unstable for some $f < 1$, open-loop poles miscomputed by orders of magnitude, or the zero placed in the left half-plane in a way that changes the conclusion.
