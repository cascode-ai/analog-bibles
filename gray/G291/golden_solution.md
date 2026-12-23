# Golden Solution - G291

## Reference answer

Phase margin $\mathrm{PM} \approx 50.5^\circ$ (about $51^\circ$; unity loop gain at $f_c \approx 156\ \mathrm{kHz}$).

- Low-frequency loop gain: $T_0 = a_0/A_0 - 1 = 40{,}000/400 - 1 = 99$, so $f = T_0/a_0 = 99/40{,}000 = 0.002475 \approx 0.0025$. (Approximating $f \approx 1/A_0 = 0.0025$ gives $T_0 = 100$, $f_c \approx 157\ \mathrm{kHz}$, and $\mathrm{PM} \approx 50.3^\circ$.)
- Unity-loop-gain frequency: solving $|T(jf_\mathrm{s})| = 99/\left|(1+j\tfrac{f_\mathrm{s}}{2\ \mathrm{kHz}})(1+j\tfrac{f_\mathrm{s}}{200\ \mathrm{kHz}})(1+j\tfrac{f_\mathrm{s}}{4\ \mathrm{MHz}})\right| = 1$ (where $f_\mathrm{s}$ is signal frequency) gives $f_c \approx 156.0\ \mathrm{kHz}$ (exact: $155.99\ \mathrm{kHz}$; the 2-kHz pole contributes a factor $78.0$, the 200-kHz pole $1.27$, and the 4-MHz pole $1.001$).
- Phase at $f_c$: $\angle T(jf_c) = -\arctan(78.00) - \arctan(0.7800) - \arctan(0.03900) = -89.27^\circ - 37.95^\circ - 2.23^\circ = -129.45^\circ \approx -129.5^\circ$, so $\mathrm{PM} = 180^\circ + \angle T(jf_c) \approx 50.5^\circ$.
- A cruder estimate that takes the crossover from the $-20\ \mathrm{dB/dec}$ asymptote alone ($f_c \approx T_0 \times 2\ \mathrm{kHz} = 198\ \mathrm{kHz} \approx 200\ \mathrm{kHz}$) gives $\mathrm{PM} \approx 43^\circ$ with exact arctangent phase (or $\approx 45^\circ$ with straight-line Bode phase).

## Grading notes

+2: PM in the 47–53° range (exact ≈ 50.5°) with a correct unity-loop-gain crossover estimate ($f_c \approx 150$–162 kHz); approximating $T_0 \approx a_0/A_0 = 100$ (PM ≈ 50.3°) or neglecting the 4-MHz pole's small 2.2° phase contribution (PM ≈ 52.8°) is accepted. +1: PM in the 42–46° range from the −20 dB/dec asymptotic crossover estimate ($f_c \approx 198$–200 kHz, giving ≈ 43° with arctangent phase or ≈ 45° with straight-line Bode phase) with the reasoning stated, or a sound method with a minor arithmetic slip keeping PM within 40–56° (outside the +2 range). 0: right feedback-stability framework (loop-gain crossover and phase margin) but a clear calculation or setup error (e.g. omitting the 2-kHz or 200-kHz pole's phase, giving ≈ 140° or ≈ 88.5°, or using $T_0 = A_0 = 400$, giving ≈ 23°) that puts PM outside 40–56°. −2 (asserted as fact): crossover taken where the open-loop gain $a$ itself is unity ($f_c \approx 3.5$ MHz), phase margin computed from the open-loop gain without the feedback factor, reporting $|\angle T(jf_c)| \approx 130^\circ$ directly as the phase margin, or claiming the closed-loop amplifier is unstable.
