# Golden Solution - G362

## Reference answer

At 500 Hz: $R_{S(\text{opt})} \approx 215\ \Omega$ and $F_{\text{opt}} \approx 1.99$, i.e. $\approx 3.0\ \text{dB}$ (standard uncorrelated-generator analysis). Keeping the correlation and the flicker base-current noise in $r_b$ gives $R_{S(\text{opt})} \approx 238\ \Omega$ and $F_{\text{opt}} \approx 2.59$ ($\approx 4.1\ \text{dB}$).

- With $I_B = I_C/\beta_F = 40\ \mu\text{A}$ and $g_m = I_C/(kT/q) = 76.9\ \text{mS}$ ($1/(2g_m) = 6.5\ \Omega$), the base-current noise spectral density at 500 Hz is $\overline{i_b^2}/\Delta f = 2qI_B(1 + 1000/500) = 3\cdot 2qI_B = 3.84\times 10^{-23}\ \text{A}^2/\text{Hz}$.
- In the standard uncorrelated-generator model, $\overline{i_i^2}/\Delta f = 3\cdot 2qI_C/\beta_F = 3.84\times 10^{-23}\ \text{A}^2/\text{Hz}$ and $\overline{v_i^2}/\Delta f = 4kT(r_b + 1/(2g_m)) = 1.77\times 10^{-18}\ \text{V}^2/\text{Hz}$ is unchanged.
- $R_{S(\text{opt})} = \sqrt{\overline{v_i^2}/\overline{i_i^2}} \approx 215\ \Omega$ (equivalently $372/\sqrt{3}\ \Omega$, where $372\ \Omega$ is the white-noise value $(\sqrt{\beta_F}/g_m)\sqrt{1+2g_mr_b}$).
- $F_{\text{opt}} = 1 + 2\sqrt{\overline{v_i^2}\,\overline{i_i^2}}/(4kT\,\Delta f) \approx 1.99$ (equivalently $1 + \sqrt{3}\times 0.572$), giving $2.99\ \text{dB} \approx 3.0\ \text{dB}$ (vs. $1.97\ \text{dB}$ without flicker noise).

## Grading notes

+2: either $\approx 215\ \Omega$ / $\approx 3.0\ \text{dB}$ (standard method) or $\approx 238\ \Omega$ / $\approx 4.1\ \text{dB}$ (correlated, flicker noise also in $r_b$), with the factor-3 increase of the base-current noise at 500 Hz. +1: correct factor of 3 but a slip in one of the two results, or no dB conversion. 0: flicker factor taken as 2 ($f_c/f$ only) or 1.5, with otherwise correct method. −2 (asserted as fact): flicker noise put into $\overline{v_i^2}$ as a $1/f$ collector term, the noise figure claimed independent of frequency, or $R_{S(\text{opt})}$ increased by flicker noise.
