# Golden Solution - R359

## Reference answer

About 5.1 mV rms (output PSD ≈ 5.1×10⁻¹³ V²/Hz, i.e. ≈ 715 nV/√Hz, flat).

- $g_m = \sqrt{2(134\ \mu)(100)(0.05\ \mathrm{m})} = 1.158$ mS; $r_O = 1/(\lambda I_D) = 1/(0.1 \times 0.05\ \mathrm{m}) = 200$ kΩ.
- With an ideal current-source load the noise current sees only $r_O$: $\overline{V_{n,out}^2} = 4kT\gamma g_mr_O^2 = 1.104\times10^{-20}\times1.158\times10^{-3}\times(2\times10^5)^2 = 5.11\times10^{-13}\ \mathrm{V^2/Hz}$.
- Over 50 MHz: $2.56\times10^{-5}\ \mathrm{V^2}$ → ≈ 5.06 mV rms. (γ = 1 would give 6.2 mV.)
- This is the largest output noise this transistor can produce at this bias with a noiseless load (any finite load shunts $r_O$); $r_O$ itself is not a noise source.

## Grading notes

+2: ≈ 5.06 mV rms (or 5.1 mV rms, ±5%, i.e. 4.8–5.3 mV rms), with $\overline{V_{n,out}^2} = 4kT\gamma g_mr_O^2 \approx 5.11\times10^{-13}\ \mathrm{V^2/Hz}$, $g_m \approx 1.16$ mS, and $r_O = 200$ kΩ. Consistent deviations from including $(1+\lambda V_{DS})$ in $g_m$ (and/or in $r_O = (1+\lambda V_{DS})/(\lambda I_D)$) with an explicitly stated $V_{DS} > V_{ov}$ are acceptable. +1: correct expression $4kT\gamma g_mr_O^2$ and correct PSD ($\approx 5.1\times10^{-13}\ \mathrm{V^2/Hz}$) with a single slip in the bandwidth integration or final square root (e.g., forgetting the square root or multiplying by $2\pi B$ instead of $B$); or correct full method with a minor arithmetic/rounding error leaving the final rms value 5%–10% off. 0: correct noise model and expression $4kT\gamma g_mr_O^2$, but a parameter or calculation error exceeding ~10% in one factor of the PSD (e.g., substituting $\gamma = 1$ instead of $\gamma = 2/3$ to get $\approx 6.2$ mV rms, or a factor/unit slip in $g_m$ or $r_O$), or correct PSD only without attempting the bandwidth integration. -2 (asserted as fact): $r_O$ treated as an independent thermal-noise source (adding $4kT/r_O$ to $\overline{I_n^2}$ or replacing the channel noise with $4kTr_O$, which alone gives $\approx 0.41$ mV rms), output noise computed with a nonexistent load resistor, or the input-referred noise ($\approx 3.1\ \mathrm{nV/\sqrt{Hz}}$ or $\approx 22\ \mu\mathrm{V}$ rms) reported as the output noise.
