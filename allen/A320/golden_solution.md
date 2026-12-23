# Golden Solution - A320

## Reference answer

$\mathrm{GB} \approx 26.8\times10^6\ \mathrm{rad/s}$ ($\approx 4.26\ \mathrm{MHz}$); $C_c \approx 18.7\ \mathrm{pF}$.

- With the nulling resistor placing the compensation zero at $z_1 = p_2 = -10\times10^6\ \mathrm{rad/s}$ (with the constant load capacitance keeping $p_2$ fixed), the zero cancels $p_2$, leaving the dominant pole $p_1$ (contributing $-90^\circ$ well above $|p_1|$) and the two higher poles at $p_3 = p_4 = -100\times10^6\ \mathrm{rad/s} = -10^8\ \mathrm{rad/s}$.
- Under the standard unity-gain-feedback approximation $\omega_u \approx \mathrm{GB}$, requiring a $60^\circ$ phase margin gives $180^\circ - 90^\circ - 2\tan^{-1}(\mathrm{GB}/10^8) = 60^\circ \Rightarrow \tan^{-1}(\mathrm{GB}/10^8) = 15^\circ \Rightarrow \mathrm{GB} = 10^8\tan 15^\circ \approx 26.795\times10^6\ \mathrm{rad/s} \approx 26.8\times10^6\ \mathrm{rad/s}$ ($f_{\mathrm{GB}} = \mathrm{GB}/(2\pi) \approx 4.26\ \mathrm{MHz}$).
- From $\mathrm{GB} = g_{m1}/C_c$ with $g_{m1} = 500\ \mu\mathrm{A/V} = 500\ \mu\mathrm{S}$, $C_c = 500\ \mu\mathrm{S}/(26.795\times10^6\ \mathrm{rad/s}) \approx 18.7\ \mathrm{pF}$.

(Exact-crossover variant: evaluating the phase at the true unity-gain frequency $\omega_u = 10^8\tan 15^\circ \approx 26.8\ \mathrm{Mrad/s}$ ($4.26\ \mathrm{MHz}$), where the two poles at $-10^8\ \mathrm{rad/s}$ also attenuate the open-loop magnitude by $1 + \tan^2 15^\circ = \sec^2 15^\circ \approx 1.072$, gives $\mathrm{GB} = g_{m1}/C_c = \omega_u\sec^2 15^\circ \approx 28.7\ \mathrm{Mrad/s}$ ($\approx 4.57\ \mathrm{MHz}$) and $C_c \approx 17.4\ \mathrm{pF}$; either convention is acceptable.)

## Grading notes

+2: $\mathrm{GB} \approx 26.8\times10^6\ \mathrm{rad/s}$ ($\approx 4.26\ \mathrm{MHz}$, rounding to $4.3\ \mathrm{MHz}$ accepted) and $C_c \approx 18.7\ \mathrm{pF}$, or the exact-crossover variant ($\omega_u \approx 26.8\ \mathrm{Mrad/s}$, $\mathrm{GB} = g_{m1}/C_c \approx 28.7\ \mathrm{Mrad/s} \approx 4.57\ \mathrm{MHz}$, and $C_c \approx 17.4\ \mathrm{pF}$), with pole-zero cancellation and consistent units. +1: right method with a single unit or prefix slip that does not break the method, such as a rad/s–Hz mix-up in only one place (e.g., stating $\mathrm{GB}$ as "26.8 MHz" while computing $C_c \approx 18.7\ \mathrm{pF}$ correctly) or obtaining the correct SI value $C_c \approx 1.87\times10^{-11}\ \mathrm{F}$ followed by a wrong unit prefix in the final statement (e.g., "18.7 fF"). 0: $\mathrm{GB}$ right, but $C_c$ missing or wrong due to a unit or formula error in the calculation (e.g., $2.97\ \mathrm{pF}$ from treating $26.8\times10^6$ as Hz and dividing by $2\pi$). −2 (asserted as fact): counting the cancelled second pole $p_2$, applying the 2.2 rule to $p_2$ ($\mathrm{GB} \approx 4.5\ \mathrm{Mrad/s}$), or counting the two higher poles at $-10^8\ \mathrm{rad/s}$ only once ($\mathrm{GB} \approx 57.7\ \mathrm{Mrad/s}$).
