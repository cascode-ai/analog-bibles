# Golden Solution - A039

## Reference answer

At room temperature ($T = 300\ \mathrm{K}$, $V_t = kT/q = 0.0259\ \mathrm{V}$, silicon extrapolated $0\ \mathrm{K}$ bandgap voltage $V_{G0} = 1.205\ \mathrm{V}$), with $I_s(T) = K T^3 \exp(-qV_{G0}/kT)$ and constant forward diode current $i_D = I_D$:

- $TC_F(I_s) = \dfrac{1}{I_s}\dfrac{dI_s}{dT} \approx 0.165\ \mathrm{K^{-1}}$ ($16.5\ \%/^\circ\mathrm{C}$).
- $TC_F(v_D) = \dfrac{1}{v_D}\dfrac{dv_D}{dT} \approx -2.77\times 10^{-3}\ \mathrm{K^{-1}}$ ($\approx -2775\ \mathrm{ppm/^\circ C}$), corresponding to $\dfrac{dv_D}{dT} \approx -1.94\ \mathrm{mV/K}$.

Key relations and substitutions:

- From $\ln I_s = \ln K + 3\ln T - \dfrac{qV_{G0}}{kT}$: $\dfrac{1}{I_s}\dfrac{dI_s}{dT} = \dfrac{3}{T} + \dfrac{V_{G0}}{T V_t} = \dfrac{3}{300} + \dfrac{1.205}{300\times 0.0259} = 0.0100 + 0.1551 = 0.165\ \mathrm{K^{-1}}$.
- From $v_D = V_t\ln(I_D/I_s)$ at fixed $I_D$: $\dfrac{dv_D}{dT} = \dfrac{v_D}{T} - V_t\dfrac{1}{I_s}\dfrac{dI_s}{dT} = -\dfrac{V_{G0} - v_D + 3V_t}{T} = -\dfrac{0.505 + 0.0777}{300} = -1.942\ \mathrm{mV/K}$.
- Dividing by $v_D = 0.7\ \mathrm{V}$: $\dfrac{1}{v_D}\dfrac{dv_D}{dT} = \dfrac{-1.942\times 10^{-3}}{0.7} = -2.775\times 10^{-3}\ \mathrm{K^{-1}} \approx -2.77\times 10^{-3}\ \mathrm{K^{-1}}$.

## Grading notes

+2: TCF of $I_s$ ≈ 0.165 /K (0.16–0.17) and TCF of $v_D$ ≈ −2.8×10⁻³ /K (±5%, negative sign) with $dv_D/dT$ ≈ −1.9 mV/K shown or implied (or, if $E_g/q \approx 1.12\ \mathrm{V}$ is used consistently throughout, TCF of $I_s$ ≈ 0.154 /K and TCF of $v_D$ ≈ −2.37×10⁻³ /K (±5%, negative sign) with $dv_D/dT$ ≈ −1.66 mV/K). +1: both magnitudes right but the sign of the $v_D$ coefficient missing or the $3V_t/T$ term omitted (giving −2.40×10⁻³ /K). 0: one of the two coefficients right, the other wrong or missing. −2 (asserted as fact): a positive temperature coefficient for the forward voltage at constant current, the TCF of $I_s$ given as 3/T only (0.01 /K), or $dv_D/dT$ quoted as the fractional coefficient (−1.94×10⁻³ without dividing by $v_D$) while claiming it is the fractional value.
