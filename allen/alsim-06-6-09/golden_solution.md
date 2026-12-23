# Golden Solution - alsim-06-6-09

## Reference answer

Hand estimates with the given level-1 model (and expected SPICE simulation results):
- GB = $g_{m1}/C_L$ with $g_{m1} = \sqrt{2(110\,\mu)(33)(50\,\mu)} = 602.5\ \mu$S: $\omega_{GB} = 30.1$ Mrad/s, $f_{GB} \approx 4.80$ MHz (SPICE $\approx 4.98$ MHz; about half the 10-MHz design value, because $C_L$ is doubled).
- Slew rate = $I_3/C_L$ = 100 µA/20 pF = 5 V/µs (SPICE $\approx \pm 5.15$ V/µs).
- Power: 2.5 V × ($I_4 + I_5$) = 2.5 V × 250 µA = 0.625 mW ≈ 0.63 mW (plus the bias generator).
- Output resistance (75 µA in the cascodes): neglecting cascode body effect and $(1+\lambda V_{DS})$, $g_{m9}r_{ds9}r_{ds11}$ = 574 µS/(3 µS)² ≈ 64 MΩ; $g_{m7}r_{ds7}(r_{ds2}\|r_{ds5})$ = 1.10 mS/(3.75 µS × 8.25 µS) ≈ 35 MΩ; $R_{out}$ ≈ 23 MΩ, giving low-frequency gain ≈ $g_{m1}R_{out}$ ≈ 1.4×10⁴ (≈ 82.7 dB) and dominant pole ≈ 1/($R_{out}C_L$) ≈ 2.2×10³ rad/s (≈ 350 Hz). In SPICE, the cascode body-effect transconductances ($g_m + g_{mb}$ of M7 and M9, adding ≈ 2.0 dB) and Level-1 $(1+\lambda V_{DS})$ factors (≈ 0.9 dB) raise $R_{out}$ to ≈ 31 MΩ, giving dc gain ≈ 1.9×10⁴ (85.7 dB) and dominant pole ≈ 260 Hz (259 Hz at −3.00 dB).
- Phase margin: 90.0° in SPICE with the given model card because no device capacitance parameters are specified; with realistic junction and gate capacitances, the nondominant poles at the folding and mirror nodes lie at hundreds of Mrad/s (far above GB), keeping the phase margin high (≈ 80–90°), and the doubled load improves it further.
- ICMR: lower limit $V_{DS3}(\mathrm{sat}) + V_{GS1}$ ≈ 0.35 + 0.87 ≈ 1.2 V (≈ 1.29 V with the body effect of M1; SPICE: 1.28 V at the M3 saturation edge, 1.21 V at 5% drop in $I_3$); upper limit $V_{DD} - V_{SD4}(\mathrm{sat}) + V_{T1}$ ≈ 3 V, i.e. up to the 2.5-V rail.
- Output range ≈ 0.5 V (two n-channel saturation voltages ≈ 0.26 V each; SPICE ≈ 0.55 V) to ≈ 2.15–2.2 V (two p-channel saturation voltages ≈ 0.18 + 0.14 V; SPICE ≈ 2.16 V), depending on the cascode bias voltages.
- Settling: after slewing at ≈ 5 V/µs, linear settling proceeds with time constant $\tau = 1/\omega_{GB} = 1/(2\pi f_{GB}) \approx 33$ ns; small-step 1% settling takes ≈ $4.6\tau \approx 0.15\ \mu$s (SPICE: 148 ns for ±0.1 V; 208 ns for a ±0.7-V slewing step).

## Grading notes

A correct simulation shows (allowing ≈ ±25% around hand estimates where bias choices, body effect, and λ matter): GB ≈ 4–5.5 MHz, SR ≈ 5 V/µs (rising and falling similar), $P_{diss}$ ≈ 0.6–0.8 mW (core op amp, excluding bias generator), dc gain of order 1–2 × 10⁴ (≈ 80–86 dB; ≈ 83 dB hand estimate without cascode body effect, ≈ 85.5–86 dB in Level-1 SPICE with $\gamma > 0$), dominant pole of ≈ 200–400 Hz, phase margin ≥ 75° (90° with the given zero-capacitance level-1 model), ICMR from ≈ 1.2–1.4 V up to the 2.5-V positive rail, output range ≈ 0.5 V to ≈ 2.1–2.2 V, and 1% small-step settling of order 0.15–0.2 µs (longer for large slewing steps). The answer should explain that GB and SR are about half of the original 10-pF design values. A GB near 10 MHz or SR near 10 V/µs with the 20-pF load, or a phase margin below ≈ 60°, indicates an error in the setup.
