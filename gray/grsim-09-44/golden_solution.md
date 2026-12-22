# Golden Solution - grsim-09-44

## Reference answer

Calculated return ratio: $\mathscr{R}(s) = a_v(s)\dfrac{Z_d}{Z_d + R_F} = \dfrac{500}{(1 + s/100)(1 + s/10^6)(1 + s/(5 \times 10^6))}$ with $Z_d = 100\ \mathrm{k\Omega} \parallel 1/(sC_{\text{in}})$, $R_F = 100\ \mathrm{k\Omega}$.
Injection quantities (from the circuit): $\mathscr{R}'_i = (1 + a_v)Z_d/R_F$, $\mathscr{R}'_v = a_v + R_F/Z_d$.
(a) Values (magnitude ∠ phase):
- 1 kHz: $\mathscr{R}'_i = 15.95\angle{-86.0^\circ}$, $\mathscr{R}'_v = 15.95\angle{-85.9^\circ}$, $\mathscr{R} = 7.96\angle{-89.5^\circ}$.
- 100 kHz: $\mathscr{R}'_i = 0.907\angle{-21.1^\circ}$, $\mathscr{R}'_v = 0.938\angle{+8.4^\circ}$, $\mathscr{R} = 0.0669\angle{-129.3^\circ}$.
- 10 MHz: $\mathscr{R}'_i = 0.0398\angle{-87.7^\circ}$, $\mathscr{R}'_v = 25.2\angle{+87.7^\circ}$, $\mathscr{R} = 1.005 \times 10^{-6}\angle{-264.5^\circ}$ ($= +95.5^\circ$).
- 1 GHz: $\mathscr{R}'_i = 3.98 \times 10^{-4}\angle{-90.0^\circ}$, $\mathscr{R}'_v = 2513\angle{+90.0^\circ}$, $\mathscr{R} = 1.008 \times 10^{-12}\angle{-269.9^\circ}$ ($= +90.1^\circ$).
(b) $|\mathscr{R}|$: 54 dB up to 100 rad/s (15.9 Hz), −20 dB/dec to $10^6$ rad/s (159 kHz), −40 dB/dec to $5 \times 10^6$ rad/s (796 kHz), −60 dB/dec above. Unity-gain frequency $4.99 \times 10^4$ rad/s (7.95 kHz), phase −93.3° → PM ≈ 86.7°. Phase −180° at $\sqrt{5} \times 10^6$ rad/s (356 kHz) where $|\mathscr{R}| = 0.00833$ → gain margin ≈ 41.6 dB. The simulated values equal the directly calculated ones to numerical precision (the network is ideal), confirming the double-injection technique.

![Return-ratio magnitude in dB versus log frequency: 54 dB at low frequency, crossing 0 dB at 7.95 kHz, −41.6 dB at the −180° frequency, then falling at −60 dB/decade](/q/grsim-09-44/solution-magnitude.svg)

![Return-ratio phase versus log frequency: −93.3° at the 7.95-kHz unity-gain frequency, −180° at 356 kHz, approaching −270°](/q/grsim-09-44/solution-phase.svg)

## Grading notes

Because the model is ideal, a correct simulation must reproduce the calculated $\mathscr{R}$ to within numerical precision: $7.96\angle{-89.5^\circ}$ at 1 kHz, $0.0669\angle{-129.3^\circ}$ at 100 kHz, $\approx 1.005 \times 10^{-6}$ at 10 MHz and $\approx 1.008 \times 10^{-12}$ at 1 GHz (unwrapped phases $-264.5^\circ$ and $-269.9^\circ \approx -270^\circ$), unity-gain frequency ≈ 7.95 kHz, PM ≈ 86.7°, GM ≈ 41.6 dB. $\mathscr{R}'_i$ and $\mathscr{R}'_v$ individually differ from $\mathscr{R}$ across all four test frequencies (e.g. both ≈ 15.95 at 1 kHz, and at high frequencies they reduce to the passive ratios $Z_d/R_F$ and $R_F/Z_d$ rather than tracking $\mathscr{R}$); reporting either one as the return ratio is an error, as is combining magnitudes instead of complex values.
