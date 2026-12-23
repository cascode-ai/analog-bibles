# Golden Solution - G302

## Reference answer

Instability occurs for $f > 7/120 \approx 0.0583$ ($\approx 0.058$; low-frequency loop gain $T_0 = 35/3 \approx 11.67 \approx 11.7$), where the complex-conjugate poles cross the $j\omega$ axis into the right half-plane at $\pm j\sqrt{19}\ \mathrm{MHz} \approx \pm j4.36\ \mathrm{MHz}$.

Root locus (coordinates expressed as $s/(2\pi)$ in MHz, so $s = \sigma + j\omega$ has open-loop poles of $T(s) = f\,a(s)$ at $-1$, $-3$, and $-4$):
- **Real-axis segments:** between $-1$ and $-3$, and to the left of $-4$.
- **Break-away point:** the branches from $-1$ and $-3$ meet and break away at $\sigma_b = (-8 + \sqrt{7})/3 \approx -1.78\ \mathrm{MHz}$ (from $\tfrac{1}{\sigma+1} + \tfrac{1}{\sigma+3} + \tfrac{1}{\sigma+4} = 0 \Rightarrow 3\sigma^2 + 16\sigma + 19 = 0$, rejecting $-3.55\ \mathrm{MHz}$ since it is not on the negative-feedback locus), at $T_0 = 0.176$ ($f = 8.80 \times 10^{-4}$); they leave the real axis at $\pm 90^\circ$ and bend toward the asymptotes.
- **Asymptotes:** angles $\pm 60^\circ$ and $180^\circ$, intersecting the real axis at the centroid $\sigma_a = (-1-3-4)/3 = -8/3 \approx -2.67\ \mathrm{MHz}$.
- **Third branch:** starts at $-4\ \mathrm{MHz}$ and moves left along the real axis toward $-\infty$ as $T_0 \to \infty$; over $f \in [0, 1]$ ($T_0 \in [0, 200]$) it runs from $-4\ \mathrm{MHz}$ to $-16.1\ \mathrm{MHz}$ (passing through $-8.00\ \mathrm{MHz}$ when the complex pair reaches the $j\omega$ axis).
- **Calibration ($f \in [0, 1]$):** $f = 0.01$ ($T_0 = 2$): $-5.79$, $-1.10 \pm j2.24$; $f = 0.03$ ($T_0 = 6$): $-7.00$, $-0.50 \pm j3.43$; $f = 7/120 \approx 0.0583$ ($T_0 = 35/3 \approx 11.67$): $-8.00$, $\pm j4.36$; $f = 1$ ($T_0 = 200$): $-16.1$, $+4.06 \pm j11.5$ (unstable).

![Full s-plane root locus in units of s/2π (MHz) for f from 0 to 1: open-loop poles at −1, −3, −4 MHz; break-away at −1.78 MHz; ±60° and 180° asymptotes from −2.67 MHz; jω-axis crossings at ±j4.36 MHz for f = 0.0583; f = 1 endpoints at −16.1 MHz and +4.06 ± j11.5 MHz](/q/G302/solution-root-locus.svg)

**Instability threshold:** the characteristic equation $(s+1)(s+3)(s+4) + 12T_0 = s^3 + 8s^2 + 19s + 12(1+T_0) = 0$ has purely imaginary roots $s = \pm j\omega$ when $19\omega - \omega^3 = 0 \Rightarrow \omega = \sqrt{19} \approx 4.36\ \mathrm{MHz}$ and $12(1+T_0) = 8\omega^2 = 8 \times 19 = 152$, giving $T_0 = 35/3 \approx 11.67$ and $f = T_0/200 = 7/120 \approx 0.0583$ ($\approx 0.058$). Approximating the locus by the $60^\circ$ asymptote (crossing the $j\omega$ axis at $j\,(8/3)\tan 60^\circ \approx j4.62\ \mathrm{MHz}$) and applying the magnitude condition $|T(j4.62)| = 1$ gives $T_0 \approx |(j4.62+1)(j4.62+3)(j4.62+4)|/12 \approx 13.3$, $f \approx 0.066$.

## Grading notes

+2: a correct root-locus sketch (real-axis segments between $-1$ and $-3\ \mathrm{MHz}$ and left of $-4\ \mathrm{MHz}$, break-away at $\approx -1.8\ \mathrm{MHz}$, $\pm 60^\circ$ asymptotes from $\approx -2.67\ \mathrm{MHz}$, and third branch moving left — accepting either endpoints bounded at $f = 1$ [$-16.1\ \mathrm{MHz}$, $+4.06 \pm j11.5\ \mathrm{MHz}$] or the standard unbounded $T_0 \to \infty$ sketch) together with an instability value $f \approx 0.058$ (accept $0.055\text{–}0.070$, the upper end covering the asymptote estimate $0.066$). +1: correct $f$ with a sketch missing one feature (break-away point or asymptote centroid), or a correct sketch with $f$ outside the $+2$ window but within $\pm 25\%$ of $0.0583$ ($\approx 0.044\text{–}0.073$) from a slightly mis-evaluated magnitude condition. 0: right method but $f$ off by more than $\pm 25\%$, or only the sketch with no valid instability estimate. −2 (asserted as fact): a locus that stays in the left half-plane (amplifier claimed unconditionally stable), asymptotes at $\pm 90^\circ$, or $f$ confused with $T_0$ (e.g., "$f = 11.7$").
